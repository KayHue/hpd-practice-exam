let numTestState = {
  count: 15,
  digitLen: "mixed", // "6" | "8" | "10" | "mixed"
  items: [],
  idx: 0,
  results: [], // { target, typed, ok }
  startedAt: null,
  elapsedMs: 0,
  timerInterval: null,
  finished: false
};

function generateRandomNumberStr(lenMode) {
  const len =
    lenMode === "mixed"
      ? [6, 7, 8, 9, 10][Math.floor(Math.random() * 5)]
      : Number(lenMode) || 8;
  let out = String(Math.floor(Math.random() * 9) + 1); // non-zero first digit
  for (let i = 1; i < len; i++) {
    out += String(Math.floor(Math.random() * 10));
  }
  return out;
}

function initNumberTest(count, digitLen) {
  if (numTestState.timerInterval) {
    clearInterval(numTestState.timerInterval);
    numTestState.timerInterval = null;
  }
  const safeCount = Math.max(1, Math.min(200, Number(count) || 15));
  numTestState.count = safeCount;
  numTestState.digitLen = digitLen || numTestState.digitLen;
  numTestState.items = Array.from({ length: safeCount }, () =>
    generateRandomNumberStr(numTestState.digitLen)
  );
  numTestState.idx = 0;
  numTestState.results = [];
  numTestState.startedAt = null;
  numTestState.elapsedMs = 0;
  numTestState.finished = false;
}
initNumberTest(15, "mixed");

