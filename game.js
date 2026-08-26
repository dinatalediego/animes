(() => {
  const universes = globalThis.ANIME_GAME;
  if (!Array.isArray(universes) || universes.length === 0) return;

  const storageKey = "archivo-imposible:cristian-game:v1";
  const state = {
    universe: null,
    node: "start",
    score: 0,
    history: [],
    pendingNext: null,
    results: loadResults(),
  };

  const elements = {
    app: document.querySelector("[data-game-app]"),
    loading: document.querySelector("[data-auth-loading]"),
    logout: document.querySelector("[data-logout]"),
    playerName: document.querySelector("[data-player-name]"),
    selectSection: document.querySelector("[data-select-section]"),
    universeGrid: document.querySelector("[data-universe-grid]"),
    completionSummary: document.querySelector("[data-completion-summary]"),
    decisionRoom: document.querySelector("[data-decision-room]"),
    seriesSeal: document.querySelector("[data-series-seal]"),
    seriesName: document.querySelector("[data-series-name]"),
    pathList: document.querySelector("[data-path-list]"),
    changeUniverse: document.querySelector("[data-change-universe]"),
    nodeKind: document.querySelector("[data-node-kind]"),
    nodeTitle: document.querySelector("[data-node-title]"),
    nodeBody: document.querySelector("[data-node-body]"),
    choiceList: document.querySelector("[data-choice-list]"),
    feedback: document.querySelector("[data-choice-feedback]"),
    feedbackTag: document.querySelector("[data-feedback-tag]"),
    feedbackText: document.querySelector("[data-feedback-text]"),
    continueButton: document.querySelector("[data-continue]"),
    score: document.querySelector("[data-score]"),
    decisionCount: document.querySelector("[data-decision-count]"),
    routeName: document.querySelector("[data-route-name]"),
    resultRoom: document.querySelector("[data-result-room]"),
    resultSeal: document.querySelector("[data-result-seal]"),
    resultTitle: document.querySelector("[data-result-title]"),
    resultVerdict: document.querySelector("[data-result-verdict]"),
    resultScore: document.querySelector("[data-result-score]"),
    resultPath: document.querySelector("[data-result-path]"),
    replay: document.querySelector("[data-replay]"),
    nextUniverse: document.querySelector("[data-next-universe]"),
    scoreGrid: document.querySelector("[data-score-grid]"),
    themeMeta: document.querySelector('meta[name="theme-color"]'),
  };

  function loadResults() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return {};
    }
  }

  function saveResults() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state.results));
    } catch {
      // Playing remains possible when browser storage is unavailable.
    }
  }

  async function verifySession() {
    try {
      const response = await fetch("/api/session", { credentials: "same-origin" });
      if (!response.ok) throw new Error("unauthorized");
      const session = await response.json();
      elements.playerName.textContent = session.name + " · Invitado 01";
      elements.loading.hidden = true;
      elements.app.hidden = false;
      renderUniverseGrid();
      renderScoreboard();
    } catch {
      window.location.replace("/login");
    }
  }

  function setTheme(universe) {
    document.body.dataset.universe = universe.id;
    document.documentElement.style.setProperty("--accent", universe.accent);
    document.documentElement.style.setProperty("--accent-soft", universe.soft);
    elements.themeMeta?.setAttribute("content", universe.accent);
  }

  function renderUniverseGrid() {
    const completed = universes.filter((universe) => state.results[universe.id]).length;
    elements.completionSummary.textContent = completed + " de " + universes.length + " expedientes resueltos";
    elements.universeGrid.innerHTML = universes
      .map((universe, index) => {
        const result = state.results[universe.id];
        return '<button type="button" class="universe-card' + (result ? " is-complete" : "") +
          '" data-universe-index="' + index + '" style="--card-accent: ' + universe.accent + '">' +
          '<span class="card-code">0' + (index + 1) + " · " + universe.seal + "</span>" +
          "<small>" + (result ? "Mejor resultado · " + result.score + "/6" : "Expediente sin resolver") + "</small>" +
          "<strong>" + universe.name + "</strong>" +
          "<p>" + universe.intro + "</p>" +
          '<span class="card-action">' + (result ? "Volver a entrar" : "Abrir el misterio") + " ↗</span></button>";
      })
      .join("");

    elements.universeGrid.querySelectorAll("[data-universe-index]").forEach((button) => {
      button.addEventListener("click", () => startUniverse(Number(button.dataset.universeIndex)));
    });
  }

  function startUniverse(index) {
    state.universe = index;
    state.node = "start";
    state.score = 0;
    state.history = [];
    state.pendingNext = null;
    const universe = universes[index];
    setTheme(universe);
    elements.selectSection.hidden = true;
    elements.resultRoom.hidden = true;
    elements.decisionRoom.hidden = false;
    elements.seriesSeal.textContent = universe.seal;
    elements.seriesName.textContent = universe.name;
    renderNode();
    elements.decisionRoom.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  }

  function renderNode() {
    const universe = universes[state.universe];
    const node = universe.nodes[state.node];
    elements.nodeKind.textContent = node.kind;
    elements.nodeTitle.textContent = node.title;
    elements.nodeBody.textContent = node.body;
    elements.feedback.hidden = true;
    elements.choiceList.hidden = false;
    elements.choiceList.innerHTML = node.options
      .map((option, index) =>
        '<button type="button" data-choice-index="' + index + '"><span>0' + (index + 1) +
        "</span><strong>" + option.label + "</strong></button>",
      )
      .join("");

    elements.choiceList.querySelectorAll("[data-choice-index]").forEach((button) => {
      button.addEventListener("click", () => chooseOption(Number(button.dataset.choiceIndex)));
    });
    renderCaseMeter();
  }

  function chooseOption(index) {
    const universe = universes[state.universe];
    const node = universe.nodes[state.node];
    const option = node.options[index];
    state.score += option.score;
    state.history.push({ node: state.node, kind: node.kind, tag: option.tag });
    state.pendingNext = option.next;
    elements.choiceList.hidden = true;
    elements.feedback.hidden = false;
    elements.feedbackTag.textContent = option.tag;
    elements.feedbackText.textContent = option.reaction;
    renderCaseMeter();
  }

  function continueJourney() {
    if (state.pendingNext === "result") {
      renderResult();
      return;
    }
    state.node = state.pendingNext;
    state.pendingNext = null;
    renderNode();
  }

  function renderCaseMeter() {
    elements.score.textContent = String(state.score).padStart(2, "0");
    elements.decisionCount.textContent = state.history.length;
    elements.routeName.textContent = state.history.at(-1)?.tag || "Sin iniciar";
    elements.pathList.innerHTML = [{ kind: "Entrada", tag: universes[state.universe].name }, ...state.history]
      .map((step, index) =>
        '<li class="' + (index === state.history.length ? "is-current" : "is-done") + '"><span>0' +
        (index + 1) + "</span><div><small>" + step.kind + "</small><strong>" + step.tag + "</strong></div></li>",
      )
      .join("");
  }

  function rankFor(universe, score) {
    return [...universe.ranks].reverse().find((rank) => score >= rank.min);
  }

  function renderResult() {
    const universe = universes[state.universe];
    const rank = rankFor(universe, state.score);
    const previous = state.results[universe.id];
    if (!previous || state.score >= previous.score) {
      state.results[universe.id] = {
        score: state.score,
        title: rank.title,
        path: state.history.map((step) => step.tag),
        completedAt: new Date().toISOString(),
      };
      saveResults();
    }

    elements.decisionRoom.hidden = true;
    elements.resultRoom.hidden = false;
    elements.resultSeal.textContent = universe.seal;
    elements.resultTitle.textContent = rank.title;
    elements.resultVerdict.textContent = rank.verdict;
    elements.resultScore.textContent = state.score;
    elements.resultPath.textContent = "Ruta observada: " + state.history.map((step) => step.tag).join(" → ") + ".";
    renderUniverseGrid();
    renderScoreboard();
    elements.resultRoom.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  }

  function renderScoreboard() {
    elements.scoreGrid.innerHTML = universes
      .map((universe) => {
        const result = state.results[universe.id];
        return '<article style="--card-accent: ' + universe.accent + '"><span>' + universe.seal +
          "</span><small>" + universe.name + "</small><strong>" + (result ? result.title : "Pendiente") +
          "</strong><p>" + (result ? result.score + "/6 · " + result.path.join(" → ") : "Aún no hay evidencia.") +
          "</p></article>";
      })
      .join("");
  }

  function returnToSelection() {
    elements.decisionRoom.hidden = true;
    elements.resultRoom.hidden = true;
    elements.selectSection.hidden = false;
    document.body.removeAttribute("data-universe");
    renderUniverseGrid();
    elements.selectSection.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  }

  function nextUniverse() {
    startUniverse((state.universe + 1) % universes.length);
  }

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  elements.continueButton.addEventListener("click", continueJourney);
  elements.changeUniverse.addEventListener("click", returnToSelection);
  elements.replay.addEventListener("click", () => startUniverse(state.universe));
  elements.nextUniverse.addEventListener("click", nextUniverse);
  elements.logout.addEventListener("click", async () => {
    await fetch("/api/logout", { method: "POST", credentials: "same-origin" });
    window.location.replace("/login");
  });

  verifySession();
})();

