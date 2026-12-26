const HPD_TESTS_CATALOG = [
  // Handwritten codes from Image 11 + HPD Plus packages
  { code: "FBS", name: "Fasting Blood Sugar", section: "Chemistry", prep: "8–12 hrs fasting (water OK)", basePrice: 180 },
  { code: "BUN", name: "Blood Urea Nitrogen", section: "Chemistry", prep: "No special prep", basePrice: 220 },
  { code: "CREA", name: "Creatinine", section: "Chemistry", prep: "No special prep", basePrice: 220 },
  { code: "UA", name: "Blood Uric Acid (BUA)", section: "Chemistry", prep: "No special prep", basePrice: 230 },
  { code: "LIPID", name: "Lipid Profile / Lipoprotein Profile (HDL/LDL/VLDL)", section: "Chemistry", prep: "10–12 hrs fasting", basePrice: 650 },
  { code: "CHOL", name: "Cholesterol", section: "Chemistry", prep: "10–12 hrs fasting", basePrice: 250 },
  { code: "TRIG", name: "Triglycerides", section: "Chemistry", prep: "10–12 hrs fasting", basePrice: 280 },
  { code: "SGPT", name: "SGPT (ALT)", section: "Chemistry", prep: "No special prep", basePrice: 260 },
  { code: "SGOT", name: "SGOT (AST)", section: "Chemistry", prep: "No special prep", basePrice: 260 },
  { code: "CBCPLT", name: "CBC with Platelet Count", section: "Hematology", prep: "No special prep", basePrice: 320 },
  { code: "ALP", name: "Alkaline Phosphatase", section: "Chemistry", prep: "No special prep", basePrice: 300 },
  { code: "URINAL", name: "Complete Urinalysis", section: "Clinical Microscopy", prep: "Midstream, after 3 days of mens", basePrice: 180 },
  { code: "URINUF", name: "Automated Urinalysis", section: "Clinical Microscopy", prep: "Midstream, after 3 days of mens", basePrice: 200 },
  { code: "CHEST PA", name: "Chest X-Ray PA", section: "Imaging", prep: "Remove upper metal/bra, gown opening at back", basePrice: 480 },
  { code: "ECG", name: "12 L ECG", section: "Imaging", prep: "Rest 5–10 mins before test", basePrice: 470 },
  { code: "SODIUM", name: "Sodium (Na)", section: "Chemistry", prep: "No special prep", basePrice: 340 },
  { code: "POTASSIUM", name: "Potassium (K)", section: "Chemistry", prep: "No special prep", basePrice: 340 },
  { code: "HBA1C", name: "HbA1c (Glycosylated Hemoglobin)", section: "Chemistry", prep: "No fasting required", basePrice: 750 },
  { code: "TCA", name: "Total Calcium", section: "Chemistry", prep: "No special prep", basePrice: 360 },
  { code: "TSH", name: "TSH (Thyroid Stimulating Hormone)", section: "Immunology", prep: "No special prep", basePrice: 720 },
  { code: "WAB", name: "Whole Abdomen Ultrasound (UTZ)", section: "Imaging", prep: "Full bladder + 6 hrs no food", basePrice: 2950 },
  { code: "CHLORIDE", name: "Chloride (Cl)", section: "Chemistry", prep: "No special prep", basePrice: 340 },
  { code: "ESR", name: "ESR (Erythrocyte Sedimentation Rate)", section: "Hematology", prep: "No special prep", basePrice: 280 },
  { code: "TPAG", name: "Total Protein with A/G Ratio", section: "Chemistry", prep: "No special prep", basePrice: 450 },
  { code: "BILI", name: "Bilirubin (B1B2)", section: "Chemistry", prep: "No special prep", basePrice: 420 },
  { code: "GGT", name: "GGT (Gamma-Glutamyl Transferase)", section: "Chemistry", prep: "No special prep", basePrice: 450 },
  { code: "CEA", name: "CEA (Carcinoembryonic Antigen)", section: "Immunology", prep: "No special prep", basePrice: 1100 },
  { code: "OCCFIT", name: "Occult Blood (FIT)", section: "Clinical Microscopy", prep: "Stool sample (30m mushy / 1h formed)", basePrice: 450 },
  { code: "FT4", name: "FT4 (Free Thyroxine)", section: "Immunology", prep: "No special prep", basePrice: 720 },
  { code: "FT3", name: "FT3 (Free Triiodothyronine)", section: "Immunology", prep: "No special prep", basePrice: 720 },
  { code: "MG", name: "Magnesium", section: "Chemistry", prep: "No special prep", basePrice: 420 },
  { code: "PSA", name: "PSA (Prostatic Specific Antigen)", section: "Immunology", prep: "Check Lab Test Info", basePrice: 1350 },
  { code: "PACPT", name: "Total ACP & Prostatic ACP", section: "Chemistry", prep: "No special prep", basePrice: 950 },
  { code: "2DECHO", name: "2D Echo with Doppler", section: "Imaging", prep: "By appointment", basePrice: 4000 },
  { code: "TREADMILL", name: "Treadmill Stress Test", section: "Imaging", prep: "Wear comfortable shoes/clothes", basePrice: 3000 },
  { code: "BREASTCF", name: "Breast with Axilla w/ Color Flow UTZ", section: "Imaging", prep: "No deodorant/powder", basePrice: 2450 },
  { code: "AMYLASE", name: "Amylase", section: "Chemistry", prep: "No special prep", basePrice: 480 },
  { code: "LIPASE", name: "Lipase", section: "Chemistry", prep: "No special prep", basePrice: 550 },
  { code: "CKTOT", name: "CK-TOT (Creatine Kinase Total)", section: "Chemistry", prep: "No special prep", basePrice: 520 },
  { code: "LDH", name: "LDH (Lactate Dehydrogenase)", section: "Chemistry", prep: "No special prep", basePrice: 420 },
  { code: "PHOS", name: "Inorganic Phosphorus", section: "Chemistry", prep: "No special prep", basePrice: 360 },
  { code: "CO2", name: "CO2 / Bicarbonate", section: "Chemistry", prep: "No special prep", basePrice: 380 },
  { code: "IONCA", name: "Ionized Calcium", section: "Chemistry", prep: "No special prep", basePrice: 580 },
  { code: "VITD", name: "Vitamin D", section: "Immunology", prep: "No special prep", basePrice: 2400 },
  { code: "AFP", name: "AFP (Liver CA)", section: "Immunology", prep: "No special prep", basePrice: 1200 },
  { code: "CA199", name: "CA 19-9 (Pancreatic CA)", section: "Immunology", prep: "No special prep", basePrice: 1550 },
  { code: "CA724", name: "CA 72-4 (GI CA)", section: "Immunology", prep: "No special prep", basePrice: 1650 },
  { code: "CA125", name: "CA 125 (Ovarian CA)", section: "Immunology", prep: "No special prep", basePrice: 1550 },
  { code: "CA153", name: "CA 15-3 (Breast CA)", section: "Immunology", prep: "No special prep", basePrice: 1550 },
  { code: "PTPA", name: "PTPA (Prothrombin Time w/ INR)", section: "Hematology", prep: "Blue tube", basePrice: 420 },
  { code: "PTT", name: "APTT (Activated Partial Thromboplastin Time)", section: "Hematology", prep: "Blue tube", basePrice: 450 },
  { code: "FECA", name: "Routine Fecalysis", section: "Clinical Microscopy", prep: "30m mushy / 1h formed", basePrice: 150 },
  { code: "HBSAG", name: "HBsAg (Screening)", section: "Serology", prep: "No special prep", basePrice: 350 },
  { code: "AHCV", name: "Anti-HCV", section: "Serology", prep: "No special prep", basePrice: 750 },
  { code: "HIV", name: "HIV 1 & 2 (Screening / ECLIA)", section: "Serology", prep: "Confidential release", basePrice: 650 },
  { code: "RPR", name: "RPR (Quali / Quanti)", section: "Serology", prep: "No special prep", basePrice: 320 },
  { code: "PAPSM", name: "Pap Smear (Liquid-Based)", section: "Histopathology", prep: "No sexual contact 24–48h, not on mens", basePrice: 1150 },
  { code: "DT", name: "Drug Test (Meth & THC)", section: "Drug Testing", prep: "60mL container, confidential release", basePrice: 350 },
  // HPD Plus Packages (exact prices from HPD Plus sheets!)
  { code: "STDCHEM", name: "Standard Chem Package (FBS, BUN, CREA, UA, LIPID, SGPT, SGOT)", section: "Package", prep: "10–12 hrs fasting", basePrice: 1700, fixedPrice: true },
  { code: "ROUTINECHK", name: "Routine Check Up (Lab + Chest PA + ECG)", section: "Package", prep: "10–12 hrs fasting", basePrice: 3200, fixedPrice: true },
  { code: "BASICCHK", name: "Basic Health Check Up (Lab + Chest PA + ECG + WAB)", section: "Package", prep: "Full bladder + 10–12h fast", basePrice: 7800, fixedPrice: true },
  { code: "GENHEALTH", name: "General Healthcare Program (Lab + Chest PA + ECG + WAB)", section: "Package", prep: "Full bladder + 10–12h fast", basePrice: 11350, fixedPrice: true },
  { code: "PRIMEMALE", name: "Prime Healthcare Male (Lab only)", section: "Package", prep: "10–12 hrs fasting", basePrice: 11350, fixedPrice: true },
  { code: "PRIMEFEM", name: "Prime Healthcare Female (Lab only)", section: "Package", prep: "10–12 hrs fasting", basePrice: 8250, fixedPrice: true },
  { code: "EXECMALE", name: "Executive Healthcare Male (Lab only)", section: "Package", prep: "10–12 hrs fasting", basePrice: 14150, fixedPrice: true },
  { code: "EXECFEM", name: "Executive Healthcare Female (Lab only)", section: "Package", prep: "10–12 hrs fasting", basePrice: 12300, fixedPrice: true },
  { code: "PRENATAL", name: "Prenatal Package", section: "Package", prep: "8–12 hrs fasting", basePrice: 4850, fixedPrice: true },
  { code: "PREEMP", name: "Pre-Employment & Basic APE Package (Basic 5)", section: "Package", prep: "Stool + Urine + Chest PA + PE/FME", basePrice: 850, fixedPrice: true },
  { code: "BASIC5", name: "Basic 5 (CBCPLT, URINAL, FECA, CHEST PA, PE/FME)", section: "Package", prep: "Stool + Urine + Chest PA + PE/FME", basePrice: 850, fixedPrice: true }
];

