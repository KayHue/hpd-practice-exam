const state = {
  activeSection: "overview",
  drillFilter: "all",
  drillAnswers: {}, // { [id]: { choice: string, checked: boolean } }
  searchQuery: "",
  animScenarioIdx: 0,
  animStepIdx: 0,
  animTimer: null
};

const sidebar = document.getElementById("sidebar");
const menuToggleBtn = document.getElementById("menuToggleBtn");
const navItems = document.querySelectorAll(".nav-item");
const sectionContainer = document.getElementById("sectionContainer");
const globalSearch = document.getElementById("globalSearch");
const searchResultsBanner = document.getElementById("searchResultsBanner");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function setActiveSection(secKey) {
  state.activeSection = secKey;
  navItems.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === secKey);
  });
  sidebar.classList.remove("open");
  renderSection();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navItems.forEach((btn) => {
  btn.addEventListener("click", () => setActiveSection(btn.dataset.section));
});

menuToggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

function renderSection() {
  if (state.animTimer) {
    clearInterval(state.animTimer);
    state.animTimer = null;
  }
  if (state.activeSection === "animated") {
    renderAnimatedSection();
    return;
  }
  if (state.activeSection === "practice") {
    renderPracticeSection();
    return;
  }

  const sec = SECTIONS[state.activeSection];
  if (!sec) return;

  sectionContainer.innerHTML = `
    <div class="section-hero">
      <h2>${sec.heroTitle}</h2>
      <p>${sec.heroDesc}</p>
    </div>
    ${sec.html}
  `;
}

