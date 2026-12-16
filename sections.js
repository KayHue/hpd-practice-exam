const SECTIONS = {
  overview: {
    heroTitle: "Station 1: Welcoming & Queuing (Your First Contact)",
    heroDesc: "Simple step-by-step guide when you are assigned to greet patients at the entrance and give Queue Numbers.",
    html: `
      <div class="callout ok">
        <strong>In Simple Words — What is my job here?</strong><br/>
        You are the <strong>"Information Center"</strong>. You greet the patient, find out what tests they need, check if they prepared properly (like fasting), check if they already have an HPD record, and give them a <strong>Queue Number</strong> so they can wait for the encoder.
      </div>

      <div class="card">
        <h3>Step 1: Greet &amp; Identify WHY They Visited (All 13 Possible Reasons!)</h3>
        <div class="script-box">
          <span class="script-label">Say This First (Corex Spiel)</span>
          <div class="script-quote">"Good day po. Welcome to HPD (Branch Name)! Ano po ang maitutulong ko sa inyo?"</div>
          <div class="script-quote">"Ano po ang kailangan nila? Ano pong tests ang ipagagawa nila?"</div>
          <small><strong>Body Language:</strong> Eye contact, warm smile, open palm when pointing, calm voice.</small>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Reason for Visit</th><th>What to Ask / Check Immediately</th><th>Where They Go</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Walk-In (Lab / Imaging / Drug Test)</strong></td><td>Ask if they have a Doctor's Request; check fasting/LMP; if Cash, ask for Senior/PWD/Pag-IBIG 5% ID.</td><td><code>R0344</code> or <code>S1815</code> &rarr; Encoding</td></tr>
              <tr><td><strong>2. Doctor's Clinic</strong></td><td>Consultation (Inhouse GP), <strong>PE</strong> (Medical), <strong>FME</strong> (Insurance), Pap Smear, PPD/Vaccines, Paternity DNA, or Specialist.</td><td><code>R0344</code> / <code>S1815</code> &rarr; Encoding</td></tr>
              <tr><td><strong>3. HMO / Insurance</strong></td><td>Ask if <strong>For Approval</strong> (need HMO Card + ID + accredited MD req w/ DX) or <strong>With Approved LOA</strong> (ID + LOA tagged to branch).</td><td>For Approval: <code>H0817</code><br/>Approved: <code>R0344</code>/<code>S1815</code></td></tr>
              <tr><td><strong>4. Corporate (APE / PEME / ECU / DT)</strong></td><td>Ask: <em>"Anong company po kayo?"</em> &amp; <em>"Papasok pa lang (PEME) or nagwowork na (APE)?"</em> Also check if <strong>Mission Walk-In (<code>MISWI</code>)</strong> finishing an on-site test.</td><td><code>C0097</code> &rarr; Encoding</td></tr>
              <tr><td><strong>5. Corporate HMO</strong></td><td>Has an HMO LOA specifically for their company's PEME/APE/ECU.</td><td><code>C0097</code> &rarr; Encoding</td></tr>
              <tr><td><strong>6. STAT (Rush / Urgent) Request</strong></td><td>Ask 3 questions: <em>"Anong test?", "Para saan?", "Anong oras kailangan?"</em> Check Lab Test Info (Running +50% vs Non-Running +100% + Lab Mgr approval).</td><td>Priority &rarr; Encoding</td></tr>
              <tr><td><strong>7. Additional Test (<code>ADDL</code>)</strong></td><td>Returning before/after extraction to add a test. Check if same tube (Dependent) or needs new extraction.</td><td>Encoding (<code>ADDL TO lab no.</code>)</td></tr>
              <tr><td><strong>8. Specimen Brought In (Human or Pet)</strong></td><td>Dropping off urine, stool, semen, or <strong>Animal/Pet specimen</strong> (<code>HACHIKO-DOG</code>). Check container &amp; time limits (30m mushy / 1h formed stool).</td><td><code>V0982</code> (Others) &rarr; Encoding</td></tr>
              <tr><td><strong>9. Price / Prep / Previous Record Inquiry</strong></td><td>Not testing yet — asking prices, promos, preparations, schedules, or checking old records (<code>2, 5, 8</code> in Web LIS).</td><td>Answer at Queuing ("Info Center")</td></tr>
              <tr><td><strong>10. Scheduled Imaging Appointment</strong></td><td>Returning for a scheduled UTZ, 2D-Echo, CT Scan, Mammography, Sleep Test, Treadmill, etc.</td><td><code>V0982</code> (Others) &rarr; Encoding</td></tr>
              <tr><td><strong>11. VIP / Clinical Trial / Send In</strong></td><td>Endorsed by Sales/mgmt as VIP/Artista, Clinical Trial (photo exempt!), or hospital/rep Send-In.</td><td><code>V0982</code> (Others) &rarr; Encoding</td></tr>
              <tr><td><strong>12. Claiming Results</strong></td><td>Say: <em>"For claiming results? May I borrow your receipt please?"</em> Check IDs (+ Auth Letter if Rep).</td><td>Direct to <strong>Station 4: Releasing</strong></td></tr>
              <tr><td><strong>13. Refund Request</strong></td><td>Strictly discouraged; if insisting, needs Management Approval + Service Invoice (or Affidavit of Loss) + Order Slip + Handwritten Letter.</td><td>Cashier / Supervisor</td></tr>
            </tbody>
          </table>
        </div>

        <div class="callout">
          <strong>Corex De-Escalation (When patient avoids confrontation / is very apologetic):</strong><br/>
          &bull; <em>Be gentle and patient</em> &rarr; Calm tone of voice &bull; <em>Focus on working together and support</em> &rarr; Gentle touch &bull; <em>Provide reassurance</em> &rarr; Open, relaxed posture.
        </div>

        <h4>Click Any Visit Type Below for Exact Step-by-Step Details:</h4>
        <details class="detail-box">
          <summary>1–2. Walk-In &amp; Doctor's Clinic (Consultation, PE, FME, Pap Smear, PPD, DNA)</summary>
          <div class="detail-body">
            <ul>
              <li><strong>Ask:</strong> <em>"Ano pong tests ang ipagagawa nila? May doctor's request po ba?"</em></li>
              <li><strong>If Cash:</strong> Ask if they have a discount ID: <strong>Senior ID</strong> (60+), <strong>PWD ID</strong> (valid 3–5 yrs; if expired/no ID but apparent disability, ask alternative gov't ID), or <strong>Pag-IBIG Loyalty</strong> (5% Walk-In).</li>
              <li><strong>Doctor's Clinic Services:</strong> Consultation (Inhouse GP), <strong>PE</strong> (Medical Purposes), <strong>FME</strong> (Insurance only), Pap Smear (Inhouse GP/OB), PPD (for TB) &amp; Vaccines (HP Online Store), Paternity Testing (DNA Special Test), Common medical specialties (Renting doctors).</li>
              <li><strong>Queue Category:</strong> Regular (0–59) = <code>R0344</code> (Prefix <code>R</code>). Priority (Senior 60+, PWD, Pregnant, Toddler 0–3, Adult w/ toddler) = <code>S1815</code> (Prefix <code>S</code>).</li>
            </ul>
          </div>
        </details>
        <details class="detail-box">
          <summary>3. HMO / Insurance (For Approval vs Already Approved LOA)</summary>
          <div class="detail-body">
            <ul>
              <li><strong>For Approval (<code>H0817</code>, Prefix <code>H</code>):</strong> Patient has HMO card (physical or not), Valid ID, and Test request from an <strong>accredited doctor with diagnosis</strong>. (Approval will be obtained via Veridata/Medlink, HMO Hotline, Provider Portal, or BHA).</li>
              <li><strong>With Approved LOA (<code>R0344</code> or <code>S1815</code>):</strong> Patient has Valid ID + Valid LOA (valid 2 days + day of approval, 6 requirements) + LOA is <strong>tagged to your branch</strong> (if not tagged to your branch, call HMO provider &amp; get agent's name).</li>
              <li><strong>Insurance:</strong> Also queues under <code>H0817</code> (e.g., Sun Life, InLife, Pru Life UK).</li>
            </ul>
          </div>
        </details>
        <details class="detail-box">
          <summary>4–5. Corporate &amp; Corporate HMO (APE, PEME, ECU, DT, MISWI)</summary>
          <div class="detail-body">
            <ul>
              <li><strong>Ask 2 Questions:</strong> 1) <em>"Good Morning, verify ko lang po kung anong company po kayo?"</em> 2) <em>"Confirm ko lang din po kung papasok pa lang kayo (PEME) or nagwowork na sa company (APE)?"</em></li>
              <li><strong>Check:</strong> Open <code>http://io.hpdlab.com:91/JO/JOVIEW</code> to verify Branch, Source, Mode of Payment, Mode of Endorsement (LOA Dashboard, Sales Portal, Email, Google Drive, Referral Form, Voucher).</li>
              <li><strong>Mission Walk-In (<code>MISWI</code>):</strong> Patient is finishing tests at the branch that were originally started on-site at the company's premises.</li>
              <li><strong>Queue Category:</strong> <code>C0097</code> (Prefix <code>C</code>).</li>
            </ul>
          </div>
        </details>
        <details class="detail-box">
          <summary>6–7. STAT (Rush) &amp; Additional Tests (ADDL)</summary>
          <div class="detail-body">
            <ul>
              <li><strong>STAT:</strong> Ask 3 questions (<em>Anong test? Para saan? Anong oras kailangan?</em>). Check <code>Lab Test Info</code> (Running Day = +50%, Non-Running Day = +100% + Lab Manager approval). Deliver specimen BEFORE cut-off. Lab TAT: Routine 4h vs STAT 1.5h. Imaging STAT = verify available &amp; willing doctor.</li>
              <li><strong>Additional Test (<code>ADDL</code>):</strong> Check if sample is <strong>Dependent</strong> (same tube/specimen) or needs <strong>another extraction</strong>. Scenario 3 = stamp <code>ADDL</code> on 1 OS copy. Scenario 4 (different tube) = write new lab no. on PRS/DRS in <strong>RED ballpen</strong>. Always put <code>ADDL TO lab no. ___</code> in Clinical Info.</li>
            </ul>
          </div>
        </details>
        <details class="detail-box">
          <summary>8–11. Specimen Brought In (Human/Pet), Inquiries, Imaging Appt, VIP/Clinical Trial/Send-In</summary>
          <div class="detail-body">
            <ul>
              <li><strong>Specimen Brought In (<code>V0982</code>):</strong> Check container &amp; time limits (Urine: clean leak-proof, after 3 days of mens, Weebag for toddler; Fecalysis: 30 mins mushy/watery, 1 hr formed; Semen: 2–7 days abstinence, pre-weighed wide-mouth). Animal/Pet = <code>HACHIKO-DOG</code> / <code>(OWNER)</code>.</li>
              <li><strong>Price / Prep / Previous Record Inquiry:</strong> Answer at Queuing ("Info Center"). In Web LIS: for New Patients click New &rarr; Item Description; for Existing Records click <code>2, 5, 8</code> dropdown to view past transactions per date.</li>
              <li><strong>Imaging Appointment / VIP / Clinical Trial / Send-In (<code>V0982</code>):</strong> Clinical Trial is <strong>exempted from Patient Photo</strong>. Send-In = from hospitals/representatives.</li>
            </ul>
          </div>
        </details>
        <details class="detail-box">
          <summary>12–13. Claiming Results &amp; Refund Requests</summary>
          <div class="detail-body">
            <ul>
              <li><strong>Claiming Results:</strong> Ask <em>"For claiming results? May I borrow your receipt please?"</em> Send directly to <strong>Station 4: Releasing</strong>. Check OR/Routing Slip + Valid ID (+ Signed Auth Letter &amp; PX ID if Rep).</li>
              <li><strong>Refund Request:</strong> Strictly discouraged. If patient insists, needs <strong>Management Approval</strong> + Service Invoice (or <strong>Affidavit of Loss</strong> if lost) + Order Slip + <strong>Handwritten Refund Request Letter</strong>.</li>
            </ul>
          </div>
        </details>
      </div>

      <div class="card">
        <h3>Step 2: Check Test Prep &amp; Prices (<code>Web LIS &rarr; Reference &rarr; Lab Test Info</code>)</h3>
        <p>Before giving a queue number, make sure the patient is ready for the test:</p>
        <ul>
          <li><strong>Fasting Blood Sugar (FBS):</strong> No food for <strong>8–12 hours</strong> (water is OK).</li>
          <li><strong>Lipid Profile:</strong> No food for <strong>10–12 hours</strong>.</li>
          <li><strong>Urinalysis / Fecalysis (Female):</strong> Ask: <em>"Ma'am, kailan po ang first at last day ng last menstruation niyo?"</em> Collect <strong>after 3 days of last mens (4th day)</strong>.</li>
          <li><strong>Stool (Fecalysis):</strong> Mushy/watery = bring within <strong>30 mins</strong>. Formed = within <strong>1 hr</strong>.</li>
          <li><strong>Semen Analysis:</strong> <strong>2–7 days</strong> no sex (abstinence).</li>
          <li><strong>Ultrasound (UTZ):</strong> Lower = <strong>Full bladder</strong> | Upper = <strong>6 hrs no food</strong> | Whole = <strong>Both!</strong></li>
        </ul>
        <div class="callout warn">
          <strong>Upselling Packages (Easy Rule):</strong> If they don't have a doctor's request (or their request matches a package), offer a package! <em>Remember:</em> Packages already have a discount — <strong>NO extra Senior/PWD/Pag-ibig discount</strong> and <strong>NOT combined with other promos</strong> (Exception: HealthCard/HMO discount for Diabetes PWD).
        </div>
      </div>

      <div class="card">
        <h3>Step 3: Ask Payment Mode &amp; Check Their Record</h3>
        <p><strong>Ask: "Cash or HMO/Company po?"</strong> If <strong>Cash</strong>, ask if they have a <strong>Senior ID (60+)</strong>, <strong>PWD ID</strong> (valid 3–5 yrs; if expired/no ID but apparent disability, ask for another gov't ID), or <strong>Pag-IBIG Loyalty Card (5% off)</strong>.</p>
        <div class="script-box">
          <span class="script-label">Verify Record in HPD Queuing System (Works across ANY branch!)</span>
          <div class="script-quote">"May record na po ba tayo sa Hi-Precision?"</div>
          <div class="script-quote">"Verify lang po namin ang information dito sa form... Ito po ba ang tamang address ninya? Mobile number po?"</div>
          <small><strong>5-Point Check:</strong> Name, Contact #, Birthday, Address, Middle Name.</small>
        </div>
      </div>

      <div class="card">
        <h3>Step 4: Give the Right Queue Number &amp; Direct Them</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Who is the Patient?</th><th>Click This Category</th><th>Letter</th></tr></thead>
            <tbody>
              <tr><td>Normal adult (with/without doctor's request) OR already-approved HMO LOA</td><td><strong>REGULAR</strong> <code>R0344</code></td><td><code>R</code></td></tr>
              <tr><td>Senior (60+), PWD, Pregnant, Baby/Toddler (0–3), Adult w/ baby, Priority w/ approved LOA</td><td><strong>SENIOR / PWD</strong> <code>S1815</code></td><td><code>S</code> (Priority!)</td></tr>
              <tr><td>Has HMO card that <strong>still needs approval</strong> (<em>papa-approve pa lang</em>) or Insurance</td><td><strong>HMO / INSURANCE</strong> <code>H0817</code></td><td><code>H</code></td></tr>
              <tr><td>Company APE / PEME / Corporate HMO / Sales Portal endorsement</td><td><strong>CORPORATE</strong> <code>C0097</code></td><td><code>C</code></td></tr>
              <tr><td>VIP / Artista, Clinical Trial, Bringing a specimen only, Imaging Appointment</td><td><strong>OTHERS</strong> <code>V0982</code></td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <div class="script-box">
          <span class="script-label">Hand the Queue Slip &amp; Say This</span>
          <div class="script-quote">"Ito po ang queue number ninyo at lalabas ito sa monitor. Kapag lumabas na po sa monitor, proceed na lang po kayo sa counter number for payment. Upo muna po tayo sa waiting area."</div>
        </div>
        <p><strong>Answering Reception Phone:</strong> Answer by the <strong>2nd or 3rd ring</strong>: <em>"Thank you for calling Hi-Precision! This is (First Name), how may I help you?"</em></p>
      </div>
    `
  },

  queuing: {
    heroTitle: "Station 2: Encoding in Web LIS (Putting Everything in the System)",
    heroDesc: "Simple step-by-step guide when you are at the Encoding computer: calling the queue number, checking portals, registering, and encoding tests.",
    html: `
      <div class="callout ok">
        <strong>In Simple Words — What is my job here?</strong><br/>
        You call the patient's Queue Number, check their IDs/forms (and Corporate/HMO portals if needed), type their personal info into <strong>Web LIS</strong>, and encode the exact tests they are getting.
      </div>

      <div class="card">
        <h3>Step 1: Call the Patient</h3>
        <div class="script-box">
          <div class="script-quote">"Patient (Queue Number), please proceed to the Customer Service Counter ___." &rarr; "Thank you. Pwede pong mahiram ang mga forms?... Salamat po!"</div>
        </div>
      </div>

      <div class="card">
        <h3>Step 2: If Corporate or HMO — Check the Website/Portal First!</h3>
        <div class="grid-2">
          <div>
            <h4>Corporate Patient</h4>
            <ol>
              <li>Open <strong>Sales Portal</strong> (<code>http://io.hpdlab.com:91/JO/JOVIEW</code>) and search the company name. Check <strong>Branch, Source, Mode of Payment, Mode of Endorsement</strong>.</li>
              <li>If using <strong>LOA Dashboard</strong>: Status <code>NEW</code> = proceed (<strong>EXCEPT 142905 Medgrocer-Accenture PEME: NO early visits!</strong>). Wrong DOB/Gender or 1–2 letter typo = fix it yourself in Web LIS. Expired/Cancelled/Wrong Branch/Major Name Mismatch/Not Found = tell patient to contact their HR.</li>
              <li>If <strong>Referral Form</strong>: Cash = Old/New OK (even incomplete, let them sign PRS/form &amp; scan). Charge = <strong>NEW Version ONLY</strong> (<strong>119583 FEU</strong> counts 7 days from the End Date).</li>
            </ol>
          </div>
          <div>
            <h4>HMO Patient</h4>
            <ul>
              <li><strong>Needs Approval:</strong> Need HMO Card + Valid ID + Accredited Doctor's request w/ diagnosis. Get Approval Code via <em>Veridata/Medlink, Hotline, Provider Portal, or BHA</em>. Write Approval Code &amp; Agent Name!</li>
              <li><strong>Already Approved:</strong> Need Valid ID + Valid LOA (valid 2 days + day of approval) + Tagged to our branch (if wrong branch, call HMO &amp; get agent name).</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>Step 3: Search &amp; Register Patient in Web LIS</h3>
        <ul>
          <li><strong>Search:</strong> By <code>Last Name, First Name</code>, <code>PID</code>, or <code>Birth Date (MM-DD-YYYY)</code>. Always verify Middle Name &amp; Birthday.</li>
          <li><strong>2+ PIDs found?</strong> Don't panic — just type <code>PX HAS MULTIPLE PIDs</code> in Remarks.</li>
          <li><strong>Suffix (Jr., Sr., II)?</strong> Put it in <strong>First Name</strong> (e.g., Last: <code>DELA CRUZ</code>, First: <code>JUAN JR DE JESUS</code>).</li>
          <li><strong>Pet / Animal?</strong> Last Name: <code>HACHIKO-DOG</code> | First Name: <code>(JUAN DELA CRUZ)</code>.</li>
          <li><strong>Key Registration Rules:</strong> Last Name max <strong>25 letters</strong> (<code>Alt+165</code> = <code>&Ntilde;</code>). First+Middle max <strong>23 letters</strong>. Existing patient DPA = click <code>USE DATE TODAY</code>. No landline = type <code>0</code> or <code>N/A</code>. Senior (60+) = encode <code>SC#...</code> &rarr; <code>START WEB CAM</code>. PWD = encode <code>#... / ISSUED: MM-DD-YYYY</code> &rarr; <code>START WEB CAM</code>.</li>
          <li><strong>Patient Photo:</strong> Inform them (don't ask permission): <em>"Ma'am/Sir, kukuhanan lang po namin kayo ng photo for record purposes."</em> (Skip ONLY for <strong>Clinical Trial</strong>).</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 4: Encode the Bill (Customer Bills Page)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>What Kind of Patient?</th><th>Patient Type</th><th>Source (Easy Guide)</th></tr></thead>
            <tbody>
              <tr><td>Paying out of pocket (incl. self-paid PEME)</td><td><code>WALK-IN</code></td><td>No doctor / doc not in system / prefers not to encode = <code>REFERRAL</code> (add <code>SENIOR</code>/<code>PWD</code>/<code>MEMBER</code>/<code>ANIMAL</code>).<br/>Doctor IS in system = <code>DOCTORS REFERRAL</code> (e.g. <code>WI</code>, <code>WI-SENIOR</code>, <code>PWD</code>, <code>MEMBER</code>, <code>WI-ANIMAL</code>).<br/><em>Senior + PWD = always choose Senior!</em></td></tr>
              <tr><td>Personal HMO card or Insurance</td><td><code>HMO/INSURANCE</code></td><td>Provider name (e.g., <code>MAXICARE</code>, <code>INTELLICARE (ASALUS) PWD</code>, <code>SUNLIFE</code>). Put Approval Code in <strong>Accounting Ref Num</strong>!</td></tr>
              <tr><td>Company-endorsed APE / PEME</td><td><code>CORPORATE</code></td><td>Company + Exam (e.g., <code>MEDGROCER-ACCENTURE (APE)</code>). Add <code>- MISWI</code> if finishing an on-site mission in-branch.</td></tr>
              <tr><td>HMO LOA for a company APE/PEME</td><td><code>CORPORATE HMO</code></td><td>HMO + Company (e.g., <code>MAXICARE-AFNI PHILIPPINES INC (PEME)</code>).</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><strong>Clinician's Name:</strong> Format <code>LASTNAME, FIRSTNAME</code> (e.g., <code>PE, ANGELIQUE</code>). Only 1 doctor per transaction.</li>
          <li><strong>Clinical Info:</strong> Put fasting/LMP (<code>LM 9PM / LMP AUG 1-5</code>) or <code>ADDL TO lab no. ___</code>.</li>
          <li><strong>Remarks:</strong> Walk-In = PX email/address or untagged doctor's name. HMO/Corp = Company address &amp; ID presented.</li>
          <li><strong>Quick Test Code Tricks (Topic 7):</strong> Senior/PWD packages end in <code>_S</code> / <code>_W</code>. Urinalysis = <code>UA</code> (manual), <code>URINUF</code> (auto), <code>URINAL</code> (special). Pap Smear = <code>PAPSM</code> (inhouse dr) / <code>PAPSMO</code> (brought specimen). Animal = ends in <code>A</code> (urine/blood) or <code>C</code> (stool/sepsis). Pediatric Imaging = ends in <code>P</code>.</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 5: Special Cases (Rush STAT, Adding Tests &amp; Deleting)</h3>
        <ul>
          <li><strong>STAT (Rush):</strong> Running Day = <strong>+50%</strong> (<code>STAT RUNNING DAY</code>). Non-Running Day = <strong>+100%</strong> (<code>STAT NON-RUNNING DAY (WI)</code> + <strong>Lab Manager approval</strong>). Imaging STAT = check if <strong>doctor is available to read</strong>. Write <code>STAT</code> on Order Slip in <strong>RED INK</strong>; write Test, Date, TC, Name on container in <strong>BLACK marker</strong>.</li>
          <li><strong>Additional Test:</strong> Same tube/specimen? Reuse 1st sample! Different tube (like Coombs after CBC)? Write new lab no. on PRS/DRS in <strong>RED ballpen</strong>. Stamp <code>ADDL</code> on 1 OS copy (Scenario 3). Always put <code>ADDL TO lab no. ___</code> in Clinical Info.</li>
          <li><strong>Deleting:</strong> Only delete for wrong PID/source/test/doc/supply or patient request (NEVER for wrong payment mode — use <code>CPM</code> in BNC!). Always ask <strong>Supervisor approval</strong> after deleting.</li>
        </ul>
      </div>
    `
  },

  cashiering: {
    heroTitle: "Station 3: Cashiering & BNC (Taking Payment & Closing Shift)",
    heroDesc: "Simple guide to collecting payment, handing out the right slips, and balancing your drawer in BNC at the end of your shift.",
    html: `
      <div class="callout ok">
        <strong>In Simple Words — What is my job here?</strong><br/>
        At the start of your shift, you get a <strong>₱2,000 Change Fund</strong>. During the shift, you collect payments and give the patient the right slips. At cut-off, you count your cash (without the ₱2,000!) and match it in the <strong>BNC Program</strong>.
      </div>

      <div class="card">
        <h3>During Shift: Collect Payment &amp; Give These Slips</h3>
        <ul>
          <li><strong>Payment Modes:</strong> Cash, Credit Card (print <strong>2 slips: 1 HP, 1 Customer</strong>), GCash, Maya QR, Starpay, Bank Transfer.</li>
          <li><strong>Switching Payment Mode?</strong> <code>Cash &rarr; Charge</code> is <strong>NOT allowed</strong> (needs Account Holder + Accounting approval). <code>Charge &rarr; Cash</code> is <strong>allowed</strong> if patient agrees to pay cash.</li>
          <li><strong>What Paperwork to Give the Patient:</strong>
            <ul>
              <li><strong>Service Invoice:</strong> For Walk-In paying patients (Cash or Mixed).</li>
              <li><strong>Order Slip (OS):</strong> For Walk-In patients (give <strong>2 copies</strong> if they have Imaging!).</li>
              <li><strong>Routing Slip:</strong> Give if they have <strong>2+ specimens</strong>, <strong>2+ sections</strong>, <strong>2+ imaging</strong>, OR <strong>ANY Charge transaction</strong> (HMO/Insurance/Corporate).</li>
              <li><strong>Consent Forms:</strong> <em>Gyne/Anogenital Consent</em> (Transvaginal/Transrectal UTZ or Pap Smear); <em>Microbiology Form</em> (Culture, Gram Stain, AFB, KOH, India Ink, Strep B, Water/Env); <em>Online Results Auth</em> (attach to Service Invoice ONLY if they say NO to viewing online/picking up).</li>
            </ul>
          </li>
          <li><strong>Refunds &amp; Petty Cash:</strong> Refunds are discouraged — need <strong>Management Approval</strong> + Service Invoice (or <strong>Affidavit of Loss</strong>) + Order Slip + <strong>Handwritten Refund Request Letter</strong>. <strong>Cash Voucher</strong> = withdrawing from Petty Cash Fund.</li>
        </ul>
      </div>

      <div class="card">
        <h3>End-of-Shift BNC Cut-Off (5 Simple Steps)</h3>
        <ol>
          <li><strong>Count Cash on Hand:</strong> Count all your cash sales. <strong>DO NOT include your ₱2,000 Change Fund or collections!</strong></li>
          <li><strong>Open BNC Program:</strong> Press <code>F1</code> (Cashier) &rarr; click <code>Get Data</code> &rarr; type your cash amount &rarr; see if it tallies.</li>
          <li><strong>Fix Mistakes BEFORE Posting:</strong>
            <ul>
              <li>Wrong Payment Mode? Click <code>CPM</code> (Change Payment Mode) — <strong>cannot be done after posting!</strong> (Needs Supervisor approval).</li>
              <li>Mixed Payment? Change mode to <code>CHARGE</code>.</li>
              <li>Shortcuts: <code>F6</code> = LOA Checking | <code>F12</code> = Change Cash (<code>Send Request &rarr; OK</code>, tell Supervisor).</li>
            </ul>
          </li>
          <li><strong>Check Shortage vs Excess:</strong>
            <ul>
              <li><strong>Shortage:</strong> You (encoder-cashier) must <strong>pay the missing balance within the day</strong>.</li>
              <li><strong>Excess:</strong> <strong>Surrender ALL sales</strong> (including the extra money) and report to Supervisor/Head Cashier.</li>
              <li><em>6 Reasons Sales Don't Tally:</em> Deleted transactions, payment mode not changed, mixed payment, borrowed change from another counter, forgot to give change, manually encoded.</li>
            </ul>
          </li>
          <li><strong>Logbook &amp; Mesh Bag:</strong> Write in the <strong>Daily Sales Report Logbook</strong> (<code>Date</code>, <code>CTR#</code>, <code>Cash</code>, <code>Collection + Lab No.</code>, <code>Encoder's Name</code>). Have Supervisor initial it. Put cash in the <strong>Mesh Bag</strong> and return your <strong>₱2,000 Change Fund separately</strong>.</li>
        </ol>
      </div>
    `
  },

  releasing: {
    heroTitle: "Station 4: Releasing — Walk-In & HMO (Giving Out Results)",
    heroDesc: "Simple step-by-step guide to checking IDs, printing results, sealing confidential envelopes, and signing out Walk-In & HMO results.",
    html: `
      <div class="callout ok">
        <strong>In Simple Words — What is my job here?</strong><br/>
        You check who is claiming the results, make sure they have the right IDs (and Authorization Letter if claiming for someone else), print/fold the results safely, seal confidential tests properly, and log who claimed them in <strong>Patient Search</strong>.
      </div>

      <div class="card">
        <h3>Step 1: Greet &amp; Ask for Documents</h3>
        <div class="script-box">
          <div class="script-quote">"For claiming results? May I borrow your receipt please? Pakihiram po ng receipt at isang valid ID... Salamat po!"</div>
          <div class="script-quote"><strong>If claiming for someone else:</strong> "Are you claiming the results for someone else? How are you related to patient?"</div>
        </div>
        <div class="callout">
          <strong>Can I Release? (Easy Document Rule):</strong><br/>
          &bull; <strong>Patient Claiming:</strong> Has both OR/Routing Slip + ID = <strong>YES</strong>. Missing 1 = <strong>YES</strong> (just match their Web LIS photo or confirm 2 details like full name, b-day, address, test). Missing BOTH = <strong>NO</strong>.<br/>
          &bull; <strong>Representative Claiming (needs 4 things: OR/RS, Patient ID, Rep ID, Signed Auth Letter):</strong> Has all 4 or 3 of 4 = <strong>YES</strong> (if missing Auth Letter, call patient's number to confirm; always remind to bring complete docs next time). Missing 2 or more = <strong>NO!</strong>
        </div>
      </div>

      <div class="card">
        <h3>Step 2: Print &amp; Check the Results</h3>
        <ul>
          <li>Scan the receipt in <strong>Patient Search</strong> (check Remarks like <code>HOLD RESULT WITH BALANCE</code> or <code>NEED TO SIGN LOA</code>).</li>
          <li><strong>Where to Print:</strong> Use <strong>Health Online</strong> (primary) or <strong>Web LIS Releasing Tab</strong> (up to 3 months). <em>Note:</em> Only print if needed for pick-up or corporate dispatch!</li>
          <li><strong>Paper Rules:</strong> Lab / Imaging / Histopath = <code>without header</code> on <strong>HPD Results Form</strong>. COVID Swab = <code>with header</code> on <strong>PAB Logo / Short Bond</strong>. Microbiology / Special Test / PEME / APE = <strong>Short Bond Paper</strong>.</li>
          <li><strong>Cumulative Report:</strong> Shows up to <strong>5 past results</strong> of the same test (single-page tests only).</li>
          <li><strong>4 Physical Results Walk-In Must Release:</strong> Pap Smear/Smears, Histopathology, HIV 1 &amp; 2 (w/ FFC), and ECG &amp; Ultrasound.</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 3: Fold, Seal Confidentiality &amp; Sign Out</h3>
        <ul>
          <li><strong>HIV &amp; Drug Test Confidentiality (VERY IMPORTANT!):</strong> Always put in its <strong>own separate window envelope</strong>, seal the flap with <strong>scotch tape</strong>, and write your <strong>initials across the taped edges with a marker</strong>!</li>
          <li><strong>Envelopes:</strong> Lab/ECG/2D-Echo/Clinic = <code>Window Envelope</code> | UTZ Photo Paper = <code>10x12 HPD Env</code> | Holter/Treadmill/Stress Echo = <code>Short Brown Env</code> | X-Ray/Mammo/CT = <code>14x17 HPD Env</code>. (Multiple results = 1 envelope).</li>
          <li><strong>Sign Out in Patient Search:</strong> Type <code>Claimed By: JOSE DELA CRUZ-FATHER</code> &rarr; <strong>Double-click to sign</strong> &rarr; Remarks: <code>COMPLETE (NAME, ID)</code> or <code>TF U/A</code> &rarr; <em>"Thank you. Ingat po!"</em></li>
          <li><strong>Results Releasing Logbook:</strong> Used for (1) Interbranch results, (2) Patient Search downtime, (3) Drive-Through results.</li>
        </ul>
      </div>
    `
  },

  encoding: {
    heroTitle: "Station 5: Releasing — Corporate, Insurance & Transmittal",
    heroDesc: "Simple guide to sending Corporate & Insurance results by email or messenger using Patient Search, Outlook, and HPD1.com.",
    html: `
      <div class="callout ok">
        <strong>In Simple Words — What is my job here?</strong><br/>
        Instead of handing results to one walk-in patient, you send batches of results to <strong>Companies (HR)</strong> and <strong>Insurance Companies</strong> at 2 daily cut-offs — either by <strong>Email</strong> or by <strong>Messenger (Transmittal Slip in HPD1.com)</strong>.
      </div>

      <div class="card">
        <h3>Step 1: Check Patient Search at the 2 Daily Cut-Offs</h3>
        <p><strong>Cut-Off Times:</strong> 1st = <strong>6:00 AM – 10:00 AM</strong> &bull; 2nd = <strong>10:01 AM – end of shift</strong>.</p>
        <ul>
          <li><code>PICK UP</code> = Default for pick-up / home service / HMO.</li>
          <li><code>FOR CHECKING</code> = Needs monitoring (write pending test in Notes, e.g. <code>No Feca</code>).</li>
          <li><code>PARTIAL RELEASE</code> = Sent already, waiting on a pending test (e.g. <code>SENT 2/5/2026 Pending: TF U/A</code>).</li>
          <li><code>PENDING</code> = Tests sent, waiting for PE result/clearance (e.g. <code>SENT 2/5/2026 Pending: Repeat U/A</code>).</li>
          <li><code>COMPLETE</code> = Done! (e.g. <code>SENT 2/5/2026 Class B</code>).</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 2: Special Insurance Rules (Reflex &amp; FME#)</h3>
        <ul>
          <li><strong>LOA Attachment:</strong> Forward Insurance LOA copy to Corporate Releasing Specialist to attach with result + <strong>2 transmittal slips</strong>.</li>
          <li><strong>7 Insurance Companies Requiring REFLEX Tests (Remember: <code>S-P-A-G-F-E-B</code>):</strong><br/>
          <strong>S</strong>unlife/Sunlife Grepa, <strong>P</strong>hil. AXA, <strong>A</strong>llianz PNB, <strong>G</strong>enerali, <strong>F</strong>WD, <strong>E</strong>ast West Ageas TROO, <strong>B</strong>DO Life.</li>
          <li><strong>Full Medical Exam (FME#):</strong> Scan &amp; email within <strong>24 hours</strong>, <strong>zero omission</strong>, doctor writes full details for all YES answers, and <strong>physician must countersign every error</strong>.</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 3: Send Soft Copy (Email) or Hard Copy (<code>HPD1.com</code> Transmittal)</h3>
        <ul>
          <li><strong>Emailing (Outlook / Thunderbird):</strong> Check <code>JOVIEW</code> for recipients &amp; zip password (e.g. <code>PRU030624</code>). For Walk-In/Home Service: <strong>No Waiver, No Email Policy!</strong><br/>
          <em>Exact Subject:</em> <code>LAB AND/OR IMAGING RESULT OF DELA CRUZ, JUAN (COMPLETE)</code> or <code>(PARTIAL)</code>.</li>
          <li><strong>Hard Copy Transmittal (<code>HPD1.com</code>):</strong> Login to <code>HPD1.com</code> &rarr; <strong>Transmittal Tab</strong> &rarr; create slip &rarr; attach to envelope.<br/>
          <em>Tagging:</em> <code>New</code> (created) &rarr; <code>Picked-Up</code> (Branches scan when messenger gets it; Main Branch scans before giving to messenger coordinator) &rarr; <code>Pending</code> &rarr; <code>For Delivery</code> &rarr; <code>Delivered</code> (tagged only when messenger returns to Main Branch).</li>
        </ul>
      </div>
    `
  },

  websites: {
    heroTitle: "6. Websites, Portals & Quick Cheat Sheets",
    heroDesc: "Easy cheat sheet of all 9 websites/programs, LOA Dashboard scripts, Branch tiers, and Medical Terms.",
    html: `
      <div class="card">
        <h3>All 9 Systems &amp; Websites (What Each One Does)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Website / Program</th><th>Simple Meaning (Use It When...)</th></tr></thead>
            <tbody>
              <tr><td><strong>1. HPD Queuing System</strong></td><td>Giving Queue Numbers at the entrance &amp; checking records across any branch.</td></tr>
              <tr><td><strong>2. Web LIS</strong></td><td>Main computer system for registering patients, encoding tests/bills, checking <code>Lab Test Info</code>, and viewing results up to 3 months.</td></tr>
              <tr><td><strong>3. LOA Dashboard</strong></td><td>Inside Web LIS (<code>LOA</code> tab) — checking online Corporate/HMO endorsements.</td></tr>
              <tr><td><strong>4. Sales Portal (<code>JOVIEW</code>)</strong></td><td><code>http://io.hpdlab.com:91/JO/JOVIEW</code> — looking up a company's Branch, Source, Payment Mode, Endorsement &amp; Releasing rules.</td></tr>
              <tr><td><strong>5. Health Online</strong></td><td>Main website for printing/viewing Lab, Imaging, Special Test, Histopath &amp; Microbiology results across all branches.</td></tr>
              <tr><td><strong>6. Patient Search</strong></td><td>Releasing program in-branch to check statuses, sign out Walk-In results, and monitor Corporate cut-offs.</td></tr>
              <tr><td><strong>7. BNC Program</strong></td><td>Cashier program for tallying money at cut-off (<code>F1</code> Cashier, <code>F6</code> LOA, <code>F12</code> Change Cash, <code>CPM</code>, <code>CM</code>).</td></tr>
              <tr><td><strong>8. Help Desk (IT vs Sales)</strong></td><td><strong>IT Helpdesk:</strong> LOA Dashboard internet down / manual encoding (send Date, Name, Lab No.).<br/><strong>Sales Helpdesk:</strong> Patient missing in Sales Portal, Voucher issues, Sales Endorsement issues.</td></tr>
              <tr><td><strong>9. Transmittal (<code>HPD1.com</code>)</strong></td><td>Making &amp; tracking transmittal slips when sending hard-copy results via messenger.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>LOA Dashboard Cheat Sheet (Who Fixes What?)</h3>
        <ul>
          <li><strong>Fix it yourself in Web LIS:</strong> Wrong DOB/Gender, or Minor typo (1–2 letters only).</li>
          <li><strong>Tell Patient to contact HR (Client):</strong> Name not found, Expired, Cancelled, Major Name Mismatch, Wrong Branch, Unclear Package/Tests.</li>
          <li><strong>Status is <code>NEW</code>:</strong> Accommodate Early or Past visits — <strong>EXCEPT <code>142905 Medgrocer-Accenture PEME</code> (NO early visits!)</strong>.</li>
          <li><strong>Escalation Rule:</strong> Only <strong>Voucher</strong> and <strong>Sales Endorsement</strong> go to Sales Helpdesk. LOA Dashboard, Google Drive, Email, and Referral Forms go to the <strong>Client</strong>.</li>
        </ul>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Branches, Lab Tiers &amp; 5S</h3>
          <ul>
            <li><strong>Branches:</strong> HPD (76), HPD Plus (Advance/higher price), Metro Cebu (Capitol Cebu).</li>
            <li><strong>Primary Lab:</strong> CM, HEMA, SERO | <strong>Secondary:</strong> + CHEM | <strong>Tertiary:</strong> + IMMUNO, BACTE, HISTOPATH, ST.</li>
            <li><strong>5S:</strong> Sort, Set in Order, Shine, Standardize, Sustain.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Common Terms &amp; Test Codes</h3>
          <ul>
            <li><code>U/A</code> Urinalysis, <code>F/A</code> Fecalysis, <code>BUA</code> Blood Uric Acid, <code>UTZ</code> Ultrasound, <code>LMP</code> Last Menstrual Period, <code>ADDL</code> Additional, <code>DX</code> Diagnosis, <code>AOG</code> Age of Gestation.</li>
            <li><code>PAPSM</code> (Inhouse Dr) / <code>PAPSMO</code> (Brought specimen) | <code>_S</code> Senior / <code>_W</code> PWD | <code>UA</code>/<code>URINUF</code>/<code>URINAL</code> | Bacte C&amp;S no antibiotics 7d: <code>CLM1V</code>/<code>CLM1VA</code>, w/ antibiotics: <code>CLM1R</code>/<code>CLM1RA</code> | Animal: <code>A</code>/<code>C</code> | Imaging: <code>AP</code> (X-Ray), <code>L</code> (Whole Abd UTZ), <code>P</code> (Pediatric).</li>
          </ul>
        </div>
      </div>
    `
  }
};
