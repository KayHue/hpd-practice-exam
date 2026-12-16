const SECTIONS = {
  overview: {
    heroTitle: "Station 1: Welcoming & Queuing Rotation (End-to-End)",
    heroDesc: "Follow this exact Step 1 to Step 7 playbook when you are assigned to the Welcoming / Queuing / Customer Service counter.",
    html: `
      <div class="card">
        <h3>End-to-End Flow at the Welcoming &amp; Queuing Station</h3>
        <div class="flow-steps">
          <div class="flow-step"><span class="step-tag">Step 1</span><strong>Greet &amp; Welcome</strong><p>Eye contact, warm smile, open posture, Corex greeting.</p></div>
          <div class="flow-step"><span class="step-tag">Step 2</span><strong>Identify Purpose &amp; Type</strong><p>Walk-In, HMO, Corporate, STAT, or Specimen Drop-off.</p></div>
          <div class="flow-step"><span class="step-tag">Step 3</span><strong>Check Preps &amp; Upsell</strong><p>Check Lab Test Info, fasting/LMP, offer packages.</p></div>
          <div class="flow-step"><span class="step-tag">Step 4</span><strong>Ask Payment &amp; IDs</strong><p>Cash? Ask for Senior/PWD/Pag-IBIG 5% ID.</p></div>
          <div class="flow-step"><span class="step-tag">Step 5</span><strong>Verify Record</strong><p>Pull up in HPD Queuing System (5-Point Check).</p></div>
          <div class="flow-step"><span class="step-tag">Step 6–7</span><strong>Generate Queue &amp; Direct</strong><p>Select R0344/S1815/H0817/C0097/V0982 &amp; direct to waiting area.</p></div>
        </div>
      </div>

      <div class="card">
        <h3>Step 1 &amp; Step 2: Greet the Patient &amp; Identify Purpose of Visit</h3>
        <div class="script-box">
          <span class="script-label">Corex Welcoming &amp; Queuing Spiel (Standard &amp; Guided)</span>
          <div class="script-quote">"Good day po. Welcome to HPD (Branch Name)!"</div>
          <div class="script-quote">"Ano po ang maitutulong ko sa inyo? / Ano po ang kailangan nila? Ano pong tests ang ipagagawa nila?"</div>
          <small><strong>Signals:</strong> Eye contact, warm smile, open body direction, open palm when pointing, relaxed tone of voice.</small>
        </div>
        <ul>
          <li><strong>If Corporate Patient:</strong> Ask the 2 Corporate Screening Questions:
            <div class="script-box">
              <div class="script-quote">"Good Morning, verify ko lang po kung anong company po kayo?"</div>
              <div class="script-quote">"Confirm ko lang din po kung papasok pa lang kayo ng company or nagwowork na sa company?"</div>
              <small>Papasok pa lang = <strong>PEME</strong> (Pre-Employment) | Nagwowork na = <strong>APE</strong> (Annual Physical Exam).</small>
            </div>
          </li>
          <li><strong>If STAT (Rush) Request:</strong> Ask the 3 STAT Questions:
            <div class="script-box">
              <div class="script-quote">1. "Anong pong test ang gagawin?" &bull; 2. "Para saan po ito gagamitin?" &bull; 3. "Anong oras po kailangan ang result?"</div>
            </div>
          </li>
        </ul>
        <div class="callout">
          <strong>Corex De-Escalation (When patient avoids confrontation / is very apologetic):</strong><br/>
          &bull; <em>Be gentle and patient</em> &rarr; Calm tone of voice<br/>
          &bull; <em>Focus on working together and support</em> &rarr; Gentle touch<br/>
          &bull; <em>Provide reassurance</em> &rarr; Open, relaxed posture
        </div>
      </div>

      <div class="card">
        <h3>Step 3: Check Test Availability, Preparations &amp; Upsell Packages</h3>
        <ul>
          <li>Open <code>Web LIS &rarr; Reference &rarr; Lab Test Info</code> to check prices, promos, schedules (Daily vs Non-Running Day), Cut-off, and TAT.</li>
          <li><strong>Ask LMP if female doing U/A, F/A, or Gyne:</strong> <em>"Ma'am, kailan po ang first at last day ng last menstruation niyo?"</em> (Collect U/A &amp; F/A <strong>after 3 days of last mens / 4th day</strong>).</li>
          <li><strong>Key Preps:</strong> FBS (8–12h fast, water OK, Gold), Lipid (10–12h fast, Gold), Urinalysis (midstream, Weebag for toddler), Fecalysis (30m mushy / 1h formed), Semen (2–7d abstinence, pre-weighed wide-mouth), Lower UTZ (Full bladder), Upper UTZ (6h NPO), Whole UTZ (Full bladder + 6h NPO).</li>
          <li><strong>Upselling Packages (Topic 5):</strong> Offer packages when PX visits: (1) without a doctor's request but knows the specific lab test needed, (2) without a doctor's request but has a general health concern, or (3) with a doctor's request matching an available test package.
            <div class="callout warn" style="margin-top:6px;">
              <strong>Package Discount Rules:</strong><br/>
              &bull; This package already includes a discount.<br/>
              &bull; It is <strong>NOT</strong> eligible for Senior Citizen, PWD, or Pag-ibig.<br/>
              &bull; It is <strong>NOT in conjunction with other promos or discounts</strong>.<br/>
              &bull; Exception: <strong>HealthCard / HMO</strong> discount for patients with Diabetes (PWD).
            </div>
          </li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 4 &amp; Step 5: Payment Mode, IDs &amp; Record Verification</h3>
        <ul>
          <li><strong>Ask Mode of Payment:</strong> If <strong>CASH</strong>, always ask if they have a discount ID (Senior 60+, PWD valid 3–5 yrs, Pag-IBIG Loyalty 5% Walk-In). <em>If PWD has apparent disability with expired/no PWD ID, ask for an alternative government ID as support.</em></li>
          <li><strong>Pull Up / Create Record in HPD Queuing System:</strong>
            <div class="script-box">
              <div class="script-quote">"May record na po ba tayo sa Hi-Precision?"</div>
              <div class="script-quote">"Verify lang po namin ang information dito sa form... Ito po ba ang tamang address ninya? Mobile number po?"</div>
            </div>
            Perform the <strong>5-Point Check</strong>: Name, Contact #, Birthdate, Address, Middle Name. (Queuing System verifies records across <em>any branch</em>).
          </li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 6 &amp; Step 7: Select Queue Category, Generate Queue Number &amp; Direct</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Category &amp; Code</th><th>Prefix</th><th>Who Goes Here?</th></tr></thead>
            <tbody>
              <tr><td><strong>REGULAR</strong> <code>R0344</code></td><td><code>R</code></td><td>With/without Doctor's Request; Approved HMO LOA (non-priority).</td></tr>
              <tr><td><strong>SENIOR / PWD</strong> <code>S1815</code></td><td><code>S</code></td><td><span class="badge badge-green">PRIORITY (NUM ONLY)</span> Senior (60+), valid PWD, Pregnant, Infant/Toddler (0–3), Adult w/ infant/toddler, Approved LOA (priority).</td></tr>
              <tr><td><strong>HMO / INSURANCE</strong> <code>H0817</code></td><td><code>H</code></td><td>HMO card <strong>for approval</strong> (<em>papa-approve pa lang</em>); Under Insurance.</td></tr>
              <tr><td><strong>CORPORATE</strong> <code>C0097</code></td><td><code>C</code></td><td>APE/PEME under Corporate or Corporate HMO; Sales Portal endorsement; Corporate LOA.</td></tr>
              <tr><td><strong>OTHERS</strong> <code>V0982</code></td><td>—</td><td>VIP/Artista (Sales/mgmt endorsed), Clinical Trial, Specimen brought in, Appointment for Imaging.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="script-box">
          <span class="script-label">Corex Handing Queue Number &amp; Next Steps</span>
          <div class="script-quote">"Ito po ang queue number ninyo at lalabas ito sa monitor. Kapag lumabas na po sa monitor, proceed na lang po kayo sa counter number for payment."</div>
          <div class="script-quote">"Upo muna po tayo sa waiting area. Pakihintay na lang po na matawag ang encoder or ang inyong queue number sa monitor."</div>
        </div>
        <div class="callout">
          <strong>If Answering Reception Phone:</strong> Answer promptly by the <strong>2nd or 3rd ring</strong>: <em>"Thank you for calling Hi-Precision! This is (First Name), how may I help you?"</em> &rarr; <em>"Is there anything else I can help you with? Thank you for calling Hi-Precision!"</em>
        </div>
      </div>
    `
  },

  queuing: {
    heroTitle: "Station 2: Encoding Rotation — Web LIS (End-to-End)",
    heroDesc: "Follow this exact Step 1 to Step 6 playbook when assigned to Encoding: calling the patient, checking portals/LOAs, registering, billing, STAT, and Additional Tests.",
    html: `
      <div class="card">
        <h3>End-to-End Flow at the Encoding Station</h3>
        <div class="flow-steps">
          <div class="flow-step"><span class="step-tag">Step 1</span><strong>Call Queue &amp; Get Forms</strong><p>Call Queue Number, ask for PRS, doctor's request, IDs/LOA.</p></div>
          <div class="flow-step"><span class="step-tag">Step 2</span><strong>Verify Portals / LOAs</strong><p>Corporate? Check JOVIEW &amp; LOA Dashboard. HMO? Get approval.</p></div>
          <div class="flow-step"><span class="step-tag">Step 3</span><strong>Search Web LIS</strong><p>Verify PID, Middle Name, Birthdate; check multiple PIDs.</p></div>
          <div class="flow-step"><span class="step-tag">Step 4</span><strong>Register / Update (1–13)</strong><p>25/23 chars, Alt+165, DPA today, ID#, Photo script.</p></div>
          <div class="flow-step"><span class="step-tag">Step 5</span><strong>Encode Bill (1–12)</strong><p>Patient Type, Source, Clinician, Clinical Info, Remarks, Tests.</p></div>
          <div class="flow-step"><span class="step-tag">Step 6</span><strong>STAT / Add'l / Delete</strong><p>Handle rush fees (+50%/+100%), ADDL stamps, or Sup deletion.</p></div>
        </div>
      </div>

      <div class="card">
        <h3>Step 1: Call the Patient &amp; Collect Documents</h3>
        <div class="script-box">
          <span class="script-label">Corex Encoding &amp; Cashiering Spiel</span>
          <div class="script-quote">"Patient (Queue Number), please proceed to the Customer Service Counter ___." &rarr; "Thank you."</div>
          <div class="script-quote">"Pwede pong mahiram ang mga forms?... Salamat po!"</div>
        </div>
      </div>

      <div class="card">
        <h3>Step 2: Pre-Encoding Portal &amp; LOA Checks (If Corporate or HMO)</h3>
        <ul>
          <li><strong>If Corporate:</strong> Open <strong>Sales Portal</strong> (<code>http://io.hpdlab.com:91/JO/JOVIEW</code>) &rarr; search company &rarr; check <strong>Branch, Source, Mode of Payment, Mode of Endorsement</strong>.
            <ul>
              <li><em>LOA Dashboard:</em> Check Status. <code>NEW</code> = accommodate (<strong>EXCEPT 142905 Medgrocer-Accenture PEME: do NOT accommodate early visits</strong>). Wrong DOB/Gender or minor 1–2 letter typo = edit directly in Web LIS. Name not found / Expired / Cancelled / Major mismatch / Wrong branch / Unclear package = refer to HR (Client). Internet down/manual encoding = email <strong>IT Helpdesk</strong> (Date, Full Name, Lab No.).</li>
              <li><em>Referral Form:</em> Cash = Old/New OK (if incomplete/unavailable, proceed if PX knows Company &amp; Tests and signs PRS/form, scan copy). Charge = <strong>NEW Version ONLY</strong> (incomplete/old = Do Not Proceed; <strong>119583 FEU</strong> uses End Date of range to count 7-day validity).</li>
            </ul>
          </li>
          <li><strong>If HMO:</strong>
            <ul>
              <li><em>For Approval:</em> Need HMO Card + Valid ID + Accredited Doctor's request w/ diagnosis. Obtain approval via (1) Veridata/Medlink, (2) HMO Hotline, (3) Provider Portal, or (4) Branch HMO Program (BHA). Compute test amount using HMO name as Source. Write Approval Code &amp; Agent Name!</li>
              <li><em>With Approval:</em> Need Valid ID + Valid LOA (2 days + day of approval, 6 requirements) + Tagged to your branch (if not, call HMO to re-tag &amp; get agent name).</li>
            </ul>
          </li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 3 &amp; Step 4: Search Web LIS &amp; Complete Patient Registration (Fields 1–13)</h3>
        <ul>
          <li><strong>Search:</strong> By <code>Last Name, First Name</code>, <code>PID</code> (<code>D0557878</code>), or <code>Birth Date (MM-DD-YYYY)</code>. Verify Middle Name &amp; Birthdate. If 2+ PIDs found &rarr; type <code>PX HAS MULTIPLE PIDs</code> in Remarks.</li>
          <li><strong>Special Name Formats:</strong> Suffix (Jr./Sr./II) goes in <strong>First Name</strong> (<code>DELA CRUZ</code> / <code>JUAN JR DE JESUS</code>). Pet/Animal: Last = <code>HACHIKO-DOG</code>, First = <code>(JUAN DELA CRUZ)</code>.</li>
          <li><strong>Fields 1–13:</strong> Last Name max <strong>25 chars</strong> (<code>Alt + 165</code> = <code>&Ntilde;</code>); First+Middle max <strong>23 chars</strong>; Birthdate <code>MM-DD-YYYY</code>; Existing DPA = <code>USE DATE TODAY</code>; Telephone = <code>0</code> or <code>N/A</code> if none; Sr. Citizen ID* (age 60+, <code>SC#4434</code> &rarr; <code>START WEB CAM</code>); PWD ID (<code>#137404 / ISSUED: 05-12-2021</code> &rarr; <code>START WEB CAM</code>); ID Codes (<code>SC</code>, <code>PWD</code>, <code>PP</code>, <code>LTD</code>, <code>UMID</code>, <code>VIN</code>, <code>SSS</code>, <code>PHIC</code>, <code>TIN</code>, <code>PID</code>, <code>OFW</code>, <code>PRC</code>, <code>PSN</code>); HMO Card (<code>MAXICARE: 1168-... / HEWL</code>).</li>
          <li><strong>Patient's Photo:</strong> <strong>Inform</strong> (don't ask permission): <em>"Ma'am/Sir, kukuhanan lang po namin kayo ng photo for record purposes."</em> Required for all <strong>except Clinical Trial</strong>.</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 5: Encode Transaction on Customer Bills Page (Fields 1–12)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Field</th><th>What to Encode / Select</th></tr></thead>
            <tbody>
              <tr><td><strong>1. PID / 2. PN</strong></td><td>PID auto-assigned (uneditable); PN = Queue Number.</td></tr>
              <tr><td><strong>3. Patient Type / 4. Source</strong></td><td>
                &bull; <strong>WALK-IN</strong> (Personal pay, incl. self-paid PEME): <code>REFERRAL</code> (no doc / doc not tagged / prefers not to encode) or <code>DOCTORS REFERRAL</code> (doc tagged). Senior+PWD = Senior.<br/>
                &bull; <strong>HMO/INSURANCE</strong>: Provider name (e.g. <code>MAXICARE</code>, <code>INTELLICARE (ASALUS) PWD</code>, <code>SUNLIFE</code>).<br/>
                &bull; <strong>CORPORATE</strong>: Company + Exam (<code>MEDGROCER-ACCENTURE (APE)</code>, <code>- MISWI</code> if on-site mission completion).<br/>
                &bull; <strong>CORPORATE HMO</strong>: HMO + Company (<code>MAXICARE-AFNI PHILIPPINES INC (PEME)</code>).
              </td></tr>
              <tr><td><strong>5. Clinician's Name</strong></td><td><code>LAST NAME, GIVEN NAME</code> (e.g., <code>PE, ANGELIQUE</code>). <code>1 doc per transaction</code>.</td></tr>
              <tr><td><strong>6. Clinical Info</strong></td><td><code>LM</code>, <code>LMP</code>, <code>3 DAYS ABSTINENCE</code>, or <code>ADDL TO lab no. ____</code>.</td></tr>
              <tr><td><strong>7. Remarks</strong></td><td>Walk-In: PX email/address, Dr.'s name (if not tagged). HMO/Corp: Company address, ID Presented.</td></tr>
              <tr><td><strong>8–12. OR, Item, MOP, Ref</strong></td><td>Item Description = test code (<code>_S</code> Senior, <code>_W</code> PWD, <code>PAPSM</code>/<code>PAPSMO</code>, <code>UA</code>/<code>URINUF</code>/<code>URINAL</code>, <code>CLM1V</code>/<code>CLM1VA</code>/<code>CLM1R</code>/<code>CLM1RA</code>, Animal <code>A</code>/<code>C</code>, Imaging <code>AP</code>/<code>L</code>/<code>P</code>). Accounting Ref Num = <strong>HMO Approval Code</strong>.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>Step 6: Special Cases (STAT, Additional Tests &amp; Deletion)</h3>
        <ul>
          <li><strong>STAT:</strong> Running Day = <strong>+50%</strong> (<code>STAT RUNNING DAY</code>, no Lab Mgr approval if within cut-off). Non-Running Day = <strong>+100%</strong> (<code>STAT NON-RUNNING DAY (WI)</code>, <strong>must be approved by Lab Managers</strong>). Imaging STAT = verify <strong>available &amp; willing doctor</strong>. Mark <code>STAT</code> on OS in <strong>RED INK</strong>; write Test, Date, TC, Px Name on container in <strong>BLACK marker</strong>. Lab TAT: Routine <code>4 hrs</code> | STAT <code>1.5 hrs</code>.</li>
          <li><strong>Additional Tests:</strong> Dependent (same tube/specimen) &rarr; share sample. Not Dependent &rarr; explain another extraction/collection needed. Scenario 3 (2 samples, same tubes) &rarr; print 1 OS copy, <strong>stamp <code>ADDL</code></strong>, put <code>ADDL TO lab no. ___</code> in Clinical Info. Scenario 4 (different tube, e.g. Coombs) &rarr; write add'l lab no. on PRS/DRS using <strong>RED ballpen</strong> + <code>ADDL TO lab no. ___</code>.</li>
          <li><strong>Deletion:</strong> Valid for PX request, wrong PID/source/test/doc/supply (NOT wrong payment mode — use <code>CPM</code>). Ask <strong>Supervisor approval</strong> after deleting.</li>
        </ul>
      </div>
    `
  },

  cashiering: {
    heroTitle: "Station 3: Cashiering & BNC Cut-Off Rotation (End-to-End)",
    heroDesc: "From securing your ₱2,000 Change Fund at start of shift, collecting payment & issuing slips, to end-of-shift BNC tallying and Mesh Bag endorsement.",
    html: `
      <div class="card">
        <h3>End-to-End Flow at the Cashiering Station</h3>
        <div class="flow-steps">
          <div class="flow-step"><span class="step-tag">Start of Shift</span><strong>Secure Change Fund</strong><p>Receive ₱2,000 Change Fund (bills &amp; coins) separately.</p></div>
          <div class="flow-step"><span class="step-tag">During Shift</span><strong>Collect Payment</strong><p>Cash, Card (2 slips), GCash/Maya/Starpay, or Charge/LOA.</p></div>
          <div class="flow-step"><span class="step-tag">During Shift</span><strong>Issue Slips &amp; Forms</strong><p>Service Invoice, Order Slip (+Imaging copy), Routing Slip, Consents.</p></div>
          <div class="flow-step"><span class="step-tag">Before Cut-Off</span><strong>Fix Modes (CPM/CM)</strong><p>Use CPM before posting (never delete); Mixed &rarr; CHARGE.</p></div>
          <div class="flow-step"><span class="step-tag">Cut-Off</span><strong>Tally in BNC (F1)</strong><p>Count cash (exclude Change Fund), Get Data, check Shortage/Excess.</p></div>
          <div class="flow-step"><span class="step-tag">End of Shift</span><strong>Logbook &amp; Mesh Bag</strong><p>Log sales, Sup initials, cash in Mesh Bag, return ₱2,000 separately.</p></div>
        </div>
      </div>

      <div class="card">
        <h3>During Shift: Payment Collection &amp; Exact Slips to Issue</h3>
        <ul>
          <li><strong>Payment Modes &amp; Ref Types:</strong> Cash, Credit Card (<strong>2 slips: 1 HP, 1 Customer</strong>), <code>GCASH</code>, <code>MAYA QR</code>, <code>STARPAY</code>, <code>Cif</code>, <code>Flight No.</code>, <code>Employee ID</code>, <code>ORIGINAL LAB NUMBER</code>.</li>
          <li><strong>Payment Switching Rules:</strong> <code>Cash &rarr; Charge</code> is <strong>NOT ALLOWED</strong> unless approved by <strong>both Account Holder &amp; Accounting</strong>. <code>Charge &rarr; Cash</code> is <strong>ALLOWED</strong> if PX agrees to pay cash (follow JO).</li>
          <li><strong>Which Slips/Forms to Give the Patient:</strong>
            <ul>
              <li><strong>Service Invoice:</strong> Given to walk-in paying patients (Cash or Mixed).</li>
              <li><strong>Order Slip (OS):</strong> Given to walk-in patients (<strong>give another copy</strong> if patient has Imaging).</li>
              <li><strong>Routing Slip:</strong> Required for 2+ specimen types, 2+ tests in different sections, 2+ imaging procedures, OR <strong>ANY CHARGE transaction</strong> (HMO, Insurance, Corporate).</li>
              <li><strong>Consent &amp; Request Forms:</strong> <em>Gyne/Anogenital Consent</em> (Transvaginal/Transrectal UTZ or Pap Smear); <em>Microbiology Request Form</em> (C&amp;S, Gram Stain, AFB/DSSM, KOH, India Ink, Strep B, CTG ID, Environmental, Fungal C&amp;S, Water Analysis); <em>Online Results Auth</em> (give ONLY if PX says NO to viewing online / personal pick-up — attach to Service Invoice).</li>
            </ul>
          </li>
          <li><strong>Refunds &amp; Cash Voucher:</strong> Refunds are strictly discouraged; need <strong>Management Approval</strong> + Service Invoice (or <strong>Affidavit of Loss</strong>) + Order Slip + <strong>Handwritten Refund Request Letter</strong>. <strong>Cash Voucher</strong> = withdrawing cash from Petty Cash Fund.</li>
        </ul>
      </div>

      <div class="card">
        <h3>End-of-Shift BNC Cut-Off Procedure (2–3 Cut-Offs per Day)</h3>
        <ol>
          <li><strong>Count Cash on Hand:</strong> Total all cash sales (<strong>DO NOT include the ₱2,000 Change Fund or any collections</strong>).</li>
          <li><strong>Open BNC Program:</strong> Press <code>F1</code> (Cashier) &rarr; click <code>Get Data</code> &rarr; enter cash amount &rarr; compare against BNC tally.</li>
          <li><strong>Resolve Issues BEFORE Posting Cut-Off:</strong>
            <ul>
              <li><strong>Wrong Payment Mode:</strong> Use <code>CPM</code> (Change Payment Mode) — <strong>cannot be done after posting</strong>, never delete, needs Supervisor approval.</li>
              <li><strong>Mixed Payment:</strong> Change payment mode to <code>CHARGE</code>; identify any deleted mixed-payment transactions.</li>
              <li><strong>Other Modes:</strong> Must have remarks and be posted with a <strong>single CM (Credit Memo) no.</strong></li>
              <li><strong>Shortcuts:</strong> <code>F6</code> = LOA Checking | <code>F12</code> = Change Cash (<code>Send Request &rarr; OK</code>, inform Supervisor).</li>
            </ul>
          </li>
          <li><strong>Once Supervisor approves Change Cash &amp; CPM:</strong> Click <strong>Post</strong>.</li>
          <li><strong>Logbook &amp; Mesh Bag:</strong> Write in <strong>Daily Sales Report Logbook</strong> (<code>Date</code>, <code>CTR#</code>, <code>Cash</code>, <code>Collection + Lab No.</code>, <code>Encoder's Name</code>). Supervisor/Head Cashier verifies and initials each amount. Put cash inside the <strong>Mesh Bag</strong> and hand to Supervisor/Head Cashier. Return <strong>₱2,000 Change Fund separately</strong>. <em>No money left in drawer except Change Fund!</em></li>
        </ol>
        <div class="grid-2">
          <div class="callout danger">
            <strong>Shortage vs Excess:</strong><br/>
            &bull; <strong>Shortage:</strong> Encoder-cashier pays balance within the day.<br/>
            &bull; <strong>Excess:</strong> Surrender ALL sales (including excess) and report to Supervisor/Deputy/OIC or Head Cashier.
          </div>
          <div class="callout warn">
            <strong>6 Reasons Sales Don't Tally:</strong> (a) Delete transactions, (b) Payment mode not changed/matched, (c) Mixed payment, (d) Borrowed money from other counters, (e) Change not given to PX, (f) Manually encoded.
          </div>
        </div>
      </div>
    `
  },

  releasing: {
    heroTitle: "Station 4: Releasing Rotation — Walk-In & HMO (End-to-End)",
    heroDesc: "Complete Day 3 Step 1 to Step 8 workflow for releasing Walk-In, HMO, and Home Service results at the Releasing counter.",
    html: `
      <div class="card">
        <h3>End-to-End Flow at Walk-In &amp; HMO Releasing</h3>
        <div class="flow-steps">
          <div class="flow-step"><span class="step-tag">Step 1</span><strong>Screen Claimant</strong><p>Ask for OR/OS/Routing Slip &amp; Valid ID (+Auth Letter if Rep).</p></div>
          <div class="flow-step"><span class="step-tag">Step 2</span><strong>Scan &amp; Seat PX</strong><p>Scan receipt in Patient Search, advise to wait (FCFS + Priority).</p></div>
          <div class="flow-step"><span class="step-tag">Step 3</span><strong>Generate / Check</strong><p>Use Health Online (primary), Web LIS (3 mos), or PE Walk-In.</p></div>
          <div class="flow-step"><span class="step-tag">Step 4</span><strong>Verify &amp; Fold</strong><p>Check completeness, 4-step fold, seal HIV/Drug Test separately.</p></div>
          <div class="flow-step"><span class="step-tag">Step 5</span><strong>Call &amp; Verify</strong><p>Call claimant, ask open/close-ended verification questions.</p></div>
          <div class="flow-step"><span class="step-tag">Step 6</span><strong>Log &amp; Release</strong><p>Encode Claimed By, Double-click to sign, Remarks (COMPLETE / TF).</p></div>
        </div>
      </div>

      <div class="card">
        <h3>Step 1 &amp; Step 2: Screen Documents &amp; Verify Authorized Representative</h3>
        <div class="script-box">
          <span class="script-label">Corex Releasing Spiels (Screening &amp; Claiming)</span>
          <div class="script-quote">"For claiming results? May I borrow your receipt please?"</div>
          <div class="script-quote">"Kukunin na po ang resulta? Tinawag na ba? Ilabas po ba ng resulta? Pakihiram po ng receipt at isang valid ID... Salamat po!"</div>
          <div class="script-quote"><strong>If Representative:</strong> "Are you claiming the results for someone else? How are you related to patient? Kaninong results po ang kukunin ninyo? Kaano-ano po ng patient?"</div>
        </div>
        <div class="callout">
          <strong>Exact Claiming &amp; Authorized Representative Matrix (Day 3 Page 3):</strong><br/>
          &bull; <strong>Patient Claiming:</strong> Both OR/RS &amp; ID = <strong>YES</strong>. Missing <em>either</em> OR/RS or ID = <strong>YES</strong> (verify Web LIS photo against person OR confirm 2 basic info: full name w/ middle name, birthday, address, procedure). Missing BOTH = <strong>NO</strong>.<br/>
          &bull; <strong>Authorized Representative:</strong> All 4 docs (OR/RS, PX ID, Rep ID, Auth Letter) = <strong>YES</strong>. Missing 1 doc (3 of 4 present) = <strong>YES</strong> (if missing Auth Letter, call patient's contact number to confirm claimant's identity; always remind to bring complete docs next time). Missing 2 or more docs = <strong>NO</strong>!
        </div>
      </div>

      <div class="card">
        <h3>Step 3: Generate &amp; Print Results (Health Online / Web LIS / PE Walk-In)</h3>
        <li><strong>Programs &amp; Department Matrix (Day 3 Page 1):</strong>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Department / Section</th><th>Primary Program</th><th>Secondary Program</th><th>Physical Results</th></tr></thead>
              <tbody>
                <tr><td><strong>Imaging</strong></td><td>Health Online / Image Tab</td><td>Imaging Program</td><td>X-Ray, Mammo, CT Scan, ECG, Ultrasound, Special Imaging (Holter, 2D Echo, Stress Test, etc.)</td></tr>
                <tr><td><strong>Doctor's Clinic</strong></td><td>PE Walk-In Program</td><td>PE Walk-In (for PE)</td><td>Medical Certificate, Fit to Work, FME, Drug Test</td></tr>
                <tr><td><strong>Drug Test</strong></td><td>Health Online</td><td>Releasing Tab (WebLIS)</td><td>Drug Test</td></tr>
                <tr><td><strong>Chemistry / Serology / Hema / CM</strong></td><td>Health Online</td><td>Releasing Tab (WebLIS)</td><td>Chem: N/A | Serology: HIV 1 &amp; 2 (FFC) | Hema: PBS, Retic | CM: Stone Analysis</td></tr>
                <tr><td><strong>Bacteriology / Histopath / Special Tests</strong></td><td>Health Online / Micro / Histopath / Special Test</td><td>Micro / Histopath / Special Test Tab</td><td>Bacte &amp; Special Test: N/A | Histopath: Pap Smear / Smears</td></tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>Web LIS – Releasing Tab:</strong> Views/prints most lab results up to <strong>3 months</strong> from transaction date.</li>
            <li><strong>PE Walk-In Program:</strong> <code>NEW ENTRY</code>, <code>FOR PE</code>, <code>PE DONE</code>, <code>W/ ADDL LABNO</code>, <code>FOR EVALUATION</code>, <code>OWN FORM</code>, <code>CENTRALIZED EVAL</code>, <code>HEAD APPROVAL</code>, <code>COMPLETE</code>, <code>PENDING</code>, <code>RE-EVALUATION</code>, <code>CANCELLED</code>.</li>
            <li><strong>Printing Rule:</strong> Results are <strong>ONLY printed</strong> if needed for <strong>pick-up</strong> or <strong>dispatch to corporate clients</strong>.</li>
            <li><strong>FME vs Medical Clearance:</strong> <strong>FME</strong> = insurance transactions only (Inhouse GP/Physicians). <strong>Medical Clearance</strong> = issued by GP or Specialist to clear a patient for employment or surgical procedure.</li>
          </ul>
        </li>
          <li><strong>Printing Rules:</strong> Lab / Imaging / Histopath = <code>without header</code> on <strong>HPD Results Form</strong>. COVID Swab = <code>with header</code> on <strong>HPD Results Form strictly w/ PAB Logo</strong> / Bond Paper (Short). Microbiology = Fixed w/ HPD logo &amp; main lab address on <strong>Bond Paper (Short)</strong>. Special Test / PEME / APE = <strong>Bond Paper (Short)</strong>.</li>
          <li><strong>3 Report Types:</strong> Normal, Non-Normal/Abnormal (asterisks/arrows/letters), <strong>Cumulative Report</strong> (5 past results of same test, <strong>single-page tests only</strong>).</li>
          <li><strong>4 Physical Results Walk-In Must Release:</strong> <code>Smears (Pap Smear)</code>, <code>Histopathology</code>, <code>HIV 1 &amp; 2 (with FFC Result)</code>, <code>ECG &amp; Ultrasound (UTZ)</code>.</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 4, 5 &amp; 6: Confidentiality, Envelopes, Calling &amp; Signing Out</h3>
        <ul>
          <li><strong>Correctness &amp; Completeness:</strong> Verify all pages are complete. If rep is claiming, point out PX's name on each page without compromising confidentiality.</li>
          <li><strong>Confidentiality (HIV &amp; Drug Test):</strong> MUST always have its <strong>own separate window envelope</strong>; seal the flap with <strong>scotch tape</strong> and affix <strong>initials across the sealed edges using a marker</strong>!</li>
          <li><strong>Envelope Guide:</strong> Lab/ECG/2D-Echo/ABPM/Vascular/Doctor's Clinic = <code>Window Envelope</code> | UTZ = <code>Thermal: Window Env; Photo: 10x12 HPD Env</code> | Holter/Treadmill/Stress Echo = <code>Short Brown Env</code> | X-Ray/Mammo/CT = <code>14x17 HPD Env</code>. (Multiple results = 1 envelope only).</li>
          <li><strong>4-Step Fold &rarr; Call Claimant:</strong> Ask open-ended questions (<em>"Whose results are you claiming?"</em>, <em>"Ano pong pangalan nila?"</em>, <em>"Kaano-ano po ang pasyente?"</em>) or close-ended verification.</li>
          <li><strong>Patient Search Sign-Out:</strong> Type <code>Claimed By: JOSE DELA CRUZ-FATHER</code> &rarr; <strong>Double-click to sign</strong> &rarr; check <code>Released By</code> &rarr; Remarks: <code>COMPLETE (NAME, SC ID)</code> or <code>TF U/A</code> (pending). Statuses: <code>PICK UP</code>, <code>PARTIAL RELEASE</code>, <code>COMPLETE</code>.</li>
          <li><strong>Results Releasing Logbook:</strong> Used for (1) Interbranch results, (2) Patient Search downtime, (3) Drive-Through results.</li>
          <li><strong>Bid Farewell (Corex):</strong> <em>"Thank you. Ingat po!"</em> (Warm smile, eye contact, relaxed tone).</li>
        </ul>
      </div>
    `
  },

  encoding: {
    heroTitle: "Station 5: Releasing Rotation — Corporate, Insurance & Transmittal",
    heroDesc: "Complete Day 3 end-of-shift & dispatch workflow for Corporate/Insurance accounts: cut-offs, Reflex tests, FME#, Emailing (Outlook/Thunderbird), and Transmittal (HPD1.com).",
    html: `
      <div class="card">
        <h3>End-to-End Flow at Corporate &amp; Insurance Releasing</h3>
        <div class="flow-steps">
          <div class="flow-step"><span class="step-tag">Step 1</span><strong>Monitor Cut-Offs</strong><p>Generate Patient Search list at 1st (6–10AM) &amp; 2nd (10:01AM+) cut-offs.</p></div>
          <div class="flow-step"><span class="step-tag">Step 2</span><strong>Check JOVIEW Rules</strong><p>Verify dispatch mode, email recipients, TAT, zip password.</p></div>
          <div class="flow-step"><span class="step-tag">Step 3</span><strong>Reflex &amp; FME# Check</strong><p>Verify S-P-A-G-F-E-B reflex tests &amp; 24-hr FME# rules.</p></div>
          <div class="flow-step"><span class="step-tag">Step 4</span><strong>Soft Copy (Email)</strong><p>Check Waiver (if Walk-In), send via Outlook/Thunderbird.</p></div>
          <div class="flow-step"><span class="step-tag">Step 5</span><strong>Hard Copy &amp; Transmittal</strong><p>Create Transmittal Slip in HPD1.com, attach to envelope.</p></div>
          <div class="flow-step"><span class="step-tag">Step 6</span><strong>Tag &amp; Document</strong><p>Update Patient Search Notes &amp; scan Transmittal Picked-Up/Delivered.</p></div>
        </div>
      </div>

      <div class="card">
        <h3>Step 1: Patient Search Program — 2 Cut-Offs &amp; 5 Corporate Statuses</h3>
        <p><strong>2 Daily Cut-Offs:</strong> 1st Cut-Off = <code>6:00 AM – 10:00 AM</code> | 2nd Cut-Off = <code>10:01 AM – onwards (end of shift)</code>.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Status</th><th>Meaning &amp; Exact Notes Format</th></tr></thead>
            <tbody>
              <tr><td><strong>PICK UP</strong></td><td>Default status for pick-up, home service, HMO (w/o PE) &amp; pick-up w/ PE.</td></tr>
              <tr><td><strong>FOR CHECKING</strong></td><td>All results need attention for monitoring/dispatching. Input pending test in Notes (e.g. <code>No Feca</code>), or leave blank if complete.</td></tr>
              <tr><td><strong>PARTIAL RELEASE</strong></td><td>Already dispatched (Corporate / Insurance / Auto Send / Pick-up) but pending due to <code>TF</code> or <code>TCB</code> test (e.g. <code>SENT 2/5/2026 Pending: TF U/A</code>).</td></tr>
              <tr><td><strong>PENDING</strong></td><td>For Send/Online: tests dispatched but PE result pending (<code>SENT 2/5/2026 Pending: Repeat U/A</code>), or PE done but tests not online yet, or Pick-up/Online w/ PE needing IM clearance.</td></tr>
              <tr><td><strong>COMPLETE</strong></td><td>Dispatched w/ no pending test (<code>SENT 2/5/2026</code>), dispatched w/ classification (<code>SENT 2/5/2026 Class B</code>), or Pick-up complete.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Step 2 &amp; 3: Insurance LOA, REFLEX (<code>S-P-A-G-F-E-B</code>) &amp; FME#</h3>
          <ul>
            <li><strong>Insurance LOA:</strong> Forward copy of LOA to Corporate Releasing Specialist to attach with result and <strong>2 transmittal slips</strong>.</li>
            <li><strong>Insurance Companies Requiring REFLEX Tests (<code>S-P-A-G-F-E-B</code>):</strong>
              <ul>
                <li><code>S</code> — Sunlife / Sunlife Grepa</li>
                <li><code>P</code> — Phil. AXA</li>
                <li><code>A</code> — Allianz PNB</li>
                <li><code>G</code> — Generali Insurance</li>
                <li><code>F</code> — FWD Insurance</li>
                <li><code>E</code> — East West Ageas TROO</li>
                <li><code>B</code> — BDO Life</li>
              </ul>
              <em>(e.g., HUR &rarr; Microalbumin; (+) Protgen).</em>
            </li>
            <li><strong>Full Medical Exam (FME#):</strong> Scan &amp; email within <strong>24 hours</strong> from transaction date/time; <strong>zero omission</strong>; doctor must note complete details for all YES answers; every error must have <strong>physician countersign</strong>.</li>
          </ul>
        </div>

        <div class="card">
          <h3>Step 4: Soft Copy Dispatch (Outlook / Thunderbird)</h3>
          <ul>
            <li><strong>No Waiver, No Email Policy (Walk-In &amp; Home Service):</strong> Must obtain patient's signed <em>Waiver for E-Mailing Results</em> before emailing.</li>
            <li><strong>Step 1:</strong> Open Microsoft Outlook or Thunderbird (use <code>JOVIEW</code> Releasing Instructions for recipients &amp; zip password, e.g., <code>PRU030624</code>).</li>
            <li><strong>Step 2 (Exact Subject):</strong><br/><code>LAB AND/OR IMAGING RESULT OF DELA CRUZ, JUAN (COMPLETE)</code> or <code>(PARTIAL)</code>.</li>
            <li><strong>Step 3:</strong> Use official Dear Valued Patient body template (mentions Adobe Reader, online portal, and Mobile App).</li>
            <li><strong>Step 4:</strong> Document status &amp; date/time in <strong>Patient Search Program</strong>.</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h3>Step 5 &amp; Step 6: Hard Copy Dispatch &amp; Transmittal Program (<code>HPD1.com</code>)</h3>
        <ol>
          <li>Verify on-hand results against the Tests column in Patient Search.</li>
          <li>Login to <code>HPD1.com</code> &rarr; click <strong>Transmittal Tab</strong> &rarr; input Company/Hospital, Contact Person/Address, Care Of, Dept/Section, Patient Name(s) &amp; Particulars, Encoder &rarr; click <strong>Create New Transmittal</strong>.</li>
          <li>Attach transmittal slip to envelope and update Patient Search Notes (<code>Incomplete</code>, <code>FME-TCB DUE TO...</code>, <code>Class BOnline</code>, <code>sent 04-06-2026...</code>).</li>
          <li><strong>Tagging Statuses:</strong> <code>New</code> (created) &rarr; <code>Picked-Up</code> (<strong>Branches:</strong> scan when messenger gets item; <strong>Main Branch:</strong> scan before handing to messenger coordinator) &rarr; <code>Pending</code> (Messenger Coordinator received) &rarr; <code>For Delivery</code> (Messenger received for recipient) &rarr; <code>Delivered</code> (<strong>Tagged only upon return of messenger in Main Branch</strong>).</li>
        </ol>
      </div>
    `
  },

  websites: {
    heroTitle: "6. Websites, Portals, Branch Basics & Test Code Reference",
    heroDesc: "All 9 HPD websites/systems, LOA Dashboard scripts, Escalation Matrix, Branch tiers, Medical Terms, and Topic 7 Test Codes.",
    html: `
      <div class="card">
        <h3>All 9 HPD Websites, Portals &amp; Programs</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>System / Website</th><th>Access / URL</th><th>Primary Function</th></tr></thead>
            <tbody>
              <tr><td><strong>1. HPD Queuing System</strong></td><td>Frontline Desktop</td><td>Triage, verify record (any branch), create record, generate Queue Number.</td></tr>
              <tr><td><strong>2. Web LIS</strong></td><td>Firefox / Chrome</td><td>Patient Registration, Customer Bills, Delete Logs, Releasing (3 mos), Reference (Lab Test Info), Audit Trail, LOA.</td></tr>
              <tr><td><strong>3. LOA Dashboard</strong></td><td>Web LIS (<code>LOA</code> tab)</td><td>View online corporate/HMO endorsements.</td></tr>
              <tr><td><strong>4. Sales Portal (JOVIEW)</strong></td><td><code>http://io.hpdlab.com:91/JO/JOVIEW</code></td><td>Check company Branch, Source, MOP, MOE, Releasing Instructions &amp; Zip Passwords.</td></tr>
              <tr><td><strong>5. Health Online</strong></td><td>Branch Login (All Branches)</td><td>Primary program for generating Lab, Imaging, Special Test, Histopath &amp; Microbiology results.</td></tr>
              <tr><td><strong>6. Patient Search</strong></td><td>Branch Desktop (Releasing)</td><td>Track Walk-In/HMO &amp; Corporate/Insurance cut-off statuses and signatures.</td></tr>
              <tr><td><strong>7. BNC Program</strong></td><td>Cashier Desktop</td><td><code>F1</code> Cashier, <code>F6</code> LOA Checking, <code>F12</code> Change Cash, <code>CPM</code>, <code>CM</code>.</td></tr>
              <tr><td><strong>8. Help Desk (IT vs Sales)</strong></td><td>Email / Portal</td><td>IT: LOA internet down / manual encoding (Date, Name, Lab No.). Sales: Portal lookup, Voucher, Sales Endorsement.</td></tr>
              <tr><td><strong>9. Transmittal Program</strong></td><td><code>HPD1.com</code> (<code>Transmittal Tab</code>)</td><td>Create &amp; track transmittals (<code>New</code>, <code>Picked-Up</code>, <code>Pending</code>, <code>For Delivery</code>, <code>Delivered</code>).</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>LOA Dashboard: All 9 Common Issues &amp; Exact Scripts</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Issue</th><th>Fixer</th><th>Script / Rule</th></tr></thead>
            <tbody>
              <tr><td>1. Name not found</td><td>Client (HR)</td><td><em>"Hi Ma'am/Sir! May na-receive po ba kayo na confirmation email? Kung wala po, makisuyo na lang po pa-coordinate kay HR na mag-create ng endorsement sa LOA dashboard..."</em></td></tr>
              <tr><td>2. Expired</td><td>Client (HR)</td><td><em>"Expired na po yung endorsement niyo. Kindly request your HR to update the validity date..."</em></td></tr>
              <tr><td>3. Cancelled</td><td>Client (HR)</td><td><em>"Cancelled na po yung endorsement niyo. Please inform your HR to create a new one..."</em></td></tr>
              <tr><td>4. Major Name Mismatch</td><td>Client (HR)</td><td><em>"Please pa inform lang po si HR niyo po to please correct your name sa endorsement, hindi po kasi matched sa valid ID..."</em></td></tr>
              <tr><td>5. Wrong Branch</td><td>Client (HR)</td><td><em>"Ang endorsement niyo po ay naka-tag sa ibang branch. Please pa-inform si HR to change the selected branch..."</em></td></tr>
              <tr><td>6. Unclear Tests/Pkg</td><td>Client (HR)</td><td><em>"Please pa-verify po sa HR niyo po if package po gagawin or yung individual lang po..."</em></td></tr>
              <tr><td>7. Wrong DOB / Gender</td><td>Staff (Web LIS)</td><td>No need to inform HR — update directly in Web LIS based on valid ID.</td></tr>
              <tr><td>8. Minor Typo (1–2 letters)</td><td>Staff (Web LIS)</td><td>Proceed with encoding &amp; correct name in Web LIS based on valid ID.</td></tr>
              <tr><td>9. Status is 'NEW'</td><td>Accommodate</td><td>Accommodate Early/Past visits — <span class="badge badge-red">EXCEPTION</span> <strong>142905 Medgrocer-Accenture PEME:</strong> Do NOT accommodate early visits!</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Branches, Lab Tiers &amp; 5S</h3>
          <ul>
            <li><strong>Branches:</strong> HPD (76 branches), HPD Plus (Advance/higher prices), Metro Cebu (Capitol Cebu).</li>
            <li><strong>Primary Lab:</strong> CM, HEMA, SERO | <strong>Secondary:</strong> + CHEM (Las Pi&ntilde;as) | <strong>Tertiary:</strong> + IMMUNO, BACTE, HISTOPATH, ST (D. Tuazon).</li>
            <li><strong>8 Services:</strong> Clinical Lab, Drug Testing, Imaging (X-Ray, ECG, UTZ + 14 others), Doctor's Clinic (PE Medical / FME Insurance, Pap Smear, PPD/Vaccines, Paternity DNA), Home Service, Mobile On-Site (<code>MISWI</code>), Send In, Send Out.</li>
            <li><strong>5S:</strong> Sort, Set in Order, Shine, Standardize, Sustain.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Topic 6 &amp; 7: Medical Terms &amp; Test Codes</h3>
          <ul>
            <li><strong>Terms:</strong> <code>U/A</code> Urinalysis, <code>F/A</code> Fecalysis, <code>BUA</code> Blood Uric Acid, <code>LMP</code> Last Menstrual Period, <code>UTZ</code> Ultrasound, <code>F/U</code> Follow-up, <code>ADDL</code> Additional, <code>DX</code> Diagnosis, <code>AOG</code> Age of Gestation.</li>
            <li><strong>Codes (Topic 7):</strong> <code>Qualitative</code> (reactive/non-reactive, +/-, detected/not detected) vs <code>Quantitative</code> (numerical, e.g. FBS, BUA); <code>PAPSM</code> (Routine by Inhouse Dr) / <code>PAPSMO</code> (Reading w/ brought specimen by OB/requesting MD); <code>_S</code> Senior / <code>_W</code> PWD; <code>UA</code> (Manual) / <code>URINUF</code> (Auto) / <code>URINAL</code> (Special: under meds/post-op); Bacteriology C&amp;S no antibiotics 7d = <code>CLM1V</code> (&lt;5y) / <code>CLM1VA</code> (6+), with antibiotics = <code>CLM1R</code> (&lt;5y) / <code>CLM1RA</code> (6+); Animal = <code>A</code> (Urine/Blood) / <code>C</code> (Stool/Sepsis); Imaging = <code>AP</code> (X-Ray body parts), <code>L</code> (Whole Abdomen UTZ); Pediatric = <code>P</code> (<code>ECG12P</code> 15 y/o &amp; below, <code>XRAY AP</code> 7 y/o &amp; below).</li>
          <li><strong>Test Supply:</strong> Immunology = <code>GOLD, RED</code> | Hema = <code>LAVENDER/EDTA</code> | CM = <code>CLEAN LEAK-PROOF</code> | Drug Test = <code>60ML</code> | Bacteriology = <code>SCREW</code>.</li>
          </ul>
        </div>
      </div>
    `
  }
};