function renderAnimatedSection() {
  const scList = typeof ANIMATED_SCENARIOS !== "undefined" ? ANIMATED_SCENARIOS : [];
  const sc = scList[state.animScenarioIdx] || scList[0];
  if (!sc) return;
  if (state.animStepIdx >= sc.steps.length) state.animStepIdx = 0;
  const step = sc.steps[state.animStepIdx];

  const scenarioOpts = scList
    .map((s, i) => `<option value="${i}" ${i === state.animScenarioIdx ? "selected" : ""}>${escapeHtml(s.title)}</option>`)
    .join("");

  const pillsHtml = sc.steps
    .map((st, i) => `<button type="button" class="step-pill ${i === state.animStepIdx ? "active" : ""}" data-step="${i}">Step ${i + 1}: ${escapeHtml(st.counterLabel)}</button>`)
    .join("");

  const detailsHtml = step.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("");

  // SVG coordinates for the 4 desks: 115, 295, 465, 645
  const px = step.patientX;

  sectionContainer.innerHTML = `
    <div class="section-hero">
      <h2>7. Animated End-to-End Scenarios (Stick-Figure Counter Walkthrough)</h2>
      <p>Watch the client walk up to each counter from Queuing &rarr; Encoding &rarr; Cashiering &rarr; Releasing so you can process the entire flow visually.</p>
    </div>

    <div class="card">
      <div class="practice-toolbar">
        <div class="field" style="flex:1; min-width:260px;">
          <label for="animScenarioSelect">Choose End-to-End Scenario (${scList.length} Scenarios)</label>
          <select id="animScenarioSelect">${scenarioOpts}</select>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:end;">
          <button type="button" id="animPrevBtn" class="btn btn-secondary">&larr; Prev</button>
          <button type="button" id="animNextBtn" class="btn btn-primary">Next Step &rarr;</button>
          <button type="button" id="animPlayBtn" class="btn btn-secondary">${state.animTimer ? "Pause" : "Auto-Play"}</button>
        </div>
      </div>

      <p style="margin:6px 0 8px;"><strong>Scenario:</strong> ${escapeHtml(sc.summary)}</p>

      <div class="anim-stage">
        <svg class="anim-svg" viewBox="0 0 780 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Floor line -->
          <line x1="10" y1="185" x2="770" y2="185" stroke="#9eb3ac" stroke-width="3" />

          <!-- 4 Station Desks & Staff Stick Figures -->
          ${[
            { x: 145, label: "1. QUEUING" },
            { x: 325, label: "2. ENCODING" },
            { x: 495, label: "3. CASHIER" },
            { x: 675, label: "4. RELEASING" }
          ]
            .map((d, idx) => {
              const isActive = Math.abs(px - (d.x - 30)) < 60 || (sc.steps.length === 3 && idx === 3 && px > 550);
              return `
                <g>
                  <!-- Staff stick figure behind counter -->
                  <circle cx="${d.x}" cy="112" r="10" fill="#e7f4ef" stroke="#0b6e4f" stroke-width="2.5" />
                  <line x1="${d.x}" y1="122" x2="${d.x}" y2="152" stroke="#0b6e4f" stroke-width="2.5" />
                  <line x1="${d.x}" y1="132" x2="${d.x - 14}" y2="144" stroke="#0b6e4f" stroke-width="2.5" />
                  <line x1="${d.x}" y1="132" x2="${d.x + 14}" y2="144" stroke="#0b6e4f" stroke-width="2.5" />
                  <!-- Counter desk -->
                  <rect x="${d.x - 36}" y="146" width="72" height="39" rx="4" fill="${isActive ? "#0b6e4f" : "#6c847d"}" />
                  <text x="${d.x}" y="170" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">${d.label}</text>
                </g>
              `;
            })
            .join("")}

          <!-- Staff Speech Bubble -->
          <g transform="translate(${Math.min(Math.max(px - 20, 40), 470)}, 14)">
            <rect x="0" y="0" width="285" height="44" rx="8" fill="#e7f4ef" stroke="#0b6e4f" stroke-width="1.5" />
            <text x="10" y="16" font-size="10" font-weight="700" fill="#074e38">CCS STAFF:</text>
            <text x="10" y="31" font-size="10.5" fill="#182321">${escapeHtml(step.staffBubble.slice(0, 52))}${step.staffBubble.length > 52 ? "..." : ""}</text>
          </g>

          <!-- Walking Patient Stick Figure -->
          <g id="stickPatient" class="stick-patient anim-walk-bob" style="transform: translateX(${px}px);">
            <!-- Patient Speech Bubble -->
            <g transform="translate(-85, 62)">
              <rect x="0" y="0" width="175" height="34" rx="7" fill="#fff8e6" stroke="#d99b26" stroke-width="1.5" />
              <text x="8" y="14" font-size="9.5" font-weight="700" fill="#744c05">PATIENT:</text>
              <text x="8" y="26" font-size="9.5" fill="#182321">${escapeHtml(step.patientBubble.slice(0, 32))}${step.patientBubble.length > 32 ? "..." : ""}</text>
            </g>
            <!-- Head -->
            <circle cx="0" cy="116" r="11" fill="#fff" stroke="#182321" stroke-width="2.5" />
            <!-- Body -->
            <line x1="0" y1="127" x2="0" y2="158" stroke="#182321" stroke-width="2.5" />
            <!-- Arms -->
            <line x1="0" y1="136" x2="-13" y2="148" stroke="#182321" stroke-width="2.5" />
            <line x1="0" y1="136" x2="15" y2="144" stroke="#182321" stroke-width="2.5" />
            <!-- Legs -->
            <line x1="0" y1="158" x2="-10" y2="184" stroke="#182321" stroke-width="2.5" />
            <line x1="0" y1="158" x2="10" y2="184" stroke="#182321" stroke-width="2.5" />
            <text x="0" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="#182321">CLIENT</text>
          </g>
        </svg>
      </div>

      <div class="anim-controls">
        <div class="anim-step-pills">${pillsHtml}</div>
      </div>

      <div class="anim-detail-box">
        <h4>${escapeHtml(step.station)} — ${escapeHtml(step.actionTitle)}</h4>
        <p><strong>Patient says:</strong> <em>"${escapeHtml(step.patientBubble)}"</em></p>
        <p><strong>Staff responds:</strong> <em>"${escapeHtml(step.staffBubble)}"</em></p>
        <ul>${detailsHtml}</ul>
      </div>
    </div>
  `;

  document.getElementById("animScenarioSelect").addEventListener("change", (e) => {
    state.animScenarioIdx = Number(e.target.value);
    state.animStepIdx = 0;
    renderAnimatedSection();
  });

  document.getElementById("animPrevBtn").addEventListener("click", () => {
    state.animStepIdx = state.animStepIdx > 0 ? state.animStepIdx - 1 : sc.steps.length - 1;
    renderAnimatedSection();
  });

  document.getElementById("animNextBtn").addEventListener("click", () => {
    state.animStepIdx = (state.animStepIdx + 1) % sc.steps.length;
    renderAnimatedSection();
  });

  document.getElementById("animPlayBtn").addEventListener("click", () => {
    if (state.animTimer) {
      clearInterval(state.animTimer);
      state.animTimer = null;
      renderAnimatedSection();
      return;
    }
    state.animTimer = setInterval(() => {
      const curSc = ANIMATED_SCENARIOS[state.animScenarioIdx];
      state.animStepIdx = (state.animStepIdx + 1) % curSc.steps.length;
      renderAnimatedSection();
    }, 3500);
    renderAnimatedSection();
  });

  sectionContainer.querySelectorAll(".step-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.animStepIdx = Number(pill.dataset.step);
      renderAnimatedSection();
    });
  });
}

