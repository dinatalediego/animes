(() => {
  const archive = globalThis.ANIME_ARCHIVE;
  if (!Array.isArray(archive) || archive.length === 0) return;

  const storageKey = "archivo-imposible:momentos-esenciales:v1";
  const state = { universe: 0, moment: 0, selections: loadSelections() };
  const elements = {
    header: document.querySelector("[data-header]"),
    tabs: document.querySelector("[data-universe-tabs]"),
    exhibition: document.querySelector("[data-exhibition]"),
    roomNumber: document.querySelector("[data-room-number]"),
    roomJapanese: document.querySelector("[data-room-japanese]"),
    roomSignature: document.querySelector("[data-room-signature]"),
    roomAtmosphere: document.querySelector("[data-room-atmosphere]"),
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
    saveMemory: document.querySelector("[data-save-memory]"),
    decisionStatus: document.querySelector("[data-decision-status]"),
    personalSummary: document.querySelector("[data-personal-summary]"),
    personalGrid: document.querySelector("[data-personal-grid]"),
    themeMeta: document.querySelector('meta[name="theme-color"]'),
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
            data-universe="${universe.id}"
            style="--tab-accent: ${universe.accent}"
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
    document.documentElement.style.setProperty("--room-bg", universe.palette.room);
    document.documentElement.style.setProperty("--room-surface", universe.palette.surface);
    document.documentElement.style.setProperty("--room-paper", universe.palette.paper);
    document.documentElement.style.setProperty("--room-muted", universe.palette.muted);
    document.documentElement.style.setProperty("--room-line", universe.palette.line);
    document.body.dataset.universe = universe.id;
    elements.themeMeta?.setAttribute("content", universe.palette.themeColor);
    elements.exhibition.id = "memory-panel";
    elements.exhibition.setAttribute("aria-labelledby", `tab-${universe.id}`);
    elements.exhibition.dataset.universe = universe.id;
    elements.roomNumber.textContent = universe.room;
    elements.roomJapanese.textContent = universe.japanese;
    elements.roomSignature.textContent = universe.signature;
    elements.roomAtmosphere.textContent = universe.atmosphere;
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
    renderDecision();
  }

  function loadSelections() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return {};
    }
  }

  function persistSelections() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state.selections));
    } catch {
      // The experience remains functional when storage is unavailable.
    }
  }

  function renderDecision() {
    const universe = archive[state.universe];
    const selectedIndex = state.selections[universe.id];
    const hasSelection = Number.isInteger(selectedIndex) && universe.moments[selectedIndex];
    const isCurrent = hasSelection && selectedIndex === state.moment;

    elements.saveMemory.setAttribute("aria-pressed", String(Boolean(isCurrent)));
    elements.saveMemory.textContent = isCurrent
      ? "Este es mi momento esencial"
      : hasSelection
        ? "Cambiar mi elección por este momento"
        : "Elegir como mi momento esencial";

    elements.decisionStatus.textContent = hasSelection
      ? `Tu elección en ${universe.name}: ${universe.moments[selectedIndex].title}.${isCurrent ? " Ya aparece en tu archivo personal." : " Puedes reemplazarla con el recuerdo actual."}`
      : `Todavía no has elegido un recuerdo esencial en ${universe.name}.`;
  }

  function saveCurrentMemory() {
    const universe = archive[state.universe];
    state.selections[universe.id] = state.moment;
    persistSelections();
    renderDecision();
    renderPersonalArchive();
  }

  function renderPersonalArchive() {
    const selectedUniverses = archive.filter((universe) =>
      Number.isInteger(state.selections[universe.id]) && universe.moments[state.selections[universe.id]],
    );

    elements.personalSummary.textContent = selectedUniverses.length === 0
      ? "0 de 5 salas definidas. Empieza por el universo cuya historia todavía te acompaña."
      : selectedUniverses.length === archive.length
        ? "5 de 5 salas definidas. Tu museo ya tiene una lectura personal completa."
        : `${selectedUniverses.length} de 5 salas definidas. Tu archivo ya conserva ${selectedUniverses.map((universe) => universe.name).join(", ")}.`;

    elements.personalGrid.innerHTML = archive
      .map((universe, universeIndex) => {
        const selectedIndex = state.selections[universe.id];
        const moment = Number.isInteger(selectedIndex) ? universe.moments[selectedIndex] : null;

        return `
          <article
            class="personal-card${moment ? " is-defined" : " is-empty"}"
            data-card-universe="${universe.id}"
            style="--card-accent: ${universe.accent}"
          >
            <span class="personal-code">${pad(universeIndex)} · ${universe.signature}</span>
            <small>${universe.name}</small>
            <strong>${moment ? moment.title : "Elección pendiente"}</strong>
            <p>${moment ? moment.legacy : "Recorre la sala y decide qué recuerdo merece permanecer."}</p>
            <button
              type="button"
              data-personal-universe="${universeIndex}"
              data-personal-moment="${moment ? selectedIndex : 0}"
            >${moment ? "Volver a mi elección" : "Elegir en esta sala"}<span aria-hidden="true">↗</span></button>
          </article>
        `;
      })
      .join("");

    elements.personalGrid.querySelectorAll("[data-personal-universe]").forEach((button) => {
      button.addEventListener("click", () => {
        state.universe = Number(button.dataset.personalUniverse);
        state.moment = Number(button.dataset.personalMoment);
        renderTabs();
        renderExhibition();
        document.querySelector("#museo").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
      });
    });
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
              data-card-universe="${universe.id}"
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
  elements.saveMemory.addEventListener("click", saveCurrentMemory);

  window.addEventListener(
    "scroll",
    () => elements.header.classList.toggle("is-scrolled", window.scrollY > 24),
    { passive: true },
  );

  renderTabs();
  renderExhibition();
  renderMemoryGrid();
  renderPersonalArchive();
})();
