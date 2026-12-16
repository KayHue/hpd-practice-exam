const state = {
  activeSection: "overview",
  drillFilter: "all",
  drillAnswers: {}, // { [id]: { choice: string, checked: boolean } }
  searchQuery: ""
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
      <h2>7. Interactive Practice &amp; Scenario Drills</h2>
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