function renderPracticeSection() {
  const filtered =
    state.drillFilter === "all"
      ? DRILL_ITEMS
      : DRILL_ITEMS.filter((d) => d.category === state.drillFilter);

  let checkedCount = 0;
  let correctCount = 0;
  for (const item of filtered) {
    const ans = state.drillAnswers[item.id];
    if (ans && ans.checked) {
      checkedCount++;
      if (ans.choice === item.answer) correctCount++;
    }
  }

  const scoreText =
    checkedCount > 0
      ? `${correctCount} / ${checkedCount} (${Math.round((correctCount / checkedCount) * 100)}%)`
      : "—";

  let cardsHtml = "";
  filtered.forEach((item, idx) => {
    const ans = state.drillAnswers[item.id] || { choice: "", checked: false };
    const isCorrect = ans.checked && ans.choice === item.answer;
    const cardCls = ans.checked ? (isCorrect ? "ok" : "err") : "";

    const optsHtml = item.options
      .map(
        (opt) =>
          `<option value="${escapeHtml(opt)}" ${ans.choice === opt ? "selected" : ""}>${escapeHtml(opt)}</option>`
      )
      .join("");

    let fbHtml = "";
    if (ans.checked) {
      fbHtml = `
        <div class="callout ${isCorrect ? "ok" : "danger"}" style="margin-top:10px;">
          <strong>${isCorrect ? "Correct!" : "Incorrect."}</strong><br/>
          <strong>Answer:</strong> <code>${escapeHtml(item.answer)}</code><br/>
          <span>${escapeHtml(item.explanation)}</span>
        </div>
      `;
    }

    cardsHtml += `
      <div class="drill-card ${cardCls}">
        <div><span class="badge badge-green">Drill ${idx + 1} of ${filtered.length} &bull; ${escapeHtml(item.category.toUpperCase())}</span></div>
        <p style="font-weight:600; margin:8px 0 4px;">${escapeHtml(item.prompt)}</p>
        <div class="drill-row">
          <div class="field">
            <label for="drill-${item.id}">Select Answer</label>
            <select id="drill-${item.id}" data-id="${item.id}">
              <option value="">-- Choose best answer --</option>
              ${optsHtml}
            </select>
          </div>
          <button type="button" class="btn btn-primary drill-check-btn" data-id="${item.id}">Check</button>
        </div>
        ${fbHtml}
      </div>
    `;
  });

  sectionContainer.innerHTML = `
    <div class="section-hero">
      <h2>8. Interactive Practice &amp; Scenario Drills</h2>
      <p>Test your mastery of Queuing, Websites &amp; Portals, Web LIS Encoding, Cashiering (BNC), and Releasing.</p>
    </div>

    <div class="card">
      <div class="practice-toolbar">
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <label for="drillFilterSelect" style="font-size:13px; font-weight:700;">Filter Topic:</label>
          <select id="drillFilterSelect" class="select-control">
            <option value="all" ${state.drillFilter === "all" ? "selected" : ""}>All Topics (${DRILL_ITEMS.length})</option>
            <option value="queuing" ${state.drillFilter === "queuing" ? "selected" : ""}>Queuing &amp; Patient Type</option>
            <option value="websites" ${state.drillFilter === "websites" ? "selected" : ""}>Websites, Portals &amp; LOA</option>
            <option value="encoding" ${state.drillFilter === "encoding" ? "selected" : ""}>Web LIS Encoding, STAT &amp; Add'l</option>
            <option value="cashiering" ${state.drillFilter === "cashiering" ? "selected" : ""}>Cashiering &amp; BNC</option>
            <option value="releasing" ${state.drillFilter === "releasing" ? "selected" : ""}>Releasing &amp; Test Preps</option>
          </select>
        </div>
        <div style="display:flex; gap:14px; align-items:center;">
          <span style="font-size:13.5px;"><strong>Score:</strong> ${scoreText}</span>
          <button type="button" id="resetDrillsBtn" class="btn btn-secondary">Reset Drills</button>
        </div>
      </div>
      ${cardsHtml}
    </div>
  `;

  document.getElementById("drillFilterSelect").addEventListener("change", (e) => {
    state.drillFilter = e.target.value;
    renderPracticeSection();
  });

  document.getElementById("resetDrillsBtn").addEventListener("click", () => {
    state.drillAnswers = {};
    renderPracticeSection();
  });

  sectionContainer.querySelectorAll("select[data-id]").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const id = Number(e.target.dataset.id);
      if (!state.drillAnswers[id]) state.drillAnswers[id] = { choice: "", checked: false };
      state.drillAnswers[id].choice = e.target.value;
      state.drillAnswers[id].checked = false;
    });
  });

  sectionContainer.querySelectorAll(".drill-check-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const ans = state.drillAnswers[id];
      if (!ans || !ans.choice) {
        alert("Please select an answer first.");
        return;
      }
      ans.checked = true;
      renderPracticeSection();
    });
  });
}