const PACKAGE_NOTEPADS = [
  {
    id: "basic5",
    title: "Basic 5 / Pre-Employment & Basic APE (₱850)",
    codes: ["CBCPLT", "URINAL", "FECA", "CHEST PA", "PE / FME"]
  },
  {
    id: "stdchem",
    title: "Standard Chem (₱1,700)",
    codes: ["FBS", "BUN", "CREA", "UA", "LIPID", "SGPT", "SGOT"]
  },
  {
    id: "routine",
    title: "Routine Check Up (₱3,200)",
    codes: ["FBS", "BUN", "CREA", "UA", "LIPID", "SGPT", "SGOT", "CBCPLT", "ALP", "URINAL", "CHEST PA", "ECG"]
  },
  {
    id: "basic",
    title: "Basic Health Check Up (₱7,800)",
    codes: ["FBS", "BUN", "CREA", "UA", "LIPID", "SGPT", "SGOT", "CBCPLT", "ALP", "URINAL", "SODIUM", "POTASSIUM", "HBA1C", "TCA", "TSH", "CHEST PA", "ECG", "WAB"]
  },
  {
    id: "general",
    title: "General Healthcare Program (₱11,350)",
    codes: ["FBS", "BUN", "CREA", "UA", "LIPID", "SGPT", "SGOT", "CBCPLT", "ALP", "URINAL", "SODIUM", "POTASSIUM", "HBA1C", "TCA", "TSH", "CHLORIDE", "ESR", "TPAG", "BILI", "GGT", "CEA", "OCCFIT", "CHEST PA", "ECG", "WAB"]
  },
  {
    id: "primemale",
    title: "Prime Healthcare Male (₱11,350 Lab)",
    codes: ["FBS", "BUN", "CREA", "UA", "LIPID", "SGPT", "SGOT", "CBCPLT", "ALP", "URINAL", "SODIUM", "POTASSIUM", "HBA1C", "TCA", "TSH", "CHLORIDE", "ESR", "TPAG", "BILI", "GGT", "CEA", "OCCFIT", "FT4", "MG", "PSA", "PACPT"]
  }
];

