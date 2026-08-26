(() => {
  const archive = globalThis.ANIME_ARCHIVE;
  if (!Array.isArray(archive) || archive.length === 0) return;

  const state = { universe: 0, moment: 0 };
  const elements = {
    header: document.querySelector("[data-header]"),
    tabs: document.querySelector("[data-universe-tabs]"),
    exhibition: document.querySelector("[data-exhibition]"),
    roomNumber: document.querySelector("[data-room-number]"),
    roomJapanese: document.querySelector("[data-room-japanese]"),
    roomSeal: document.querySelector("[data-room-seal]"),
    memoryCount: document.querySelector("[data-memory-count]"),
    memoryAct: document.querySelector("[data-memory-act]"),
    memoryTitle: document.querySelector("[data-memory-title]"),
    memoryScene: document.querySelector("[data-memory-scene]"),
    memoryArc: document.querySelector("[data-memory-arc]"),
    memoryMeaning: document.querySelector("[data-memory-meaning]"),
    memoryLegacy: document.querySelector("[data-memory-legacy]"),
    memoryPulse: document.querySelector("[data-memory-pulse]"),
    momentList: document.querySelector("[data-moment-list]"),
    memoryGrid: document.querySelector("[data-memory-grid]"),
    previous: document.querySelector("[data-prev]"),
    next: document.querySelector("[data-next]"),
  };

  const pad = (number) => String(number + 1).padStart(2, "0");

  function renderTabs() {
    elements.tabs.innerHTML = archive
      .map(
        (universe, index) => `
          <button
            class="universe-tab"
            type="button"
            role="tab"
            id="tab-${universe.id}"
            aria-controls="memory-panel"
            aria-selected="${index === state.universe}"
            tabindex="${index === state.universe ? "0" : "-1"}"
            data-universe-index="${index}"
          >
            <span>${pad(index)}</span>
            <strong>${universe.name}</strong>
            <small>${universe.theme}</small>
          </button>
        `,
      )
      .join("");

    elements.tabs.querySelectorAll("[data-universe-index]").forEach((button) => {
      button.addEventListener("click", () => selectUniverse(Number(button.dataset.universeIndex)));
      button.addEventListener("keydown", handleTabKeys);
    });
  }

  function handleTabKeys(event) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let target = state.universe;
    if (event.key === "ArrowLeft") target = (state.universe - 1 + archive.length) % archive.length;
    if (event.key === "ArrowRight") target = (state.universe + 1) % archive.length;
    if (event.key === "Home") target = 0;
    if (event.key === "End") target = archive.length - 1;
    selectUniverse(target, true);
  }

  function renderMomentList() {
    const universe = archive[state.universe];
    elements.momentList.innerHTML = universe.moments
      .map(
        (moment, index) => `
          <button
            type="button"
            role="tab"
            aria-selected="${index === state.moment}"
            class="moment-button"
            data-moment-index="${index}"
          >
            <span>${pad(index)}</span>
            <strong>${moment.title}</strong>
          </button>
        `,
      )
      .join("");

    elements.momentList.querySelectorAll("[data-moment-index]").forEach((button) => {
      button.addEventListener("click", () => {
        state.moment = Number(button.dataset.momentIndex);
        renderExhibition();
      });
    });
  }

  function renderExhibition() {
    const universe = archive[state.universe];
    const moment = universe.moments[state.moment];

    document.documentElement.style.setProperty("--accent", universe.accent);
    document.documentElement.style.setProperty("--accent-soft", universe.accentSoft);
    elements.exhibition.id = "memory-panel";
    elements.exhibition.setAttribute("aria-labelledby", `tab-${universe.id}`);
    elements.exhibition.dataset.universe = universe.id;
    elements.roomNumber.textContent = universe.room;
    elements.roomJapanese.textContent = universe.japanese;
    elements.roomSeal.textContent = universe.seal;
    elements.memoryCount.textContent = `${pad(state.moment)} / ${String(universe.moments.length).padStart(2, "0")}`;
    elements.memoryAct.textContent = moment.act;
    elements.memoryTitle.textContent = moment.title;
    elements.memoryScene.textContent = moment.scene;
    elements.memoryArc.textContent = moment.arc;
    elements.memoryMeaning.textContent = moment.meaning;
    elements.memoryLegacy.textContent = moment.legacy;
    elements.memoryPulse.innerHTML = moment.pulse.map((word) => `<span>${word}</span>`).join("");

    renderMomentList();
  }

  function selectUniverse(index, focus = false) {
    state.universe = index;
    state.moment = 0;
    renderTabs();
    renderExhibition();
    if (focus) elements.tabs.querySelector(`[data-universe-index="${index}"]`)?.focus();
  }

  function moveMoment(direction) {
    const total = archive[state.universe].moments.length;
    state.moment = (state.moment + direction + total) % total;
    renderExhibition();
  }

  function renderMemoryGrid() {
    elements.memoryGrid.innerHTML = archive
      .flatMap((universe, universeIndex) =>
        universe.moments.map(
          (moment, momentIndex) => `
            <button
              class="index-card"
              type="button"
              data-jump-universe="${universeIndex}"
              data-jump-moment="${momentIndex}"
              style="--card-accent: ${universe.accent}"
            >
              <span class="index-code">${pad(universeIndex)}.${pad(momentIndex)}</span>
              <small>${universe.name}</small>
              <strong>${moment.title}</strong>
              <span class="index-arrow" aria-hidden="true">↗</span>
            </button>
          `,
        ),
      )
      .join("");

    elements.memoryGrid.querySelectorAll("[data-jump-universe]").forEach((card) => {
      card.addEventListener("click", () => {
        state.universe = Number(card.dataset.jumpUniverse);
        state.moment = Number(card.dataset.jumpMoment);
        renderTabs();
        renderExhibition();
        document.querySelector("#museo").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
      });
    });
  }

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  elements.previous.addEventListener("click", () => moveMoment(-1));
  elements.next.addEventListener("click", () => moveMoment(1));

  window.addEventListener(
    "scroll",
    () => elements.header.classList.toggle("is-scrolled", window.scrollY > 24),
    { passive: true },
  );

  renderTabs();
  renderExhibition();
  renderMemoryGrid();
})();
