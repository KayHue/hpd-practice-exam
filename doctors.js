const FAIRVIEW_DOCTORS = [
  {
    name: "Angela Kathlyn Solacito M.D.",
    specialty: "General Practitioner (GP)",
    schedule: "Monday – Saturday, 7:00 AM – 3:00 PM",
    booking: "First come, First serve (Cut-Off depends on volume of patients)",
    hmo: "Philcare",
    tip: "ONLY First-come, First-serve doctor! Mon–Sat 7AM–3PM, Philcare."
  },
  {
    name: "Erwin Damian V. Marcelo M.D.",
    specialty: "Internal Medicine (IM)",
    schedule: "Monday 1:00 PM – 3:00 PM | Thursday 9:00 AM – 11:00 AM",
    booking: "By reservation of slot",
    hmo: "Not listed on card",
    tip: "General IM: Mon afternoon (1–3 PM), Thu morning (9–11 AM)."
  },
  {
    name: "Jasper Feliciano M.D.",
    specialty: "IM - Cardiologist",
    schedule: "Thursday, 11:00 AM – 12:30 PM",
    booking: "By reservation of slot",
    hmo: "Maxicare",
    tip: "Thursday Cardio (11:00–12:30 PM), Maxicare."
  },
  {
    name: "Victor Panganiban M.D.",
    specialty: "IM - Cardiologist",
    schedule: "Tuesday 8:00 AM – 11:00 AM | Sunday 11:00 AM – 1:00 PM",
    booking: "By reservation of slot",
    hmo: "Maxicare, Intellicare",
    tip: "Tue morning & ONLY Sunday doctor! Maxicare & Intellicare."
  },
  {
    name: "Ysis Angeline Jacoba M.D.",
    specialty: "IM - Cardiologist",
    schedule: "Monday & Wednesday, 10:00 AM – 12:00 NN",
    booking: "By reservation of slot",
    hmo: "Maxicare, Intellicare, Medicard",
    tip: "Mon & Wed Cardio (10AM–12NN) — accepts ALL 3: Maxicare, Intellicare, Medicard!"
  },
  {
    name: "Lea Ayuyao M.D.",
    specialty: "IM - Pulmonologist",
    schedule: "Monday, Thursday & Friday, 12:00 NN – 3:00 PM",
    booking: "By reservation of slot",
    hmo: "Not listed on card",
    tip: "Pulmonologist: M-Th-F 12NN–3PM."
  },
  {
    name: "Rica Mendoza M.D.",
    specialty: "IM - Nephrologist",
    schedule: "Saturday, 9:00 AM – 12:00 NN",
    booking: "By reservation of slot",
    hmo: "Intellicare",
    tip: "Saturday Kidney/Nephro (9AM–12NN), Intellicare."
  },
  {
    name: "Ayessa Mendoza M.D.",
    specialty: "OB Gyne",
    schedule: "Monday & Saturday, 8:00 AM – 10:00 AM",
    booking: "By reservation of slot",
    hmo: "Not listed on card",
    tip: "OB Gyne: Mon & Sat early morning (8–10 AM). Notice both Mendozas are on Saturday morning!"
  }
];

