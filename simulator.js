function renderSimulator(container) {
  container.innerHTML = `
    <div class="sim-wrapper card">
      <div class="sim-tabs" role="tablist">
        <button type="button" class="sim-tab active" data-simtab="weblis">1. Web LIS Encoder</button>
        <button type="button" class="sim-tab" data-simtab="stat_addl">2. STAT &amp; Additional Test</button>
        <button type="button" class="sim-tab" data-simtab="loa_ref">3. LOA &amp; Referral Troubleshooter</button>
        <button type="button" class="sim-tab" data-simtab="bnc">4. BNC Cut-Off &amp; Tally</button>
      </div>

      <!-- TAB 1: WEB LIS ENCODER -->
      <div id="sim-weblis" class="sim-panel">
        <div class="sim-header">
          <h2>Interactive Web LIS Patient &amp; Transaction Encoder</h2>
          <p class="muted">Test real HPD encoding rules: 25/23 char limits, Pet format, Age/Senior webcam trigger, ID# format, Patient Type &rarr; Source filtering, Clinician format, and Slip generation.</p>
        </div>

        <div class="sim-grid">
          <div class="field">
            <label for="simIsPet">Record Type</label>
            <select id="simIsPet">
              <option value="human">Human Patient</option>
              <option value="pet">Animal / Pet Specimen</option>
            </select>
          </div>
          <div class="field">
            <label for="simDob">Birthdate (MM-DD-YYYY)</label>
            <input id="simDob" type="date" class="sim-input" value="1960-05-15" />
          </div>
          <div class="field">
            <label for="simLastName">Last Name* <span id="lnCount" class="char-counter">0 / 25</span></label>
            <input id="simLastName" type="text" class="sim-input" maxlength="25" placeholder="e.g. DELA CRUZ or HACHIKO-DOG" value="DELA CRUZ" />
          </div>
          <div class="field">
            <label for="simFirstName">First + Middle (+ Suffix)* <span id="fnCount" class="char-counter">0 / 23</span></label>
            <input id="simFirstName" type="text" class="sim-input" maxlength="23" placeholder="e.g. JUAN JR DE JESUS or (OWNER)" value="JUAN JR DE JESUS" />
          </div>
          <div class="field">
            <label for="simIdType">ID Code + Number</label>
            <select id="simIdType">
              <option value="SC">SC (Senior Citizen ID)</option>
              <option value="PWD">PWD (PWD ID + Issued Date)</option>
              <option value="LTD">LTD (Driver's License)</option>
              <option value="PP">PP (Passport)</option>
              <option value="UMID">UMID (UMID Card)</option>
              <option value="PHIC">PHIC (PhilHealth ID)</option>
              <option value="PSN">PSN (PhilID / National ID)</option>
              <option value="NONE">None / No ID</option>
            </select>
          </div>
          <div class="field">
            <label for="simIdVal">ID Number (auto-checked for #)</label>
            <input id="simIdVal" type="text" class="sim-input" placeholder="e.g. SC#4434 or #137404 / ISSUED: 05-12-2021" value="SC#4434" />
          </div>
          <div class="field">
            <label for="simPtType">Patient Type (Default: Walk-In)</label>
            <select id="simPtType">
              <option value="WALK-IN">WALK-IN</option>
              <option value="HMO/INSURANCE">HMO/INSURANCE</option>
              <option value="CORPORATE">CORPORATE</option>
              <option value="CORPORATE HMO">CORPORATE HMO</option>
              <option value="STAT">STAT</option>
            </select>
          </div>
          <div class="field">
            <label for="simSource">Source (Filtered by Patient Type)</label>
            <select id="simSource"></select>
          </div>
          <div class="field">
            <label for="simClinician">Clinician's Name (LAST, GIVEN)</label>
            <input id="simClinician" type="text" class="sim-input" placeholder="e.g. PE, ANGELIQUE" value="PE, ANGELIQUE" />
          </div>
          <div class="field">
            <label for="simClinicalInfo">Clinical Info (LM, LMP, ADDL TO lab no.)</label>
            <input id="simClinicalInfo" type="text" class="sim-input" placeholder="e.g. LM 9PM / LMP AUG 1-5, 2025" value="LM 9PM / WOKE UP AT 5AM" />
          </div>
          <div class="field">
            <label for="simRemarks">Remarks (Email, Dr. not tagged, Multiple PIDs)</label>
            <input id="simRemarks" type="text" class="sim-input" placeholder="e.g. PX HAS MULTIPLE PIDs" />
          </div>
          <div class="field">
            <label for="simTestCount">Tests / Payment</label>
            <select id="simTestCount">
              <option value="cash_1">Cash — 1 Lab Test</option>
              <option value="cash_multi">Cash — 2+ Tests / Different Sections</option>
              <option value="cash_img">Cash — Includes Imaging (X-Ray/UTZ/ECG)</option>
              <option value="charge">Charge (HMO / Insurance / Corporate)</option>
              <option value="clinical_trial">Clinical Trial (Photo Exempt)</option>
            </select>
          </div>
        </div>

        <div class="sim-actions">
          <button type="button" id="simValidateBtn" class="btn btn-primary">Validate &amp; Generate Slip Preview</button>
        </div>
        <div id="simWeblisOutput" class="sim-output hidden"></div>
      </div>

      <!-- TAB 2: STAT & ADDITIONAL TEST -->
      <div id="sim-stat_addl" class="sim-panel hidden">
        <div class="sim-header">
          <h2>STAT Request &amp; Additional Test Lab</h2>
          <p class="muted">Test STAT surcharges (+50% vs +100%), TAT, approvals, and Additional Test specimen dependency rules.</p>
        </div>

        <div class="sim-split">
          <div class="sim-box">
            <h3>STAT Request Calculator</h3>
            <div class="field">
              <label for="statCategory">Test Type</label>
              <select id="statCategory">
                <option value="lab">Laboratory Test (e.g., Chemistry / FBS / Lipid)</option>
                <option value="ecg">Imaging — ECG (STECG8)</option>
                <option value="utz">Imaging — Ultrasound (STUTZ8)</option>
                <option value="xray">Imaging — X-Ray (STCXR8)</option>
                <option value="2decho">Imaging — 2D-Echo (ST2DE8)</option>
                <option value="treadmill">Imaging — Treadmill (STTRM8)</option>
              </select>
            </div>
            <div class="field">
              <label for="statRunning">Schedule Status</label>
              <select id="statRunning">
                <option value="running">Running Day (Daily / Scheduled Today)</option>
                <option value="nonrunning">Non-Running Day (Off-Schedule)</option>
              </select>
            </div>
            <div class="field">
              <label for="statPatient">Patient Classification</label>
              <select id="statPatient">
                <option value="reg">Regular Walk-In</option>
                <option value="senior">Senior Citizen</option>
                <option value="pwd">PWD</option>
                <option value="member">Member (Running Day)</option>
              </select>
            </div>
            <div class="field">
              <label for="statPrice">Base List Price (₱)</label>
              <input id="statPrice" type="number" class="sim-input" value="1000" min="0" step="50" />
            </div>
            <button type="button" id="calcStatBtn" class="btn btn-primary" style="margin-top:10px;">Calculate STAT Rules</button>
            <div id="statOutput" class="sim-output hidden"></div>
          </div>

          <div class="sim-box">
            <h3>Additional Test Dependency Checker</h3>
            <div class="field">
              <label for="addlFirst">1st Encoded Transaction</label>
              <select id="addlFirst">
                <option value="fbs">FBS (CHEM | GOLD | SERUM)</option>
                <option value="crea">Creatinine (CHEM | GOLD | SERUM)</option>
                <option value="pkg1_cbc">PKG 1 + CBC PLT (CHEM, HEMA | GOLD, EDTA)</option>
                <option value="cbc">CBC PLT (HEMA | EDTASI | WHOLE BLOOD)</option>
              </select>
            </div>
            <div class="field">
              <label for="addlSecond">Additional Test Requested</label>
              <select id="addlSecond">
                <option value="lipid">Lipid Profile (CHEM | GOLD | SERUM)</option>
                <option value="tsh">TSH (IMMUNO | GOLD | SERUM)</option>
                <option value="cea_hba1c">CEA + HbA1c (IMMUNO, HEMA | GOLD, EDTA)</option>
                <option value="coombs">Coombs Test (HEMA | EDTASI + REDSI | WHOLE BLOOD)</option>
                <option value="ua">Urinalysis (CM | Urine Cup | URINE)</option>
              </select>
            </div>
            <button type="button" id="checkAddlBtn" class="btn btn-primary" style="margin-top:10px;">Check Sample &amp; Encoding Steps</button>
            <div id="addlOutput" class="sim-output hidden"></div>
          </div>
        </div>
      </div>

      <!-- TAB 3: LOA & REFERRAL TROUBLESHOOTER -->
      <div id="sim-loa_ref" class="sim-panel hidden">
        <div class="sim-header">
          <h2>LOA Dashboard &amp; Referral Form Troubleshooter</h2>
          <p class="muted">Select a real-world issue at the counter to see the exact HPD rule, escalation target, and script.</p>
        </div>

        <div class="field">
          <label for="issueSelect">Select Counter Scenario / Issue</label>
          <select id="issueSelect">
            <option value="not_found">LOA Dashboard: Patient's name not found</option>
            <option value="expired">LOA Dashboard: Status is 'Expired'</option>
            <option value="cancelled">LOA Dashboard: Status is 'Cancelled'</option>
            <option value="major_mismatch">LOA Dashboard: Major Name Mismatch (Married vs Single, doesn't match ID)</option>
            <option value="minor_typo">LOA Dashboard: Misspelled Name (Minor typo, 1–2 letters only)</option>
            <option value="wrong_dob">LOA Dashboard: Wrong DOB or Gender</option>
            <option value="wrong_branch">LOA Dashboard: Wrong Branch (cannot view endorsement)</option>
            <option value="unclear_pkg">LOA Dashboard: Unclear Tests / Package mismatch</option>
            <option value="new_early_normal">LOA Dashboard: Status 'NEW' — Patient arrived EARLY (Regular account)</option>
            <option value="new_early_accenture">LOA Dashboard: Status 'NEW' — Patient arrived EARLY (142905 Medgrocer – Accenture PEME)</option>
            <option value="internet_manual">LOA Dashboard: Internet down / Manual encoding needed</option>
            <option value="cash_old_form">Referral Form (CASH): Incomplete, Old Version, or Not Available</option>
            <option value="charge_old_form">Referral Form (CHARGE): Incomplete or Old Version</option>
            <option value="feu_range">Referral Form (CHARGE): 119583 Far Eastern University with Date Range</option>
            <option value="cash_to_charge">Payment Switch: Cash &rarr; Charge</option>
            <option value="charge_to_cash">Payment Switch: Charge &rarr; Cash</option>
            <option value="voucher_issue">MOE Issue: Voucher (Wrong facility / Expired / Incomplete)</option>
            <option value="sales_endorsement">MOE Issue: Sales Endorsement (Missing / Expired / Unclear)</option>
          </select>
        </div>
        <div id="issueOutput" class="sim-output" style="margin-top:14px;"></div>
      </div>

      <!-- TAB 4: BNC CUT-OFF & TALLY -->
      <div id="sim-bnc" class="sim-panel hidden">
        <div class="sim-header">
          <h2>BNC End-of-Shift Tally &amp; Change Fund Simulator</h2>
          <p class="muted">Practice counting cash on hand (excluding the ₱2,000 Change Fund) and identifying Tally, Shortage, or Excess.</p>
        </div>

        <div class="sim-grid">
          <div class="field">
            <label for="bncChangeFund">Change Fund (Separate)</label>
            <input id="bncChangeFund" type="number" class="sim-input" value="2000" />
          </div>
          <div class="field">
            <label for="bncCashOnHand">Cash Sales Counted on Hand (₱)</label>
            <input id="bncCashOnHand" type="number" class="sim-input" value="14500" />
          </div>
          <div class="field">
            <label for="bncExpected">BNC Expected Cash Sales (₱)</label>
            <input id="bncExpected" type="number" class="sim-input" value="14500" />
          </div>
          <div class="field">
            <label for="bncCollection">Collection Sales (₱)</label>
            <input id="bncCollection" type="number" class="sim-input" value="3200" />
          </div>
          <div class="field">
            <label for="bncMixed">Any Mixed Payment Today?</label>
            <select id="bncMixed">
              <option value="no">No</option>
              <option value="yes">Yes (e.g., Cash + GCash / Card)</option>
            </select>
          </div>
          <div class="field">
            <label for="bncWrongMode">Any Wrong Payment Mode Encoded?</label>
            <select id="bncWrongMode">
              <option value="no">No</option>
              <option value="yes">Yes (need to fix before posting)</option>
            </select>
          </div>
        </div>
        <div class="sim-actions">
          <button type="button" id="calcBncBtn" class="btn btn-primary">Run Cut-Off Tally Check</button>
        </div>
        <div id="bncOutput" class="sim-output hidden"></div>
      </div>
    </div>
  `;

  // Tab switching
  const tabs = container.querySelectorAll(".sim-tab");
  const panels = container.querySelectorAll(".sim-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.add("hidden"));
      tab.classList.add("active");
      document.getElementById(`sim-${tab.dataset.simtab}`).classList.remove("hidden");
    });
  });

  // --- TAB 1 LOGIC ---
  const simIsPet = document.getElementById("simIsPet");
  const simLastName = document.getElementById("simLastName");
  const simFirstName = document.getElementById("simFirstName");
  const lnCount = document.getElementById("lnCount");
  const fnCount = document.getElementById("fnCount");
  const simPtType = document.getElementById("simPtType");
  const simSource = document.getElementById("simSource");

  const SIM_SOURCES = {
    "WALK-IN": [
      "REFERRAL",
      "REFERRAL (SENIOR)",
      "REFERRAL (PWD)",
      "REFERRAL (MEMBER)",
      "REFERRAL (ANIMAL)",
      "DOCTORS REFERRAL (WI)",
      "DOCTORS REFERRAL (WI-SENIOR)",
      "DOCTORS REFERRAL (PWD)",
      "DOCTORS REFERRAL (MEMBER)",
      "DOCTORS REFERRAL (WI-ANIMAL)"
    ],
    "HMO/INSURANCE": [
      "MAXICARE",
      "MAXICARE (SENIOR)",
      "INTELLICARE (ASALUS)",
      "INTELLICARE (ASALUS) PWD",
      "INTELLICARE (ASALUS) SENIOR",
      "SUNLIFE"
    ],
    "CORPORATE": [
      "ABC (APE)",
      "MEDGROCER-ACCENTURE (APE)",
      "MEDGROCER-ACCENTURE (PEME)",
      "PUNONGBAYAN & ARAULLO (PEME)",
      "ARLINGTON MEMORIAL CHAPELS INC (APE) - MISWI"
    ],
    "CORPORATE HMO": [
      "MAXICARE-AFNI PHILIPPINES INC (PEME)",
      "INTELLICARE (ABENSON INC) APE"
    ],
    "STAT": [
      "STAT RUNNING DAY",
      "STAT RUNNING DAY (SENIOR)",
      "STAT RUNNING DAY (PWD)",
      "STAT RUNNING DAY (MEMBER)",
      "STAT NON-RUNNING DAY (WI)",
      "STAT NON-RUNNING DAY (WI-PWD)",
      "STAT NON-RUNNING DAY (WI-SENIOR)"
    ]
  };

  function refreshSimSources() {
    const list = SIM_SOURCES[simPtType.value] || [];
    simSource.innerHTML = list.map((s) => `<option value="${s}">${s}</option>`).join("");
  }
  simPtType.addEventListener("change", refreshSimSources);
  refreshSimSources();

  function updateCharCounts() {
    lnCount.textContent = `${simLastName.value.length} / 25`;
    fnCount.textContent = `${simFirstName.value.length} / 23`;
  }
  simLastName.addEventListener("input", updateCharCounts);
  simFirstName.addEventListener("input", updateCharCounts);
  updateCharCounts();

  simIsPet.addEventListener("change", () => {
    if (simIsPet.value === "pet") {
      simLastName.value = "HACHIKO-DOG";
      simFirstName.value = "(JUAN DELA CRUZ)";
      simPtType.value = "WALK-IN";
      refreshSimSources();
      simSource.value = "DOCTORS REFERRAL (WI-ANIMAL)";
    } else {
      simLastName.value = "DELA CRUZ";
      simFirstName.value = "JUAN JR DE JESUS";
    }
    updateCharCounts();
  });

  document.getElementById("simValidateBtn").addEventListener("click", () => {
    const dobVal = document.getElementById("simDob").value;
    const idType = document.getElementById("simIdType").value;
    const idVal = document.getElementById("simIdVal").value.trim();
    const clinician = document.getElementById("simClinician").value.trim();
    const testCount = document.getElementById("simTestCount").value;
    const out = document.getElementById("simWeblisOutput");

    let age = null;
    if (dobVal) {
      const dob = new Date(dobVal);
      const today = new Date();
      age = today.getFullYear() - dob.getFullYear();
      const m = today.getMonth() - dob.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    }

    const checks = [];
    if (simIsPet.value === "pet") {
      const petOk = simLastName.value.includes("-") && simFirstName.value.startsWith("(") && simFirstName.value.endsWith(")");
      checks.push(petOk
        ? "Pet Format OK: Last Name = PET-ANIMAL, First Name = (OWNER)."
        : "Pet Format Warning: Use PET-ANIMAL in Last Name and (OWNER NAME) in parentheses in First Name.");
    } else {
      checks.push(`Name Length OK: Last Name (${simLastName.value.length}/25), First+Middle (${simFirstName.value.length}/23).`);
    }

    if (age !== null) {
      checks.push(`Computed Age: ${age} yrs old. ${age >= 60 ? "Senior (>=60): Sr. Citizen ID* START WEB CAM appears!" : "Under 60: Sr. Citizen ID webcam trigger hidden."}`);
    }

    if (idType !== "NONE") {
      if (idType === "PWD" && !idVal.toUpperCase().includes("ISSUED")) {
        checks.push("PWD ID Warning: Include ISSUED: MM-DD-YYYY so START WEB CAM appears (and check 3–5 yrs validity).");
      } else if (!idVal.includes("#")) {
        checks.push(`ID Format Warning: Indicate ID code then '#' before ID number (e.g., ${idType}#12345).`);
      } else {
        checks.push(`ID Format OK (${idType}): ${idVal}`);
      }
    }

    if (clinician && !/^[A-Za-zÑñ\s-]+,\s+[A-Za-zÑñ\s.-]+$/.test(clinician)) {
      checks.push("Clinician Format Warning: Use LAST NAME, GIVEN NAME (e.g., PE, ANGELIQUE).");
    } else if (clinician) {
      checks.push(`Clinician Format OK: ${clinician.toUpperCase()}`);
    }

    if (testCount === "clinical_trial") {
      checks.push("Patient Photo: EXEMPTED (Clinical Trial).");
    } else {
      checks.push("Patient Photo: REQUIRED — Inform patient that photo will be taken for record purposes.");
    }

    const slips = [];
    if (testCount === "charge") {
      slips.push("Routing Slip ONLY (required for all CHARGE transactions)");
    } else if (testCount === "cash_multi") {
      slips.push("Service Invoice + Order Slip + Routing Slip (multiple tests/sections)");
    } else if (testCount === "cash_img") {
      slips.push("Service Invoice + Order Slip (2 copies: extra copy for Imaging)");
    } else {
      slips.push("Service Invoice + Order Slip (no Routing Slip needed for single cash test)");
    }
    if (simPtType.value === "STAT") {
      slips.push("Mark STAT on Order Slip using RED INK + Black marker on container (Test, Date, TC, Name)");
    }

    out.className = "sim-output";
    out.innerHTML = `
      <h4>Validation &amp; Slip Preview</h4>
      <ul>${checks.map((c) => `<li>${c}</li>`).join("")}</ul>
      <p><strong>Documents to Issue:</strong> ${slips.join(" | ")}</p>
    `;
    out.classList.remove("hidden");
  });

  // --- TAB 2 LOGIC ---
  document.getElementById("calcStatBtn").addEventListener("click", () => {
    const cat = document.getElementById("statCategory").value;
    const run = document.getElementById("statRunning").value;
    const pt = document.getElementById("statPatient").value;
    const base = Number(document.getElementById("statPrice").value) || 0;

    const surchargeRate = run === "running" ? 0.5 : 1.0;
    const surcharge = base * surchargeRate;
    const total = base + surcharge;

    let src = "STAT RUNNING DAY";
    if (run === "running") {
      if (pt === "senior") src = "STAT RUNNING DAY (SENIOR)";
      else if (pt === "pwd") src = "STAT RUNNING DAY (PWD)";
      else if (pt === "member") src = "STAT RUNNING DAY (MEMBER)";
    } else {
      if (pt === "senior") src = "STAT NON-RUNNING DAY (WI-SENIOR)";
      else if (pt === "pwd") src = "STAT NON-RUNNING DAY (WI-PWD)";
      else src = "STAT NON-RUNNING DAY (WI)";
    }

    const feeCodes = {
      lab: "SRCM7X (Chemistry 7X, if applicable)",
      ecg: "STECG8",
      utz: "STUTZ8",
      xray: "STCXR8",
      "2decho": "ST2DE8",
      treadmill: "STTRM8"
    };

    const approval =
      cat !== "lab"
        ? "Verify with Imaging Section if there is an AVAILABLE & WILLING DOCTOR to read the result."
        : run === "nonrunning"
        ? "MUST BE APPROVED by Laboratory Managers before offering to patient."
        : "No Lab Manager approval needed if within cut-off and release time can be met.";

    const out = document.getElementById("statOutput");
    out.className = "sim-output";
    out.innerHTML = `
      <p><strong>Source Code:</strong> <code>${src}</code></p>
      <p><strong>STAT Surcharge:</strong> +${surchargeRate * 100}% (+₱${surcharge.toFixed(2)}) &rarr; <strong>Total: ₱${total.toFixed(2)}</strong></p>
      <p><strong>Item / StatFee Code:</strong> <code>${feeCodes[cat]}</code></p>
      <p><strong>Lab TAT:</strong> 1.5 hours after messenger specimen arrival (Routine is 4 hrs)</p>
      <p><strong>Approval Rule:</strong> ${approval}</p>
      <p><strong>Labeling:</strong> Mark <code>STAT</code> in <strong>RED INK</strong> on Order Slip; write test name, Date, TC, and patient name in <strong>BLACK marker</strong> on container.</p>
    `;
    out.classList.remove("hidden");
  });

  document.getElementById("checkAddlBtn").addEventListener("click", () => {
    const first = document.getElementById("addlFirst").value;
    const second = document.getElementById("addlSecond").value;
    const out = document.getElementById("addlOutput");

    let msg = "";
    if (second === "ua") {
      msg = "<strong>NOT DEPENDENT:</strong> Urine specimen is required (cannot use blood tube). Explain to patient that urine collection is needed.";
    } else if (first === "fbs" && second === "lipid") {
      msg = "<strong>Scenario 1 (Dependent — 1 Sample):</strong> Same section (CHEM), same tube (GOLD), same specimen (SERUM). <strong>No need for another tube.</strong>";
    } else if (first === "crea" && second === "tsh") {
      msg = "<strong>Scenario 2 (Dependent — 1 Sample):</strong> Different section (CHEM vs IMMUNO), same tube (GOLD), same specimen (SERUM). Share sample if patient doesn't want another extraction.";
    } else if (first === "pkg1_cbc" && second === "cea_hba1c") {
      msg = "<strong>Scenario 3 (Dependent — 2 Samples):</strong> Print 1 OS copy and <strong>stamp with ADDL</strong>. Encode in separate transaction and put <code>ADDL TO lab no. ____</code> in <strong>Clinical Info</strong>.";
    } else if (first === "cbc" && second === "coombs") {
      msg = "<strong>Scenario 4 (Different Tube/Supply):</strong> Same section (HEMA), EDTASI vs EDTASI+REDSI. Write additional lab no. near original lab no. on PRS/DRS using <strong>RED ballpen</strong> + <code>ADDL TO lab no. ____</code> in Clinical Info.";
    } else {
      msg = "Check Tube Supply &amp; Specimen Type in Lab Test Info: if same tube &amp; specimen, sample can be shared (encode <code>ADDL TO lab no. ____</code> in Clinical Info); if different tube/specimen, another extraction or tube is required.";
    }

    out.className = "sim-output";
    out.innerHTML = `<p>${msg}</p>`;
    out.classList.remove("hidden");
  });

  // --- TAB 3 LOGIC ---
  const ISSUES = {
    not_found: {
      proceed: "HOLD / DO NOT ENCODE UNDER CORPORATE",
      escalate: "Client (HR)",
      salesHelpdesk: "No",
      script: "Hi Ma'am/Sir! May na-receive po ba kayo na confirmation email? Kung wala po, makisuyo na lang po pa-coordinate kay HR na mag-create ng endorsement sa LOA dashboard para ma-process po natin. Thank You."
    },
    expired: {
      proceed: "HOLD — Expired Endorsement",
      escalate: "Client (HR)",
      salesHelpdesk: "No",
      script: "Hi Ma'am/Sir, expired na po yung endorsement niyo. Kindly request your HR to update the validity date para ma-process po natin. Thank You."
    },
    cancelled: {
      proceed: "HOLD — Cancelled Endorsement",
      escalate: "Client (HR)",
      salesHelpdesk: "No",
      script: "Hi Ma'am/Sir, cancelled na po yung endorsement niyo. Please inform your HR to create a new one so we can process your transaction. Thank You."
    },
    major_mismatch: {
      proceed: "HOLD — Major Name Mismatch (does not match valid ID)",
      escalate: "Client (HR)",
      salesHelpdesk: "No",
      script: "Hi Ma'am/Sir, please pa inform lang po si HR niyo po to please correct your name sa endorsement, hindi po kasi matched sa valid ID niyo po para ma-process po natin. Thank You."
    },
    minor_typo: {
      proceed: "PROCEED — Minor typo (1–2 letters only)",
      escalate: "None (Direct Web LIS edit)",
      salesHelpdesk: "No",
      script: "Proceed with encoding and correct the name in Web LIS based on the valid ID presented."
    },
    wrong_dob: {
      proceed: "PROCEED — Wrong DOB/Gender",
      escalate: "None (No need to inform HR)",
      salesHelpdesk: "No",
      script: "No need to inform HR. Staff can update directly in Web LIS based on valid ID presented."
    },
    wrong_branch: {
      proceed: "HOLD — Cannot view endorsement",
      escalate: "Client (HR)",
      salesHelpdesk: "No",
      script: "Hi Ma'am/Sir! Ang endorsement niyo po ay naka-tag sa ibang branch. Please pa-inform si HR to change the selected branch para makita po namin yung endorsement niyo po. Thank You."
    },
    unclear_pkg: {
      proceed: "VERIFY WITH HR FIRST",
      escalate: "Client (HR)",
      salesHelpdesk: "No",
      script: "Hi Ma'am/Sir, please pa-verify po sa HR niyo po if package po gagawin or yung individual lang po, meron po kasi naka-note sa remarks (WEBLIS) na test/s lang po pero me naka select sila na package. Thank You."
    },
    new_early_normal: {
      proceed: "ACCOMMODATE (Status is NEW)",
      escalate: "None",
      salesHelpdesk: "No",
      script: "Accommodate as long as LOA Status is 'NEW', even if visit is Early or Past the appointment date."
    },
    new_early_accenture: {
      proceed: "DO NOT ACCOMMODATE EARLY VISITS (Exception!)",
      escalate: "Client / Reschedule on appointment date",
      salesHelpdesk: "No",
      script: "EXCEPTION: Under 142905 Medgrocer – Accenture PEME, Do NOT accommodate early visits."
    },
    internet_manual: {
      proceed: "CONTACT IT HELPDESK (Not Sales Helpdesk)",
      escalate: "IT Helpdesk",
      salesHelpdesk: "No",
      script: "Email IT Helpdesk with: 1) Transaction Date, 2) Patient's full name, 3) Lab number so they can tag the endorsement as served."
    },
    cash_old_form: {
      proceed: "PROCEED (Cash Corporate)",
      escalate: "None",
      salesHelpdesk: "No",
      script: "Proceed if PX knows Company Name & Tests/Package. Have them sign the referral form or PRS as confirmation, then scan & save a copy."
    },
    charge_old_form: {
      proceed: "DO NOT PROCEED (Charge Corporate requires NEW Version ONLY & complete details)",
      escalate: "Client (HR)",
      salesHelpdesk: "No",
      script: "Advise patient to coordinate with HR to secure an updated NEW Version referral form with complete details."
    },
    feu_range: {
      proceed: "PROCEED if within 7 days after END DATE",
      escalate: "Follow JO (119583 Far Eastern University)",
      salesHelpdesk: "No",
      script: "Use the END DATE of the date range as reference for counting 7-day validity (e.g., June 10–20 -> expires June 21 + 7 days per JO)."
    },
    cash_to_charge: {
      proceed: "NOT ALLOWED",
      escalate: "Requires BOTH Account Holder and Accounting approval",
      salesHelpdesk: "Only if Account Holder + Accounting approve",
      script: "Cash -> Charge is not allowed unless approved by both Account Holder and Accounting."
    },
    charge_to_cash: {
      proceed: "ALLOWED if patient agrees to pay in cash",
      escalate: "None (Follow JO)",
      salesHelpdesk: "No",
      script: "Use same source and package MOD; follow JO."
    },
    voucher_issue: {
      proceed: "HOLD / ESCALATE",
      escalate: "Sales Helpdesk / Account Holder",
      salesHelpdesk: "YES",
      script: "Voucher (wrong facility, expired, incomplete details) -> Raise to Sales Helpdesk / Account Holder."
    },
    sales_endorsement: {
      proceed: "HOLD / ESCALATE",
      escalate: "Sales Helpdesk",
      salesHelpdesk: "YES",
      script: "Sales Endorsement (controlled by Sales Encoder) -> Missing/Expired/Unclear tests -> Raise to Sales Helpdesk."
    }
  };

  const issueSelect = document.getElementById("issueSelect");
  const issueOutput = document.getElementById("issueOutput");
  function renderIssue() {
    const d = ISSUES[issueSelect.value];
    issueOutput.innerHTML = `
      <p><strong>Action:</strong> ${d.proceed}</p>
      <p><strong>Raise to Sales Helpdesk?</strong> <code>${d.salesHelpdesk}</code> | <strong>Escalate to:</strong> <code>${d.escalate}</code></p>
      <p><strong>CCS Script / Rule:</strong> ${d.script}</p>
    `;
  }
  issueSelect.addEventListener("change", renderIssue);
  renderIssue();

  // --- TAB 4 LOGIC ---
  document.getElementById("calcBncBtn").addEventListener("click", () => {
    const cf = Number(document.getElementById("bncChangeFund").value) || 0;
    const cash = Number(document.getElementById("bncCashOnHand").value) || 0;
    const exp = Number(document.getElementById("bncExpected").value) || 0;
    const col = Number(document.getElementById("bncCollection").value) || 0;
    const mixed = document.getElementById("bncMixed").value;
    const wrongMode = document.getElementById("bncWrongMode").value;

    const diff = cash - exp;
    let statusText = "";
    if (diff === 0) {
      statusText = `<span style="color:var(--correct-text);font-weight:700;">TALLY! (₱0.00 difference)</span>`;
    } else if (diff < 0) {
      statusText = `<span style="color:var(--wrong-text);font-weight:700;">SHORTAGE of ₱${Math.abs(diff).toFixed(2)}</span> — Encoder-cashier must pay for the balance within the day.`;
    } else {
      statusText = `<span style="color:var(--partial-text);font-weight:700;">EXCESS of ₱${diff.toFixed(2)}</span> — Surrender ALL sales (including excess) and report to Supervisor/Deputy/OIC or Head Cashier.`;
    }

    const out = document.getElementById("bncOutput");
    out.className = "sim-output";
    out.innerHTML = `
      <p><strong>Result:</strong> ${statusText}</p>
      <p><strong>Change Fund:</strong> ₱${cf.toFixed(2)} — Keep SEPARATE from sales (do NOT include in Cash Sales total).</p>
      <p><strong>Daily Sales Report Logbook:</strong> Cash = ₱${cash.toFixed(2)} | Collection = ₱${col.toFixed(2)} (note Lab No.) &rarr; Put endorsed cash in <strong>Mesh Bag</strong> for Supervisor/Head Cashier.</p>
      ${mixed === "yes" ? `<p><strong>Mixed Payment Rule:</strong> Change payment mode to <code>CHARGE</code> and identify any deleted mixed-payment transactions.</p>` : ""}
      ${wrongMode === "yes" ? `<p><strong>Wrong Payment Mode:</strong> Do NOT delete! Use <strong>CPM (Change Payment Mode)</strong> BEFORE posting cut-off (ask Supervisor approval).</p>` : ""}
      <p><strong>Shortcuts:</strong> <code>F1</code> Cashier | <code>F6</code> LOA Checking | <code>F12</code> Change Cash</p>
    `;
    out.classList.remove("hidden");
  });
}
