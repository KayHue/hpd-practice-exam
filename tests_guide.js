const TEST_LESSONS = [
  {
    id: 1,
    title: "Lesson 1: The Main Package Ladder (Basic 5 → General Healthcare)",
    mnemonic: "Each package just ADDS a few new tests to the one before it! Think: Basic 5 → Standard Chem → Routine → Basic Health → General.",
    notes: [
      "<strong>Basic 5 / Pre-Employment &amp; Basic APE (₱850):</strong> <code>CBCPLT</code> (blood count), <code>URINAL</code> (urine), <code>FECA</code> (stool), <code>CHEST PA</code> (chest X-ray), <code>PE/FME</code> (physical exam). <em>Trick:</em> <strong>C-U-F-X-P</strong> (\"See You For X-ray &amp; PE\").",
      "<strong>Standard Chem (₱1,700):</strong> <code>FBS</code> (blood sugar), <code>BUN</code> + <code>CREA</code> (2 kidney tests), <code>UA</code> (uric acid/gout), <code>LIPID</code> (cholesterol &amp; fats), <code>SGPT</code> + <code>SGOT</code> (2 liver tests). <em>Trick:</em> <strong>Sugar, 2 Kidneys, Gout, Fats, 2 Livers</strong>.",
      "<strong>Routine Check Up (₱3,200):</strong> Standard Chem + <code>CBCPLT</code> (blood) + <code>ALP</code> (liver/bone) + <code>URINAL</code> (urine) + <code>CHEST PA</code> + <code>ECG</code> (heart).",
      "<strong>Basic Health Check Up (₱7,800):</strong> Routine + <code>SODIUM</code> (Na), <code>POTASSIUM</code> (K), <code>HBA1C</code> (3-month sugar), <code>TCA</code> (calcium), <code>TSH</code> (thyroid) + <code>WAB</code> (Whole Abdomen UTZ). <em>Trick:</em> <strong>\"Na-K-A1c-Ca-TSH + WAB\"</strong>.",
      "<strong>General Healthcare Program (₱11,350):</strong> Basic Health + <code>CHLORIDE</code> (Cl), <code>ESR</code> (inflammation), <code>TPAG</code> (protein), <code>BILI</code> (bile/liver), <code>GGT</code> (liver/alcohol), <code>CEA</code> (cancer marker), <code>OCCFIT</code> (hidden stool blood)."
    ],
    quiz: [
      {
        id: "l1q1",
        prompt: "What are the 5 tests in Basic 5 (Pre-Employment & Basic APE, ₱850)?",
        options: [
          "CBCPLT, URINAL, FECA, CHEST PA, PE/FME",
          "FBS, BUN, CREA, UA, LIPID",
          "FT3, FT4, T3, T4, TSH",
          "CEA, AFP, CA 19-9, CA 125, PSA"
        ],
        answer: "CBCPLT, URINAL, FECA, CHEST PA, PE/FME"
      },
      {
        id: "l1q2",
        prompt: "In Standard Chem (₱1,700), which tests check Blood Sugar, Kidneys, and Liver?",
        options: [
          "Sugar: FBS | Kidneys: BUN & CREA | Liver: SGPT & SGOT",
          "Sugar: TSH | Kidneys: ECG | Liver: CBCPLT",
          "Sugar: OCCFIT | Kidneys: CEA | Liver: ESR",
          "Sugar: HBA1C | Kidneys: PSA | Liver: FT4"
        ],
        answer: "Sugar: FBS | Kidneys: BUN & CREA | Liver: SGPT & SGOT"
      },
      {
        id: "l1q3",
        prompt: "What is HBA1C used for (added in Basic Health Check Up)?",
        options: [
          "3-month average blood sugar",
          "Thyroid hormone level",
          "Hidden blood in stool",
          "Bone calcium level"
        ],
        answer: "3-month average blood sugar"
      },
      {
        id: "l1q4",
        prompt: "Which test in General Healthcare Program checks for hidden blood in the stool?",
        options: [
          "OCCFIT (Occult Blood FIT)",
          "TPAG",
          "ESR",
          "GGT"
        ],
        answer: "OCCFIT (Occult Blood FIT)"
      }
    ]
  },
  {
    id: 2,
    title: "Lesson 2: Prime & Executive Healthcare (Male vs Female)",
    mnemonic: "Prime = General + Thyroid (FT4) + Magnesium (MG). Male adds PSA & PACPT (Prostate)! Executive adds Pancreas (Amylase/Lipase) + Muscle (CK/LDH) + Vit D.",
    notes: [
      "<strong>Prime Healthcare Male (₱11,350 Lab):</strong> General Healthcare + <code>FT4</code> (thyroid), <code>MG</code> (magnesium), <code>PSA</code> (prostate cancer), <code>PACPT</code> (prostate ACP). <em>Imaging A:</em> Chest PA, ECG, WAB (₱15,250) | <em>Imaging B:</em> + 2DEcho (₱19,250).",
      "<strong>Prime Healthcare Female (₱8,250 Lab):</strong> General Healthcare + <code>FT4</code> + <code>MG</code> (NO PSA/PACPT!). <em>Imaging B:</em> + Breast w/ Axilla UTZ | <em>Imaging C:</em> + 2DEcho.",
      "<strong>Executive Healthcare (Male ₱14,150 / Female ₱12,300):</strong> Prime + <code>Amylase</code> &amp; <code>Lipase</code> (pancreas), <code>CK-TOT</code> &amp; <code>LDH</code> (muscle/heart), <code>Inorganic Phosphorus</code>, <code>CO2</code> (acid-base), <code>Ionized Calcium</code>, <code>Vitamin D</code>."
    ],
    quiz: [
      {
        id: "l2q1",
        prompt: "What two prostate tests are in Prime Healthcare MALE (₱11,350) that are NOT in Prime Healthcare FEMALE (₱8,250)?",
        options: [
          "PSA and PACPT (Total/Prostatic ACP)",
          "FT4 and Magnesium",
          "CA 125 and CA 15-3",
          "SGPT and SGOT"
        ],
        answer: "PSA and PACPT (Total/Prostatic ACP)"
      },
      {
        id: "l2q2",
        prompt: "What are Amylase and Lipase (added in Executive Healthcare) used to check?",
        options: [
          "Pancreas",
          "Prostate",
          "Thyroid",
          "Urine infection"
        ],
        answer: "Pancreas"
      },
      {
        id: "l2q3",
        prompt: "Which two tests in Executive Healthcare check muscle/heart tissue damage?",
        options: [
          "CK-TOT and LDH",
          "FT4 and TSH",
          "BUN and CREA",
          "CO2 and Vitamin D"
        ],
        answer: "CK-TOT and LDH"
      }
    ]
  },
  {
    id: 3,
    title: "Lesson 3: Organ & Condition Packages (Heart, Sugar, Liver, Thyroid, Kidney)",
    mnemonic: "Short meanings: CKMM/HSCRP = Heart | Microalbumin/GlycoMark = Diabetes | PTPA/FIB-4 = Liver | FT3/FT4/TSH = Thyroid | E-GFR/Micral = Kidney.",
    notes: [
      "<strong>Cardiac Healthcare (₱4,750 Lab):</strong> Checks heart risk — adds <code>CKMM</code> (heart/muscle), <code>HSCRP</code> (heart inflammation), <code>Magnesium</code> (+ Imaging: ECG, 2DEcho, Treadmill).",
      "<strong>Diabetic Healthcare (₱6,100 Lab):</strong> Adds <code>HBA1C</code> (3-mo sugar), <code>Microalbumin/Crea Ratio</code> (early kidney damage from diabetes), <code>GlycoMark (1,5 AG)</code> (2-week sugar spikes).",
      "<strong>Prediabetic Panel (₱3,150):</strong> <code>Insulin Resistance (HOMA)</code>, <code>HBA1C</code>, <code>OGTT 75g</code> (sugar drink test).",
      "<strong>Liver Health Check (₱2,200 Lab):</strong> <code>CBCPLT</code>, <code>SGPT</code>, <code>SGOT</code>, <code>ALP</code>, <code>TPAG</code>, <code>BILI</code>, <code>GGT</code>, <code>PTPA</code> (blood clotting) + Hepatobiliary UTZ (₱3,800).",
      "<strong>Fatty Liver Health Check (₱2,300):</strong> <code>FBS</code>, <code>CBC</code>, <code>Lipid</code>, <code>HBA1C</code>, <code>FIB-4</code> (liver scarring score).",
      "<strong>Thyroid Health Check (₱2,400 Lab):</strong> All 5 thyroid tests: <code>FT3</code>, <code>FT4</code>, <code>T3</code>, <code>T4</code>, <code>TSH</code> (+ Thyroid UTZ ₱5,200).",
      "<strong>Renal Healthcare (₱3,600 Lab):</strong> Kidney check — includes <code>E-GFR</code> (kidney filter speed), <code>Urine Microalbumin/Micral</code>, electrolytes, calcium, phosphorus + KUB UTZ (₱4,900)."
    ],
    quiz: [
      {
        id: "l3q1",
        prompt: "Which 5 tests are inside the Thyroid Health Check (₱2,400 Lab)?",
        options: [
          "FT3, FT4, T3, T4, TSH",
          "FBS, BUN, CREA, UA, LIPID",
          "CKMM, HSCRP, LDH, ESR, MG",
          "PTPA, PTT, CBC, PBS, Ferritin"
        ],
        answer: "FT3, FT4, T3, T4, TSH"
      },
      {
        id: "l3q2",
        prompt: "What is E-GFR (in Renal Healthcare) used for?",
        options: [
          "Measuring how well the kidneys filter blood",
          "Measuring 3-month blood sugar",
          "Checking thyroid hormones",
          "Checking dengue fever"
        ],
        answer: "Measuring how well the kidneys filter blood"
      },
      {
        id: "l3q3",
        prompt: "What are CKMM and HSCRP used for in Cardiac Healthcare?",
        options: [
          "Heart muscle & heart inflammation markers",
          "Liver scarring & bile",
          "Stool parasites & ova",
          "Prostate screening"
        ],
        answer: "Heart muscle & heart inflammation markers"
      }
    ]
  },
  {
    id: 4,
    title: "Lesson 4: Cancer Screening Markers (Super Easy Mnemonic!)",
    mnemonic: "CEA = Colon | AFP = Liver (A for A-liver/AFP) | CA 19-9 = Pancreas | CA 72-4 = Stomach (GI) | PSA = Prostate | CA 125 = Ovary | CA 15-3 = Breast (1-5-3 looks like 'B'!).",
    notes: [
      "<code>CEA</code> = Colon / general cancer marker.",
      "<code>AFP</code> = Liver cancer marker.",
      "<code>CA 19-9</code> = Pancreatic cancer marker.",
      "<code>CA 72-4</code> = GI (Stomach) cancer marker.",
      "<code>Free PSA w/ Total PSA</code> = Prostate cancer (Male only — ₱9,150 Lab).",
      "<code>CA 125</code> = Ovarian cancer (Female only).",
      "<code>CA 15-3</code> = Breast cancer (Female only — ₱10,600 Lab)."
    ],
    quiz: [
      {
        id: "l4q1",
        prompt: "Match the female cancer markers: CA 125 and CA 15-3.",
        options: [
          "CA 125 = Ovarian CA | CA 15-3 = Breast CA",
          "CA 125 = Liver CA | CA 15-3 = Pancreatic CA",
          "CA 125 = Prostate CA | CA 15-3 = Colon CA",
          "CA 125 = Thyroid CA | CA 15-3 = Kidney CA"
        ],
        answer: "CA 125 = Ovarian CA | CA 15-3 = Breast CA"
      },
      {
        id: "l4q2",
        prompt: "Which cancer marker is for Liver CA and which is for Pancreatic CA?",
        options: [
          "AFP = Liver CA | CA 19-9 = Pancreatic CA",
          "CEA = Liver CA | PSA = Pancreatic CA",
          "CA 72-4 = Liver CA | CA 125 = Pancreatic CA",
          "OCCFIT = Liver CA | FT4 = Pancreatic CA"
        ],
        answer: "AFP = Liver CA | CA 19-9 = Pancreatic CA"
      }
    ]
  },
  {
    id: 5,
    title: "Lesson 5: Hepa, STD, Anemia, Coagulation, Dengue & Prenatal",
    mnemonic: "HBsAg = Active Hepa B | A-HBS = Hepa B Immunity | RPR/TP-PA = Syphilis | Retic/Ferritin = Anemia | PTPA/PTT = Clotting | NS1 = Early Dengue.",
    notes: [
      "<strong>Hepa ABC Screening (₱2,850):</strong> <code>HBsAg</code> (active Hepa B), <code>A-HBS</code> (Hepa B immunity), <code>A-HBC IgG</code>, <code>A-HAV IgM</code> (active Hepa A), <code>A-HAV IgG</code> (past Hepa A), <code>A-HCV</code> (Hepa C).",
      "<strong>STD Screening (₱3,000) / Comprehensive STD (₱5,200):</strong> <code>Urinalysis</code>, <code>CBCPLT</code>, <code>HBsAg</code>, <code>A-HCV</code>, <code>RPR</code> &amp; <code>TP-PA</code> (syphilis), <code>HIV 1&amp;2</code>.",
      "<strong>Anemia Screening (₱2,850):</strong> <code>CBCPLT</code>, <code>Reticulocyte Count</code> (new RBCs), <code>TIBC + Fe</code> (iron), <code>Ferritin</code> (stored iron), <code>PBS</code> (blood smear).",
      "<strong>Coagulation Panel (₱1,400):</strong> <code>CBCPLT</code>, <code>PTPA</code> &amp; <code>PTT</code> (blood clotting time), <code>PBS</code>.",
      "<strong>Dengue Screening (₱3,200):</strong> <code>CBCPLT</code> (platelets), <code>Dengue NS1</code> (early Day 1–5), <code>Dengue IgG/IgM</code> (antibodies).",
      "<strong>Prenatal Package (₱4,850):</strong> <code>FBS</code>, <code>CBCPLT</code>, <code>Urinalysis</code>, <code>HBsAg</code>, <code>RPR</code>, <code>Anti-HBs</code>, <code>HIV 1&amp;2</code>, <code>Blood &amp; Rh Typing</code>, <code>Rubella IgG</code>."
    ],
    quiz: [
      {
        id: "l5q1",
        prompt: "What is the difference between Dengue NS1 and Dengue IgG/IgM?",
        options: [
          "NS1 detects early dengue (Day 1–5); IgG/IgM checks dengue antibodies",
          "NS1 is for Hepa A; IgG/IgM is for Syphilis",
          "NS1 is for clotting; IgG/IgM is for iron",
          "They are both thyroid tests"
        ],
        answer: "NS1 detects early dengue (Day 1–5); IgG/IgM checks dengue antibodies"
      },
      {
        id: "l5q2",
        prompt: "What are RPR and TP-PA used to test for?",
        options: [
          "Syphilis (STD)",
          "Blood sugar",
          "Liver scarring",
          "Dengue"
        ],
        answer: "Syphilis (STD)"
      },
      {
        id: "l5q3",
        prompt: "What are PTPA and PTT (Coagulation Panel, ₱1,400) used for?",
        options: [
          "Blood clotting time",
          "Stored iron (Ferritin)",
          "Prostate cancer",
          "Urine protein"
        ],
        answer: "Blood clotting time"
      }
    ]
  }
];