const DOCTOR_QUIZ = [
  {
    id: 1,
    prompt: "Which doctor is the ONLY 'First come, First serve' General Practitioner (Mon–Sat, 7AM–3PM, Philcare)?",
    options: ["Angela Kathlyn Solacito M.D.", "Erwin Damian V. Marcelo M.D.", "Ayessa Mendoza M.D.", "Lea Ayuyao M.D."],
    answer: "Angela Kathlyn Solacito M.D.",
    explanation: "Dr. Angela Kathlyn Solacito is the GP (Mon–Sat 7AM–3PM, First come First serve, Philcare)."
  },
  {
    id: 2,
    prompt: "A patient needs an IM - Cardiologist on Monday or Wednesday (10AM–12NN) and has Medicard, Intellicare, or Maxicare. Which doctor?",
    options: ["Ysis Angeline Jacoba M.D.", "Victor Panganiban M.D.", "Jasper Feliciano M.D.", "Rica Mendoza M.D."],
    answer: "Ysis Angeline Jacoba M.D.",
    explanation: "Dr. Ysis Angeline Jacoba (IM - Cardiologist, Mon & Wed 10AM–12NN) accepts Maxicare, Intellicare, and Medicard."
  },
  {
    id: 3,
    prompt: "Which IM - Cardiologist is available on Tuesday (8AM–11AM) and Sunday (11AM–1PM), accepting Maxicare & Intellicare?",
    options: ["Victor Panganiban M.D.", "Jasper Feliciano M.D.", "Ysis Angeline Jacoba M.D.", "Erwin Damian V. Marcelo M.D."],
    answer: "Victor Panganiban M.D.",
    explanation: "Dr. Victor Panganiban is the Tue & Sun Cardiologist (Maxicare, Intellicare)."
  },
  {
    id: 4,
    prompt: "Which IM - Cardiologist has clinic on Thursday (11:00 AM – 12:30 PM) and accepts Maxicare?",
    options: ["Jasper Feliciano M.D.", "Victor Panganiban M.D.", "Ysis Angeline Jacoba M.D.", "Lea Ayuyao M.D."],
    answer: "Jasper Feliciano M.D.",
    explanation: "Dr. Jasper Feliciano is the Thursday Cardiologist (11:00 AM – 12:30 PM, Maxicare)."
  },
  {
    id: 5,
    prompt: "Who is the Internal Medicine (IM) doctor available Monday (1–3 PM) and Thursday (9–11 AM)?",
    options: ["Erwin Damian V. Marcelo M.D.", "Angela Kathlyn Solacito M.D.", "Lea Ayuyao M.D.", "Rica Mendoza M.D."],
    answer: "Erwin Damian V. Marcelo M.D.",
    explanation: "Dr. Erwin Damian V. Marcelo (Internal Medicine) = Mon 1–3 PM | Thu 9–11 AM."
  },
  {
    id: 6,
    prompt: "Who is the IM - Pulmonologist (Mon, Thu & Fri, 12:00 NN – 3:00 PM)?",
    options: ["Lea Ayuyao M.D.", "Rica Mendoza M.D.", "Ayessa Mendoza M.D.", "Angela Kathlyn Solacito M.D."],
    answer: "Lea Ayuyao M.D.",
    explanation: "Dr. Lea Ayuyao is the IM - Pulmonologist (Mon, Thu & Fri 12NN–3PM)."
  },
  {
    id: 7,
    prompt: "Who is the IM - Nephrologist on Saturday (9:00 AM – 12:00 NN) who accepts Intellicare?",
    options: ["Rica Mendoza M.D.", "Ayessa Mendoza M.D.", "Ysis Angeline Jacoba M.D.", "Jasper Feliciano M.D."],
    answer: "Rica Mendoza M.D.",
    explanation: "Dr. Rica Mendoza is the IM - Nephrologist (Sat 9AM–12NN, Intellicare)."
  },
  {
    id: 8,
    prompt: "Who is the OB Gyne on Monday & Saturday (8:00 AM – 10:00 AM)?",
    options: ["Ayessa Mendoza M.D.", "Rica Mendoza M.D.", "Angela Kathlyn Solacito M.D.", "Lea Ayuyao M.D."],
    answer: "Ayessa Mendoza M.D.",
    explanation: "Dr. Ayessa Mendoza is the OB Gyne (Mon & Sat 8AM–10AM)."
  }
];

let docState = {
  cardIdx: 0,
  flipped: false,
  quizAnswers: {}
};

