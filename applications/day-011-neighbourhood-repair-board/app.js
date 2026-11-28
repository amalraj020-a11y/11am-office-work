(() => {
  "use strict";

  const STORE_KEY = "neighborhood-repair-board-v1";
  const blankState = () => ({ requests: [], helpers: [] });
  const byId = (id) => document.getElementById(id);
  const notice = byId("notice");
  let state = loadState();
  let noticeTimer;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (!saved || !Array.isArray(saved.requests) || !Array.isArray(saved.helpers)) return blankState();
      return saved;
    } catch {
      return blankState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      return true;
    } catch {
      showNotice("This browser could not save the board. Export a backup before leaving.", true);
      return false;
    }
  }

  function showNotice(message, isError = false) {
    notice.textContent = message;
    notice.classList.toggle("error", isError);
    window.clearTimeout(noticeTimer);
    noticeTimer = window.setTimeout(() => { notice.textContent = ""; }, 4500);
  }

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderRequests() {
    const host = byId("request-list");
    host.replaceChildren();
    const openCount = state.requests.filter((request) => !request.resolved).length;
    byId("request-count").textContent = `${openCount} open`;
    const requests = [...state.requests].sort((a, b) => Number(a.resolved) - Number(b.resolved) || b.createdAt - a.createdAt);
    if (requests.length === 0) {
      host.append(makeElement("p", "empty-state", "No requests yet. Add the first small repair to the board."));
      return;
    }
    for (const request of requests) {
      const card = makeElement("article", `request-card${request.resolved ? " resolved" : ""}`);
      const top = makeElement("div", "request-top");
      const title = makeElement("h3", "", request.title);
      const tag = makeElement("span", "tag", request.category);
      top.append(title, tag);
      card.append(top);
      card.append(makeElement("p", "request-meta", `${request.location} · ${new Date(request.createdAt).toLocaleDateString()}`));
      if (request.details) card.append(makeElement("p", "request-details", request.details));
      const actions = makeElement("div", "card-actions");
      const toggle = makeElement("button", "small-button", request.resolved ? "Reopen request" : "Mark resolved");
      toggle.type = "button";
      toggle.addEventListener("click", () => {
        request.resolved = !request.resolved;
        saveState();
        renderRequests();
      });
      const remove = makeElement("button", "small-button danger", "Remove");
      remove.type = "button";
      remove.addEventListener("click", () => {
        state.requests = state.requests.filter((item) => item.id !== request.id);
        saveState();
        renderRequests();
        showNotice("Request removed from this device.");
      });
      actions.append(toggle, remove);
      card.append(actions);
      if (request.resolved) {
        const ratingRow = makeElement("label", "rating", "Rate the experience");
        const rating = document.createElement("select");
        rating.setAttribute("aria-label", `Rating for ${request.title}`);
        for (const [value, label] of [["", "Choose"], ["5", "5 · Great"], ["4", "4 · Good"], ["3", "3 · Okay"], ["2", "2 · Poor"], ["1", "1 · Bad"]]) {
          const option = document.createElement("option");
          option.value = value;
          option.textContent = label;
          rating.append(option);
        }
        rating.value = request.rating ? String(request.rating) : "";
        rating.addEventListener("change", () => {
          request.rating = rating.value ? Number(rating.value) : null;
          saveState();
          showNotice("Rating saved on this device.");
        });
        ratingRow.append(rating);
        card.append(ratingRow);
      }
      host.append(card);
    }
  }

  function renderHelpers() {
    const host = byId("helper-list");
    host.replaceChildren();
    const skill = byId("skill-filter").value.trim().toLowerCase();
    const maxDistance = Number(byId("distance-filter").value);
    const helpers = state.helpers.filter((helper) => helper.distanceKm <= maxDistance && (!skill || helper.skills.some((item) => item.toLowerCase().includes(skill))));
    if (helpers.length === 0) {
      host.append(makeElement("p", "empty-state", state.helpers.length ? "No listings match those filters." : "No helpers listed yet. Add a skill listing to see how the board works."));
      return;
    }
    for (const helper of [...helpers].sort((a, b) => a.distanceKm - b.distanceKm)) {
      const card = makeElement("article", "helper-card");
      const top = makeElement("div", "helper-top");
      top.append(makeElement("h3", "", helper.name), makeElement("span", "tag", `${helper.distanceKm} km`));
      card.append(top, makeElement("p", "helper-meta", helper.location));
      const skills = makeElement("div", "helper-skills");
      helper.skills.forEach((item) => skills.append(makeElement("span", "", item)));
      card.append(skills);
      const remove = makeElement("button", "small-button danger", "Remove listing");
      remove.type = "button";
      remove.addEventListener("click", () => {
        state.helpers = state.helpers.filter((item) => item.id !== helper.id);
        saveState();
        renderHelpers();
        showNotice("Helper listing removed from this device.");
      });
      const actions = makeElement("div", "card-actions");
      actions.append(remove);
      card.append(actions);
      host.append(card);
    }
  }

  byId("request-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    state.requests.push({
      id: crypto.randomUUID(),
      title: String(values.get("title")).trim(),
      category: String(values.get("category")),
      location: String(values.get("location")).trim(),
      details: String(values.get("details")).trim(),
      resolved: false,
      rating: null,
      createdAt: Date.now(),
    });
    if (saveState()) {
      form.reset();
      renderRequests();
      showNotice("Request added to your local board.");
    }
  });

  byId("helper-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = byId("helper-name").value.trim();
    const skills = byId("helper-skills").value.split(",").map((item) => item.trim()).filter(Boolean);
    const distanceKm = Number(byId("helper-distance").value);
    const location = byId("helper-location").value.trim();
    if (!name || !skills.length || !location || !Number.isFinite(distanceKm) || distanceKm < 0) return;
    state.helpers.push({ id: crypto.randomUUID(), name, skills, distanceKm, location });
    if (saveState()) {
      event.currentTarget.reset();
      byId("helper-distance").value = "2";
      renderHelpers();
      showNotice("Helper listing added. Distance is self-reported.");
    }
  });

  byId("skill-filter").addEventListener("input", renderHelpers);
  byId("distance-filter").addEventListener("change", renderHelpers);
  byId("export-button").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), ...state }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `neighborhood-repair-board-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showNotice("Backup exported. Keep the file somewhere private.");
  });
  byId("import-file").addEventListener("change", async (event) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    try {
      const imported = JSON.parse(await file.text());
      if (!imported || !Array.isArray(imported.requests) || !Array.isArray(imported.helpers)) throw new Error("The selected file is not a Repair Board backup.");
      const validRequests = imported.requests.every((item) => item && typeof item.title === "string" && typeof item.category === "string" && typeof item.location === "string");
      const validHelpers = imported.helpers.every((item) => item && typeof item.name === "string" && Array.isArray(item.skills) && Number.isFinite(Number(item.distanceKm)));
      if (!validRequests || !validHelpers) throw new Error("The backup structure is incomplete.");
      state = { requests: imported.requests, helpers: imported.helpers };
      if (saveState()) {
        renderRequests();
        renderHelpers();
        showNotice("Backup imported to this device.");
      }
    } catch (error) {
      showNotice(error instanceof Error ? error.message : "Could not import that file.", true);
    } finally {
      event.currentTarget.value = "";
    }
  });

  renderRequests();
  renderHelpers();
})();
