(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const state = {
    event: null,
    participants: [],
    expenses: []
  };

  // ---------- Persistence ----------
  const STORAGE_KEY = 'eventsplit-data';
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const load = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      state.event = parsed.event;
      state.participants = parsed.participants;
      state.expenses = parsed.expenses;
    }
  };

  // ---------- UI Rendering ----------
  const render = () => {
    if (state.event) {
      $('#setup-section').classList.add('hidden');
      $('#event-section').classList.remove('hidden');
      $('#event-header').textContent = `${state.event.title} – ${state.event.date}`;
      renderParticipants();
      renderExpenses();
      renderBalances();
    } else {
      $('#setup-section').classList.remove('hidden');
      $('#event-section').classList.add('hidden');
    }
  };

  const renderParticipants = () => {
    const list = $('#participants-list');
    list.innerHTML = '';
    state.participants.forEach((p, i) => {
      const li = document.createElement('li');
      li.textContent = p;
      const rm = document.createElement('button');
      rm.textContent = '✕';
      rm.title = 'Remove';
      rm.className = 'small danger';
      rm.addEventListener('click', () => {
        state.participants.splice(i, 1);
        // also remove from payer options
        renderPayerOptions();
        // recalc balances
        renderBalances();
        save();
        renderParticipants();
      });
      li.appendChild(rm);
      list.appendChild(li);
    });
    renderPayerOptions();
  };

  const renderPayerOptions = () => {
    const select = $('#expense-payer');
    const current = select.value;
    select.innerHTML = '';
    state.participants.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p;
      opt.textContent = p;
      select.appendChild(opt);
    });
    if (state.participants.includes(current)) select.value = current;
  };

  const renderExpenses = () => {
    const list = $('#expenses-list');
    list.innerHTML = '';
    state.expenses.forEach((e, i) => {
      const li = document.createElement('li');
      li.textContent = `${e.desc}: $${e.amount.toFixed(2)} (paid by ${e.payer})`;
      const rm = document.createElement('button');
      rm.textContent = '✕';
      rm.title = 'Remove';
      rm.className = 'small danger';
      rm.addEventListener('click', () => {
        state.expenses.splice(i, 1);
        save();
        renderExpenses();
        renderBalances();
      });
      li.appendChild(rm);
      list.appendChild(li);
    });
  };

  const renderBalances = () => {
    const balances = computeBalances();
    const list = $('#balances-list');
    list.innerHTML = '';
    Object.entries(balances).forEach(([person, amount]) => {
      const li = document.createElement('li');
      const sign = amount > 0 ? '+' : '';
      li.textContent = `${person}: $${sign}${amount.toFixed(2)}`;
      list.appendChild(li);
    });
  };

  const computeBalances = () => {
    const totals = {};
    state.participants.forEach(p => (totals[p] = 0));
    let grand = 0;
    state.expenses.forEach(e => {
      grand += e.amount;
      totals[e.payer] += e.amount;
    });
    const share = grand / state.participants.length || 0;
    const balances = {};
    state.participants.forEach(p => {
      balances[p] = totals[p] - share;
    });
    return balances;
  };

  // ---------- Event Handlers ----------
  $('#event-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = $('#event-title').value.trim();
    const date = $('#event-date').value;
    if (!title || !date) return;
    state.event = { title, date };
    state.participants = [];
    state.expenses = [];
    save();
    render();
  });

  $('#participant-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#participant-name').value.trim();
    if (name && !state.participants.includes(name)) {
      state.participants.push(name);
      $('#participant-name').value = '';
      save();
      renderParticipants();
      renderBalances();
    }
  });

  $('#expense-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = $('#expense-desc').value.trim();
    const amount = parseFloat($('#expense-amount').value);
    const payer = $('#expense-payer').value;
    if (!desc || isNaN(amount) || !payer) return;
    state.expenses.push({ desc, amount, payer });
    $('#expense-desc').value = '';
    $('#expense-amount').value = '';
    save();
    renderExpenses();
    renderBalances();
  });

  $('#reset-btn').addEventListener('click', () => {
    if (confirm('Delete all data? This cannot be undone.')) {
      localStorage.removeItem(STORAGE_KEY);
      state.event = null;
      state.participants = [];
      state.expenses = [];
      render();
    }
  });

  // Export / Import
  $('#export-btn').addEventListener('click', () => {
    const dataStr = JSON.stringify(state, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.event?.title || 'event'}-data.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  $('#import-btn').addEventListener('click', () => {
    $('#file-input').click();
  });

  $('#file-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (imported.event && imported.participants && imported.expenses) {
          state.event = imported.event;
          state.participants = imported.participants;
          state.expenses = imported.expenses;
          save();
          render();
        } else {
          alert('Invalid file format');
        }
      } catch (err) {
        alert('Error reading file');
      }
    };
    reader.readAsText(file);
    // reset input for future imports
    e.target.value = '';
  });

  // ---------- Init ----------
  load();
  render();
})();