const DRILL_ITEMS = [
  // Corex & Queuing
  {
    id: 1,
    category: "queuing",
    prompt: "Under Corex U.P.P! (Phone Calls), by which ring must Reception, Imaging, or Laboratory staff answer incoming calls?",
    options: [
      "Promptly, by the 2nd or 3rd ring",
      "By the 6th or 7th ring",
      "Only after finishing all walk-in patients",
      "Let it go to voicemail"
    ],
    answer: "Promptly, by the 2nd or 3rd ring",
    explanation: "Corex Phone Signals: Answer calls promptly, by the 2nd or 3rd ring, with a warm smile, relaxed tone, and attentive listening."
  },
  {
    id: 2,
    category: "queuing",
    prompt: "Under Corex U.P.P! (Receiving: Queuing), what is the exact GUIDED spiel after generating the patient's Queue Number?",
    options: [
      "'Ito po ang queue number ninyo at lalabas ito sa monitor. Kapag lumabas na po sa monitor, proceed na lang po kayo sa counter number for payment.'",
      "'Pumunta na lang po kayo sa laboratoryo kahit walang resibo.'",
      "'Maghintay po kayo ng 3 oras sa labas.'",
      "'I-email po namin ang queue number bukas.'"
    ],
    answer: "'Ito po ang queue number ninyo at lalabas ito sa monitor. Kapag lumabas na po sa monitor, proceed na lang po kayo sa counter number for payment.'",
    explanation: "Corex Receiving: Queuing (Generate queue number) specifies this exact guided spiel + pointing with an open palm."
  },
  {
    id: 3,
    category: "queuing",
    prompt: "Which statement is TRUE about Test Packages under Topic 5 (Upselling & Test Packages)?",
    options: [
      "Packages already include a discount, are NOT eligible for Senior/PWD/Pag-ibig, are NOT in conjunction with other promos/discounts, and HealthCard/HMO discount applies for Diabetes (PWD)",
      "Packages always get an extra 20% Senior Citizen discount on top",
      "Packages can only be sold with a doctor's request",
      "Packages can be combined with any other promos and Senior discounts"
    ],
    answer: "Packages already include a discount, are NOT eligible for Senior/PWD/Pag-ibig, are NOT in conjunction with other promos/discounts, and HealthCard/HMO discount applies for Diabetes (PWD)",
    explanation: "Day 1 Page 6 Topic 5: Package includes a discount, NOT eligible for Senior/PWD/Pag-ibig, NOT in conjunction with other promos/discounts (Exception: HealthCard/HMO discount for Diabetes PWD)."
  },
  {
    id: 4,
    category: "queuing",
    prompt: "A 73-year-old patient with a PWD card brings a doctor's request (tagged in system). Which Queuing Category and Source apply?",
    options: [
      "Queue: SENIOR/PWD (S1815) | Source: DOCTORS REFERRAL (WI-SENIOR)",
      "Queue: SENIOR/PWD (S1815) | Source: DOCTORS REFERRAL (PWD)",
      "Queue: REGULAR (R0344) | Source: REFERRAL (SENIOR)",
      "Queue: HMO/INSURANCE (H0817) | Source: REFERRAL"
    ],
    answer: "Queue: SENIOR/PWD (S1815) | Source: DOCTORS REFERRAL (WI-SENIOR)",
    explanation: "Senior (60+) takes precedence over PWD, and tagged doctor -> S1815 & DOCTORS REFERRAL (WI-SENIOR)."
  },
  {
    id: 5,
    category: "queuing",
    prompt: "In Topic 6 (Common Medical Terms), what do 'BUA', 'DX', and 'AOG' stand for?",
    options: [
      "BUA = Blood Uric Acid, DX = Diagnosis, AOG = Age of Gestation",
      "BUA = Basic Urinalysis, DX = Drug X-ray, AOG = Annual Order",
      "BUA = Blood Urea, DX = Dispatch, AOG = Age of Guardian",
      "BUA = Bacterial Urine, DX = Doctor Exam, AOG = Audit Group"
    ],
    answer: "BUA = Blood Uric Acid, DX = Diagnosis, AOG = Age of Gestation",
    explanation: "Day 1 Page 6 Topic 6 table: BUA = Blood Uric Acid, DX = Diagnosis, AOG = Age of Gestation."
  },

  // Websites & Portals
  {
    id: 6,
    category: "websites",
    prompt: "In the LOA Dashboard, Status is 'NEW' and the patient arrived EARLY for 142905 Medgrocer – Accenture PEME. What must you do?",
    options: [
      "Do NOT accommodate early visits (specific exception for 142905 Medgrocer – Accenture PEME)",
      "Accommodate because Status is 'NEW'",
      "Email IT Helpdesk to change the appointment date",
      "Switch from Charge to Cash automatically"
    ],
    answer: "Do NOT accommodate early visits (specific exception for 142905 Medgrocer – Accenture PEME)",
    explanation: "Normally Status 'NEW' accommodates early/past visits, EXCEPT 142905 Medgrocer – Accenture PEME."
  },
  {
    id: 7,
    category: "websites",
    prompt: "Which website/program is used to create and track transmittal slips for hard-copy results sent between branches, Main Branch, and clients?",
    options: [
      "Transmittal Program (HPD1.com — Transmittal Tab)",
      "Sales Portal (JOVIEW)",
      "BNC Program (F12)",
      "HPD Queuing System"
    ],
    answer: "Transmittal Program (HPD1.com — Transmittal Tab)",
    explanation: "Day 3 Page 9: Login using branch access in HPD1.com and click the 'Transmittal Tab'."
  },
  {
    id: 8,
    category: "websites",
    prompt: "In the Transmittal Program (HPD1.com), when should a branch vs Main Branch scan a transmittal as 'Picked Up' and 'Delivered'?",
    options: [
      "Branches: Picked Up when messenger gets item | Main Branch: Picked Up before handing to messenger coordinator; Delivered only upon return of messenger in Main Branch",
      "Delivered is tagged immediately when the entry is created",
      "Only IT Helpdesk can tag Picked Up",
      "Branches tag Delivered before the messenger leaves"
    ],
    answer: "Branches: Picked Up when messenger gets item | Main Branch: Picked Up before handing to messenger coordinator; Delivered only upon return of messenger in Main Branch",
    explanation: "Day 3 Page 9 Tagging the Transmittal specifies those exact rules for Branches vs Main Branch."
  },
  {
    id: 9,
    category: "websites",
    prompt: "For how long can most laboratory results be viewed, generated, and printed in the Web LIS – Releasing Tab?",
    options: [
      "Up to 3 months from the transaction date",
      "Up to 7 days only",
      "Up to 24 hours only",
      "Up to 10 years"
    ],
    answer: "Up to 3 months from the transaction date",
    explanation: "Day 3 Page 2: Web LIS – Releasing Tab: 'Results can be viewed, generated, and printed in the Web LIS until 3 months from the transaction date.'"
  },
  {
    id: 10,
    category: "websites",
    prompt: "Which two Modes of Endorsement (MOE) are raised to the SALES HELPDESK when there is an issue?",
    options: [
      "Voucher and Sales Endorsement ONLY",
      "LOA Dashboard and Google Drive",
      "External Email and HP Referral Form",
      "All 6 Modes of Endorsement"
    ],
    answer: "Voucher and Sales Endorsement ONLY",
    explanation: "LOA Dashboard, Google Drive, External Email, and Referral Form escalate to Client. Voucher & Sales Endorsement raise to Sales Helpdesk."
  },

  // Encoding, Topic 7 Codes, STAT & Additional
  {
    id: 11,
    category: "encoding",
    prompt: "In Topic 7, what are the 3 different Urinalysis test codes and when is URINAL used?",
    options: [
      "UA = Manual, URINUF = Automated, URINAL = Special test (e.g., under medication or post-op)",
      "UA = Animal, URINUF = Senior, URINAL = Corporate",
      "UA = Stool, URINUF = Blood, URINAL = Sputum",
      "UA = STAT, URINUF = Routine, URINAL = Imaging"
    ],
    answer: "UA = Manual, URINUF = Automated, URINAL = Special test (e.g., under medication or post-op)",
    explanation: "Day 1 Page 6 item 5: UA = Manual, URINUF = Automated, URINAL = Special test if PX under medication / post-op."
  },
  {
    id: 12,
    category: "encoding",
    prompt: "In Topic 7 (Bacteriology Culture & Sensitivity), which test code is used for a 25-year-old patient who HAS taken antibiotics within the last 7 days?",
    options: [
      "CLM1RA",
      "CLM1VA",
      "CLM1R",
      "CLM1V"
    ],
    answer: "CLM1RA",
    explanation: "Has taken antibiotics (last 7 days): CLM1R (<5 y/o), CLM1RA (6 y/o & above). Not taken: CLM1V (<5 y/o), CLM1VA (6+)."
  },
  {
    id: 13,
    category: "encoding",
    prompt: "In Topic 7, what test code suffixes/letters are used for Senior/PWD packages, Animal specimens, and Pediatric Imaging?",
    options: [
      "Senior pkg: _S | PWD pkg: _W | Animal: ends in 'A' or 'C' | Pediatric Imaging: ends in 'P'",
      "Senior pkg: _R | PWD pkg: _P | Animal: ends in 'X' | Pediatric Imaging: ends in 'S'",
      "All use '_WI'",
      "No suffixes exist in Web LIS"
    ],
    answer: "Senior pkg: _S | PWD pkg: _W | Animal: ends in 'A' or 'C' | Pediatric Imaging: ends in 'P'",
    explanation: "Day 1 Page 6 Topic 7 items 4, 7, 9."
  },
  {
    id: 14,
    category: "encoding",
    prompt: "What is the STAT surcharge for Running Day vs Non-Running Day, and what color ink/marker is used on OS vs container?",
    options: [
      "Running Day: +50% | Non-Running Day: +100% (Lab Mgr approval) | RED ink on OS, BLACK marker on container",
      "Running Day: +30% | Non-Running Day: +50% | BLACK ink on OS, RED marker on container",
      "Running Day: +100% | Non-Running Day: +50% | Blue pen on both",
      "Running Day: Free | Non-Running Day: +50% | Pencil only"
    ],
    answer: "Running Day: +50% | Non-Running Day: +100% (Lab Mgr approval) | RED ink on OS, BLACK marker on container",
    explanation: "Running Day STAT = +50%; Non-Running Day STAT = +100% (Lab Manager approval). RED ink on OS; BLACK marker on container."
  },
  {
    id: 15,
    category: "encoding",
    prompt: "A patient adds Coombs Test (HEMA, EDTASI+REDSI) after CBC PLT (HEMA, EDTASI) was already encoded. What must you do?",
    options: [
      "Write the additional lab no. near the original lab no. on the PRS/DRS using RED ballpen, and encode 'ADDL TO lab no. ___' in Clinical Info",
      "Delete the CBC PLT and re-encode both together",
      "Use the same EDTASI tube without any remarks",
      "Mark it with a black marker on the Service Invoice"
    ],
    answer: "Write the additional lab no. near the original lab no. on the PRS/DRS using RED ballpen, and encode 'ADDL TO lab no. ___' in Clinical Info",
    explanation: "Day 2 Topic 10 Scenario 4: different tube/supply -> RED ballpen on PRS/DRS + 'ADDL TO lab no. ___' in Clinical Info."
  },

  // Cashiering & BNC
  {
    id: 16,
    category: "cashiering",
    prompt: "At BNC cut-off, you have ₱14,200 cash sales on hand, ₱2,000 Change Fund, and BNC expects ₱14,500. What is your status and action?",
    options: [
      "SHORTAGE of ₱300 — Encoder-cashier must pay for the balance within the day (keep ₱2,000 Change Fund separate)",
      "EXCESS of ₱1,700 — Include the ₱2,000 Change Fund in cash sales",
      "TALLY — Surrender everything including the ₱2,000 Change Fund",
      "Delete a ₱300 transaction so it tallies"
    ],
    answer: "SHORTAGE of ₱300 — Encoder-cashier must pay for the balance within the day (keep ₱2,000 Change Fund separate)",
    explanation: "Never include ₱2,000 Change Fund in Cash Sales. Shortage must be paid by encoder-cashier within the day."
  },
  {
    id: 17,
    category: "cashiering",
    prompt: "You encoded CASH instead of CREDIT CARD on a transaction before cut-off. What should you do?",
    options: [
      "Use CPM (Change Payment Mode) in BNC BEFORE posting cut-off (do NOT delete; get Supervisor approval)",
      "Delete the transaction in Web LIS immediately",
      "Post cut-off first, then fix it tomorrow",
      "Issue a Cash Voucher"
    ],
    answer: "Use CPM (Change Payment Mode) in BNC BEFORE posting cut-off (do NOT delete; get Supervisor approval)",
    explanation: "CPM cannot be done after posting sales, and wrong payment mode should never be deleted."
  },
  {
    id: 18,
    category: "cashiering",
    prompt: "Which documents are required for a Refund Request (with Management Approval)?",
    options: [
      "Service Invoice (or Affidavit of Loss if lost), Order Slip, and Handwritten Refund Request Letter",
      "Only the patient's Senior ID",
      "Cash Voucher and Mesh Bag",
      "Microbiology Request Form only"
    ],
    answer: "Service Invoice (or Affidavit of Loss if lost), Order Slip, and Handwritten Refund Request Letter",
    explanation: "Day 2 Page 6 Refund Process requires Service Invoice (or Affidavit of Loss), Order Slip, and Handwritten Refund Request Letter."
  },

  // Releasing (Day 3!)
  {
    id: 19,
    category: "releasing",
    prompt: "Which 4 physical results MUST Walk-In patients have released physically (cannot be viewed online only)?",
    options: [
      "Smears (Pap Smear), Histopathology, HIV 1 & 2 (with FFC Result), and ECG & Ultrasound (UTZ)",
      "FBS, Lipid Profile, CBC, and Urinalysis",
      "Chest X-Ray, Drug Test, and Fecalysis only",
      "Corporate APE and PEME only"
    ],
    answer: "Smears (Pap Smear), Histopathology, HIV 1 & 2 (with FFC Result), and ECG & Ultrasound (UTZ)",
    explanation: "Day 3 Page 1 of 9 explicitly lists those 4 physical results for Walk-In patients."
  },
  {
    id: 20,
    category: "releasing",
    prompt: "How many past results does a 'Cumulative Report' show, and for which tests can it be printed?",
    options: [
      "Up to 5 past test results of the same test; available for single-page tests only",
      "Up to 10 past results; available for all imaging tests",
      "Up to 2 past results; available for HIV and Drug Tests only",
      "Unlimited past results"
    ],
    answer: "Up to 5 past test results of the same test; available for single-page tests only",
    explanation: "Day 3 Page 1: Cumulative Report = 5 past test results of the same test (available for single-page tests only)."
  },
  {
    id: 21,
    category: "releasing",
    prompt: "When releasing HIV or Drug Test results, what special confidentiality rule MUST be followed?",
    options: [
      "Always place in its own separate window envelope, seal the flap with scotch tape, and affix initials across the sealed edges using a marker",
      "Put it in the same envelope with CBC and X-Ray without sealing",
      "Email it without a waiver",
      "Hand it over unfolded with no envelope"
    ],
    answer: "Always place in its own separate window envelope, seal the flap with scotch tape, and affix initials across the sealed edges using a marker",
    explanation: "Day 3 Page 3 Confidentiality: Discreet/confidential exams (HIV & Drug Test) must have their own window envelope, scotch tape on flap, and marker initials across sealed edges."
  },
  {
    id: 22,
    category: "releasing",
    prompt: "An authorized representative arrives to claim a Walk-In Cash patient's results with ONLY the Official Receipt and their own Valid ID (no Authorization Letter, no Patient Valid ID). Should you release the results?",
    options: [
      "NO — Both an Authorization Letter signed by the patient AND the patient's Valid ID (plus the Rep's Valid ID & OR/OS) are required",
      "YES — Official Receipt alone is enough",
      "YES — As long as they know the patient's birthday",
      "YES — Just ask them to sign a Cash Voucher"
    ],
    answer: "NO — Both an Authorization Letter signed by the patient AND the patient's Valid ID (plus the Rep's Valid ID & OR/OS) are required",
    explanation: "Day 3 Page 3 Authorized Representative matrix: Missing Patient ID or missing Authorization Letter = NO release!"
  },
  {
    id: 23,
    category: "releasing",
    prompt: "Which envelope is used for Ultrasound (Photo Paper), Holter/Treadmill/Stress Echo, and X-Ray/Mammo/CT Scan?",
    options: [
      "UTZ Photo Paper: 10x12 HPD Env | Holter/Treadmill/Stress Echo: Short Brown Env | X-Ray/Mammo/CT: 14x17 HPD Env",
      "All of them use a small Window Envelope",
      "All of them use a Mesh Bag",
      "None of them use envelopes"
    ],
    answer: "UTZ Photo Paper: 10x12 HPD Env | Holter/Treadmill/Stress Echo: Short Brown Env | X-Ray/Mammo/CT: 14x17 HPD Env",
    explanation: "Day 3 Page 4 Envelope table lists those exact envelope sizes."
  },
  {
    id: 24,
    category: "releasing",
    prompt: "Which Insurance companies require REFLEX tests (e.g., HUR -> Microalbumin, (+) Protgen) using the S-P-A-G-F-E-B mnemonic?",
    options: [
      "Sunlife/Sunlife Grepa, Phil. AXA, Allianz PNB, Generali, FWD, East West Ageas TROO, and BDO Life",
      "Maxicare, Intellicare, and Medicard only",
      "PhilHealth, SSS, and Pag-IBIG",
      "Abenson, Accenture, and AFNI"
    ],
    answer: "Sunlife/Sunlife Grepa, Phil. AXA, Allianz PNB, Generali, FWD, East West Ageas TROO, and BDO Life",
    explanation: "Day 3 Page 6: S-Sunlife, P-Phil. AXA, A-Allianz PNB, G-Generali, F-FWD, E-East West Ageas TROO, B-BDO Life."
  },
  {
    id: 25,
    category: "releasing",
    prompt: "What are the strict rules for Full Medical Exam (FME#) under Insurance Releasing Guidelines?",
    options: [
      "Scan & email within 24 hours from transaction date/time, zero omission, complete details for all YES answers, and every error must have physician countersign",
      "Email within 7 days; doctor countersign is optional",
      "Only scan if the patient asks for a copy",
      "Leave YES answers blank"
    ],
    answer: "Scan & email within 24 hours from transaction date/time, zero omission, complete details for all YES answers, and every error must have physician countersign",
    explanation: "Day 3 Page 6 Section E (Full Medical Exam FME#) lists those 4 exact rules."
  },
  {
    id: 26,
    category: "releasing",
    prompt: "When a Walk-In or Home Service patient insists on having their results sent via email, what is HPD's strict policy?",
    options: [
      "No Waiver, No Email Policy — must obtain the patient's signed Waiver for E-Mailing Results first",
      "Email immediately without any waiver",
      "Charge a ₱500 email fee",
      "Send via SMS instead"
    ],
    answer: "No Waiver, No Email Policy — must obtain the patient's signed Waiver for E-Mailing Results first",
    explanation: "Day 3 Page 7: 'No Waiver, No Email Policy for Walk-In and Home Service patients.'"
  },
  {
    id: 27,
    category: "releasing",
    prompt: "What is the exact email Subject format when sending Soft Copy Results via Outlook/Thunderbird?",
    options: [
      "LAB AND/OR IMAGING RESULT OF DELA CRUZ, JUAN (COMPLETE) or (PARTIAL)",
      "HPD RESULTS FOR JUAN DELA CRUZ",
      "CONFIDENTIAL MEDICAL FILE #123",
      "TRANSACTIONS FOR TODAY"
    ],
    answer: "LAB AND/OR IMAGING RESULT OF DELA CRUZ, JUAN (COMPLETE) or (PARTIAL)",
    explanation: "Day 3 Page 8 Step 2: 'LAB AND/OR IMAGING RESULT OF [LAST NAME, FIRST NAME] (COMPLETE/PARTIAL)'."
  },
  {
    id: 28,
    category: "releasing",
    prompt: "In Corporate Releasing (Patient Search Program), what are the two daily cut-off schedules?",
    options: [
      "1st cut-off: 6:00 AM – 10:00 AM | 2nd cut-off: 10:01 AM – onwards (end of shift)",
      "1st cut-off: 8:00 AM – 12:00 PM | 2nd cut-off: 1:00 PM – 3:00 PM",
      "1st cut-off: 5:00 AM | 2nd cut-off: 11:00 PM",
      "Only 1 cut-off per week"
    ],
    answer: "1st cut-off: 6:00 AM – 10:00 AM | 2nd cut-off: 10:01 AM – onwards (end of shift)",
    explanation: "Day 3 Page 5: '6AM-10AM for first (1st) cut-off and 10:01AM-onwards at the end of the shift for the second (2nd) cut-off.'"
  },
  {
    id: 29,
    category: "queuing",
    prompt: "Under Corex U.P.P! (Encoding & Cashiering), what is the exact STANDARD and GUIDED spiel when calling a patient to your counter?",
    options: [
      "'Patient (Queue Number), please proceed to the Customer Service Counter ___.' 'Thank you.' / 'Pwede pong mahiram ang mga forms?... Salamat po!'",
      "'Hoy, ikaw na ang susunod!'",
      "'Paki-iwan na lang po ang pera sa mesa.'",
      "'Tumawag na lang po kayo bukas.'"
    ],
    answer: "'Patient (Queue Number), please proceed to the Customer Service Counter ___.' 'Thank you.' / 'Pwede pong mahiram ang mga forms?... Salamat po!'",
    explanation: "Corex Receiving: Encoding & Cashiering (Call patients) specifies those exact spiels."
  },
  {
    id: 30,
    category: "websites",
    prompt: "In the Sales Portal (http://io.hpdlab.com:91/JO/JOVIEW), what 4 items must you check under Customer Service and Encoding Instructions?",
    options: [
      "Branch, Source, Mode of Payment, and Mode of Endorsement",
      "Patient's weight, height, blood type, and age",
      "Change Fund, Mesh Bag, OR Number, and Counter Number",
      "Sort, Set in Order, Shine, and Sustain"
    ],
    answer: "Branch, Source, Mode of Payment, and Mode of Endorsement",
    explanation: "Day 2 Page 3: Under Customer Service and Encoding Instructions check: a. Branch, b. Source, c. Mode of Payment, d. Mode of Endorsement."
  },
  {
    id: 31,
    category: "encoding",
    prompt: "What are the character limits for Last Name* and First Name* (first + middle name) in Web LIS Patient Registration?",
    options: [
      "Last Name: 25 characters | First Name: 23 characters",
      "Last Name: 15 characters | First Name: 15 characters",
      "Last Name: 50 characters | First Name: 50 characters",
      "Unlimited for both"
    ],
    answer: "Last Name: 25 characters | First Name: 23 characters",
    explanation: "Day 1 Page 4: Last Name* is limited to 25 characters; First Name* (first + middle name) is limited to 23 characters."
  },
  {
    id: 32,
    category: "encoding",
    prompt: "If a patient's photo is required in Web LIS, how should the CCS handle it — and which patient type is EXEMPTED?",
    options: [
      "Inform the patient that their photo will be taken for record purposes (instead of asking permission); Clinical Trial is exempted",
      "Ask 'Is it okay if I take your photo?' and skip if they hesitate; Senior Citizens are exempted",
      "Only take photos for Walk-In patients",
      "Take photos only for Animal specimens"
    ],
    answer: "Inform the patient that their photo will be taken for record purposes (instead of asking permission); Clinical Trial is exempted",
    explanation: "Day 1 Page 4 item 13: Inform the patient instead of asking permission; required for all patient types except Clinical Trial."
  },
  {
    id: 33,
    category: "cashiering",
    prompt: "What are the 5 columns a CCS must fill out in the Daily Sales Report Logbook at cut-off?",
    options: [
      "Date, CTR# (Counter number), Cash, Collection (with lab number), and Encoder's Name",
      "PID, PN, OR Number, Source, and Doctor",
      "Last Name, First Name, Birthdate, Address, and Contact No.",
      "Sort, Set in Order, Shine, Standardize, and Sustain"
    ],
    answer: "Date, CTR# (Counter number), Cash, Collection (with lab number), and Encoder's Name",
    explanation: "Day 2 Page 6 Tallying Sales table lists Date, CTR#, Cash, Collection (note lab number), and Encoder's Name."
  },
  {
    id: 34,
    category: "releasing",
    prompt: "Under Corex U.P.P! (Releasing), what are the exact GUIDED spiels when screening a claimant and checking if they are a representative?",
    options: [
      "'For claiming results? May I borrow your receipt please?' / 'Are you claiming the results for someone else? How are you related to patient?'",
      "'Ibigay niyo lang po ang pangalan niyo at pwede na.'",
      "'Paki-scan po ang QR code sa pader.'",
      "'Hindi po kami nagre-release ng results.'"
    ],
    answer: "'For claiming results? May I borrow your receipt please?' / 'Are you claiming the results for someone else? How are you related to patient?'",
    explanation: "Corex Releasing specifies those exact screening and representative questions."
  },
  {
    id: 35,
    category: "releasing",
    prompt: "What are the 3 situations where the Results Releasing Logbook is used?",
    options: [
      "1. Interbranch results, 2. Patient Search downtime, and 3. Drive-Through results",
      "1. Cash shortages, 2. Petty cash withdrawals, and 3. Refunds",
      "1. STAT requests, 2. Animal specimens, and 3. Clinical Trials",
      "1. Senior IDs, 2. PWD IDs, and 3. Pag-IBIG cards"
    ],
    answer: "1. Interbranch results, 2. Patient Search downtime, and 3. Drive-Through results",
    explanation: "Day 3 Page 4: Use of Results Releasing Logbook = 1. Interbranch results, 2. Patient Search downtime, 3. Drive-Through results."
  }
];
