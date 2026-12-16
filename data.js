const SECTIONS = {
  overview: {
    heroTitle: "1. End-to-End Workflow, Corex (U.P.P!) & Day 1 Basics",
    heroDesc: "Complete patient journey, Corex customer experience framework, branch tiers, lab capabilities, upselling rules, medical terms, and 5S.",
    html: `
      <div class="card">
        <h3>Corex — How We Build the HPD Customer Experience: We go <code>U.P.P!</code> (Unify Path Points)</h3>
        <p><em>"Customers expect seamless, consistent experiences across channels, but internal divisions can create inconsistencies."</em></p>
        <div class="flow-steps">
          <div class="flow-step">
            <span class="step-tag">1 &bull; Welcoming</span>
            <strong>Security / Ambassador / CCS</strong>
            <p>Greet with eye contact, warm smile, open body posture, relaxed voice.</p>
          </div>
          <div class="flow-step">
            <span class="step-tag">2 &bull; Queuing</span>
            <strong>Receive &amp; Triage</strong>
            <p>Clarify tests, prices, preps, discounts, pull up/verify record, generate Queue Number.</p>
          </div>
          <div class="flow-step">
            <span class="step-tag">3 &bull; Encoding &amp; Cashiering</span>
            <strong>Web LIS &amp; BNC</strong>
            <p>Call queue number, verify 5-point check, encode Patient Type &amp; Source, collect payment, issue slips.</p>
          </div>
          <div class="flow-step">
            <span class="step-tag">4 &bull; Processing</span>
            <strong>Phlebotomy &amp; Imaging</strong>
            <p>Phlebo calls queue number &amp; checks receipt/routing slip; Imaging screens &amp; explains gowning.</p>
          </div>
          <div class="flow-step">
            <span class="step-tag">5 &bull; Releasing</span>
            <strong>Patient Search &amp; Health Online</strong>
            <p>Screen receipt &amp; ID/Auth letter, fold &amp; seal confidentially, call patient, log Claimed By &amp; signature.</p>
          </div>
          <div class="flow-step">
            <span class="step-tag">6 &bull; End-of-Shift</span>
            <strong>BNC &amp; Transmittal</strong>
            <p>Tally sales in BNC (separate ₱2,000 Change Fund), put in Mesh Bag, tag Transmittals in HPD1.com.</p>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Basic Set-Up, Branches &amp; Lab Tiers</h3>
          <p><strong>3 Front-Desk Sections:</strong> 1) Queuing/Customer Service, 2) Encoding/Cashiering, 3) Releasing.</p>
          <ul>
            <li><strong>Hi-Precision Diagnostics</strong> (76 branches)</li>
            <li><strong>Hi-Precision Diagnostics Plus</strong> — Advance services, higher prices.</li>
            <li><strong>Hi-Precision Diagnostics – Metro Cebu</strong> — Capitol Cebu (not affected by MS-PPA).</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Lab Tier</th><th>Capabilities</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>PRIMARY</strong></td><td>Clinical Microscopy (CM), Hematology (HEMA), Serology (SERO)</td></tr>
                <tr><td><strong>SECONDARY</strong></td><td>Basic Lab + Chemistry (CHEM) <em>(e.g., Las Pi&ntilde;as)</em></td></tr>
                <tr><td><strong>TERTIARY</strong></td><td>Basic Lab + CHEM + Immunology (IMMUNO), Bacteriology (BACTE), Histopathology (HISTOPATH), Special Test (ST) <em>(e.g., D. Tuazon)</em></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3>8 Types of Services &amp; The 5S Principle</h3>
          <ol>
            <li><strong>Clinical Lab</strong> (Primary, Secondary, Tertiary)</li>
            <li><strong>Drug Testing Lab</strong></li>
            <li><strong>Imaging:</strong> Most common = <code>X-Ray</code> (bones/lungs), <code>ECG</code> (heart), <code>UTZ</code> (organs) + 2D-Echo, ABPM, Duplex Scans, CT Scan, DVT, Holter, Mammography, Sleep Test, Spirometry, Stress Echo, Treadmill, Uroflowmetry.</li>
            <li><strong>Doctor's Clinic:</strong> Consultation (Inhouse GP), <strong>PE</strong> (Medical) / <strong>FME</strong> (Insurance), Pap Smear (GP/OB), PPD (TB) &amp; Vaccines (HP Online Store), Paternity DNA (Special Test), Renting doctors.</li>
            <li><strong>Home Service</strong> &bull; <strong>6. Mobile On-Site</strong> (Mission / <code>MISWI</code>)</li>
            <li><strong>Send In</strong> (from hospitals/reps) &bull; <strong>8. Send Out</strong> (to other clinics/countries)</li>
          </ol>
          <p><strong>5S Principle:</strong> 1. <strong>Sort</strong> (Organization), 2. <strong>Set in Order</strong> (Orderliness), 3. <strong>Shine</strong> (Cleanliness), 4. <strong>Standardize</strong> (Adherence), 5. <strong>Sustain</strong> (Self-Discipline).</p>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Topic 5: Upselling &amp; Test Packages</h3>
          <p>Identifying/upselling Test Packages is good for patients visiting for:</p>
          <ol>
            <li><strong>Without a doctor's request</strong>, but with knowledge of the specific laboratory test they need.</li>
            <li><strong>Without a doctor's request</strong>, but has a general health concern.</li>
            <li><strong>With a doctor's request</strong> that matches the available test package.</li>
          </ol>
          <div class="callout warn">
            <strong>Package Discount Rules:</strong><br/>
            &bull; Test packages already include a discount.<br/>
            &bull; Packages are <strong>NOT</strong> eligible for Senior Citizen, PWD, or Pag-IBIG/Loyalty discounts.<br/>
            &bull; Packages <strong>CAN</strong> be combined with other promos/discounts.<br/>
            &bull; Exception: <strong>HealthCard / HMO</strong> discounts apply for patients with Diabetes.
          </div>
        </div>

        <div class="card">
          <h3>Topic 6: Common Medical Terms &amp; Abbreviations</h3>
          <div class="table-wrap">
            <table>
              <tbody>
                <tr><td><code>U/A</code></td><td>Urinalysis</td><td><code>F/A</code></td><td>Fecalysis</td></tr>
                <tr><td><code>BUA</code></td><td>Blood Uric Acid</td><td><code>PX</code></td><td>Patient</td></tr>
                <tr><td><code>LMP</code></td><td>Last Menstrual Period</td><td><code>UTZ</code></td><td>Ultrasound</td></tr>
                <tr><td><code>F/U</code></td><td>Follow-up</td><td><code>ADDL</code></td><td>Additional</td></tr>
                <tr><td><code>DX</code></td><td>Diagnosis</td><td><code>AOG</code></td><td>Age of Gestation</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `
  },

  queuing: {
    heroTitle: "2. Queuing Process, Corex Spiels & Patient Categories",
    heroDesc: "Exact Corex service steps, Standard & Guided spiels, body-language signals, and the 5 Queuing Categories.",
    html: `
      <div class="card">
        <h3>Corex Service Steps, Spiels &amp; Signals (Welcoming &rarr; Queuing &rarr; Phone)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Section / Step</th><th>Exact Spiels (Standard &amp; Guided)</th><th>Signals</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Welcoming</strong><br/>(Security, Ambassador, CCS)</td>
                <td>
                  <strong>STANDARD:</strong> <em>"Good day po. Welcome to HPD (Branch Name)!"</em><br/>
                  <strong>GUIDED:</strong> <em>"Ano po ang maitutulong ko sa inyo?"</em>
                </td>
                <td>Eye contact, Warm smile, Open body direction/position, Relaxed tone of voice</td>
              </tr>
              <tr>
                <td><strong>Queuing: Greet &amp; Identify Purpose</strong></td>
                <td>
                  <strong>STANDARD:</strong> <em>"Good day po. Welcome to HPD (Branch Name)!"</em><br/>
                  <strong>GUIDED:</strong> <em>"Ano po ang kailangan nila?"</em> &rarr; <em>"Ano pong tests ang ipagagawa nila?"</em>
                </td>
                <td>Eye contact, Warm smile, Open palm when pointing to info discussed, Relaxed tone</td>
              </tr>
              <tr>
                <td><strong>Queuing: Pull-up &amp; Verify Record</strong></td>
                <td>
                  <strong>GUIDED:</strong> <em>"May record na po ba tayo sa Hi-Precision?"</em><br/>
                  <strong>GUIDED:</strong> <em>"Verify lang po namin ang information dito sa form... Ito po ba ang tamang address ninya? Mobile number po?"</em>
                </td>
                <td>Ask Valid ID; 5-Point Check (Name, Contact #, Birthdate, Address, Middle Name)</td>
              </tr>
              <tr>
                <td><strong>Queuing: Generate Queue &amp; Next Steps</strong></td>
                <td>
                  <strong>GUIDED:</strong> <em>"Ito po ang queue number ninyo at lalabas ito sa monitor. Kapag lumabas na po sa monitor, proceed na lang po kayo sa counter number for payment."</em><br/>
                  <strong>GUIDED:</strong> <em>"Upo muna po tayo sa waiting area. Pakihintay na lang po na matawag ang encoder or ang inyong queue number sa monitor."</em>
                </td>
                <td>Open palm pointing to monitor &amp; waiting area</td>
              </tr>
              <tr>
                <td><strong>Encoding &amp; Cashiering: Call Patient</strong></td>
                <td>
                  <strong>STANDARD:</strong> <em>"Patient (Queue Number), please proceed to the Customer Service Counter ___."</em> &rarr; <em>"Thank you."</em><br/>
                  <strong>GUIDED:</strong> <em>"Pwede pong mahiram ang mga forms?... Salamat po!"</em>
                </td>
                <td>Eye contact, Warm smile, Open palm, Relaxed tone</td>
              </tr>
              <tr>
                <td><strong>Phlebotomy</strong><br/>(Phlebotomists)</td>
                <td>
                  <strong>STANDARD:</strong> <em>"Patient (Queue Number), please proceed to the Blood Extraction Counter ___."</em> &rarr; <em>"Good morning/afternoon po, I'm (First Name), your phlebotomist."</em><br/>
                  <strong>GUIDED:</strong> <em>"Pwede po ba mahiram ang official receipt o routing slip ninyo?"</em> &rarr; Farewell: <em>"Thank you. Ingat po!"</em>
                </td>
                <td>Eye contact, Warm smile, Open body direction, Relaxed tone</td>
              </tr>
              <tr>
                <td><strong>Imaging</strong><br/>(Imaging / RadTech)</td>
                <td>
                  <strong>STANDARD:</strong> <em>"Good day po. Welcome to Imaging! How may I help you?"</em> &rarr; <em>"Good day po, I'm (First Name), your rad tech/tech."</em><br/>
                  <strong>GUIDED:</strong> <em>"Anong test po ang ipapagawa?"</em> &rarr; Gowning: <em>"Papasok sa ating dressing room, paki-remove po ng pang-itaas t-shirt and bra, pakisuot po ng gown. Opening ng gown sa likod po."</em>
                </td>
                <td>Eye contact, Warm smile, Open palm pointing to stamps to be filled in, Relaxed tone</td>
              </tr>
              <tr>
                <td><strong>Phone Calls</strong><br/>(Reception, Imaging, Lab)</td>
                <td>
                  <strong>STANDARD:</strong> <em>"Thank you for calling Hi-Precision! This is (First Name), how may I help you?"</em><br/>
                  <em>"Is there anything else I can help you with?"</em> &rarr; <em>"Thank you for calling Hi-Precision!"</em>
                </td>
                <td><strong>Answer calls promptly, by the 2nd or 3rd ring.</strong> Warm smile, Relaxed tone, Listen attentively.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>HPD Queuing System — 5 Patient Categories &amp; Codes</h3>
        <p><strong>Queue Number Prefixes:</strong> <code>R</code> = Regular &bull; <code>S</code> = Special/Senior/PWD &bull; <code>C</code> = Corporate &bull; <code>H</code> = HMO</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Category &amp; Code</th><th>Who Goes Here?</th><th>Queue Rule</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>REGULAR</strong> <code>R0344</code></td><td>With or without Doctor's Request; With <strong>approved LOA</strong> from HMOs (non-priority).</td><td>First-come, first-served</td></tr>
              <tr><td><strong>SENIOR / PWD</strong> <code>S1815</code></td><td>Senior (60+), valid PWD ID, Pregnant women, Infant/Toddler (0–3 y/o), Adult with infant/toddler, Approved LOA (priority).</td><td><span class="badge badge-green">PRIORITY (NUM ONLY)</span></td></tr>
              <tr><td><strong>HMO / INSURANCE</strong> <code>H0817</code></td><td>HMO card <strong>for approval</strong> (<em>papa-approve pa lang</em>); Under Insurance.</td><td>HMO approval queue</td></tr>
              <tr><td><strong>CORPORATE</strong> <code>C0097</code></td><td>APE or PEME under Corporate or Corporate HMO; Sales Portal endorsement; Corporate HMO LOA.</td><td>Corporate queue</td></tr>
              <tr><td><strong>OTHERS</strong> <code>V0982</code></td><td>VIP / Artista (endorsed by Sales/management), Clinical Trial, Specimen brought in, Appointment for Imaging Procedure.</td><td>Special handling</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>Other Essential Screening Scripts</h3>
        <div class="script-box">
          <span class="script-label">Corporate Screening (APE vs PEME)</span>
          <div class="script-quote">"Good Morning, verify ko lang po kung anong company po kayo?"</div>
          <div class="script-quote">"Confirm ko lang din po kung papasok pa lang kayo ng company or nagwowork na sa company?"</div>
        </div>
        <div class="script-box">
          <span class="script-label">Last Menstrual Period (LMP)</span>
          <div class="script-quote">"Ma'am, kailan po ang first at last day ng last menstruation niyo?"</div>
        </div>
        <div class="script-box">
          <span class="script-label">STAT (Rush) 3 Questions</span>
          <div class="script-quote">1. "Anong pong test ang gagawin?" &bull; 2. "Para saan po ito gagamitin?" &bull; 3. "Anong oras po kailangan ang result?"</div>
        </div>
      </div>
    `
  },

  websites: {
    heroTitle: "3. Websites, Portals & Software Systems (Complete Map)",
    heroDesc: "Every website, portal, and desktop program listed in your Day 1–3 training — what each one is for, exact URLs, and troubleshooting.",
    html: `
      <div class="card">
        <h3>All 9 Systems &amp; Websites You Will Use</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>System / Website</th><th>Access / Where</th><th>What You Use It For</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. HPD Queuing System</strong></td>
                <td>Frontline Desktop App</td>
                <td>Triage, verify record (any branch), create new record, generate Queue Number. <em>6 Features:</em> Patient tab, Extraction tab, Reports, Reception monitoring, Extraction monitoring, Queue Generator.</td>
              </tr>
              <tr>
                <td><strong>2. Web LIS</strong></td>
                <td>Firefox / Chrome</td>
                <td>Main encoding &amp; lookup: <code>Patient</code>, <code>Orders</code>, <code>Delete Logs</code>, <code>Releasing</code> (views/prints up to 3 mos), <code>Reference</code> (Lab Test Info), <code>Audit Trail</code>, <code>LOA</code>.</td>
              </tr>
              <tr>
                <td><strong>3. LOA Dashboard</strong></td>
                <td>Inside Web LIS (<code>LOA</code> tab)</td>
                <td>Check online corporate/HMO endorsements (Status: NEW, Expired, Cancelled, Branch, Package).</td>
              </tr>
              <tr>
                <td><strong>4. Sales Portal / JOVIEW</strong></td>
                <td><code>http://io.hpdlab.com:91/JO/JOVIEW</code></td>
                <td>Search company / Job Order (e.g. <code>117519</code>, <code>142905</code>, <code>119583</code>) to see <strong>Branch, Source, Mode of Payment, Mode of Endorsement, Releasing Instructions &amp; Zip Passwords</strong>.</td>
              </tr>
              <tr>
                <td><strong>5. Health Online (All Branches)</strong></td>
                <td>Browser (Branch Login)</td>
                <td><strong>Primary program</strong> for generating Lab, Imaging, Special Test, Histopathology, and Microbiology results across all branches (also alternative when Web LIS is down).</td>
              </tr>
              <tr>
                <td><strong>6. Patient Search Program (In Branch)</strong></td>
                <td>Branch Desktop App (Releasing)</td>
                <td>Track &amp; release Walk-In/HMO/Home Service results (<code>PICK UP</code>, <code>PARTIAL RELEASE</code>, <code>COMPLETE</code>) and Corporate/Insurance dispatch cut-offs (<code>6AM–10AM</code>, <code>10:01AM–onwards</code>).</td>
              </tr>
              <tr>
                <td><strong>7. Billing &amp; Collection (BNC)</strong></td>
                <td>Cashier Desktop App</td>
                <td>End-of-shift tallying, <code>F1</code> Cashier, <code>F6</code> LOA Checking, <code>F12</code> Change Cash, <code>CPM</code> Change Payment Mode, <code>CM</code> Credit Memo.</td>
              </tr>
              <tr>
                <td><strong>8. Help Desk (IT vs Sales)</strong></td>
                <td>Email / Portal</td>
                <td><strong>IT Helpdesk:</strong> LOA Dashboard internet down / manual encoding tagging (send Date, Full Name, Lab No.).<br/><strong>Sales Helpdesk:</strong> Patient not found in Sales Portal, Voucher issues, Sales Endorsement issues.</td>
              </tr>
              <tr>
                <td><strong>9. Transmittal Program</strong></td>
                <td><code>HPD1.com</code> (<code>Transmittal Tab</code>)</td>
                <td>Create &amp; tag transmittal slips for all hard-copy results/items sent between branches, Main Branch, and clients (<code>New</code>, <code>Picked-Up</code>, <code>Pending</code>, <code>For Delivery</code>, <code>Delivered</code>).</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout">
          <strong>Also used:</strong> <strong>HMO Approval Channels</strong> (1. Veridata/Medlink Terminal, 2. HMO Hotline, 3. HMO Provider's Portal, 4. Branch HMO Program/BHA) &bull; <strong>External Email (Outlook / Thunderbird)</strong> for interbranch results, pending endorsements, and soft-copy dispatching.
        </div>
      </div>

      <div class="card">
        <h3>Web LIS – LOA Dashboard: All 9 Common Issues &amp; Exact Scripts</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Issue in LOA Dashboard</th><th>Action / Who Fixes</th><th>Exact CCS Script / Rule</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1. Name not found</strong></td><td><span class="badge badge-amber">Client (HR)</span></td><td><em>"Hi Ma'am/Sir! May na-receive po ba kayo na confirmation email? Kung wala po, makisuyo na lang po pa-coordinate kay HR na mag-create ng endorsement sa LOA dashboard para ma-process po natin. Thank You."</em></td></tr>
              <tr><td><strong>2. Status is 'Expired'</strong></td><td><span class="badge badge-amber">Client (HR)</span></td><td><em>"Hi Ma'am/Sir, expired na po yung endorsement niyo. Kindly request your HR to update the validity date para ma-process po natin. Thank You."</em></td></tr>
              <tr><td><strong>3. Status is 'Cancelled'</strong></td><td><span class="badge badge-amber">Client (HR)</span></td><td><em>"Hi Ma'am/Sir, cancelled na po yung endorsement niyo. Please inform your HR to create a new one so we can process your transaction. Thank You."</em></td></tr>
              <tr><td><strong>4. Major Name Mismatch</strong></td><td><span class="badge badge-amber">Client (HR)</span></td><td><em>"Hi Ma'am/Sir, please pa inform lang po si HR niyo po to please correct your name sa endorsement, hindi po kasi matched sa valid ID niyo po para ma-process po natin. Thank You."</em></td></tr>
              <tr><td><strong>5. Wrong Branch</strong></td><td><span class="badge badge-amber">Client (HR)</span></td><td><em>"Hi Ma'am/Sir! Ang endorsement niyo po ay naka-tag sa ibang branch. Please pa-inform si HR to change the selected branch para makita po namin yung endorsement niyo po. Thank You."</em></td></tr>
              <tr><td><strong>6. Unclear Tests/Package</strong></td><td><span class="badge badge-amber">Client (HR)</span></td><td><em>"Hi Ma'am/Sir, please pa-verify po sa HR niyo po if package po gagawin or yung individual lang po, meron po kasi naka-note sa remarks (WEBLIS) na test/s lang po pero me naka select sila na package. Thank You."</em></td></tr>
              <tr><td><strong>7. Wrong DOB / Gender</strong></td><td><span class="badge badge-green">Staff Direct Edit</span></td><td><strong>No need to inform HR.</strong> Staff updates directly in Web LIS based on valid ID presented.</td></tr>
              <tr><td><strong>8. Minor Typo (1–2 letters)</strong></td><td><span class="badge badge-green">Staff Direct Edit</span></td><td><strong>Proceed with encoding</strong> and correct the name in Web LIS based on valid ID presented.</td></tr>
              <tr><td><strong>9. Status is 'NEW'</strong></td><td><span class="badge badge-green">Accommodate</span></td><td>Accommodate Early or Past visits when Status is <code>NEW</code>. <span class="badge badge-red">EXCEPTION</span> <strong>142905 Medgrocer – Accenture PEME:</strong> Do NOT accommodate early visits!</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Escalation Matrix by Mode of Endorsement (MOE)</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>MOE</th><th>Controls?</th><th>Sales Helpdesk?</th><th>Escalate To</th></tr></thead>
              <tbody>
                <tr><td>LOA Dashboard</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>Google Drive</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>External Email</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>Referral Form</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>Voucher (gBRCA, M2BPGi)</td><td>Client</td><td><span class="badge badge-green">Yes</span></td><td>Sales Helpdesk / Account Holder</td></tr>
                <tr><td>Sales Endorsement</td><td>Sales Encoder</td><td><span class="badge badge-green">Yes</span></td><td>Sales Helpdesk</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3>Transmittal Program (<code>HPD1.com</code>) — 5 Statuses &amp; Tagging</h3>
          <ul>
            <li><strong>New:</strong> Transmittal entry was created.</li>
            <li><strong>Picked Up:</strong> Messenger picked up item for delivery to Main Branch. <em>(Branches scan Picked Up when messenger gets item; Main Branch scans before handing to messenger coordinator).</em></li>
            <li><strong>Pending:</strong> Messenger Coordinator received the item/result.</li>
            <li><strong>For Delivery:</strong> Messenger received item for delivery to recipient.</li>
            <li><strong>Delivered:</strong> Recipient received item. <em>(Tagged Delivered only upon return of messenger in Main Branch).</em></li>
          </ul>
        </div>
      </div>
    `
  },

  encoding: {
    heroTitle: "4. Encoding Process (Web LIS, Codes, STAT & Additional Tests)",
    heroDesc: "Step-by-step Web LIS Patient Registration, Customer Bills, Test Code suffixes (_S, _W, A, C, AP, L, P), STAT (+50%/+100%), and Additional Tests.",
    html: `
      <div class="card">
        <h3>Step A: Searching &amp; Verifying Patient Record</h3>
        <ol>
          <li>Search by <strong>Patient Name (Surname, First Name)</strong>, <strong>Patient ID</strong> (<code>D0557878</code>), or <strong>Birth Date (MM-DD-YYYY)</strong>.</li>
          <li><strong>5-Point Check:</strong> Name, Contact #, Birth Date, Address, Middle Name.</li>
          <li><strong>Multiple PIDs:</strong> No need to select which PID; type <code>PX HAS MULTIPLE PIDs</code> in Remarks.</li>
          <li><strong>Suffix (Jr., Sr., II):</strong> Enter in <strong>First Name</strong> after given name (Last: <code>DELA CRUZ</code> | First: <code>JUAN JR DE JESUS</code>).</li>
          <li><strong>Animal / Pet:</strong> Last Name = <code>HACHIKO-DOG</code> | First Name = <code>(JUAN DELA CRUZ)</code>. Leave pet's name blank if unavailable.</li>
        </ol>
      </div>

      <div class="card">
        <h3>Step B: Patient Registration (1–13) &amp; Customer Bills (1–12)</h3>
        <div class="grid-2">
          <div>
            <h4>Patient Registration Highlights</h4>
            <ul>
              <li><strong>Last Name*:</strong> Max <strong>25 chars</strong> (<code>Alt + 165</code> for <code>&Ntilde;</code>).</li>
              <li><strong>First Name*:</strong> First + Middle (+ Suffix), max <strong>23 chars</strong>.</li>
              <li><strong>Birthdate*:</strong> <code>MM-DD-YYYY</code> (auto-computes age).</li>
              <li><strong>Signed DPA*:</strong> Existing patient = <code>USE DATE TODAY</code>.</li>
              <li><strong>Telephone*:</strong> <code>0</code> or <code>N/A</code> if none.</li>
              <li><strong>Sr. Citizen ID*:</strong> Appears only for age <strong>60+</strong> (<code>SC#4434</code> &rarr; <code>START WEB CAM</code>).</li>
              <li><strong>PWD ID:</strong> Encode ID# + Issued Date (<code>#137404-01234567 / ISSUED: 05-12-2021</code>) &rarr; <code>START WEB CAM</code>. (Check 3–5 yr validity; if apparent disability w/ expired/no ID, ask alternative govt ID).</li>
              <li><strong>ID Codes:</strong> <code>SC</code>, <code>PWD</code>, <code>PP</code> (Passport), <code>LTD</code> (Driver's License), <code>UMID</code>, <code>VIN</code> (Voter's), <code>SSS</code>, <code>PHIC</code>, <code>TIN</code>, <code>PID</code> (Postal), <code>OFW</code>, <code>PRC</code>, <code>PSN</code> (PhilID).</li>
              <li><strong>HMO Card No.:</strong> <code>MAXICARE: 1168-0110-1234-4321 / HEWL</code>.</li>
              <li><strong>Patient's Photo:</strong> Inform patient (not ask permission); required for all <strong>except Clinical Trial</strong>.</li>
            </ul>
          </div>
          <div>
            <h4>Customer Bills Highlights</h4>
            <ul>
              <li><strong>PID / PN:</strong> PID auto-assigned; PN = Queue Number.</li>
              <li><strong>Patient Type / Source:</strong> Default = <code>Walk-In</code>; Source filters by Patient Type.</li>
              <li><strong>Clinician's Name:</strong> <code>LAST NAME, GIVEN NAME</code> (e.g. <code>PE, ANGELIQUE</code>).</li>
              <li><strong>Clinical Info:</strong> <code>LM</code>, <code>LMP</code>, <code>3 DAYS ABSTINENCE</code>, <code>ADDL TO lab no. ___</code>.</li>
              <li><strong>Remarks:</strong> Walk-In = PX email/address, Dr.'s name (if not tagged); HMO/Corp = Company address, ID Presented.</li>
              <li><strong>Payment Mode:</strong> Auto-selected by Source.</li>
              <li><strong>Ref Types:</strong> <code>Cif</code>, <code>Flight No.</code>, <code>Employee ID</code>, <code>GCASH</code>, <code>MAYA QR</code>, <code>STARPAY</code>, <code>ORIGINAL LAB NUMBER</code>.</li>
              <li><strong>Accounting Ref Num:</strong> <strong>HMO Approval Code</strong>.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>Topic 7: Encoding &amp; Selecting Test Codes (Day 1 Page 6)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Rule / Category</th><th>Exact Codes &amp; Details</th></tr></thead>
            <tbody>
              <tr><td><strong>Qualitative vs Quantitative</strong></td><td><strong>Qualitative:</strong> result = reactive/non-reactive, +/-, detected/not detected.<br/><strong>Quantitative:</strong> numerical value (e.g. Uric Acid, FBS).</td></tr>
              <tr><td><strong>Pap Smear (Liquid-Based)</strong></td><td><code>PAPSM</code> — Routine only; <code>PAPSMO</code> — if conducted by Inhouse Doctor.</td></tr>
              <tr><td><strong>Senior &amp; PWD Package Suffixes</strong></td><td><code>_S</code> = Senior Citizen package code | <code>_W</code> = PWD package code.</td></tr>
              <tr><td><strong>3 Urinalysis Test Codes</strong></td><td><code>UA</code> (Manual), <code>URINUF</code> (Automated), <code>URINAL</code> (Special test / under medication / post-op).</td></tr>
              <tr><td><strong>Bacteriology C&amp;S Codes</strong></td><td><strong>NOT taken antibiotics in last 7 days:</strong> <code>CLM1V</code> (&lt;5 y/o), <code>CLM1VA</code> (6 y/o &amp; above).<br/><strong>HAS taken antibiotics in last 7 days:</strong> <code>CLM1R</code> (&lt;5 y/o), <code>CLM1RA</code> (6 y/o &amp; above).</td></tr>
              <tr><td><strong>Animal / Pediatric / Imaging Codes</strong></td><td>&bull; <strong>Animal:</strong> ends with <code>A</code> (Urine/Blood) or <code>C</code> (Stool/Sepsis).<br/>&bull; <strong>Imaging Body Parts:</strong> <code>AP</code> (X-Ray), <code>L</code> (Ultrasound, e.g., Lower/Upper).<br/>&bull; <strong>Imaging Pediatric:</strong> ends with <code>P</code> (e.g. <code>ECG12P</code>, <code>XRAYP</code> for 15 y/o &amp; below / 7 y/o &amp; below).</td></tr>
              <tr><td><strong>Test Supply Codes (Web LIS)</strong></td><td><code>GOLD</code> (Chem/Immuno), <code>LAVENDER</code> / <code>EDTA</code> (Hema), <code>BLUE</code> (Coag), <code>CLEAN LEAK-PROOF</code> (CM), <code>30ML/60ML</code> (Drug Test), <code>SCREW</code> (Bacteriology).</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Topic 9: STAT (Rush) Encoding</h3>
          <ul>
            <li>Check <code>LAB TEST INFO</code>: Daily Running vs Non-Running Day &amp; Cut-Off. Lab TAT: Routine = <code>4 hrs</code> | STAT = <code>1.5 hrs</code>.</li>
            <li><strong>Running Day STAT:</strong> <strong>+50%</strong> added automatically (<code>STAT RUNNING DAY</code>, <code>(MEMBER)</code>, <code>(PWD)</code>, <code>(SENIOR)</code>). No Lab Mgr approval needed if within cut-off.</li>
            <li><strong>Non-Running Day STAT:</strong> <strong>+100%</strong> added automatically (<code>STAT NON-RUNNING DAY (WI)</code>, <code>(WI-PWD)</code>, <code>(WI-SENIOR)</code>). <strong>Must be approved by Lab Managers</strong>.</li>
            <li><strong>Imaging STAT:</strong> Verify <strong>available &amp; willing doctor</strong> in Imaging section. Codes: <code>STECG8</code>, <code>STUTZ8</code>, <code>STCXR8</code>, <code>ST2DE8</code>, <code>STTRM8</code>, <code>STSE08</code>, <code>SRCM7X</code>.</li>
            <li><strong>Labeling:</strong> Mark <code>STAT</code> on OS in <strong>RED INK</strong>; write test name, Date, TC, Px name on container in <strong>BLACK marker</strong>.</li>
          </ul>
        </div>

        <div class="card">
          <h3>Topic 10: Additional Tests &amp; Deletion</h3>
          <ul>
            <li><strong>Dependent:</strong> Same tube/specimen (FBS+Lipid Gold; CREA+TSH shared Gold) &rarr; reuse 1st sample. <strong>Not Dependent:</strong> explain another extraction/collection needed.</li>
            <li><strong>Scenario 3 (2 samples, same tubes):</strong> Print 1 OS copy, <strong>stamp with <code>ADDL</code></strong>, encode <code>ADDL TO lab no. ___</code> in <strong>Clinical Info</strong>.</li>
            <li><strong>Scenario 4 (Different tube — CBC EDTASI &rarr; Coombs EDTASI+REDSI):</strong> Write additional lab no. near original lab no. on PRS/DRS using <strong>RED ballpen</strong> + <code>ADDL TO lab no. ___</code> in Clinical Info.</li>
            <li><strong>Deletion:</strong> For patient request, wrong PID/source/test/doctor/supply (NOT wrong payment mode — use <code>CPM</code>). Ask <strong>Supervisor approval</strong> after deleting.</li>
          </ul>
        </div>
      </div>
    `
  },

  cashiering: {
    heroTitle: "5. Cashiering, Forms & BNC Cut-Off Procedure",
    heroDesc: "All counter slips/forms, Cash vs Charge referral rules, HMO approvals, BNC shortcuts (F1/F6/F12), Shortage vs Excess, Credit Memo, and Refunds.",
    html: `
      <div class="card">
        <h3>Forms &amp; Slips Issued at the Counter</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Form / Slip</th><th>When to Issue / Rules</th></tr></thead>
            <tbody>
              <tr><td><strong>Patient Registration Slip (PRS)</strong></td><td>3 Parts: Patient Info, Test Request &amp; Prep, Consent Form.</td></tr>
              <tr><td><strong>Gynecological &amp; Anogenital Consent</strong></td><td>Required for <strong>Transvaginal / Transrectal Ultrasound</strong> or <strong>Pap Smear</strong>.</td></tr>
              <tr><td><strong>Microbiology Request Form</strong></td><td>Culture &amp; Sensitivity, Gram Stain, Sputum AFB/DSSM, KOH Smear, India Ink, Strep B Antigen, CTG ID, Environmental Analysis, Fungal C&amp;S, Water Analysis.</td></tr>
              <tr><td><strong>Routing Slip</strong></td><td>2+ specimen types, 2+ tests in different sections, 2+ imaging/medical procedures, OR <strong>ANY CHARGE transaction</strong> (HMO, Insurance, Corporate).</td></tr>
              <tr><td><strong>Order Slip (OS) &amp; Service Invoice</strong></td><td>OS given to walk-in patients (<strong>extra copy</strong> if Imaging). Service Invoice given to walk-in paying patients (Cash or Mixed). Credit Card = <strong>2 slips</strong> (HP + Customer).</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Referral Forms &amp; Payment Switching</h3>
          <ul>
            <li><strong>CASH Corporate:</strong> OLD or NEW HP Referral Form. Even if incomplete/old/unavailable, <strong>proceed</strong> if PX knows Company Name &amp; Tests/Package, signs referral/PRS, and you scan/save copy.</li>
            <li><strong>CHARGE Corporate:</strong> <strong>NEW Version ONLY</strong> with all 6 details. If incomplete/old, <strong>Do Not Proceed</strong>.</li>
            <li><strong>Exception — 119583 FEU (Charge):</strong> 7 days after issuance, OR if date range given (June 10–20), use <strong>End Date (June 20)</strong> to count validity.</li>
            <li><strong>Cash &rarr; Charge:</strong> <strong>Not Allowed</strong> unless approved by <strong>both Account Holder &amp; Accounting</strong>.</li>
            <li><strong>Charge &rarr; Cash:</strong> <strong>Allowed</strong> if PX agrees to pay cash (same source &amp; package MOD; follow JO).</li>
          </ul>
        </div>
        <div class="card">
          <h3>HMO Approval &amp; LOA Requirements</h3>
          <ul>
            <li><strong>4 Approval Channels:</strong> Veridata/Medlink Terminal, HMO Hotline, HMO Provider's Portal, Branch HMO Program (BHA).</li>
            <li><strong>6 LOA Requirements:</strong> Approval code (write agent name), within validity (<strong>2 days + day of approval</strong>), tagged to correct provider &amp; branch, accredited doctor w/ diagnosis, PX signature, Doctor signature.</li>
            <li><strong>With Approval:</strong> Valid ID + Valid LOA + Tagged to your branch.</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h3>End-of-Shift BNC Cut-Off Procedure</h3>
        <ol>
          <li><strong>Change Fund:</strong> <strong>₱2,000</strong> (bills &amp; coins) — keep <strong>separate</strong> from sales; return separately at end of shift.</li>
          <li><strong>Count Cash on Hand:</strong> Exclude Change Fund and collections.</li>
          <li><strong>BNC Program:</strong> Press <code>F1</code> (Cashier) &rarr; <code>Get Data</code> &rarr; enter cash amount &rarr; compare tally.</li>
          <li><strong>Fix Before Posting:</strong> Use <code>CPM</code> (Change Payment Mode) <strong>before</strong> posting cut-off (Supervisor approval; never delete!). Mixed payment &rarr; change to <code>CHARGE</code>. Other Modes &rarr; remarks + single <code>CM</code> no. (<code>F6</code> = LOA Checking, <code>F12</code> = Change Cash).</li>
          <li><strong>Logbook &amp; Mesh Bag:</strong> Write in Daily Sales Report Logbook (<code>Date</code>, <code>CTR#</code>, <code>Cash</code>, <code>Collection + Lab No.</code>, <code>Encoder's Name</code>). Supervisor/Head Cashier initials. Place cash in <strong>Mesh Bag</strong>. No money left in drawer except Change Fund.</li>
        </ol>
        <div class="grid-2">
          <div class="callout danger">
            <strong>Shortage:</strong> Encoder-cashier pays balance within the day.<br/>
            <strong>Excess:</strong> Surrender ALL sales (including excess) and report to Supervisor/OIC/Head Cashier.
          </div>
          <div class="callout warn">
            <strong>6 Reasons Sales Don't Tally:</strong> (a) Delete transactions, (b) Payment mode not changed/matched, (c) Mixed payment, (d) Borrowed money from other counters, (e) Change not given, (f) Manually encoded.
          </div>
        </div>
        <p><strong>Credit Memo (CM):</strong> Free of charge w/ Management Approval (Exchange deals, Authorized repeat collection, QC, Re-encoded for result only), Additional supplies, Confirmatory tests charged to HPD, Employee benefit, Gift certificate.<br/>
        <strong>Refunds:</strong> Strictly discouraged; needs Management Approval + Service Invoice (or <strong>Affidavit of Loss</strong>) + Order Slip + <strong>Handwritten Refund Request Letter</strong>. <strong>Cash Voucher:</strong> Petty Cash Fund withdrawal.</p>
      </div>
    `
  },

  releasing: {
    heroTitle: "6. Releasing Process (Day 3 Complete) & Test Preps",
    heroDesc: "Everything from Day 3 (Pages 1–9 of 9): Health Online, PE Walk-In, Patient Search, Confidentiality, Folding, Envelopes, Corporate/Insurance Reflex & FME, Emailing, and Transmittal (HPD1.com).",
    html: `
      <div class="card">
        <h3>Day 3: Programs Used in Releasing &amp; Printing Matrix</h3>
        <ul>
          <li><strong>Health Online (Branch Access):</strong> Primary program for Lab, Imaging, Special Test Tab (handled by Main Lab - Special Test), Histopath Tab, Microbiology Tab. Also alternative when Web LIS is down.</li>
          <li><strong>Web LIS – Releasing Tab:</strong> Views/prints most lab results up to <strong>3 months</strong> from transaction date.</li>
          <li><strong>PE Walk-In Program:</strong> <code>NEW ENTRY</code>, <code>FOR PE</code>, <code>PE DONE</code>, <code>W/ ADDL LABNO</code>, <code>FOR EVALUATION</code>, <code>OWN FORM</code>, <code>CENTRALIZED EVAL</code>, <code>HEAD APPROVAL</code>, <code>COMPLETE</code>, <code>PENDING</code>, <code>RE-EVALUATION</code>, <code>CANCELLED</code>.</li>
          <li><strong>3 Types of Reports:</strong> (1) <strong>Normal/Negative</strong>, (2) <strong>Non-Normal/Abnormal</strong> (asterisks, letters, words, arrows), (3) <strong>Cumulative Report</strong> (5 past results of same test, <strong>single-page tests only</strong>; click Yes/No on popup).</li>
          <li><strong>4 Physical Results Walk-In Must Release:</strong> <code>Smears (Pap Smear)</code>, <code>Histopathology</code>, <code>HIV 1 &amp; 2 (with FFC Result)</code>, <code>ECG &amp; Ultrasound (UTZ)</code>.</li>
        </ul>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Result Type</th><th>Generate Results</th><th>Print On (Paper Type)</th></tr></thead>
            <tbody>
              <tr><td>Laboratory / Imaging / Histopath</td><td><code>without header</code></td><td>HPD Results Form</td></tr>
              <tr><td>COVID Swab</td><td><code>with header</code></td><td>HPD Results Form strictly with PAB Logo / Bond Paper (Short)</td></tr>
              <tr><td>Microbiology</td><td>Fixed w/ HPD logo &amp; main lab address</td><td>Bond Paper (Short)</td></tr>
              <tr><td>Special Test / PEME / APE</td><td>N/A</td><td>Bond Paper (Short)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>Required Documents &amp; Step-by-Step Releasing Sequence</h3>
        <div class="grid-2">
          <div>
            <h4>Required Documents</h4>
            <ul>
              <li><strong>Walk-In Cash (Patient):</strong> Official Receipt &amp; Order Slip + 1 Valid ID (parent/guardian for minor).</li>
              <li><strong>Walk-In Cash (Authorized Rep):</strong> Authorization Letter / Authorize to Collect Results signed by PX + 1 Valid ID of PX + 1 Valid ID of Rep.</li>
              <li><strong>HMO (Patient):</strong> Routing Slip + 1 Valid ID.</li>
              <li><strong>HMO (Authorized Rep):</strong> Authorization Letter signed by PX + Routing Slip + 1 Valid ID of PX + 1 Valid ID of Rep.</li>
            </ul>
            <p><strong>Online Results Authorization:</strong> If PX knows how to view online / will pick up personally (YES) &rarr; no copy needed. If NO &rarr; attach to Service Invoice.</p>
          </div>
          <div>
            <h4>Releasing Sequence (8 Steps)</h4>
            <ol>
              <li><strong>Correctness &amp; Completeness:</strong> Check if complete. If rep is claiming, point out PX's name on each page without compromising confidentiality.</li>
              <li><strong>Confidentiality:</strong> Insert in window envelope. <strong>HIV &amp; Drug Test MUST always have their own separate window envelope, sealed with scotch tape + initials across sealed edges using a marker!</strong></li>
              <li><strong>Fold Results</strong> (4-step fold) &rarr; <strong>4. Call Patient</strong> (Open/Close-ended questions).</li>
              <li><strong>5. Claimed By:</strong> e.g. <code>JOSE DELA CRUZ-FATHER</code> &rarr; <strong>6. Double-click to sign</strong>.</li>
              <li><strong>7. Released By</strong> (pre-filled) &rarr; <strong>8. Remarks:</strong> <code>COMPLETE (NAME, SC ID)</code> or <code>TF U/A</code>.</li>
            </ol>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Result / Test</th><th>Envelope Used</th><th>Remarks</th></tr></thead>
            <tbody>
              <tr><td>Lab, ECG, 2D Echo, ABPM, Vascular, Doctor's Clinic</td><td>Window Envelope</td><td>For multiple results: 1 envelope only (insert inside HPD brown envelope if Imaging has one).</td></tr>
              <tr><td>Ultrasound</td><td>Thermal: Window Env | Photo: 10x12 HPD Env</td><td>—</td></tr>
              <tr><td>Holter, Treadmill, Stress Echo</td><td>Short Brown Envelope</td><td>Already provided by Imaging</td></tr>
              <tr><td>X-Ray, Mammo, CT Scan</td><td>14x17 HPD Envelope</td><td>Already provided by Imaging</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Corporate &amp; Insurance Releasing (Patient Search)</h3>
          <ul>
            <li><strong>2 Cut-Offs:</strong> 1st = <code>6:00 AM – 10:00 AM</code> | 2nd = <code>10:01 AM – onwards</code> (end of shift).</li>
            <li><strong>Statuses:</strong> <code>PICK UP</code>, <code>FOR CHECKING</code> (note pending test, or blank if complete), <code>PARTIAL RELEASE</code> (e.g. <code>SENT 2/5/2026 Pending: TF U/A</code>), <code>PENDING</code> (eval/PE/IM clearance pending), <code>COMPLETE</code> (e.g. <code>SENT 2/5/2026 Class B</code>).</li>
            <li><strong>Insurance LOA:</strong> Forward copy of LOA to Corporate Releasing Specialist to attach with result &amp; <strong>2 transmittal slips</strong>.</li>
            <li><strong>Insurance REFLEX Companies (<code>S-P-A-G-F-E-B</code>):</strong> Sunlife/Sunlife Grepa, Phil. AXA, Allianz PNB, Generali, FWD, East West Ageas TROO, BDO Life (e.g., <code>HUR &rarr; Microalbumin</code>, <code>(+) Protgen</code>).</li>
            <li><strong>FME#:</strong> Scan &amp; email within <strong>24 hours</strong>; <strong>zero omission</strong>; doctor notes complete details for all YES answers; every error must have <strong>physician countersign</strong>.</li>
          </ul>
        </div>

        <div class="card">
          <h3>Emailing, Hard Copy Transmittal &amp; Test Preps</h3>
          <ul>
            <li><strong>No Waiver, No Email Policy (Walk-In/Home Service):</strong> Must sign <em>Waiver for E-Mailing Results</em> before emailing.</li>
            <li><strong>Email Subject Format:</strong> <code>LAB AND/OR IMAGING RESULT OF DELA CRUZ, JUAN (COMPLETE)</code> or <code>(PARTIAL)</code>.</li>
            <li><strong>Transmittal (<code>HPD1.com</code>):</strong> Create transmittal slip for hard-copy results, attach to envelope. Branches tag <code>Picked Up</code> when messenger gets item; Main Branch tags <code>Delivered</code> only upon messenger return.</li>
            <li><strong>Key Preps:</strong> FBS (8–12h fast, Gold), Lipid (10–12h fast, Gold), Urinalysis (midstream, 4th day after mens, Weebag for toddler), Fecalysis (30m mushy / 1h formed), Semen (2–7d abstinence, pre-weighed wide-mouth), UTZ (Lower = Full bladder; Upper = 6h NPO; Whole = Both).</li>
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
    prompt: "What is the exact Corex GUIDED spiel when an Imaging RadTech instructs a female patient on gowning before a Chest X-ray?",
    options: [
      "'Papasok sa ating dressing room, paki-remove po ng pang-itaas t-shirt and bra, pakisuot po ng gown. Opening ng gown sa likod po.'",
      "'Maghubad po kayo diyan sa lobby at isuot ang gown.'",
      "'Pakihintay na lang po ang queue number sa monitor.'",
      "'Verify lang po namin ang mobile number at address.'"
    ],
    answer: "'Papasok sa ating dressing room, paki-remove po ng pang-itaas t-shirt and bra, pakisuot po ng gown. Opening ng gown sa likod po.'",
    explanation: "Corex Processing: Imaging (Before procedure) specifies this exact guided spiel."
  },
  {
    id: 3,
    category: "queuing",
    prompt: "Which statement is TRUE about Test Packages under Topic 5 (Upselling & Test Packages)?",
    options: [
      "Packages already include a discount, are NOT eligible for Senior/PWD/Pag-IBIG discounts, CAN combine with promos, and HealthCard discounts apply for Diabetes",
      "Packages always get an extra 20% Senior Citizen discount on top",
      "Packages can only be sold with a doctor's request",
      "Packages cannot be combined with any promos"
    ],
    answer: "Packages already include a discount, are NOT eligible for Senior/PWD/Pag-IBIG discounts, CAN combine with promos, and HealthCard discounts apply for Diabetes",
    explanation: "Day 1 Page 6 Topic 5 explicitly lists those exact 4 rules."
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
  }
];