// Global Search across Sections
globalSearch.addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  state.searchQuery = q;

  if (!q) {
    searchResultsBanner.classList.add("hidden");
    searchResultsBanner.innerHTML = "";
    return;
  }

  const matches = [];
  for (const [key, sec] of Object.entries(SECTIONS)) {
    const plain = (sec.heroTitle + " " + sec.heroDesc + " " + sec.html.replace(/<[^>]+>/g, " ")).toLowerCase();
    if (plain.includes(q)) {
      matches.push({ key, title: sec.heroTitle });
    }
  }

  if (matches.length === 0) {
    searchResultsBanner.innerHTML = `No matching sections found for <code>${escapeHtml(q)}</code>.`;
  } else {
    const links = matches
      .map(
        (m) =>
          `<button type="button" class="btn btn-secondary search-jump" data-sec="${m.key}" style="margin:3px 6px 3px 0; padding:4px 10px; font-size:12.5px;">${escapeHtml(m.title)}</button>`
      )
      .join("");
    searchResultsBanner.innerHTML = `<div><strong>Found in ${matches.length} section(s):</strong></div><div style="margin-top:6px;">${links}</div>`;
  }
  searchResultsBanner.classList.remove("hidden");
});

searchResultsBanner.addEventListener("click", (e) => {
  const btn = e.target.closest(".search-jump");
  if (!btn) return;
  setActiveSection(btn.dataset.sec);
});

renderSection();