let lessonQuizAnswers = {};

function renderTestsGuideSection(container, buildSectionPager, wirePager, escapeHtml) {
  const lessonsHtml = TEST_LESSONS.map((lesson) => {
    const notesHtml = lesson.notes.map((n) => `<li>${n}</li>`).join("");

    let qCorrect = 0;
    let qChecked = 0;
    const quizCards = lesson.quiz
      .map((q, qi) => {
        const ans = lessonQuizAnswers[q.id] || { choice: "", checked: false };
        const ok = ans.checked && ans.choice === q.answer;
        if (ans.checked) {
          qChecked++;
          if (ok) qCorrect++;
        }
        const opts = q.options
          .map(
            (o) =>
              `<option value="${escapeHtml(o)}" ${ans.choice === o ? "selected" : ""}>${escapeHtml(o)}</option>`
          )
          .join("");
        return `
          <div class="drill-card ${ans.checked ? (ok ? "ok" : "err") : ""}" style="margin-top:8px;">
            <div style="font-weight:600; font-size:13.5px;">Mini-Quiz ${qi + 1}: ${escapeHtml(q.prompt)}</div>
            <div class="drill-row">
              <div class="field">
                <select class="lg-q-sel" data-qid="${q.id}">
                  <option value="">-- Choose answer --</option>
                  ${opts}
                </select>
              </div>
              <button type="button" class="btn btn-primary lg-q-btn" data-qid="${q.id}">Check</button>
            </div>
            ${
              ans.checked
                ? `<div class="callout ${ok ? "ok" : "danger"}" style="margin-top:6px;">
                    <strong>${ok ? "Correct!" : "Incorrect."}</strong> Answer: <code>${escapeHtml(q.answer)}</code>
                   </div>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    return `
      <div class="card">
        <h3>${escapeHtml(lesson.title)}</h3>
        <div class="callout ok">
          <strong>Easy Mnemonic:</strong> ${escapeHtml(lesson.mnemonic)}
        </div>
        <ul>${notesHtml}</ul>
        <h4 style="margin-top:14px;">Short Exam for Lesson ${lesson.id} ${qChecked > 0 ? `(${qCorrect}/${qChecked})` : ""}</h4>
        ${quizCards}
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="section-hero">
      <h2>11. Tests &amp; Packages Mastery (Short Meanings, Mnemonics &amp; Mini-Quizzes)</h2>
      <p>Every lab test and HPD Plus package explained simply (e.g. <code>FBS = blood sugar</code>), with memory tricks and a short exam after every lesson.</p>
    </div>
    ${lessonsHtml}
    ${buildSectionPager("testsguide")}
  `;
  wirePager();

  container.querySelectorAll(".lg-q-sel").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const qid = e.target.dataset.qid;
      if (!lessonQuizAnswers[qid]) lessonQuizAnswers[qid] = { choice: "", checked: false };
      lessonQuizAnswers[qid].choice = e.target.value;
      lessonQuizAnswers[qid].checked = false;
    });
  });

  container.querySelectorAll(".lg-q-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qid = btn.dataset.qid;
      const ans = lessonQuizAnswers[qid];
      if (!ans || !ans.choice) {
        alert("Please select an answer first.");
        return;
      }
      ans.checked = true;
      renderTestsGuideSection(container, buildSectionPager, wirePager, escapeHtml);
    });
  });
}
