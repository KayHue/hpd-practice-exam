const SECTIONS = {
  overview: {
    heroTitle: "Station 1: Welcoming & Queuing (Complete Step-by-Step Guide)",
    heroDesc: "Everything you need to know and say when assigned to the Welcoming / Queuing / Customer Service counter.",
    html: `
      <div class="callout ok">
        <strong>Your Role at This Station:</strong> You are the <strong>"Information Center"</strong> and first point of contact. You greet the patient, find out <em>why</em> they are here, check if they prepared properly (fasting, menstruation, container), check if they have a record, and give them the right <strong>Queue Number</strong>.
      </div>

      <div class="card">
        <h3>Step 1: Greet the Patient (Corex Spiel &amp; Signals)</h3>
        <div class="script-box">
          <span class="script-label">Standard &amp; Guided Greeting</span>
          <div class="script-quote">"Good day po. Welcome to HPD (Branch Name)! Ano po ang maitutulong ko sa inyo?"</div>
          <div class="script-quote">"Ano po ang kailangan nila? Ano pong tests ang ipagagawa nila?"</div>
          <small><strong>Signals:</strong> Eye contact, warm smile, open body direction, open palm when pointing to info, relaxed tone of voice.</small>
        </div>
        <div class="callout">
          <strong>If patient avoids confrontation or is very apologetic (Corex De-Escalation):</strong><br/>
          &bull; <em>Be gentle and patient</em> &rarr; Calm tone of voice<br/>
          &bull; <em>Focus on working together and support</em> &rarr; Gentle touch<br/>
          &bull; <em>Provide reassurance</em> &rarr; Open, relaxed posture
        </div>
      </div>

      <div class="card">
        <h3>Step 2: Identify WHY They Visited &amp; What to Do Next (All 13 Cases)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Reason for Visit</th><th>Exact Questions to Ask &amp; Rules to Check</th><th>Queue Category (HPD Queuing System)</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>1. Walk-In (Lab / Imaging / Drug Test)</strong></td>
                <td>Ask if they have a Doctor's Request. If paying <strong>Cash</strong>, ask if they have a discount ID: <strong>Senior ID (60+)</strong>, <strong>PWD ID</strong> (valid 3–5 yrs; if expired/no ID but apparent disability, ask for alternative gov't ID), or <strong>Pag-IBIG Loyalty Card (5% Walk-In)</strong>. Check fasting/LMP.</td>
                <td><strong>Regular (0–59):</strong> <code>REGULAR (R0344)</code>, Letter <code>R</code><br/><strong>Senior 60+ / PWD / Pregnant / Toddler:</strong> <code>SENIOR/PWD (S1815)</code>, Letter <code>S</code> (Priority)</td>
              </tr>
              <tr>
                <td><strong>2. Doctor's Clinic</strong></td>
                <td>Ask which service: <strong>Consultation</strong> (Inhouse GP), <strong>PE</strong> (Physical Exam — Medical Purposes), <strong>FME</strong> (Full Medical Exam — Insurance only), <strong>Pap Smear Collection</strong> (Inhouse GP/OB), <strong>PPD</strong> (for TB) &amp; <strong>Vaccines</strong> (HP Online Store), <strong>Paternity Testing</strong> (DNA Special Test), or <strong>Renting Specialist Doctors</strong>.</td>
                <td><code>REGULAR (R0344)</code> or <code>SENIOR/PWD (S1815)</code></td>
              </tr>
              <tr>
                <td><strong>3. HMO / Insurance (Personal)</strong></td>
                <td>Ask if <strong>For Approval</strong> (needs HMO Card + Valid ID + Accredited Doctor's request <strong>with diagnosis</strong>) OR <strong>Already Approved LOA</strong> (needs Valid ID + Valid LOA valid for 2 days + day of approval + tagged to your branch).</td>
                <td><strong>For Approval / Insurance:</strong> <code>HMO/INSURANCE (H0817)</code>, Letter <code>H</code><br/><strong>Approved LOA:</strong> <code>R0344</code> or <code>S1815</code></td>
              </tr>
              <tr>
                <td><strong>4. Corporate (APE / PEME / ECU / DT)</strong></td>
                <td>Ask 2 exact questions:<br/>1. <em>"Good Morning, verify ko lang po kung anong company po kayo?"</em><br/>2. <em>"Confirm ko lang din po kung papasok pa lang kayo ng company (PEME) or nagwowork na sa company (APE)?"</em><br/>Also check if <strong>Mission Walk-In (<code>MISWI</code>)</strong> completing an on-site company test in-branch.</td>
                <td><code>CORPORATE (C0097)</code>, Letter <code>C</code></td>
              </tr>
              <tr>
                <td><strong>5. Corporate HMO</strong></td>
                <td>Patient has an HMO LOA specifically for their company's PEME, APE, or ECU.</td>
                <td><code>CORPORATE (C0097)</code>, Letter <code>C</code></td>
              </tr>
              <tr>
                <td><strong>6. STAT (Rush / Urgent) Request</strong></td>
                <td>Ask 3 exact questions:<br/>1. <em>"Anong pong test ang gagawin?"</em><br/>2. <em>"Para saan po ito gagamitin?"</em><br/>3. <em>"Anong oras po kailangan ang result?"</em><br/>Check <code>Lab Test Info</code>: Running Day = <strong>+50%</strong>; Non-Running Day = <strong>+100%</strong> (requires Lab Manager approval). Lab TAT = 1.5 hrs (Routine = 4 hrs). Imaging STAT = verify available doctor.</td>
                <td>Priority &rarr; Encoding</td>
              </tr>
              <tr>
                <td><strong>7. Additional Test (<code>ADDL</code>)</strong></td>
                <td>Patient already encoded/extracted and wants to add a test. Check if sample is <strong>Dependent</strong> (same tube/specimen) or needs <strong>another extraction</strong>.</td>
                <td>Encoding (<code>ADDL TO lab no.</code>)</td>
              </tr>
              <tr>
                <td><strong>8. Specimen Brought In (Human or Pet)</strong></td>
                <td>Dropping off urine, stool, semen, or <strong>Animal/Pet specimen</strong>. Check container &amp; time limits (Mushy stool 30 mins, Formed 1 hr; Urine after 3 days of mens, Weebag for toddler; Semen 2–7 days abstinence).</td>
                <td><code>OTHERS (V0982)</code> &rarr; Encoding</td>
              </tr>
              <tr>
                <td><strong>9. Price / Prep / Previous Record Inquiry</strong></td>
                <td>Not testing yet — asking prices, promos, preps, schedules, or checking old records (In Web LIS: click <code>2, 5, 8</code> dropdown to view past transactions per date).</td>
                <td>Answer at Queuing ("Info Center")</td>
              </tr>
              <tr>
                <td><strong>10. Scheduled Imaging Appointment</strong></td>
                <td>Returning for a scheduled Imaging procedure (UTZ, 2D-Echo, CT Scan, Mammography, Sleep Test, Treadmill, etc.).</td>
                <td><code>OTHERS (V0982)</code> &rarr; Encoding</td>
              </tr>
              <tr>
                <td><strong>11. VIP / Clinical Trial / Send-In</strong></td>
                <td>Endorsed by Sales/mgmt as <strong>VIP / Artista</strong>, <strong>Clinical Trial</strong> (exempted from Patient Photo!), or hospital/rep <strong>Send-In</strong>.</td>
                <td><code>OTHERS (V0982)</code> &rarr; Encoding</td>
              </tr>
              <tr>
                <td><strong>12. Claiming Results</strong></td>
                <td>Say: <em>"For claiming results? May I borrow your receipt please?"</em> Check Official Receipt/Routing Slip + Valid ID (+ Signed Auth Letter &amp; PX ID if Representative).</td>
                <td>Direct to <strong>Station 4: Releasing</strong></td>
              </tr>
              <tr>
                <td><strong>13. Refund Request</strong></td>
                <td>Refunds are strictly discouraged. If patient insists, requires <strong>Management Approval</strong> + Service Invoice (or <strong>Affidavit of Loss</strong> if lost) + Order Slip + <strong>Handwritten Refund Request Letter</strong>.</td>
                <td>Cashier / Supervisor</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>Step 3: Check Test Preparations &amp; Upsell Packages (<code>Web LIS &rarr; Reference &rarr; Lab Test Info</code>)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Test</th><th>Lab Section</th><th>Exact Patient Preparation</th><th>Container / Special Notes</th></tr></thead>
            <tbody>
              <tr><td><strong>FBS (Fasting Blood Sugar)</strong></td><td>Chemistry</td><td><strong>8–12 hrs fasting</strong> (water intake allowed)</td><td>Gold tube</td></tr>
              <tr><td><strong>Lipid Profile</strong></td><td>Chemistry</td><td><strong>10–12 hrs fasting</strong></td><td>Gold tube (Individual: Cholesterol, Triglycerides; Lipid: HDL, Non-HDL, LDL, VLDL, Chol/HDL)</td></tr>
              <tr><td><strong>Urinalysis</strong></td><td>Clinical Microscopy</td><td>Midstream clean-catch; <strong>after 3 days of last mens (4th day)</strong>. Ask: <em>"Ma'am, kailan po ang first at last day ng last menstruation niyo?"</em></td><td>Clean, leak-proof container (Toddler: <strong>Weebag</strong>). <code>URINAL</code> = manual, <code>URINUF</code> = automated.</td></tr>
              <tr><td><strong>Routine Fecalysis</strong></td><td>Clinical Microscopy</td><td>Submit within <strong>30 mins (mushy/watery)</strong> or <strong>1 hr (formed)</strong>; after mens</td><td>Clean, leak-proof container (parasites, worms &amp; ova)</td></tr>
              <tr><td><strong>Semen Analysis</strong></td><td>Clinical Microscopy</td><td><strong>2–7 days of sexual abstinence</strong></td><td>Pre-weighed clean wide-mouth container (provided by HP)</td></tr>
              <tr><td><strong>Lower Abdomen UTZ</strong></td><td>Imaging</td><td><strong>Full bladder</strong></td><td>LAM (Male) = KUB + Prostate; LAF (Female) = KUB + Ovaries/Uterus</td></tr>
              <tr><td><strong>Upper Abdomen UTZ</strong></td><td>Imaging</td><td><strong>No food intake for at least 6 hrs</strong></td><td>HBT (Liver, Pancreas, Gallbladder, CBD) + Spleen</td></tr>
              <tr><td><strong>Whole Abdomen UTZ</strong></td><td>Imaging</td><td><strong>Full bladder + No food intake for 6 hrs</strong></td><td>Combines Lower + Upper Abdomen</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout warn">
          <strong>Topic 5 — Upselling Test Packages:</strong> Good for patients (1) without a doctor's request who know the specific lab test needed, (2) without a doctor's request with a general health concern, or (3) with a doctor's request matching an available package.<br/>
          &bull; Package already includes a discount &bull; <strong>NOT</strong> eligible for Senior Citizen, PWD, or Pag-ibig &bull; <strong>NOT</strong> in conjunction with other promos or discounts &bull; Exception: <strong>HealthCard / HMO</strong> discount for patients with Diabetes (PWD).
        </div>
      </div>

      <div class="card">
        <h3>Step 4: Verify Record, Generate Queue Number &amp; Direct Patient</h3>
        <div class="script-box">
          <div class="script-quote">"May record na po ba tayo sa Hi-Precision?"</div>
          <div class="script-quote">"Verify lang po namin ang information dito sa form... Ito po ba ang tamang address ninya? Mobile number po?"</div>
          <small><strong>5-Point Check:</strong> Name, Contact #, Birthdate, Address, Middle Name. (Queuing System verifies records across any branch).</small>
        </div>
        <div class="script-box">
          <span class="script-label">Hand Queue Number &amp; Provide Next Steps</span>
          <div class="script-quote">"Ito po ang queue number ninyo at lalabas ito sa monitor. Kapag lumabas na po sa monitor, proceed na lang po kayo sa counter number for payment."</div>
          <div class="script-quote">"Upo muna po tayo sa waiting area. Pakihintay na lang po na matawag ang encoder or ang inyong queue number sa monitor."</div>
        </div>
        <p><strong>Reception Phone Calls:</strong> Answer promptly by the <strong>2nd or 3rd ring</strong>: <em>"Thank you for calling Hi-Precision! This is (First Name), how may I help you?"</em> &rarr; <em>"Is there anything else I can help you with? Thank you for calling Hi-Precision!"</em></p>
      </div>
    `
  },

  queuing: {
    heroTitle: "Station 2: Encoding in Web LIS (Complete Step-by-Step Guide)",
    heroDesc: "Every click, field, portal check, script, code, STAT rule, and Additional Test rule when you are assigned to Encoding.",
    html: `
      <div class="callout ok">
        <strong>Your Role at This Station:</strong> You call the patient's Queue Number, check their Corporate/HMO portals or Referral Forms if needed, verify/create their record in <strong>Web LIS</strong>, and encode their transaction on the <strong>Customer Bills</strong> page.
      </div>

      <div class="card">
        <h3>Step 1: Call the Patient &amp; Collect Forms</h3>
        <div class="script-box">
          <div class="script-quote">"Patient (Queue Number), please proceed to the Customer Service Counter ___." &rarr; "Thank you."</div>
          <div class="script-quote">"Pwede pong mahiram ang mga forms?... Salamat po!"</div>
        </div>
      </div>

      <div class="card">
        <h3>Step 2A: Corporate Patient Checks (<code>Sales Portal / JOVIEW</code> + <code>LOA Dashboard</code> + <code>Referral Forms</code>)</h3>
        <ol>
          <li>Ask for Valid ID or Company ID. Open <strong>Sales Portal / Job Order Details</strong>: <code>http://io.hpdlab.com:91/JO/JOVIEW</code>.</li>
          <li>Search company name &rarr; under <strong>Customer Service &amp; Encoding Instructions</strong> check: <strong>(a) Branch, (b) Source, (c) Mode of Payment, (d) Mode of Endorsement</strong>. <em>(If patient can't be found in portal, ask Sales Helpdesk).</em></li>
          <li><strong>If Mode of Endorsement is LOA Dashboard (Web LIS):</strong>
            <ul>
              <li><strong>Name not found:</strong> <em>"Hi Ma'am/Sir! May na-receive po ba kayo na confirmation email? Kung wala po, makisuyo na lang po pa-coordinate kay HR na mag-create ng endorsement sa LOA dashboard para ma-process po natin. Thank You."</em></li>
              <li><strong>Expired:</strong> <em>"Expired na po yung endorsement niyo. Kindly request your HR to update the validity date para ma-process po natin."</em></li>
              <li><strong>Cancelled:</strong> <em>"Cancelled na po yung endorsement niyo. Please inform your HR to create a new one so we can process your transaction."</em></li>
              <li><strong>Major Name Mismatch (Married vs Single, doesn't match ID):</strong> <em>"Please pa inform lang po si HR niyo po to please correct your name sa endorsement, hindi po kasi matched sa valid ID niyo po."</em></li>
              <li><strong>Wrong Branch:</strong> <em>"Ang endorsement niyo po ay naka-tag sa ibang branch. Please pa-inform si HR to change the selected branch para makita po namin."</em></li>
              <li><strong>Unclear Tests/Package:</strong> <em>"Please pa-verify po sa HR niyo po if package po gagawin or yung individual lang po, meron po kasi naka-note sa remarks (WEBLIS) na test/s lang po pero me naka select sila na package."</em></li>
              <li><strong>Wrong DOB / Gender:</strong> <strong>No need to inform HR</strong> — staff updates directly in Web LIS based on valid ID.</li>
              <li><strong>Minor Typo (1–2 letters only):</strong> <strong>Proceed with encoding</strong> and correct name in Web LIS based on valid ID.</li>
              <li><strong>Status is <code>NEW</code>:</strong> Accommodate even if Early or Past appointment date — <span class="badge badge-red">EXCEPTION</span> <strong>142905 Medgrocer – Accenture PEME: DO NOT accommodate early visits!</strong></li>
              <li><strong>Internet down / Manual encoding:</strong> Contact <strong>IT Helpdesk</strong> (NOT Sales Helpdesk). Email IT Helpdesk with: <strong>Transaction Date, Patient's full name, Lab number</strong> so they can tag endorsement as served.</li>
            </ul>
          </li>
          <li><strong>If Mode of Endorsement is HP Referral Form:</strong>
            <ul>
              <li><strong>CASH:</strong> OLD or NEW Version accepted. Even if incomplete, old, or not available: <strong>Proceed</strong> if PX knows Company Name &amp; Tests/Package, have them sign referral form or PRS as confirmation, and scan/save a copy.</li>
              <li><strong>CHARGE:</strong> <strong>NEW Version ONLY</strong> strictly required (Company Name, Date of Issuance &amp; Validity, PX Name, Tests/Package, Name &amp; Signature of Authorized Signatory, Agreed MOP from JO). If incomplete or old &rarr; <strong>Do Not Proceed</strong>.</li>
              <li><span class="badge badge-red">EXCEPTION</span> <strong>119583 Far Eastern University (Charge):</strong> Expiration is 7 days after issuance, OR if a date range is given (e.g., June 10–20, 2025), use the <strong>End Date (June 20)</strong> as reference for counting validity.</li>
            </ul>
          </li>
        </ol>
      </div>

      <div class="card">
        <h3>Step 2B: HMO Patient Checks (4 Approval Channels &amp; 6 LOA Requirements)</h3>
        <ul>
          <li><strong>6 Requirements for a Valid LOA:</strong> (1) With approval code, (2) Within validity date (<strong>2 days + day of approval</strong>), (3) Tagged to correct provider, (4) Issued by an accredited doctor (if outside doctor, patient pays), (5) Patient's signature, (6) Doctor's signature (or doctor's request attachment).</li>
          <li><strong>4 Ways to Obtain HMO Approval:</strong> (1) Veridata or Medlink Terminal, (2) HMO Hotline, (3) HMO Provider's Portal, (4) Branch HMO Program (BHA / Pugnetics).</li>
          <li><strong>For Approval (Lab &amp; Imaging via Hotline):</strong> Ask for Valid ID, HMO Card, and Accredited Doctor's request w/ diagnosis &rarr; compute test amount using <strong>HMO name as Source</strong> &rarr; call HMO Hotline &rarr; write <strong>Approval Code &amp; Name of HMO Call Center Agent</strong> on LOA &rarr; have patient sign LOA/LOE.</li>
          <li><strong>With Approval:</strong> Check Valid ID + Valid LOA + LOA is tagged to your branch (if not tagged to your branch, call HMO provider &amp; get agent's name).</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 3: Search &amp; Register Patient in Web LIS (All 13 Registration Fields)</h3>
        <ul>
          <li><strong>Searching:</strong> Search by <code>Last Name, First Name</code>, <code>Patient ID</code> (<code>D0557878</code>), or <code>Birth Date (MM-DD-YYYY)</code>. Verify Middle Name &amp; Birthdate.</li>
          <li><strong>Multiple PIDs:</strong> If more than 1 PID is found, no need to choose — type <code>PX HAS MULTIPLE PIDs</code> in Remarks/Notes.</li>
          <li><strong>Suffix (Jr., Sr., II):</strong> Encode in <strong>First Name</strong> field after given name (Last: <code>DELA CRUZ</code> | First: <code>JUAN JR DE JESUS</code>).</li>
          <li><strong>Animal / Pet:</strong> Last Name = <code>HACHIKO-DOG</code> | First Name = <code>(JUAN DELA CRUZ)</code>. Leave pet's name blank if unavailable.</li>
        </ul>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Field (1–13)</th><th>Exact Web LIS Rule</th></tr></thead>
            <tbody>
              <tr><td>1. <strong>Last Name*</strong></td><td>Limited to <strong>25 characters</strong>. Press <code>Alt + 165</code> for <code>&Ntilde;</code>.</td></tr>
              <tr><td>2. <strong>First Name*</strong></td><td>First Name + Middle Name (+ Suffix). Limited to <strong>23 characters</strong>.</td></tr>
              <tr><td>3–4. <strong>Sex* &amp; Birth date/Age*</strong></td><td>Format <code>MM-DD-YYYY</code> (system auto-computes age).</td></tr>
              <tr><td>5. <strong>Signed DPA Form*</strong></td><td>New patient: check &amp; date. Existing record: click <code>USE DATE TODAY</code>.</td></tr>
              <tr><td>6–7. <strong>Address*</strong></td><td>Door/Bldg No., Street/Bldg Name, Subdivision/Village &rarr; Province &gt; City &gt; Barangay.</td></tr>
              <tr><td>8–9. <strong>Telephone* / Hand phone*</strong></td><td>Patient or guardian's number. Encode <code>0</code> or <code>N/A</code> if no telephone.</td></tr>
              <tr><td>10. <strong>Sr. Citizen ID*</strong></td><td>Only appears for ages <strong>60+</strong>. Encode <code>SC#4434</code> to make <code>START WEB CAM</code> appear.</td></tr>
              <tr><td>11. <strong>PWD ID</strong></td><td>Encode ID# + Issued Date (<code>#137404-01234567 / ISSUED: 05-12-2021</code>) to make <code>START WEB CAM</code> appear.</td></tr>
              <tr><td>12. <strong>HMO Card No.</strong></td><td>HMO type, card number, and company name (e.g., <code>MAXICARE: 1168-0110-1234-4321 / HEWL</code>).</td></tr>
              <tr><td>13. <strong>Patient's Photo</strong></td><td><strong>Inform</strong> patient photo will be taken for record purposes (instead of asking permission). Required for all <strong>except Clinical Trial</strong>.</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Full ID Code Table (<code>ID Code + # + ID No.</code>):</strong> <code>SC</code> Senior &bull; <code>PWD</code> PWD &bull; <code>PP</code> Passport &bull; <code>LTD</code> Driver's License &bull; <code>UMID</code> UMID &bull; <code>VIN</code> Voter's &bull; <code>SSS</code> SSS &bull; <code>PHIC</code> PhilHealth &bull; <code>TIN</code> TIN &bull; <code>PID</code> Postal &bull; <code>OFW</code> OFW &bull; <code>PRC</code> PRC &bull; <code>PSN</code> PhilID.</p>
      </div>

      <div class="card">
        <h3>Step 4: Encode Transaction on Customer Bills Page (Fields 1–12)</h3>
        <ul>
          <li><strong>1. PID</strong> (auto-assigned, uneditable) &bull; <strong>2. PN</strong> (Queue Number).</li>
          <li><strong>3. Patient Type</strong> (default: <code>Walk-In</code>) &amp; <strong>4. Source</strong> (filtered by Patient Type):
            <ul>
              <li><strong>WALK-IN</strong> (Personal pay, incl. self-paid PEME): <code>REFERRAL</code> (no request / doctor not tagged / prefers not to encode) or <code>DOCTORS REFERRAL</code> (tagged doctor). Subtypes: Regular, Senior, PWD, Member, Animal. <em>Senior + PWD = Senior!</em></li>
              <li><strong>HMO/INSURANCE:</strong> Provider name (e.g., <code>MAXICARE</code>, <code>MAXICARE (SENIOR)</code>, <code>INTELLICARE (ASALUS)</code>, <code>INTELLICARE (ASALUS) PWD</code>, <code>INTELLICARE (ASALUS) SENIOR</code>, <code>SUNLIFE</code>).</li>
              <li><strong>CORPORATE:</strong> Company + Exam (e.g., <code>MEDGROCER-ACCENTURE (APE)</code>, <code>PUNONGBAYAN &amp; ARAULLO (PEME)</code>; append <code>- MISWI</code> for Mission Walk-In).</li>
              <li><strong>CORPORATE HMO:</strong> HMO + Company (e.g., <code>MAXICARE-AFNI PHILIPPINES INC (PEME)</code>, <code>INTELLICARE (ABENSON INC) APE</code>).</li>
            </ul>
          </li>
          <li><strong>5. Clinician's Name:</strong> Format <code>LAST NAME, GIVEN NAME</code> (e.g. <code>PE, ANGELIQUE</code>). <code>1 doc per transaction</code>.</li>
          <li><strong>6. Clinical Info:</strong> Lab/Imaging info (<code>LM 9PM / LMP AUG 1-5, 2025 / WOKE UP AT 5AM / 3 DAYS ABSTINENCE</code> or <code>ADDL TO lab no. ___</code>).</li>
          <li><strong>7. Remarks:</strong> Walk-In = PX email (if email dispatch), PX address (if delivery), Doctor's name (if NOT tagged in system). HMO/Corp = Company address, ID Presented.</li>
          <li><strong>8. OR Number</strong> &bull; <strong>9. Item Description</strong> (test codes) &bull; <strong>10. Payment Mode</strong> (auto-selected by Source) &bull; <strong>11. Ref Types</strong> (<code>Cif</code>, <code>Flight No.</code>, <code>Employee ID</code>, <code>GCASH</code>, <code>MAYA QR</code>, <code>STARPAY</code>, <code>ORIGINAL LAB NUMBER</code>) &bull; <strong>12. Accounting Ref Num</strong> = <strong>HMO Approval Code</strong>.</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 5: Special Encoding (STAT, Additional Tests &amp; Deletion)</h3>
        <ul>
          <li><strong>STAT (Rush):</strong> Running Day = <strong>+50%</strong> (<code>STAT RUNNING DAY</code>, <code>(MEMBER)</code>, <code>(PWD)</code>, <code>(SENIOR)</code> — no Lab Mgr approval needed if within cut-off). Non-Running Day = <strong>+100%</strong> (<code>STAT NON-RUNNING DAY (WI)</code>, <code>(WI-PWD)</code>, <code>(WI-SENIOR)</code> — <strong>must be approved by Lab Managers</strong>). Imaging STAT = verify <strong>available &amp; willing doctor</strong>; StatFee codes: <code>SRCM7X</code>, <code>ST2DE8</code>, <code>STECG8</code>, <code>STSE08</code>, <code>STTRM8</code>, <code>STUTZ8</code>, <code>STCXR8</code>. Mark <code>STAT</code> on OS in <strong>RED INK</strong>; write Test, Date, TC, PX Name on container in <strong>BLACK marker</strong>. Deliver before cut-off.</li>
          <li><strong>Additional Tests (4 Scenarios):</strong>
            <ol>
              <li><em>Scenario 1 (FBS + Lipid):</em> Same section (CHEM), same tube (GOLD), same serum &rarr; <strong>no need for another tube</strong>.</li>
              <li><em>Scenario 2 (CREA + TSH):</em> Different section (CHEM vs IMMUNO), same tube (GOLD), same serum &rarr; share sample if PX doesn't want another extraction.</li>
              <li><em>Scenario 3 (PKG 1+CBC &rarr; CEA+HbA1c):</em> 2 samples, same tubes (GOLD, EDTA) &rarr; Print 1 OS copy, <strong>stamp with <code>ADDL</code></strong>, encode in separate transaction with <code>ADDL TO lab no. ___</code> in <strong>Clinical Info</strong>.</li>
              <li><em>Scenario 4 (CBC EDTASI &rarr; Coombs EDTASI+REDSI):</em> Different tube &rarr; Write additional lab no. near original lab no. on PRS/DRS using <strong>RED ballpen</strong> + <code>ADDL TO lab no. ___</code> in Clinical Info.</li>
            </ol>
            <em>If sample is NOT dependent (e.g. blood + urine), explain another collection/extraction is needed.</em>
          </li>
          <li><strong>Deletion of Transaction:</strong> Valid for PX request, wrong PID, wrong source (e.g. PWD), wrong test code/package, wrong doctor, wrong supply. (<strong>NEVER</strong> delete for wrong payment mode — use <code>CPM</code>!). Always ask <strong>Supervisor approval</strong> after deleting.</li>
        </ul>
      </div>
    `
  },

  cashiering: {
    heroTitle: "Station 3: Cashiering & BNC Cut-Off (Complete Step-by-Step Guide)",
    heroDesc: "Everything from securing your ₱2,000 Change Fund, issuing every slip/form, to closing your shift in BNC.",
    html: `
      <div class="callout ok">
        <strong>Your Role at This Station:</strong> Start with your <strong>₱2,000 Change Fund</strong>, collect payments, issue the exact slips/consents, fix any payment modes using <code>CPM</code> <em>before</em> posting, and tally every peso in the <strong>BNC Program</strong> at cut-off.
      </div>

      <div class="card">
        <h3>Step 1: Collect Payment &amp; Issue the Exact Forms / Slips</h3>
        <ul>
          <li><strong>Payment Modes:</strong> Cash, Credit Card (<strong>2 slips: 1 HP, 1 Customer</strong>), GCash, Maya QR, Starpay, Bank Transfer.</li>
          <li><strong>Payment Mode Switching:</strong> <code>Cash &rarr; Charge</code> is <strong>NOT ALLOWED</strong> unless approved by <strong>both Account Holder &amp; Accounting</strong>. <code>Charge &rarr; Cash</code> is <strong>ALLOWED</strong> if PX agrees to pay cash (same source &amp; package MOD; follow JO).</li>
          <li><strong>Slips &amp; Forms Matrix:</strong>
            <ul>
              <li><strong>Patient Registration Slip (PRS):</strong> 3 Parts — Patient Info, Test Request &amp; Prep, Consent Form (Data Privacy, Routine Treatment, Risk/Alternatives, Release Auth).</li>
              <li><strong>Service Invoice:</strong> Given to walk-in paying patients (Cash or Mixed).</li>
              <li><strong>Order Slip (OS):</strong> Given to walk-in patients. Provide <strong>another copy (2 copies)</strong> if patient has Imaging.</li>
              <li><strong>Routing Slip:</strong> Required if (1) 2+ specimen types, (2) 2+ tests in different sections, (3) 2+ imaging/medical procedures, OR (4) <strong>ANY CHARGE transaction</strong> (HMO, Insurance, Corporate) regardless of test count.</li>
              <li><strong>Gynecological &amp; Anogenital Consent Form:</strong> Required for <strong>Transvaginal / Transrectal Ultrasound</strong> or <strong>Pap Smear</strong>.</li>
              <li><strong>Microbiology Request Form:</strong> Required for Culture &amp; Sensitivity, Gram Stain, Sputum AFB/DSSM, KOH Smear, India Ink, Strep B Antigen, CTG ID, Environmental Analysis, Fungal C&amp;S, Water Analysis.</li>
              <li><strong>Online Results – Authorization to Collect Results:</strong> Ask if PX knows how to view online / will pick up personally. If <strong>YES</strong> = no copy needed. If <strong>NO</strong> = attach to Service Invoice.</li>
            </ul>
          </li>
          <li><strong>Refunds &amp; Petty Cash:</strong> Refunds are strictly discouraged; need <strong>Management Approval</strong> + Service Invoice (or <strong>Affidavit of Loss</strong> if lost) + Order Slip + <strong>Handwritten Refund Request Letter</strong>. <strong>Cash Voucher</strong> = withdrawing cash from Petty Cash Fund.</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 2: End-of-Shift BNC Cut-Off Procedure (2–3 Cut-Offs per Day)</h3>
        <ol>
          <li><strong>Count Cash on Hand:</strong> Count total cash sales (<strong>DO NOT include the ₱2,000 Change Fund or any collections</strong>).</li>
          <li><strong>Open BNC Program:</strong> Press <code>F1</code> (Cashier) or click Transactions &gt; Cashier &rarr; click <code>Get Data</code> &rarr; enter cash amount &rarr; compare against BNC expected tally.</li>
          <li><strong>Fix Before Posting Cut-Off:</strong>
            <ul>
              <li><strong>Wrong Payment Mode:</strong> Use <code>CPM</code> (Change Payment Mode) — <strong>cannot be done once sales are posted!</strong> Never delete; get Supervisor approval.</li>
              <li><strong>Mixed Payment:</strong> Change payment mode to <code>CHARGE</code>; identify any deleted mixed-payment transactions.</li>
              <li><strong>Other Modes:</strong> Must have remarks and be posted with a <strong>single CM (Credit Memo) no.</strong></li>
              <li><strong>Credit Card &amp; With LOA Sales:</strong> Tallied with corresponding attachments.</li>
              <li><strong>Unpaid Cash:</strong> Well accounted for before posting.</li>
              <li><strong>Shortcuts:</strong> <code>F6</code> = LOA Checking | <code>F12</code> = Change Cash (click <code>Send Request &rarr; OK</code>, inform Supervisor).</li>
            </ul>
          </li>
          <li><strong>Once Supervisor Approves Change Cash &amp; CPM:</strong> Click <strong>Post</strong>.</li>
          <li><strong>Daily Sales Report Logbook &amp; Mesh Bag:</strong> Write your own sales in the logbook: <code>Date</code> (date &amp; cut-off time), <code>CTR#</code> (Counter no.), <code>Cash</code> (total cash sales incl. excess), <code>Collection</code> (note <strong>lab number</strong> with amount), <code>Encoder's Name</code>. Supervisor/Head Cashier verifies and initials each amount. Insert money in the <strong>Mesh Bag</strong> and give to Supervisor/Head Cashier. Return <strong>₱2,000 Change Fund separately</strong>. <em>No money left in drawer except Change Fund!</em></li>
        </ol>
        <div class="grid-2">
          <div class="callout danger">
            <strong>Shortage vs Excess:</strong><br/>
            &bull; <strong>Shortage:</strong> Encoder-cashier must <strong>pay for the balance within the day</strong>.<br/>
            &bull; <strong>Excess:</strong> Encoder-cashier must <strong>surrender ALL sales</strong> (incl. excess) and report to Branch Supervisor/Deputy/OIC or Head Cashier.
          </div>
          <div class="callout warn">
            <strong>6 Reasons Sales Do Not Tally:</strong> (a) For Delete transactions, (b) Payment mode not changed/matched, (c) Mixed payment, (d) Borrowed money from other counters due to lack of loose change, (e) Change not given to patient, (f) Manually encoded transaction.
          </div>
        </div>
        <p><strong>Credit Memo (CM) Valid Uses:</strong> (a) Free of charge w/ Management Approval (Exchange deals, Authorized repeat collection, QC parallel/reagent/water/environmental, Re-encoded for result purpose only), (b) Additional supplies upon extraction, (c) Confirmatory tests charged to HPD, (d) Employee benefit availment, (e) Gift certificate availment.</p>
      </div>
    `
  },

  releasing: {
    heroTitle: "Station 4: Releasing — Walk-In & HMO (Complete Day 3 Guide)",
    heroDesc: "All 8 releasing steps, exact Patient/Rep matrix, Health Online vs Web LIS vs PE Walk-In, Confidentiality, Folding, and Envelopes.",
    html: `
      <div class="callout ok">
        <strong>Your Role at This Station:</strong> Screen the claimant's documents, print/prepare results accurately, protect patient confidentiality (especially HIV &amp; Drug Test), verify identity before handing over, and log the release in <strong>Patient Search</strong>.
      </div>

      <div class="card">
        <h3>Step 1: Screen Claimant &amp; Exact Document Matrix</h3>
        <div class="script-box">
          <div class="script-quote">"For claiming results? May I borrow your receipt please?"</div>
          <div class="script-quote">"Kukunin na po ang resulta? Tinawag na ba? Ilabas po ba ng resulta? Pakihiram po ng receipt at isang valid ID... Salamat po!"</div>
          <div class="script-quote"><strong>If Representative:</strong> "Are you claiming the results for someone else? How are you related to patient? Kaninong results po ang kukunin ninyo? Kaano-ano po ng patient?"</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Who is Claiming?</th><th>Documents Presented</th><th>Release?</th><th>Additional Step Required by CCS</th></tr></thead>
            <tbody>
              <tr><td><strong>Patient</strong></td><td>OR/Routing Slip + Patient's ID (Both ✓)</td><td><span class="badge badge-green">YES</span></td><td>Proceed to release.</td></tr>
              <tr><td><strong>Patient</strong></td><td>Missing <em>either</em> OR/RS or Patient's ID (1 of 2 ✓)</td><td><span class="badge badge-green">YES</span></td><td>Match patient's picture in Web LIS to actual person, OR confirm 2 info (full name w/ middle name, birthday, address, procedure).</td></tr>
              <tr><td><strong>Patient</strong></td><td>Missing BOTH OR/RS &amp; Patient's ID (0 of 2)</td><td><span class="badge badge-red">NO</span></td><td>Cannot release.</td></tr>
              <tr><td><strong>Authorized Rep</strong></td><td>All 4 docs: OR/RS + PX ID + Rep ID + Signed Auth Letter</td><td><span class="badge badge-green">YES</span></td><td>Proceed to release (match PX signature on ID to Auth Letter).</td></tr>
              <tr><td><strong>Authorized Rep</strong></td><td>Missing 1 of 4 docs (3 of 4 ✓)</td><td><span class="badge badge-green">YES</span></td><td>If missing Auth Letter, <strong>call patient's contact number</strong> to confirm claimant's identity. Always remind to bring complete docs next time.</td></tr>
              <tr><td><strong>Authorized Rep</strong></td><td>Missing 2 or more docs (0–2 of 4 ✓)</td><td><span class="badge badge-red">NO</span></td><td>Cannot release.</td></tr>
            </tbody>
          </table>
        </div>
        <p>Scan OR/OS/Routing Slip in <strong>Patient Search</strong> (search by PID, Name, or Lab No. barcode). Screen Remarks (e.g. <code>HOLD RESULT WITH BALANCE</code>, <code>NEED TO SIGN LOA</code>). Advise claimant to sit (FCFS with priority).</p>
      </div>

      <div class="card">
        <h3>Step 2: Generate &amp; Print Results (Programs, Paper &amp; 3 Report Types)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Department / Section</th><th>Primary Program</th><th>Secondary Program</th><th>Physical Results</th></tr></thead>
            <tbody>
              <tr><td><strong>Imaging</strong></td><td>Health Online / Image Tab</td><td>Imaging Program</td><td>X-Ray, Mammo, CT Scan, ECG, Ultrasound, Special Imaging</td></tr>
              <tr><td><strong>Doctor's Clinic</strong></td><td>PE Walk-In Program</td><td>PE Walk-In (for PE)</td><td>Medical Certificate, Fit to Work, FME, Drug Test</td></tr>
              <tr><td><strong>Drug Test / Chem / Sero / Hema / CM</strong></td><td>Health Online</td><td>Releasing Tab (Web LIS)</td><td>Drug Test | Chem: N/A | Sero: HIV 1&amp;2 (FFC) | Hema: PBS, Retic | CM: Stone Analysis</td></tr>
              <tr><td><strong>Bacte / Histopath / Special Test</strong></td><td>Health Online / Micro / Histopath / Special Test</td><td>Micro / Histopath / Special Test Tab</td><td>Bacte &amp; Special Test: N/A | Histopath: Pap Smear / Smears</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><strong>Printing Rule:</strong> Results are <strong>ONLY printed</strong> if needed for <strong>pick-up</strong> or <strong>dispatch to corporate clients</strong>. Web LIS Releasing Tab views/prints up to <strong>3 months</strong> from transaction date.</li>
          <li><strong>Paper &amp; Header:</strong> Lab / Imaging / Histopath = <code>without header</code> on <strong>HPD Results Form</strong>. COVID Swab = <code>with header</code> on <strong>HPD Results Form strictly w/ PAB Logo</strong> / Short Bond. Microbiology = Fixed w/ HPD logo &amp; main lab address on <strong>Short Bond</strong>. Special Test / PEME / APE = <strong>Short Bond</strong>.</li>
          <li><strong>3 Report Types:</strong> Normal/Negative, Non-Normal/Abnormal (asterisks, letters, words, arrows), <strong>Cumulative Report</strong> (5 past results of same test, <strong>single-page tests only</strong>).</li>
          <li><strong>4 Physical Results Walk-In Must Release:</strong> Pap Smear/Smears, Histopathology, HIV 1 &amp; 2 (w/ FFC Result), ECG &amp; Ultrasound.</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 3: Confidentiality, Folding, Envelopes &amp; Sign-Out</h3>
        <ul>
          <li><strong>1. Correctness &amp; Completeness:</strong> Check all pages are complete. If Rep is claiming, point out patient's name on each page without compromising confidentiality.</li>
          <li><strong>2. Confidentiality (HIV &amp; Drug Test):</strong> MUST always have its <strong>own separate window envelope</strong>; seal the flap with <strong>scotch tape</strong> and affix <strong>initials across the sealed edges using a marker</strong>!</li>
          <li><strong>3. Fold Results (4-Step Fold) &amp; Envelopes:</strong> Lab/ECG/2D-Echo/ABPM/Vascular/Doctor's Clinic = <code>Window Envelope</code> | UTZ = <code>Thermal: Window Env; Photo: 10x12 HPD Env</code> | Holter/Treadmill/Stress Echo = <code>Short Brown Env</code> | X-Ray/Mammo/CT = <code>14x17 HPD Env</code>. (Multiple results = 1 envelope only).</li>
          <li><strong>4. Call Patient:</strong> Ask open-ended questions (<em>"Whose results are you claiming?"</em>, <em>"Ano pong pangalan nila?"</em>, <em>"Kaano-ano po ang pasyente?"</em>) or close-ended verification.</li>
          <li><strong>5–8. Log in Patient Search:</strong> <code>Claimed By: JOSE DELA CRUZ-FATHER</code> &rarr; <strong>Double-click to sign</strong> &rarr; <code>Released By</code> &rarr; Remarks: <code>COMPLETE (NAME, SC ID)</code> or <code>TF U/A</code>. Statuses: <code>PICK UP</code>, <code>PARTIAL RELEASE</code>, <code>COMPLETE</code>. Bid farewell: <em>"Thank you. Ingat po!"</em></li>
          <li><strong>Results Releasing Logbook:</strong> Used for (1) Interbranch results, (2) Patient Search downtime, (3) Drive-Through results.</li>
        </ul>
      </div>
    `
  },

  encoding: {
    heroTitle: "Station 5: Releasing — Corporate, Insurance & Transmittal (Complete Day 3)",
    heroDesc: "Complete Corporate & Insurance dispatching: Cut-offs, Patient Search statuses, Reflex tests, FME#, Emailing, and HPD1.com Transmittal.",
    html: `
      <div class="callout ok">
        <strong>Your Role at This Station:</strong> Monitor Corporate &amp; Insurance results in <strong>Patient Search</strong> at 2 daily cut-offs, verify special Insurance rules (<code>REFLEX</code> &amp; <code>FME#</code>), send soft copies via Outlook/Thunderbird, and dispatch hard copies using <strong>Transmittal Program (<code>HPD1.com</code>)</strong>.
      </div>

      <div class="card">
        <h3>Step 1: Patient Search Program — 2 Cut-Offs &amp; All 5 Statuses</h3>
        <p><strong>Cut-Off Schedules:</strong> 1st Cut-Off = <strong>6:00 AM – 10:00 AM</strong> &bull; 2nd Cut-Off = <strong>10:01 AM – onwards (end of shift)</strong>.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Status</th><th>Exact Meaning &amp; Notes Format</th></tr></thead>
            <tbody>
              <tr><td><strong>PICK UP</strong></td><td>Default status for pick-up, home service, HMO (w/o PE) &amp; pick-up w/ PE.</td></tr>
              <tr><td><strong>FOR CHECKING</strong></td><td>All results need attention for monitoring/dispatching. Input pending test in Notes (e.g. <code>No Feca</code>), or leave blank if complete.</td></tr>
              <tr><td><strong>PARTIAL RELEASE</strong></td><td>Corporate / Insurance / Auto Send / Pick-up already dispatched or claimed, but pending due to <code>TF</code> or <code>TCB</code> test (e.g. <code>SENT 2/5/2026 Pending: TF U/A</code>).</td></tr>
              <tr><td><strong>PENDING</strong></td><td>For Send: tests dispatched, PE result pending (<code>SENT 2/5/2026 Pending: Repeat U/A</code>). For Send Specific: PE done, tests not online yet. For Pick-up/Online: w/ PE needing IM clearance.</td></tr>
              <tr><td><strong>COMPLETE</strong></td><td>Dispatched w/o pending test (<code>SENT 2/5/2026</code>), dispatched w/ classification (<code>SENT 2/5/2026 Class B</code>), or Pick-up complete.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>Step 2: Insurance Guidelines — LOA, REFLEX (<code>S-P-A-G-F-E-B</code>) &amp; FME#</h3>
        <ul>
          <li><strong>Insurance LOA:</strong> Copy of LOA forwarded to Corporate Releasing Specialist to attach with result &amp; <strong>2 transmittal slips</strong>.</li>
          <li><strong>7 Insurance Companies Requiring REFLEX Tests (<code>S-P-A-G-F-E-B</code>):</strong> <strong>S</strong>unlife/Sunlife Grepa, <strong>P</strong>hil. AXA, <strong>A</strong>llianz PNB, <strong>G</strong>enerali, <strong>F</strong>WD, <strong>E</strong>ast West Ageas TROO, <strong>B</strong>DO Life. <em>(Example: HUR &rarr; Microalbumin; (+) Protgen).</em></li>
          <li><strong>Full Medical Exam (FME#):</strong> Scan &amp; email within <strong>24 hours</strong> from transaction date/time; <strong>zero omission</strong>; doctor must note complete details for all YES answers; every error must have <strong>countersign of physician</strong>.</li>
        </ul>
      </div>

      <div class="card">
        <h3>Step 3: Soft Copy Dispatch (Outlook / Thunderbird) &amp; Hard Copy Transmittal (<code>HPD1.com</code>)</h3>
        <ul>
          <li><strong>Waiver Policy:</strong> For Walk-In &amp; Home Service patients insisting on email &rarr; <strong>No Waiver, No Email Policy!</strong> Must sign <em>Waiver for E-Mailing Results</em> first.</li>
          <li><strong>4-Step Emailing:</strong> Step 1 Open Outlook/Thunderbird (check <code>JOVIEW</code> for recipients &amp; zip password like <code>PRU030624</code>) &rarr; Step 2 Exact Subject: <code>LAB AND/OR IMAGING RESULT OF DELA CRUZ, JUAN (COMPLETE)</code> or <code>(PARTIAL)</code> &rarr; Step 3 Official Body (Adobe Reader, online portal, Mobile App) &rarr; Step 4 Document in Patient Search.</li>
          <li><strong>Hard Copy Transmittal (<code>HPD1.com</code>):</strong> Login to <code>HPD1.com</code> &rarr; click <strong>Transmittal Tab</strong> &rarr; input Company/Hospital, Contact Person/Address, Care Of, Dept/Section, Patient Name(s) &amp; Particulars, Encoder &rarr; Create New Transmittal &rarr; attach to envelope.</li>
          <li><strong>5 Transmittal Statuses:</strong> <code>New</code> (entry created) &rarr; <code>Picked-Up</code> (Branches scan when messenger gets item; Main Branch scans before handing to messenger coordinator) &rarr; <code>Pending</code> (Messenger Coordinator received) &rarr; <code>For Delivery</code> (Messenger received for recipient) &rarr; <code>Delivered</code> (Tagged ONLY upon return of messenger in Main Branch).</li>
        </ul>
      </div>
    `
  },

  websites: {
    heroTitle: "6. All 9 Websites, Portals, Branch Basics & Topic 7 Codes",
    heroDesc: "Complete map of every HPD website/system, MOE Escalation Matrix, Branch tiers, Medical Terms, and Topic 7 Test Codes.",
    html: `
      <div class="card">
        <h3>All 9 Systems &amp; Websites You Will Use</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Website / Program</th><th>Where / URL</th><th>What You Do In It</th></tr></thead>
            <tbody>
              <tr><td><strong>1. HPD Queuing System</strong></td><td>Frontline Desktop</td><td>Verify record (any branch), create new record, generate Queue Number (<code>R0344</code>, <code>S1815</code>, <code>H0817</code>, <code>C0097</code>, <code>V0982</code>).</td></tr>
              <tr><td><strong>2. Web LIS</strong></td><td>Firefox / Chrome</td><td><code>Patient</code>, <code>Orders</code>, <code>Delete Logs</code>, <code>Releasing</code> (3 mos), <code>Reference</code> (<code>Lab Test Info</code>), <code>Audit Trail</code>, <code>LOA</code>.</td></tr>
              <tr><td><strong>3. LOA Dashboard</strong></td><td>Web LIS (<code>LOA</code> tab)</td><td>Check online corporate/HMO endorsements.</td></tr>
              <tr><td><strong>4. Sales Portal (<code>JOVIEW</code>)</strong></td><td><code>http://io.hpdlab.com:91/JO/JOVIEW</code></td><td>Search company &rarr; check Branch, Source, MOP, MOE, Releasing Instructions &amp; Zip Passwords.</td></tr>
              <tr><td><strong>5. Health Online</strong></td><td>Branch Login (All Branches)</td><td>Primary program for generating Lab, Imaging, Special Test, Histopath &amp; Microbiology results.</td></tr>
              <tr><td><strong>6. Patient Search</strong></td><td>Branch Desktop (Releasing)</td><td>Track Walk-In/HMO &amp; Corporate/Insurance cut-off statuses and sign-outs.</td></tr>
              <tr><td><strong>7. BNC Program</strong></td><td>Cashier Desktop</td><td><code>F1</code> Cashier, <code>F6</code> LOA Checking, <code>F12</code> Change Cash, <code>CPM</code>, <code>CM</code>.</td></tr>
              <tr><td><strong>8. Help Desk (IT vs Sales)</strong></td><td>Email / Portal</td><td><strong>IT:</strong> LOA internet down / manual encoding (Date, Full Name, Lab No.). <strong>Sales:</strong> Portal lookup, Voucher, Sales Endorsement.</td></tr>
              <tr><td><strong>9. Transmittal (<code>HPD1.com</code>)</strong></td><td><code>HPD1.com</code> (<code>Transmittal Tab</code>)</td><td>Create &amp; tag transmittals (<code>New</code>, <code>Picked-Up</code>, <code>Pending</code>, <code>For Delivery</code>, <code>Delivered</code>).</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>MOE Troubleshooting Matrix</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>MOE</th><th>Controls?</th><th>Sales Helpdesk?</th><th>Escalate To</th></tr></thead>
              <tbody>
                <tr><td>LOA Dashboard</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>Google Drive</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>External Email</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>Referral Form</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>Voucher</td><td>Client</td><td><span class="badge badge-green">Yes</span></td><td>Sales Helpdesk / Account Holder</td></tr>
                <tr><td>Sales Endorsement</td><td>Sales Encoder</td><td><span class="badge badge-green">Yes</span></td><td>Sales Helpdesk</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <h3>Branches, Lab Tiers, Medical Terms &amp; Topic 7 Codes</h3>
          <ul>
            <li><strong>Branches:</strong> HPD (76), HPD Plus (Advance/higher price), Metro Cebu (Capitol Cebu).</li>
            <li><strong>Primary Lab:</strong> CM, HEMA, SERO | <strong>Secondary:</strong> + CHEM (Las Pi&ntilde;as) | <strong>Tertiary:</strong> + IMMUNO, BACTE, HISTOPATH, ST (D. Tuazon).</li>
            <li><strong>5S:</strong> Sort, Set in Order, Shine, Standardize, Sustain.</li>
            <li><strong>Terms:</strong> <code>U/A</code>, <code>F/A</code>, <code>BUA</code>, <code>PX</code>, <code>LMP</code>, <code>UTZ</code>, <code>F/U</code>, <code>ADDL</code>, <code>DX</code>, <code>AOG</code>.</li>
            <li><strong>Topic 7 Codes:</strong> <code>Qualitative</code> vs <code>Quantitative</code>; <code>PAPSM</code> (Inhouse Dr) / <code>PAPSMO</code> (Brought specimen); <code>_S</code> Senior / <code>_W</code> PWD; <code>UA</code> / <code>URINUF</code> / <code>URINAL</code>; Bacte C&amp;S no antibiotics 7d: <code>CLM1V</code> (&lt;5y) / <code>CLM1VA</code> (6+), w/ antibiotics: <code>CLM1R</code> (&lt;5y) / <code>CLM1RA</code> (6+); Animal: <code>A</code>/<code>C</code>; Imaging: <code>AP</code> (X-Ray), <code>L</code> (Whole Abd UTZ), <code>P</code> (Pediatric: <code>ECG12P</code> &le;15y, <code>XRAY AP</code> &le;7y).</li>
            <li><strong>Test Supply:</strong> Immuno = <code>GOLD, RED</code> | Hema = <code>LAVENDER/EDTA</code> | CM = <code>CLEAN LEAK-PROOF</code> | DT = <code>60ML</code> | Bacte = <code>SCREW</code>.</li>
          </ul>
        </div>
      </div>
    `
  }
};