function formatDuration(ms) {
  const totalSec = Math.floor(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const tenths = Math.floor((ms % 1000) / 100);
  return `${mins}m ${String(secs).padStart(2, "0")}.${tenths}s`;
}

function renderNumberTypingSection(container, buildSectionPager, wirePager, escapeHtml) {
  if (numTestState.timerInterval) {
    clearInterval(numTestState.timerInterval);
    numTestState.timerInterval = null;
  }

  const total = numTestState.items.length;
  const currentTarget = numTestState.items[numTestState.idx] || "";
  const correctCount = numTestState.results.filter((r) => r.ok).length;

  let bodyHtml = "";
  if (numTestState.finished) {
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const minsDecimal = Math.max(numTestState.elapsedMs / 60000, 0.01);
    const npm = Math.round(total / minsDecimal);

    const reviewRows = numTestState.results
      .map(
        (r, i) => `
        <tr style="background:${r.ok ? "#f2fbf5" : "#fff4f4"};">
          <td>${i + 1}</td>
          <td><code>${escapeHtml(r.target)}</code></td>
          <td><code>${escapeHtml(r.typed || "(blank)")}</code></td>
          <td>${r.ok ? `<span class="badge badge-green">Exact</span>` : `<span class="badge badge-red">Mismatch</span>`}</td>
        </tr>
      `
      )
      .join("");

    bodyHtml = `
      <div class="callout ${pct >= 90 ? "ok" : "warn"}">
        <h3 style="margin:0 0 6px;">Test Complete!</h3>
        <p style="margin:4px 0;">
          <strong>Time:</strong> ${formatDuration(numTestState.elapsedMs)} &bull;
          <strong>Accuracy:</strong> ${correctCount} / ${total} (${pct}%) &bull;
          <strong>Speed:</strong> ~${npm} numbers/min
        </p>
      </div>
      <div style="margin:12px 0;">
        <button type="button" id="numRestartBtn" class="btn btn-primary">Start New ${total}-Number Test</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>#</th><th>Target Number</th><th>What You Typed</th><th>Result</th></tr></thead>
          <tbody>${reviewRows}</tbody>
        </table>
      </div>
    `;
  } else {
    bodyHtml = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
        <span class="badge badge-green">Number ${numTestState.idx + 1} of ${total}</span>
        <span style="font-size:15px; font-weight:700; color:var(--hp-green-dark);">
          Timer: <span id="numTimerDisplay">${formatDuration(numTestState.elapsedMs)}</span>
        </span>
      </div>

      <div class="callout" style="text-align:center; padding:18px 14px;">
        <div style="font-size:12px; font-weight:700; text-transform:uppercase; color:var(--muted);">Copy This Number Exactly</div>
        <div style="font-size:32px; font-weight:800; letter-spacing:2px; font-family:Consolas, Monaco, monospace; color:var(--hp-green-dark); margin:6px 0;">
          ${escapeHtml(currentTarget)}
        </div>
        ${
          numTestState.idx + 1 < total
            ? `<div class="muted" style="font-size:12px;">Next: <code>${escapeHtml(numTestState.items[numTestState.idx + 1])}</code></div>`
            : `<div class="muted" style="font-size:12px;">Last number!</div>`
        }
      </div>

      <div style="display:flex; gap:8px; margin-top:12px;">
        <input id="numTypingInput" type="text" inputmode="numeric" class="sim-input" style="font-size:20px; font-family:Consolas, Monaco, monospace; letter-spacing:1.5px;" placeholder="Type number here &amp; press Enter..." autocomplete="off" />
        <button type="button" id="numSubmitBtn" class="btn btn-primary">${numTestState.idx + 1 === total ? "Finish" : "Next &rarr;"}</button>
      </div>
      <p class="muted" style="margin-top:6px; font-size:12.5px;">Timer starts automatically on your first keystroke. Press <strong>Enter</strong> after each number.</p>
    `;
  }

  container.innerHTML = `
    <div class="section-hero">
      <h2>12. Number Typing Speed &amp; Accuracy Test (Numpad Practice)</h2>
      <p>Practice copying random Lab/OR/ID numbers quickly and accurately with a live minutes &amp; seconds timer.</p>
    </div>

    <div class="card">
      <div class="practice-toolbar">
        <div style="display:flex; gap:10px; align-items:end; flex-wrap:wrap;">
          <div class="field" style="width:140px;">
            <label for="numCountInput">How Many Numbers?</label>
            <input id="numCountInput" type="number" class="sim-input" min="1" max="200" value="${numTestState.count}" />
          </div>
          <div class="field" style="width:170px;">
            <label for="numDigitsSelect">Number Length</label>
            <select id="numDigitsSelect">
              <option value="mixed" ${numTestState.digitLen === "mixed" ? "selected" : ""}>Mixed (6–10 digits)</option>
              <option value="6" ${numTestState.digitLen === "6" ? "selected" : ""}>6 digits</option>
              <option value="8" ${numTestState.digitLen === "8" ? "selected" : ""}>8 digits</option>
              <option value="10" ${numTestState.digitLen === "10" ? "selected" : ""}>10 digits</option>
            </select>
          </div>
          <button type="button" id="numApplyBtn" class="btn btn-secondary">Generate New Set</button>
        </div>
      </div>

      ${bodyHtml}
    </div>

    ${buildSectionPager("numtyping")}
  `;
  wirePager();

  document.getElementById("numApplyBtn").addEventListener("click", () => {
    const cnt = document.getElementById("numCountInput").value;
    const len = document.getElementById("numDigitsSelect").value;
    initNumberTest(cnt, len);
    renderNumberTypingSection(container, buildSectionPager, wirePager, escapeHtml);
  });

  if (numTestState.finished) {
    document.getElementById("numRestartBtn").addEventListener("click", () => {
      initNumberTest(numTestState.count, numTestState.digitLen);
      renderNumberTypingSection(container, buildSectionPager, wirePager, escapeHtml);
    });
    return;
  }

  const inputEl = document.getElementById("numTypingInput");
  const timerEl = document.getElementById("numTimerDisplay");
  inputEl.focus();

  function startTimerIfNeeded() {
    if (numTestState.startedAt) return;
    numTestState.startedAt = Date.now() - numTestState.elapsedMs;
    numTestState.timerInterval = setInterval(() => {
      numTestState.elapsedMs = Date.now() - numTestState.startedAt;
      if (timerEl) timerEl.textContent = formatDuration(numTestState.elapsedMs);
    }, 100);
  }

  if (numTestState.startedAt && !numTestState.finished) {
    numTestState.timerInterval = setInterval(() => {
      numTestState.elapsedMs = Date.now() - numTestState.startedAt;
      if (timerEl) timerEl.textContent = formatDuration(numTestState.elapsedMs);
    }, 100);
  }

  inputEl.addEventListener("input", () => {
    startTimerIfNeeded();
  });

  function submitCurrent() {
    startTimerIfNeeded();
    const typed = inputEl.value.trim();
    numTestState.results.push({
      target: currentTarget,
      typed,
      ok: typed === currentTarget
    });
    if (numTestState.idx + 1 >= total) {
      numTestState.elapsedMs = Date.now() - numTestState.startedAt;
      if (numTestState.timerInterval) {
        clearInterval(numTestState.timerInterval);
        numTestState.timerInterval = null;
      }
      numTestState.finished = true;
    } else {
      numTestState.idx++;
    }
    renderNumberTypingSection(container, buildSectionPager, wirePager, escapeHtml);
  }

  document.getElementById("numSubmitBtn").addEventListener("click", submitCurrent);
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitCurrent();
    }
  });
}