let typingState = {
  prices: {},
  bill: [],
  challengeIdx: 0,
  challengeScore: 0,
  challengeTotal: 0,
  challengeFeedback: null,
  activeNotepadId: null,
  notepadPos: null
};

function randomizeTestPrices() {
  for (const t of HPD_TESTS_CATALOG) {
    if (t.fixedPrice) {
      typingState.prices[t.code] = t.basePrice;
    } else {
      const jitter = Math.floor(Math.random() * 5) * 25 - 50; // -50 to +50
      typingState.prices[t.code] = Math.max(100, t.basePrice + jitter);
    }
  }
}
randomizeTestPrices();

function renderTestTypingSection(container, buildSectionPager, wirePager, escapeHtml) {
  const challengeTargets = HPD_TESTS_CATALOG.filter((t) => t.section !== "Package");
  const target = challengeTargets[typingState.challengeIdx % challengeTargets.length];

  const billRows = typingState.bill
    .map(
      (item, idx) => `
      <tr>
        <td><code>${escapeHtml(item.code)}</code></td>
        <td>${escapeHtml(item.name)}</td>
        <td>₱${item.price.toLocaleString()}</td>
        <td><button type="button" class="btn btn-secondary remove-bill-btn" data-idx="${idx}" style="padding:3px 8px;font-size:12px;">Remove</button></td>
      </tr>
    `
    )
    .join("");

  const billTotal = typingState.bill.reduce((sum, i) => sum + i.price, 0);

  container.innerHTML = `
    <div class="section-hero">
      <h2>9. Test Typing &amp; Search Simulator (Web LIS Item Description)</h2>
      <p>Type any Test Code (like <code>FBS</code>, <code>CBCPLT</code>, <code>OCCFIT</code>, <code>TPAG</code>, <code>WAB</code>) OR Test Name and click <strong>Search</strong> — just like Web LIS!</p>
    </div>

    <div class="grid-2">
      <!-- LEFT: LIVE SEARCH & BILL SIMULATOR -->
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <h3 style="margin:0;">Live Item Description Search</h3>
          <button type="button" id="rerollPricesBtn" class="btn btn-secondary" style="font-size:12px; padding:5px 10px;">Randomize Prices</button>
        </div>
        <p class="muted" style="margin:6px 0 10px;">Type a test name or your handwritten code, then click <strong>Search</strong> (or press Enter).</p>

        <div style="display:flex; gap:8px;">
          <input id="testSearchInput" type="search" class="sim-input" placeholder="Type code or name (e.g. FBS, OCCFIT, Creatinine, WAB)..." autocomplete="off" />
          <button type="button" id="testSearchBtn" class="btn btn-primary">Search</button>
        </div>

        <div id="testSearchResults" style="margin-top:12px;">
          <p class="muted">Type a test or code above and click <strong>Search</strong> to see matching tests and prices.</p>
        </div>

        <h4 style="margin-top:18px;">Simulated Customer Bill (${typingState.bill.length} item/s)</h4>
        ${
          typingState.bill.length === 0
            ? `<p class="muted">No tests added yet. Search and click "+ Add" to test building a bill.</p>`
            : `<div class="table-wrap">
                <table>
                  <thead><tr><th>Code</th><th>Description</th><th>Price</th><th></th></tr></thead>
                  <tbody>${billRows}</tbody>
                  <tfoot><tr><th colspan="2">TOTAL</th><th colspan="2">₱${billTotal.toLocaleString()}</th></tr></tfoot>
                </table>
               </div>
               <button type="button" id="clearBillBtn" class="btn btn-secondary" style="margin-top:6px;">Clear Bill</button>`
        }
      </div>

      <!-- RIGHT: TYPING ACCURACY CHALLENGE -->
      <div class="card">
        <h3>Typing Accuracy &amp; Code Recall Challenge</h3>
        <p class="muted">Test your speed and spelling! Look at the test description below and type its <strong>exact Test Code</strong> (e.g., <code>CBCPLT</code>, <code>TPAG</code>, <code>OCCFIT</code>, <code>WAB</code>) or full Test Name.</p>

        <div class="callout" style="margin-top:10px;">
          <div style="font-size:12px; font-weight:700; text-transform:uppercase; color:var(--hp-teal);">Target Test (${escapeHtml(target.section)})</div>
          <div style="font-size:18px; font-weight:700; color:var(--hp-green-dark); margin:4px 0;">${escapeHtml(target.name)}</div>
          <div style="font-size:13px; color:var(--muted);">Prep: ${escapeHtml(target.prep)} &bull; Price: ₱${(typingState.prices[target.code] || target.basePrice).toLocaleString()}</div>
        </div>

        <div style="display:flex; gap:8px; margin-top:10px;">
          <input id="challengeInput" type="text" class="sim-input" placeholder="Type exact code (e.g. ${escapeHtml(target.code.slice(0, 2))}...) or full name" autocomplete="off" />
          <button type="button" id="challengeSubmitBtn" class="btn btn-primary">Check</button>
        </div>

        ${
          typingState.challengeFeedback
            ? `<div class="callout ${typingState.challengeFeedback.ok ? "ok" : "danger"}" style="margin-top:10px;">
                <strong>${typingState.challengeFeedback.ok ? "Exact Match!" : "Not quite!"}</strong><br/>
                Code: <code>${escapeHtml(typingState.challengeFeedback.code)}</code> &mdash; ${escapeHtml(typingState.challengeFeedback.name)}
               </div>`
            : ""
        }

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px; flex-wrap:wrap; gap:8px;">
          <span style="font-size:13.5px;"><strong>Score:</strong> ${typingState.challengeScore} / ${typingState.challengeTotal}</span>
          <div style="display:flex; gap:8px;">
            <button type="button" id="challengeHintBtn" class="btn btn-secondary">Show Code Hint</button>
            <button type="button" id="challengeNextBtn" class="btn btn-secondary">Skip / Next &rarr;</button>
          </div>
        </div>
        <div id="challengeHintBox" class="muted" style="margin-top:8px; font-size:13px;"></div>
      </div>
    </div>

    <div class="card">
      <h3>Quick Reference: Your Handwritten Test Codes (<code>* RATES CODES OF TEST</code>)</h3>
      <p class="muted" style="margin-bottom:8px;">Click <strong>Pin Notepad</strong> on any package to float a small draggable checklist at the top of your screen while you type!</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Package</th><th>Included Test Codes</th><th>Notepad</th></tr></thead>
          <tbody>
            <tr><td><strong>Basic 5 / Pre-Employment &amp; Basic APE (₱850)</strong></td><td><code>CBCPLT</code>, <code>URINAL</code>, <code>FECA</code>, <code>CHEST PA</code>, <code>PE</code> / <code>FME</code></td><td><button type="button" class="btn btn-secondary pin-notepad-btn" data-np="basic5" style="padding:4px 9px;font-size:12px;">Pin Notepad</button></td></tr>
            <tr><td><strong>Standard Chem (₱1,700)</strong></td><td><code>FBS</code>, <code>BUN</code>, <code>CREA</code>, <code>UA</code>, <code>LIPID</code>, <code>SGPT</code>, <code>SGOT</code></td><td><button type="button" class="btn btn-secondary pin-notepad-btn" data-np="stdchem" style="padding:4px 9px;font-size:12px;">Pin Notepad</button></td></tr>
            <tr><td><strong>Routine Check Up (₱3,200)</strong></td><td>Standard Chem + <code>CBCPLT</code>, <code>ALP</code>, <code>URINAL</code> + Imaging: <code>CHEST PA</code>, <code>ECG</code></td><td><button type="button" class="btn btn-secondary pin-notepad-btn" data-np="routine" style="padding:4px 9px;font-size:12px;">Pin Notepad</button></td></tr>
            <tr><td><strong>Basic Health Check Up (₱7,800)</strong></td><td>Routine Check Up + <code>SODIUM</code>, <code>POTASSIUM</code>, <code>HBA1C</code>, <code>TCA</code>, <code>TSH</code> + Imaging: <code>CHEST PA</code>, <code>ECG</code>, <code>WAB</code></td><td><button type="button" class="btn btn-secondary pin-notepad-btn" data-np="basic" style="padding:4px 9px;font-size:12px;">Pin Notepad</button></td></tr>
            <tr><td><strong>General Healthcare Program (₱11,350)</strong></td><td>Basic Health Check Up + <code>CHLORIDE</code>, <code>ESR</code>, <code>TPAG</code>, <code>BILI</code>, <code>GGT</code>, <code>CEA</code>, <code>OCCFIT</code> + Imaging: <code>CHEST PA</code>, <code>ECG</code>, <code>WAB</code></td><td><button type="button" class="btn btn-secondary pin-notepad-btn" data-np="general" style="padding:4px 9px;font-size:12px;">Pin Notepad</button></td></tr>
            <tr><td><strong>Prime Healthcare Male (₱11,350 Lab)</strong></td><td>General Healthcare Program + <code>FT4</code>, <code>MG</code>, <code>PSA</code>, <code>PACPT</code></td><td><button type="button" class="btn btn-secondary pin-notepad-btn" data-np="primemale" style="padding:4px 9px;font-size:12px;">Pin Notepad</button></td></tr>
          </tbody>
        </table>
      </div>
    </div>

    ${buildSectionPager("typing")}
  `;
  wirePager();
  renderFloatingNotepad(escapeHtml);

  const searchInput = document.getElementById("testSearchInput");
  const resultsDiv = document.getElementById("testSearchResults");

  function runSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      resultsDiv.innerHTML = `<p class="muted">Please type a test name or code first (e.g. <code>FBS</code>, <code>OCCFIT</code>, <code>Creatinine</code>).</p>`;
      return;
    }
    const matches = HPD_TESTS_CATALOG.filter(
      (t) => t.code.toLowerCase().includes(q) || t.name.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
      resultsDiv.innerHTML = `<div class="callout warn">No tests found matching <code>${escapeHtml(q)}</code>. Check your spelling!</div>`;
      return;
    }
    resultsDiv.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Code</th><th>Test Description</th><th>Section</th><th>Price</th><th>Action</th></tr></thead>
          <tbody>
            ${matches
              .map((m) => {
                const p = typingState.prices[m.code] || m.basePrice;
                return `
                  <tr>
                    <td><code>${escapeHtml(m.code)}</code></td>
                    <td><strong>${escapeHtml(m.name)}</strong><br/><small class="muted">${escapeHtml(m.prep)}</small></td>
                    <td>${escapeHtml(m.section)}</td>
                    <td><strong>₱${p.toLocaleString()}</strong></td>
                    <td><button type="button" class="btn btn-primary add-bill-btn" data-code="${escapeHtml(m.code)}" style="padding:4px 10px;font-size:12px;">+ Add</button></td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
    resultsDiv.querySelectorAll(".add-bill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = HPD_TESTS_CATALOG.find((t) => t.code === btn.dataset.code);
        if (!found) return;
        typingState.bill.push({
          code: found.code,
          name: found.name,
          price: typingState.prices[found.code] || found.basePrice
        });
        renderTestTypingSection(container, buildSectionPager, wirePager, escapeHtml);
      });
    });
  }

  document.getElementById("testSearchBtn").addEventListener("click", runSearch);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runSearch();
    }
  });

  document.getElementById("rerollPricesBtn").addEventListener("click", () => {
    randomizeTestPrices();
    renderTestTypingSection(container, buildSectionPager, wirePager, escapeHtml);
  });

  const clearBtn = document.getElementById("clearBillBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      typingState.bill = [];
      renderTestTypingSection(container, buildSectionPager, wirePager, escapeHtml);
    });
  }

  container.querySelectorAll(".remove-bill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      typingState.bill.splice(Number(btn.dataset.idx), 1);
      renderTestTypingSection(container, buildSectionPager, wirePager, escapeHtml);
    });
  });

  // Challenge Logic
  const chInput = document.getElementById("challengeInput");
  function checkChallenge() {
    const val = chInput.value.trim().toLowerCase();
    if (!val) return;
    const ok =
      val === target.code.toLowerCase() ||
      val === target.name.toLowerCase() ||
      target.name.toLowerCase().startsWith(val) && val.length >= 4;
    typingState.challengeTotal++;
    if (ok) {
      typingState.challengeScore++;
      typingState.challengeIdx = Math.floor(Math.random() * challengeTargets.length);
    }
    typingState.challengeFeedback = { ok, code: target.code, name: target.name };
    renderTestTypingSection(container, buildSectionPager, wirePager, escapeHtml);
  }

  document.getElementById("challengeSubmitBtn").addEventListener("click", checkChallenge);
  chInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      checkChallenge();
    }
  });

  document.getElementById("challengeHintBtn").addEventListener("click", () => {
    document.getElementById("challengeHintBox").innerHTML = `Hint: Starts with <code>${escapeHtml(target.code.slice(0, 2))}</code> (${target.code.length} characters)`;
  });

  document.getElementById("challengeNextBtn").addEventListener("click", () => {
    typingState.challengeFeedback = null;
    typingState.challengeIdx = (typingState.challengeIdx + 1) % challengeTargets.length;
    renderTestTypingSection(container, buildSectionPager, wirePager, escapeHtml);
  });

  container.querySelectorAll(".pin-notepad-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      typingState.activeNotepadId = btn.dataset.np;
      renderFloatingNotepad(escapeHtml);
    });
  });
}

function renderFloatingNotepad(escapeHtml) {
  const existing = document.getElementById("floatingNotepad");
  if (existing) existing.remove();

  if (!typingState.activeNotepadId) return;
  const np = PACKAGE_NOTEPADS.find((p) => p.id === typingState.activeNotepadId);
  if (!np) return;

  const el = document.createElement("div");
  el.id = "floatingNotepad";
  el.className = "floating-notepad";
  if (typingState.notepadPos) {
    el.style.left = typingState.notepadPos.left + "px";
    el.style.top = typingState.notepadPos.top + "px";
    el.style.right = "auto";
  }

  el.innerHTML = `
    <div id="notepadHeader" class="notepad-header">
      <span>&#128204; ${escapeHtml(np.title)}</span>
      <button type="button" id="notepadCloseBtn" class="notepad-close" aria-label="Close notepad">&times;</button>
    </div>
    <div class="notepad-body">
      <div style="font-size:11.5px; color:#744c05;">Drag header to move &bull; Check off as you type:</div>
      <div class="notepad-codes">
        ${np.codes
          .map(
            (c) => `<label class="notepad-chip"><input type="checkbox" /> <span>${escapeHtml(c)}</span></label>`
          )
          .join("")}
      </div>
    </div>
  `;

  document.body.appendChild(el);

  document.getElementById("notepadCloseBtn").addEventListener("click", () => {
    typingState.activeNotepadId = null;
    el.remove();
  });

  // Pointer drag (mouse + touch)
  const header = document.getElementById("notepadHeader");
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  header.addEventListener("pointerdown", (e) => {
    if (e.target.id === "notepadCloseBtn") return;
    dragging = true;
    const rect = el.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    header.setPointerCapture(e.pointerId);
  });

  header.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const left = Math.max(4, Math.min(window.innerWidth - el.offsetWidth - 4, e.clientX - offsetX));
    const top = Math.max(4, Math.min(window.innerHeight - 60, e.clientY - offsetY));
    el.style.left = left + "px";
    el.style.top = top + "px";
    el.style.right = "auto";
    typingState.notepadPos = { left, top };
  });

  header.addEventListener("pointerup", () => {
    dragging = false;
  });
}
