(() => {
  const form = document.getElementById('classForm');
  const messageEl = document.getElementById('formMessage');
  const classContainer = document.getElementById('classContainer');
  const emptyState = document.getElementById('emptyState');

  // Load existing classes from localStorage
  const loadClasses = () => {
    const data = localStorage.getItem('classes');
    return data ? JSON.parse(data) : [];
  };

  const saveClasses = (classes) => {
    localStorage.setItem('classes', JSON.stringify(classes));
  };

  const render = () => {
    const classes = loadClasses().sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
    classContainer.innerHTML = '';
    if (classes.length === 0) {
      emptyState.style.display = 'block';
      return;
    }
    emptyState.style.display = 'none';
    classes.forEach((cls, idx) => {
      const li = document.createElement('li');
      li.className = 'card';
      const reserved = cls.reservations?.includes(getUserId());
      li.innerHTML = `
        <h3>${cls.title}</h3>
        <p>${cls.description}</p>
        <p class="meta"><strong>Date:</strong> ${cls.date} <strong>Time:</strong> ${cls.time}</p>
        <p class="meta"><strong>Location:</strong> ${cls.location}</p>
        <p class="meta"><strong>Spots:</strong> ${cls.capacity - (cls.reservations?.length || 0)} / ${cls.capacity}</p>
        <button class="${reserved ? 'cancel' : 'reserve'}" data-index="${idx}">${reserved ? 'Cancel Reservation' : 'Reserve Seat'}</button>
      `;
      classContainer.appendChild(li);
    });
  };

  const getUserId = () => {
    // Simple persistent identifier per browser
    let id = localStorage.getItem('userId');
    if (!id) {
      id = 'u_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('userId', id);
    }
    return id;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = form.title.value.trim();
    const description = form.description.value.trim();
    const date = form.date.value;
    const time = form.time.value;
    const location = form.location.value.trim();
    const capacity = parseInt(form.capacity.value, 10);
    if (!title || !description || !date || !time || !location || isNaN(capacity) || capacity < 1) {
      messageEl.textContent = 'Please fill all fields correctly.';
      messageEl.className = 'message error';
      return;
    }
    const newClass = {
      title,
      description,
      date,
      time,
      location,
      capacity,
      datetime: `${date}T${time}`,
      reservations: []
    };
    const classes = loadClasses();
    classes.push(newClass);
    saveClasses(classes);
    form.reset();
    messageEl.textContent = 'Class created successfully!';
    messageEl.className = 'message success';
    render();
  });

  classContainer.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    const idx = e.target.getAttribute('data-index');
    const classes = loadClasses();
    const cls = classes[idx];
    const userId = getUserId();
    const already = cls.reservations.includes(userId);
    if (already) {
      // cancel
      cls.reservations = cls.reservations.filter(id => id !== userId);
    } else {
      if (cls.reservations.length >= cls.capacity) {
        alert('No spots left for this class.');
        return;
      }
      cls.reservations.push(userId);
    }
    saveClasses(classes);
    render();
  });

  // Initial render
  render();
})();