function renderDoctorsSection(container, buildSectionPager, wirePager, escapeHtml) {
  const card = FAIRVIEW_DOCTORS[docState.cardIdx];

  const dirRows = FAIRVIEW_DOCTORS.map(
    (d) => `
    <tr>
      <td><strong>${escapeHtml(d.name)}</strong></td>
      <td>${escapeHtml(d.specialty)}</td>
      <td>${escapeHtml(d.schedule)}</td>
      <td>${escapeHtml(d.booking)}</td>
      <td><code>${escapeHtml(d.hmo)}</code></td>
    </tr>
  `
  ).join("");

  let quizHtml = "";
  let qCorrect = 0;
  let qChecked = 0;
  DOCTOR_QUIZ.forEach((q, idx) => {
    const ans = docState.quizAnswers[q.id] || { choice: "", checked: false };
    const ok = ans.checked && ans.choice === q.answer;
    if (ans.checked) {
      qChecked++;
      if (ok) qCorrect++;
    }
    const opts = q.options
      .map((o) => `<option value="${escapeHtml(o)}" ${ans.choice === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
      .join("");
    quizHtml += `
      <div class="drill-card ${ans.checked ? (ok ? "ok" : "err") : ""}">
        <span class="badge badge-green">Doctor Q${idx + 1} of ${DOCTOR_QUIZ.length}</span>
        <p style="font-weight:600; margin:6px 0;">${escapeHtml(q.prompt)}</p>
        <div class="drill-row">
          <div class="field">
            <label for="docq-${q.id}">Select Doctor</label>
            <select id="docq-${q.id}" class="doc-q-sel" data-id="${q.id}">
              <option value="">-- Choose Doctor --</option>
              ${opts}
            </select>
          </div>
          <button type="button" class="btn btn-primary doc-q-btn" data-id="${q.id}">Check</button>
        </div>
        ${
          ans.checked
            ? `<div class="callout ${ok ? "ok" : "danger"}" style="margin-top:8px;">
                <strong>${ok ? "Correct!" : "Incorrect."}</strong> Answer: <code>${escapeHtml(q.answer)}</code><br/>
                ${escapeHtml(q.explanation)}
               </div>`
            : ""
        }
      </div>
    `;
  });

  container.innerHTML = `
    <div class="section-hero">
      <h2>10. Doctors Memorization Kit (HPD Plus Fairview Branch)</h2>
      <p>Master all 8 clinic doctors, specialties, schedules, booking rules, and accredited HMOs. Clinic Numbers: <code>0917-109-1286</code> / <code>0998-864-4768</code></p>
    </div>

    <div class="grid-2">
      <!-- FLASHCARD -->
      <div class="card">
        <h3>Interactive Flashcards (${docState.cardIdx + 1} of ${FAIRVIEW_DOCTORS.length})</h3>
        <p class="muted">Click the card to flip between <strong>Doctor Name</strong> and <strong>Specialty / Schedule / HMO</strong>.</p>
        <div id="docFlashcard" class="flashcard ${docState.flipped ? "flipped" : ""}" tabindex="0">
          ${
            !docState.flipped
              ? `<div class="fc-label">WHO IS THIS DOCTOR? (Click to Reveal)</div>
                 <div class="fc-title">${escapeHtml(card.name)}</div>
                 <div class="fc-hint">Think: Specialty, Days/Hours, Reservation vs FCFS, HMO...</div>`
              : `<div class="fc-label">${escapeHtml(card.name)}</div>
                 <p><strong>Specialty:</strong> ${escapeHtml(card.specialty)}</p>
                 <p><strong>Schedule:</strong> ${escapeHtml(card.schedule)}</p>
                 <p><strong>Booking:</strong> ${escapeHtml(card.booking)}</p>
                 <p><strong>HMO:</strong> <code>${escapeHtml(card.hmo)}</code></p>
                 <div class="callout ok" style="margin-top:8px;"><strong>Memory Trick:</strong> ${escapeHtml(card.tip)}</div>`
          }
        </div>
        <div style="display:flex; justify-content:space-between; margin-top:12px; gap:8px;">
          <button type="button" id="docPrevCard" class="btn btn-secondary">&larr; Prev Doctor</button>
          <button type="button" id="docFlipBtn" class="btn btn-primary">Flip Card</button>
          <button type="button" id="docNextCard" class="btn btn-secondary">Next Doctor &rarr;</button>
        </div>
      </div>

      <!-- MEMORY TRICKS -->
      <div class="card">
        <h3>Easy Memory Tricks (Fairview Doctors)</h3>
        <ul>
          <li><strong>3 Cardiologists (Mon/Tue/Wed/Thu/Sun):</strong>
            <ul>
              <li><strong>Mon &amp; Wed (10–12NN):</strong> Dr. <strong>Jacoba</strong> (all 3 HMOs: Maxicare, Intellicare, Medicard)</li>
              <li><strong>Tue (8–11AM) &amp; Sun (11–1PM):</strong> Dr. <strong>Panganiban</strong> (Maxicare, Intellicare)</li>
              <li><strong>Thu (11–12:30PM):</strong> Dr. <strong>Feliciano</strong> (Maxicare)</li>
            </ul>
          </li>
          <li><strong>2 Mendozas = Both on Saturday Morning!</strong>
            <ul>
              <li><strong>OB Gyne:</strong> Dr. <strong>Ayessa</strong> Mendoza (Mon &amp; Sat 8–10 AM)</li>
              <li><strong>Nephrologist:</strong> Dr. <strong>Rica</strong> Mendoza (Sat 9–12 NN, Intellicare)</li>
            </ul>
          </li>
          <li><strong>Only First-Come, First-Serve GP:</strong> Dr. <strong>Solacito</strong> (Mon–Sat 7–3 PM, Philcare).</li>
          <li><strong>General IM:</strong> Dr. <strong>Marcelo</strong> (Mon 1–3 PM, Thu 9–11 AM).</li>
          <li><strong>Pulmonologist:</strong> Dr. <strong>Ayuyao</strong> (M-Th-F 12–3 PM).</li>
        </ul>
      </div>
    </div>

    <div class="card">
      <h3>Complete Fairview Doctors Schedule &amp; HMO Directory</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Doctor</th><th>Specialty</th><th>Schedule</th><th>Booking</th><th>HMO (Handwritten)</th></tr></thead>
          <tbody>${dirRows}</tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="practice-toolbar">
        <h3 style="margin:0;">Doctors Recall Quiz</h3>
        <span style="font-size:13.5px;"><strong>Score:</strong> ${qChecked > 0 ? `${qCorrect} / ${qChecked}` : "—"}</span>
      </div>
      ${quizHtml}
    </div>

    ${buildSectionPager("doctors")}
  `;
  wirePager();

  function flip() {
    docState.flipped = !docState.flipped;
    renderDoctorsSection(container, buildSectionPager, wirePager, escapeHtml);
  }
  document.getElementById("docFlashcard").addEventListener("click", flip);
  document.getElementById("docFlipBtn").addEventListener("click", flip);
  document.getElementById("docPrevCard").addEventListener("click", () => {
    docState.flipped = false;
    docState.cardIdx = docState.cardIdx > 0 ? docState.cardIdx - 1 : FAIRVIEW_DOCTORS.length - 1;
    renderDoctorsSection(container, buildSectionPager, wirePager, escapeHtml);
  });
  document.getElementById("docNextCard").addEventListener("click", () => {
    docState.flipped = false;
    docState.cardIdx = (docState.cardIdx + 1) % FAIRVIEW_DOCTORS.length;
    renderDoctorsSection(container, buildSectionPager, wirePager, escapeHtml);
  });

  container.querySelectorAll(".doc-q-sel").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const id = Number(e.target.dataset.id);
      if (!docState.quizAnswers[id]) docState.quizAnswers[id] = { choice: "", checked: false };
      docState.quizAnswers[id].choice = e.target.value;
      docState.quizAnswers[id].checked = false;
    });
  });

  container.querySelectorAll(".doc-q-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const ans = docState.quizAnswers[id];
      if (!ans || !ans.choice) {
        alert("Please select a doctor first.");
        return;
      }
      ans.checked = true;
      renderDoctorsSection(container, buildSectionPager, wirePager, escapeHtml);
    });
  });
}
