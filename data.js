const SECTIONS = {
  overview: {
    heroTitle: "1. End-to-End Workflow & Branch Basics",
    heroDesc: "Understand how a patient moves from arrival to releasing, the 3 front-desk sections, branch tiers, lab capabilities, and the 5S principle.",
    html: `
      <div class="card">
        <h3>The Complete Patient Journey (Step-by-Step)</h3>
        <p>Every Customer Care Specialist (CCS) rotates across three core front-desk sections: <strong>1) Queuing / Customer Service</strong>, <strong>2) Encoding / Cashiering</strong>, and <strong>3) Releasing</strong>. Here is the full flow from start to finish:</p>
        <div class="flow-steps">
          <div class="flow-step">
            <span class="step-tag">Step 1 &bull; Queuing</span>
            <strong>Triage &amp; Queue Number</strong>
            <p>Greet patient, identify Patient Type &amp; Source, check test prep/availability, verify record, give Queue Number (R/S/C/H).</p>
          </div>
          <div class="flow-step">
            <span class="step-tag">Step 2 &bull; Websites/Portals</span>
            <strong>Verify LOA / Endorsement</strong>
            <p>If HMO or Corporate, check LOA Dashboard, Sales Portal (JOVIEW), External Email, or obtain HMO approval (Veridata/Hotline/BHA).</p>
          </div>
          <div class="flow-step">
            <span class="step-tag">Step 3 &bull; Encoding</span>
            <strong>Web LIS Registration &amp; Billing</strong>
            <p>Verify 5-Point Check, register/update patient (25/23 char limits, ID#, Photo), encode Patient Type, Source, Clinician, Clinical Info &amp; Tests.</p>
          </div>
          <div class="flow-step">
            <span class="step-tag">Step 4 &bull; Cashiering</span>
            <strong>Payment &amp; Slips Issuance</strong>
            <p>Collect payment (Cash/Card/QR) or Charge, issue Service Invoice, Order Slip (+extra for Imaging), Routing Slip, and Consent Forms.</p>
          </div>
          <div class="flow-step">
            <span class="step-tag">Step 5 &bull; Lab / Imaging</span>
            <strong>Extraction &amp; Procedure</strong>
            <p>Patient proceeds to Phlebo (blood/containers) or Imaging (X-Ray/UTZ/ECG). Handle any Additional Tests or STAT labeling.</p>
          </div>
          <div class="flow-step">
            <span class="step-tag">Step 6 &bull; Releasing &amp; BNC</span>
            <strong>Results &amp; End-of-Shift Tally</strong>
            <p>Release results (Online / Pick-up / Email) and tally cash/LOAs in the BNC Program per cut-off (separate ₱2,000 Change Fund).</p>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Basic Set-Up of Customer Service &amp; Encoding</h3>
          <ol>
            <li><strong>Queuing / Customer Service Section</strong> — First point of contact; acts as the <em>"Information Center"</em> for prices, promotions, preparations, schedules, and availability.</li>
            <li><strong>Encoding / Cashiering Section</strong> — Encodes patient records and transactions in Web LIS, collects payments, issues slips/invoices, and tallies sales in BNC.</li>
            <li><strong>Releasing Section</strong> — Guides patients on Online Results access and handles hard-copy result releasing.</li>
          </ol>
          <div class="callout">
            <strong>What we ALWAYS need to know from the patient:</strong><br/>
            <code>Patient Type</code> &rarr; <code>Source</code> (plus Mode of Payment: Cash vs Charge/HMO).
          </div>
        </div>

        <div class="card">
          <h3>Types of Branches &amp; Clinical Lab Tiers</h3>
          <ul>
            <li><strong>Hi-Precision Diagnostics</strong> (76 branches)</li>
            <li><strong>Hi-Precision Diagnostics Plus</strong> — Advance services, higher prices.</li>
            <li><strong>Hi-Precision Diagnostics – Metro Cebu</strong> — e.g., Capitol Cebu (not affected by MS-PPA).</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Lab Tier</th><th>Capabilities</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>PRIMARY</strong></td><td>Basic Lab: Clinical Microscopy (CM), Hematology (HEMA), Serology (SERO)</td></tr>
                <tr><td><strong>SECONDARY</strong></td><td>Basic Lab + Chemistry (CHEM) <em>(e.g., Las Pi&ntilde;as)</em></td></tr>
                <tr><td><strong>TERTIARY</strong></td><td>Basic Lab + CHEM + Immunology (IMMUNO), Bacteriology (BACTE), Histopathology (HISTOPATH), Special Test (ST) <em>(e.g., D. Tuazon)</em></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>8 Types of Services at HPD</h3>
          <ol>
            <li><strong>Clinical Laboratory</strong> (Primary, Secondary, Tertiary)</li>
            <li><strong>Drug Testing Laboratory</strong></li>
            <li><strong>Imaging:</strong> Most common = <code>X-Ray</code> (bones/lungs), <code>ECG</code> (heart), <code>UTZ</code> (organs). Others: 2D-Echo with Doppler, ABPM, Arterial &amp; Venous Duplex, Carotid Duplex, CT Scan, DVT Screening, Holter Monitoring, Mammography, Sleep Test, Spirometry, Stress Echo, Treadmill, Uroflowmetry.</li>
            <li><strong>Doctor's Clinic:</strong> Consultation (Inhouse GP), <strong>PE</strong> (Medical Purposes) / <strong>FME</strong> (Insurance), Pap Smear Collection (Inhouse GP/OB), PPD (for TB) &amp; Vaccines (HP Online Store), Paternity Testing (DNA Special Test), Common medical specialties (Renting doctors).</li>
            <li><strong>Home Service</strong></li>
            <li><strong>Mobile On-Site Service</strong> (Mission; in-branch completion = Mission Walk-In / <code>MISWI</code>)</li>
            <li><strong>Send In</strong> (from hospitals / representatives)</li>
            <li><strong>Send Out</strong> (from Hi-Precision to other clinics / countries)</li>
          </ol>
        </div>

        <div class="card">
          <h3>The 5S Principle (Workplace Organization)</h3>
          <p>5S is a lean methodology that improves productivity by maintaining an organized workplace:</p>
          <ol>
            <li><strong>Sort</strong> (Organization) — Remove unnecessary items.</li>
            <li><strong>Set in Order</strong> (Orderliness) — Arrange items so everything is easy to find.</li>
            <li><strong>Shine</strong> (Cleanliness) — Keep the counter and equipment clean.</li>
            <li><strong>Standardize</strong> (Adherence) — Follow consistent procedures every shift.</li>
            <li><strong>Sustain</strong> (Self-Discipline) — Maintain the habit daily.</li>
          </ol>
          <div class="callout ok">
            <strong>Core Habits:</strong> <code>1 doc per transaction</code> &bull; Check PWD ID validity (<strong>3–5 years</strong>; if apparent disability with expired/no PWD ID, ask for an alternative government ID) &bull; Pag-IBIG Loyalty = <strong>5%</strong> Walk-In discount.
          </div>
        </div>
      </div>
    `
  },

  queuing: {
    heroTitle: "2. Queuing Process, Categories & Exact Scripts",
    heroDesc: "How to triage patients at the entrance, assign the right Queue Category code, and ask the exact screening questions.",
    html: `
      <div class="card">
        <h3>Step-by-Step Queuing Procedure</h3>
        <ol>
          <li><strong>Greet &amp; Identify Purpose of Visit:</strong> Ask what tests/services they need and whether it is Walk-In, HMO, Corporate, or Specimen Drop-off.</li>
          <li><strong>Check Service Availability &amp; Test Preparation:</strong> Verify if the test is available/running today (especially for STAT or special tests) and check fasting/LMP/collection requirements.</li>
          <li><strong>Ask Mode of Payment &amp; Discount IDs:</strong> If paying <strong>Cash</strong>, ask if they have a Senior, PWD, or Member/Pag-IBIG Loyalty ID for discounts.</li>
          <li><strong>Verify Patient Record:</strong> Search the HPD Queuing System (works across <em>any branch</em>) or create a new record if none exists.</li>
          <li><strong>Generate Queue Number (PN):</strong> Select the correct Patient Category and hand the queue slip to the patient.</li>
        </ol>
        <div class="callout warn">
          <strong>Queue Number Letter Prefixes:</strong> <code>R</code> = Regular &bull; <code>S</code> = Special / Senior / PWD &bull; <code>C</code> = Corporate &bull; <code>H</code> = HMO
        </div>
      </div>

      <div class="card">
        <h3>HPD Queuing System — 5 Patient Categories &amp; Codes</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Category &amp; Code</th><th>Who Goes Here? (Purpose)</th><th>Queue Rule</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>REGULAR</strong><br/><code>R0344</code></td>
                <td>
                  &bull; With or without Doctor's Request / Doctor's Name<br/>
                  &bull; With <strong>approved LOA</strong> from HMOs (regular non-priority patient)
                </td>
                <td>First-come, first-served</td>
              </tr>
              <tr>
                <td><strong>SENIOR / PWD</strong><br/><code>S1815</code></td>
                <td>
                  &bull; With Senior ID (60 y/o &amp; above)<br/>
                  &bull; With valid PWD ID<br/>
                  &bull; Pregnant women<br/>
                  &bull; Infant to toddler (0–3 y/o) &amp; Adult with infant/toddler<br/>
                  &bull; With <strong>approved LOA</strong> from HMOs (priority)
                </td>
                <td><span class="badge badge-green">PRIORITY (NUM ONLY)</span></td>
              </tr>
              <tr>
                <td><strong>HMO / INSURANCE</strong><br/><code>H0817</code></td>
                <td>
                  &bull; With HMO card <strong>for approval</strong> (<em>papa-approve pa lang</em>)<br/>
                  &bull; Under Insurance
                </td>
                <td>HMO approval queue</td>
              </tr>
              <tr>
                <td><strong>CORPORATE</strong><br/><code>C0097</code></td>
                <td>
                  &bull; APE or PEME under Corporate or Corporate HMO<br/>
                  &bull; With endorsement via Sales Portal<br/>
                  &bull; With HMO LOA (Corporate)
                </td>
                <td>Corporate queue</td>
              </tr>
              <tr>
                <td><strong>OTHERS</strong><br/><code>V0982</code></td>
                <td>
                  &bull; Endorsed by Sales officers or management as <strong>VIP / Artista</strong><br/>
                  &bull; Clinical Trial<br/>
                  &bull; Specimen brought in<br/>
                  &bull; Appointment for Imaging Procedure
                </td>
                <td>Special handling</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>Essential Front-Desk Scripts</h3>
        <div class="script-box">
          <span class="script-label">1. Corporate Screening Question (APE vs PEME)</span>
          <div class="script-quote">"Good Morning, verify ko lang po kung anong company po kayo?"</div>
          <div class="script-quote">"Confirm ko lang din po kung papasok pa lang kayo ng company or nagwowork na sa company?"</div>
          <small><em>Why:</em> Papasok pa lang = <strong>PEME</strong> (Pre-Employment); Nagwowork na = <strong>APE</strong> (Annual Physical Exam).</small>
        </div>

        <div class="script-box">
          <span class="script-label">2. Last Menstrual Period (LMP) — Urinalysis / Fecalysis / Gyne</span>
          <div class="script-quote">"Ma'am, kailan po ang first at last day ng last menstruation niyo?"</div>
          <small><em>Why:</em> Urinalysis &amp; Fecalysis should be collected <strong>after 3 days of last menstruation (4th day)</strong>. Encode in Clinical Info/Remarks as <code>LMP AUG 1-5, 2025</code>.</small>
        </div>

        <div class="script-box">
          <span class="script-label">3. STAT (Rush) Request — 3 Mandatory Questions</span>
          <div class="script-quote">1. "Anong pong test ang gagawin?"<br/>2. "Para saan po ito gagamitin?"<br/>3. "Anong oras po kailangan ang result?"</div>
        </div>

        <div class="script-box">
          <span class="script-label">4. Patient's Photo Script (Web LIS Registration)</span>
          <div class="script-quote">"Ma'am/Sir, kukuhanan lang po namin kayo ng photo for record purposes."</div>
          <small><em>Rule:</em> <strong>Inform</strong> the patient instead of asking permission. Required for all patient types <strong>except Clinical Trial</strong>.</small>
        </div>
      </div>

      <div class="card">
        <h3>Patient Type &amp; Source Quick Decision Matrix</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Patient Type</th><th>When to Use</th><th>Source Rules</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>WALK-IN</strong></td>
                <td>Personal tests, personal pay (including self-paid pre-employment without company HR endorsement).</td>
                <td>
                  &bull; <strong>REFERRAL</strong> (No doctor's request, doctor NOT tagged in system, or prefers NOT to encode): <code>REFERRAL</code>, <code>REFERRAL (SENIOR)</code>, <code>REFERRAL (PWD)</code>, <code>REFERRAL (MEMBER)</code>, <code>REFERRAL (ANIMAL)</code>.<br/>
                  &bull; <strong>DOCTORS REFERRAL</strong> (Doctor IS tagged in system): <code>DOCTORS REFERRAL (WI)</code>, <code>DOCTORS REFERRAL (WI-SENIOR)</code>, <code>DOCTORS REFERRAL (PWD)</code>, <code>DOCTORS REFERRAL (MEMBER)</code>, <code>DOCTORS REFERRAL (WI-ANIMAL)</code>.<br/>
                  &bull; <strong>Senior + PWD Rule:</strong> If patient is 60+ AND has PWD card, <strong>Senior</strong> takes precedence.
                </td>
              </tr>
              <tr>
                <td><strong>HMO / INSURANCE</strong></td>
                <td>Personal HMO card or Insurance-ordered tests.</td>
                <td>Name of HMO/Insurance provider (e.g., <code>MAXICARE</code>, <code>MAXICARE (SENIOR)</code>, <code>INTELLICARE (ASALUS)</code>, <code>INTELLICARE (ASALUS) PWD</code>, <code>INTELLICARE (ASALUS) SENIOR</code>, <code>SUNLIFE</code>).</td>
              </tr>
              <tr>
                <td><strong>CORPORATE</strong></td>
                <td>Company HR-endorsed APE, PEME, ECU, DT.</td>
                <td>Company Name + Exam Type (e.g., <code>MEDGROCER-ACCENTURE (APE)</code>, <code>PUNONGBAYAN &amp; ARAULLO (PEME)</code>). If completing an on-site mission in-branch, append <code>- MISWI</code> (e.g., <code>ARLINGTON MEMORIAL CHAPELS INC (APE) - MISWI</code>).</td>
              </tr>
              <tr>
                <td><strong>CORPORATE HMO</strong></td>
                <td>HMO LOA specifically for a company's PEME/APE/ECU.</td>
                <td>HMO + Company Name + Exam (e.g., <code>MAXICARE-AFNI PHILIPPINES INC (PEME)</code>, <code>INTELLICARE (ABENSON INC) APE</code>).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },

  websites: {
    heroTitle: "3. Websites, Portals & Software Systems Guide",
    heroDesc: "Deep-dive on every website, portal, and desktop program you will use at the front desk — what each one does, exact URLs, and how to troubleshoot them.",
    html: `
      <div class="card">
        <h3>Overview: The 7 Systems &amp; Portals You Will Use</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>System / Website</th><th>Where / Access</th><th>Primary Purpose</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. HPD Queuing System</strong></td>
                <td>Frontline Desktop App</td>
                <td>Triage visitors, check test prep/availability, verify/create basic record, generate Queue Number (PN).<br/><em>6 Features:</em> Patient tab, Extraction tab, Reports, Reception monitoring, Extraction monitoring, Queue Number Generator.</td>
              </tr>
              <tr>
                <td><strong>2. Web LIS</strong></td>
                <td>Mozilla Firefox or Google Chrome</td>
                <td>Main encoding system: Patient Registration, Orders/Customer Bills, Delete Logs, Releasing, Reference (Lab Test Info), Audit Trail, LOA Dashboard.</td>
              </tr>
              <tr>
                <td><strong>3. Sales Portal / Job Order Details</strong></td>
                <td><code>http://io.hpdlab.com:91/JO/JOVIEW</code></td>
                <td>Check Corporate account rules: search company name to view <strong>Branch, Source, Mode of Payment, Mode of Endorsement (MOE)</strong>, and special instructions.</td>
              </tr>
              <tr>
                <td><strong>4. Web LIS – LOA Dashboard</strong></td>
                <td>Inside Web LIS (<code>LOA</code> tab)</td>
                <td>View online corporate/HMO endorsements (Status: NEW, Expired, Cancelled, Branch, Package/Tests).</td>
              </tr>
              <tr>
                <td><strong>5. HMO Portals &amp; Terminals</strong></td>
                <td>Veridata / Medlink / Provider Portals / BHA</td>
                <td>Obtain HMO approval codes via 4 channels: 1) Veridata or Medlink Terminal, 2) HMO Hotline, 3) HMO Provider's Portal, 4) Branch HMO Program (BHA / Pugnetics).</td>
              </tr>
              <tr>
                <td><strong>6. External Email (Outlook) &amp; Google Drive</strong></td>
                <td>Branch Email (e.g., <code>hpbinondo@hi-precision.com.ph</code>)</td>
                <td>Receive client-sent corporate endorsements, masterlists, and referral letters; email IT Helpdesk for manual LOA tagging.</td>
              </tr>
              <tr>
                <td><strong>7. BNC Program</strong></td>
                <td>Billing &amp; Collection Desktop App</td>
                <td>Cashiering &amp; end-of-shift tallying: <code>F1</code> Cashier, <code>F6</code> LOA Checking, <code>F12</code> Change Cash, <code>CPM</code> Change Payment Mode, <code>CM</code> Credit Memo.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>How to Use: Sales Portal (<code>http://io.hpdlab.com:91/JO/JOVIEW</code>)</h3>
        <ol>
          <li>Ask the patient for a <strong>Valid ID or Company ID</strong>.</li>
          <li>Once you confirm the company name and exam (APE or PEME), open <code>http://io.hpdlab.com:91/JO/JOVIEW</code>.</li>
          <li>Search for the <strong>Company Name</strong> (or Job Order number, e.g. <code>142905</code> or <code>119583</code>).</li>
          <li>Under <strong>Customer Service and Encoding Instructions</strong>, always check 4 things:
            <ul>
              <li><code>a. Branch</code> — Is our branch allowed?</li>
              <li><code>b. Source</code> — Exact Source code to select in Web LIS.</li>
              <li><code>c. Mode of Payment</code> — Cash or Charge?</li>
              <li><code>d. Mode of Endorsement</code> — LOA Dashboard, Sales Endorsement Portal, External Email, Google Drive, Referral Form, or Voucher?</li>
            </ul>
          </li>
        </ol>
        <div class="callout">
          <strong>If patient can't be found in the Sales Portal:</strong> Ask for help from <strong>Sales Helpdesk</strong>.
        </div>
      </div>

      <div class="card">
        <h3>Web LIS – LOA Dashboard: All 9 Common Issues &amp; Exact Scripts</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Issue in LOA Dashboard</th><th>Action &amp; Who Fixes It</th><th>Exact CCS Script / Rule</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Patient's name not found</strong></td>
                <td><span class="badge badge-amber">Client (HR)</span></td>
                <td><em>"Hi Ma'am/Sir! May na-receive po ba kayo na confirmation email? Kung wala po, makisuyo na lang po pa-coordinate kay HR na mag-create ng endorsement sa LOA dashboard para ma-process po natin. Thank You."</em></td>
              </tr>
              <tr>
                <td><strong>2. Status is 'Expired'</strong></td>
                <td><span class="badge badge-amber">Client (HR)</span></td>
                <td><em>"Hi Ma'am/Sir, expired na po yung endorsement niyo. Kindly request your HR to update the validity date para ma-process po natin. Thank You."</em></td>
              </tr>
              <tr>
                <td><strong>3. Status is 'Cancelled'</strong></td>
                <td><span class="badge badge-amber">Client (HR)</span></td>
                <td><em>"Hi Ma'am/Sir, cancelled na po yung endorsement niyo. Please inform your HR to create a new one so we can process your transaction. Thank You."</em></td>
              </tr>
              <tr>
                <td><strong>4. Major Name Mismatch</strong> (Married vs Single, doesn't match ID)</td>
                <td><span class="badge badge-amber">Client (HR)</span></td>
                <td><em>"Hi Ma'am/Sir, please pa inform lang po si HR niyo po to please correct your name sa endorsement, hindi po kasi matched sa valid ID niyo po para ma-process po natin. Thank You."</em></td>
              </tr>
              <tr>
                <td><strong>5. Wrong Branch</strong> (LOA tagged to another branch)</td>
                <td><span class="badge badge-amber">Client (HR)</span></td>
                <td><em>"Hi Ma'am/Sir! Ang endorsement niyo po ay naka-tag sa ibang branch. Please pa-inform si HR to change the selected branch para makita po namin yung endorsement niyo po. Thank You."</em></td>
              </tr>
              <tr>
                <td><strong>6. Unclear Tests / Package</strong> (remarks vs package mismatch)</td>
                <td><span class="badge badge-amber">Client (HR)</span></td>
                <td><em>"Hi Ma'am/Sir, please pa-verify po sa HR niyo po if package po gagawin or yung individual lang po, meron po kasi naka-note sa remarks (WEBLIS) na test/s lang po pero me naka select sila na package. Thank You."</em></td>
              </tr>
              <tr>
                <td><strong>7. Wrong DOB / Gender</strong></td>
                <td><span class="badge badge-green">Staff (Direct Edit)</span></td>
                <td><strong>No need to inform HR.</strong> Update directly in Web LIS based on the valid ID presented.</td>
              </tr>
              <tr>
                <td><strong>8. Misspelled Name</strong> (minor typo, 1–2 letters only)</td>
                <td><span class="badge badge-green">Staff (Direct Edit)</span></td>
                <td><strong>Proceed with encoding</strong> and correct the name in Web LIS based on the valid ID presented.</td>
              </tr>
              <tr>
                <td><strong>9. Status is 'NEW'</strong> (Early or Past appointment)</td>
                <td><span class="badge badge-green">Accommodate</span></td>
                <td>Accommodate Early or Past visits when Status is <code>NEW</code>.<br/><span class="badge badge-red">EXCEPTION</span> <strong>142905 Medgrocer – Accenture PEME:</strong> Do NOT accommodate early visits!</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>LOA Dashboard Technical Issues (IT vs Sales Helpdesk)</h3>
          <ul>
            <li><strong>Internet down / can't view LOA Dashboard:</strong> Contact <strong>IT Helpdesk</strong> to restore access.</li>
            <li><strong>Need to encode manually:</strong> Email <strong>IT Helpdesk</strong> with:
              <ol>
                <li>Transaction Date</li>
                <li>Patient's Full Name</li>
                <li>Lab Number</li>
              </ol>
              So IT can tag the endorsement as <strong>served</strong>.
            </li>
          </ul>
          <div class="callout warn">
            <strong>No need to email Sales Helpdesk</strong> for internet or manual encoding issues — coordinate with <strong>IT Helpdesk</strong> only.
          </div>
        </div>

        <div class="card">
          <h3>Escalation Matrix by Mode of Endorsement (MOE)</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>MOE</th><th>Who Controls?</th><th>Raise to Sales Helpdesk?</th><th>Escalate To</th></tr>
              </thead>
              <tbody>
                <tr><td>LOA Dashboard</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>Google Drive</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>External Email</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>HP / Company Referral Form</td><td>Client</td><td><span class="badge badge-red">No</span></td><td>Client</td></tr>
                <tr><td>Voucher (gBRCA, M2BPGi)</td><td>Client</td><td><span class="badge badge-green">Yes</span></td><td>Sales Helpdesk / Account Holder</td></tr>
                <tr><td>Sales Endorsement</td><td>Sales Encoder</td><td><span class="badge badge-green">Yes</span></td><td>Sales Helpdesk</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `
  },

  encoding: {
    heroTitle: "4. Encoding Process (Web LIS Step-by-Step)",
    heroDesc: "Complete guide to searching records, Patient Registration fields (1–13), Customer Bills fields (1–12), STAT encoding, Additional Tests, and Transaction Deletion.",
    html: `
      <div class="card">
        <h3>Step A: Searching &amp; Verifying Patient Record</h3>
        <ol>
          <li>Search in Web LIS by <strong>Patient Name (Last Name, First Name)</strong>, <strong>Patient ID</strong> (e.g. <code>D0557878</code>), or <strong>Birth Date (MM-DD-YYYY)</strong>.</li>
          <li><strong>5-Point Check:</strong> Verify <code>Name</code>, <code>Contact #</code>, <code>Birth Date</code>, <code>Address</code>, and <code>Middle Name</code>.</li>
          <li><strong>If MORE THAN ONE PID is found:</strong> No need to select which PID; indicate <code>PX HAS MULTIPLE PIDs</code> in Remarks/Notes.</li>
          <li><strong>If Patient has a Suffix (Jr., Sr., II):</strong> Enter it in the <strong>First Name</strong> field after the first name (e.g., Last Name: <code>DELA CRUZ</code> | First Name: <code>JUAN JR DE JESUS</code>).</li>
          <li><strong>For Animal / Pet Specimens:</strong> Enter Pet's Name + Animal Type in <strong>Last Name</strong> (<code>HACHIKO-DOG</code>), and Owner's Name in parentheses in <strong>First Name</strong> (<code>(JUAN DELA CRUZ)</code>). Leave pet's name blank if unavailable.</li>
        </ol>
      </div>

      <div class="card">
        <h3>Step B: Patient Registration Page (Fields 1–13)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th># &amp; Field</th><th>Exact Encoding Rule</th></tr>
            </thead>
            <tbody>
              <tr><td>1. <strong>Last Name*</strong></td><td>Limited to <strong>25 characters</strong>. Use <code>Alt + 165</code> for <code>&Ntilde;</code>.</td></tr>
              <tr><td>2. <strong>First Name*</strong></td><td>First Name + Middle Name (+ Suffix). Limited to <strong>23 characters</strong>.</td></tr>
              <tr><td>3. <strong>Sex*</strong> / 4. <strong>Birth date/Age*</strong></td><td>Format <code>MM-DD-YYYY</code>. System auto-computes age.</td></tr>
              <tr><td>5. <strong>Signed DPA Form*</strong></td><td>New patient: check &amp; enter date. Existing record: click <code>USE DATE TODAY</code>.</td></tr>
              <tr><td>6–7. <strong>Address*</strong></td><td>Door/Bldg No., Street/Bldg Name, Subdivision/Village &rarr; Province &gt; City &gt; Barangay.</td></tr>
              <tr><td>8–9. <strong>Telephone* / Hand phone*</strong></td><td>Encode patient or guardian's number. If no telephone, encode <code>0</code> or <code>N/A</code>.</td></tr>
              <tr><td>10. <strong>Sr. Citizen ID*</strong></td><td>Appears ONLY for patients aged <strong>60 and above</strong>. Encode <code>SC#4434</code> to trigger <code>START WEB CAM</code>.</td></tr>
              <tr><td>11. <strong>PWD ID</strong></td><td>Encode ID number + issued date (<code>#137404-01234567 / ISSUED: 05-12-2021</code>) to trigger <code>START WEB CAM</code>.</td></tr>
              <tr><td>12. <strong>HMO Card No.</strong></td><td>HMO type, card number, and company name (e.g. <code>MAXICARE: 1168-0110-1234-4321 / HEWL</code>).</td></tr>
              <tr><td>13. <strong>Patient's Photo</strong></td><td><strong>Inform</strong> patient photo will be taken for record purposes. Required for all except <strong>Clinical Trial</strong>.</td></tr>
            </tbody>
          </table>
        </div>
        <h4>Web LIS ID Code Table (Use <code>ID Code + # + ID No.</code>)</h4>
        <p>
          <code>SC</code> Senior ID &bull; <code>PWD</code> PWD ID &bull; <code>PP</code> Passport &bull; <code>LTD</code> Driver's License &bull; <code>UMID</code> UMID Card &bull; <code>VIN</code> Voter's ID &bull; <code>SSS</code> SSS ID &bull; <code>PHIC</code> PhilHealth &bull; <code>TIN</code> TIN &bull; <code>PID</code> Postal ID &bull; <code>OFW</code> OFW ID &bull; <code>PRC</code> PRC ID &bull; <code>PSN</code> PhilID (National ID)
        </p>
      </div>

      <div class="card">
        <h3>Step C: Customer Bills Page (Encoding Transaction Details)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Field</th><th>Rule</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1. PID / 2. PN</strong></td><td><code>PID</code> is auto-assigned &amp; uneditable. <code>PN</code> is the Queue Number.</td></tr>
              <tr><td><strong>3. Patient Type / 4. Source</strong></td><td>Default Patient Type is <code>Walk-In</code>. <code>Source</code> is filtered by Patient Type.</td></tr>
              <tr><td><strong>5. Clinician's Name</strong></td><td>Format: <code>(LAST NAME), (GIVEN NAME)</code> — e.g., <code>PE, ANGELIQUE</code>.</td></tr>
              <tr><td><strong>6. Clinical Info</strong></td><td>Lab/Imaging notes: <code>LM</code> (Last Meal), <code>LMP</code> (Last Menstrual Period), <code>3 DAYS ABSTINENCE</code>, or <code>ADDL TO lab no. ____</code>.</td></tr>
              <tr><td><strong>7. Remarks</strong></td><td>
                &bull; <strong>WALK-IN:</strong> PX email (if email dispatch), PX address (if delivery), Doctor's name (if NOT tagged in system).<br/>
                &bull; <strong>HMO/INSURANCE/CORPORATE:</strong> Company address, ID Presented (for Accounting, Sales, Releasing).
              </td></tr>
              <tr><td><strong>8. OR Number / 9. Item Description</strong></td><td>Input OR number if covered by patient. Type test name/code in Item Description.</td></tr>
              <tr><td><strong>10. Payment Mode / 11–12. Ref &amp; Accounting Ref</strong></td><td>Payment Mode auto-selects by Source. Ref Types: <code>Cif</code>, <code>Flight No.</code>, <code>Employee ID</code>, <code>GCASH</code>, <code>MAYA QR</code>, <code>STARPAY</code>, <code>ORIGINAL LAB NUMBER</code>. <strong>Accounting Ref Num</strong> = <strong>HMO Approval Code</strong>.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Special Encoding: STAT (Rush) Requests</h3>
          <ul>
            <li>Check <code>LAB TEST INFO</code>: <strong>Daily Running</strong> vs <strong>Non-Running Day</strong> &amp; <strong>Cut-off</strong>. Deliver specimen <strong>before cut-off</strong>.</li>
            <li><strong>TAT:</strong> Routine = <code>4 hrs</code> | STAT = <code>1.5 hrs</code> after messenger arrival.</li>
            <li><strong>Running Day STAT:</strong> <strong>+50%</strong> added automatically (<code>STAT RUNNING DAY</code>, <code>(MEMBER)</code>, <code>(PWD)</code>, <code>(SENIOR)</code>). No Lab Manager approval needed if within cut-off.</li>
            <li><strong>Non-Running Day STAT:</strong> <strong>+100%</strong> added automatically (<code>STAT NON-RUNNING DAY (WI)</code>, <code>(WI-PWD)</code>, <code>(WI-SENIOR)</code>). <strong>Must be approved by Laboratory Managers</strong> first.</li>
            <li><strong>Imaging STAT:</strong> Verify with Imaging section if there is an <strong>available &amp; willing doctor</strong> to read the result. Codes: <code>STECG8</code>, <code>STUTZ8</code>, <code>STCXR8</code>, <code>ST2DE8</code>, <code>STTRM8</code>, <code>STSE08</code>, <code>SRCM7X</code>.</li>
            <li><strong>Marking:</strong> Mark <code>STAT</code> on Order Slip in <strong>RED INK</strong>. Write <em>test name, Date, TC (time of collection), Patient name</em> on container in <strong>BLACK marker</strong>.</li>
          </ul>
        </div>

        <div class="card">
          <h3>Special Encoding: Additional Tests &amp; Deletion</h3>
          <ul>
            <li><strong>Check Dependency:</strong> If <strong>Dependent</strong> (same tube/specimen, e.g., FBS+Lipid Gold, or CREA+TSH shared Gold), reuse 1st sample. If <strong>Not Dependent</strong> (e.g., blood + urine, or different tube), explain another collection/extraction is needed.</li>
            <li><strong>Scenario 3 (2 Samples, same tubes — e.g. PKG1+CBC &rarr; CEA+HbA1c):</strong> Print 1 OS copy, <strong>stamp with <code>ADDL</code></strong>, encode in separate transaction with <code>ADDL TO lab no. ____</code> in <strong>Clinical Info</strong>.</li>
            <li><strong>Scenario 4 (Different tube — e.g. CBC EDTASI &rarr; Coombs EDTASI+REDSI):</strong> Write additional lab no. near original lab no. on PRS/DRS using <strong>RED ballpen</strong> + <code>ADDL TO lab no. ____</code> in Clinical Info.</li>
            <li><strong>Deletion of Transaction:</strong> Valid for patient request, wrong PID, wrong source, wrong test code/package, wrong doctor, or wrong supply (NOT wrong payment mode — use <code>CPM</code>!). Always ask <strong>Supervisor approval</strong> after deleting.</li>
          </ul>
        </div>
      </div>
    `
  },

  cashiering: {
    heroTitle: "5. Cashiering, Forms & Billing (BNC Program)",
    heroDesc: "Every form/slip to issue, Cash vs Charge referral rules, end-of-shift tallying in BNC, Shortage vs Excess, Credit Memo, and Refunds.",
    html: `
      <div class="card">
        <h3>Forms &amp; Slips Issued at the Counter</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Form / Slip</th><th>When to Issue / Rules</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Patient Registration Slip (PRS)</strong></td><td>3 Parts: 1) Patient Info, 2) Test Request &amp; Prep, 3) Consent Form (Data Privacy, Routine Treatment, Risk/Alternatives, Release Auth).</td></tr>
              <tr><td><strong>Gynecological &amp; Anogenital Consent Form</strong></td><td>Required if patient will undergo <strong>Transvaginal / Transrectal Ultrasound</strong> or <strong>Pap Smear</strong>.</td></tr>
              <tr><td><strong>Microbiology Request Form</strong></td><td>Required for: Culture &amp; Sensitivity, Gram Stain, Sputum AFB/DSSM, KOH Smear, India Ink, Strep B Antigen, CTG ID, Environmental Analysis, Fungal C&amp;S, Water Analysis.</td></tr>
              <tr><td><strong>Routing Slip</strong></td><td>Issue if: (a) 2+ specimen types, (b) 2+ tests in different sections, (c) 2+ imaging/medical procedures, OR (d) <strong>ANY CHARGE transaction</strong> (HMO, Insurance, Corporate) regardless of test count.</td></tr>
              <tr><td><strong>Order Slip (OS)</strong></td><td>Given to walk-in patients. Provide <strong>another copy</strong> if patient has imaging procedure(s).</td></tr>
              <tr><td><strong>Service Invoice &amp; Card Slips</strong></td><td>Service Invoice given to walk-in paying patients (Cash or Mixed). Credit Card = <strong>2 slips</strong> (1 HP, 1 Customer).</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Referral Forms &amp; Payment Switching Rules</h3>
          <ul>
            <li><strong>CASH Corporate:</strong> Accepts <strong>OLD or NEW</strong> HP Referral Form. Even if incomplete/old/unavailable, <strong>proceed</strong> if PX knows Company Name &amp; Tests/Package, have them sign referral form or PRS, and scan/save copy.</li>
            <li><strong>CHARGE Corporate:</strong> Accepts <strong>NEW Version ONLY</strong> with all 6 details (Company Name, Issuance &amp; Validity, PX Name, Tests/Package, Authorized Signatory, Agreed MOP). If incomplete or old, <strong>Do Not Proceed</strong>.</li>
            <li><strong>Exception — 119583 Far Eastern University (Charge):</strong> Expiration is 7 days after issuance, OR if a date range is given (e.g. June 10–20), use the <strong>End Date (June 20)</strong> to count validity.</li>
            <li><strong>Cash &rarr; Charge:</strong> <strong>NOT ALLOWED</strong> unless approved by <strong>both Account Holder and Accounting</strong>.</li>
            <li><strong>Charge &rarr; Cash:</strong> <strong>ALLOWED</strong> if patient agrees to pay cash (use same source &amp; package MOD; follow JO).</li>
          </ul>
        </div>

        <div class="card">
          <h3>HMO Approval (For Approval vs With Approval)</h3>
          <ul>
            <li><strong>4 Ways to Get Approval:</strong> 1) Veridata/Medlink Terminal, 2) HMO Hotline, 3) HMO Provider's Portal, 4) Branch HMO Program (BHA/Pugnetics).</li>
            <li><strong>6 LOA Requirements:</strong> Approval code (write agent's name!), within validity (<strong>2 days + day of approval</strong>), tagged to correct provider &amp; branch (if wrong branch, call HMO to re-tag), accredited doctor w/ diagnosis, PX signature, Doctor signature.</li>
            <li><strong>With Approval:</strong> Valid ID + Valid LOA + Tagged to your branch.</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h3>End-of-Shift BNC Cut-Off Procedure (Step-by-Step)</h3>
        <ol>
          <li><strong>Change Fund:</strong> Start shift with <strong>₱2,000</strong> Change Fund (bills &amp; coins). Return it <strong>separately</strong> from sales at end of shift.</li>
          <li><strong>Count Cash on Hand:</strong> Count total cash sales (<strong>DO NOT include the ₱2,000 Change Fund or collections</strong>).</li>
          <li><strong>Open BNC Program:</strong> Press <code>F1</code> (Cashier) &rarr; click <code>Get Data</code> &rarr; enter cash amount &rarr; compare against BNC expected tally.</li>
          <li><strong>Fix Before Posting:</strong>
            <ul>
              <li>Wrong Payment Mode? Use <code>CPM</code> (Change Payment Mode) — <strong>never delete</strong>, and request <strong>BEFORE</strong> posting cut-off (needs Supervisor approval).</li>
              <li>Mixed Payment? Change payment mode to <code>CHARGE</code>.</li>
              <li>Other Modes? Must have remarks and be posted with a <strong>single CM no.</strong></li>
              <li><code>F6</code> = LOA Checking | <code>F12</code> = Change Cash (<code>Send Request &rarr; OK</code>, inform Supervisor).</li>
            </ul>
          </li>
          <li><strong>Logbook &amp; Mesh Bag:</strong> Write sales in the <strong>Daily Sales Report Logbook</strong> (<code>Date</code>, <code>CTR#</code>, <code>Cash</code>, <code>Collection + Lab No.</code>, <code>Encoder's Name</code>). Supervisor/Head Cashier verifies and initials. Put money in the <strong>Mesh Bag</strong> and hand to Supervisor/Head Cashier. <strong>No money left in drawer except Change Fund.</strong></li>
        </ol>

        <div class="grid-2">
          <div class="callout danger">
            <strong>SHORTAGE vs EXCESS:</strong><br/>
            &bull; <strong>Shortage:</strong> Encoder-cashier must <strong>pay for the balance within the day</strong>.<br/>
            &bull; <strong>Excess:</strong> Encoder-cashier must <strong>surrender ALL sales</strong> (including excess) and report to Branch Supervisor/Deputy/OIC or Head Cashier.
          </div>
          <div class="callout warn">
            <strong>6 Reasons Sales Do Not Tally:</strong><br/>
            (a) For Delete transactions, (b) Payment mode not changed/matched, (c) Mixed payment, (d) Borrowed money from other counters, (e) Change not given to patient, (f) Manually encoded transaction.
          </div>
        </div>

        <div class="grid-2">
          <div>
            <h4>Credit Memo (CM) Valid Uses</h4>
            <ul>
              <li>Free of charge w/ Management Approval: Exchange deals, Authorized repeat collection, QC (parallel/reagent/water/environmental), Re-encoded (result purpose only).</li>
              <li>Additional supplies upon extraction, Confirmatory tests charged to HPD, Employee benefit availment, Gift certificate availment.</li>
            </ul>
          </div>
          <div>
            <h4>Refund Process &amp; Cash Voucher</h4>
            <ul>
              <li><strong>Refunds:</strong> Strictly discouraged; requires <strong>Management Approval</strong>. Collect: (1) <strong>Service Invoice</strong> (or <strong>Affidavit of Loss</strong> if lost) &amp; <strong>Order Slip</strong>, (2) <strong>Handwritten Refund Request Letter</strong>.</li>
              <li><strong>Cash Voucher:</strong> Used when withdrawing cash from the <strong>Petty Cash Fund</strong>.</li>
            </ul>
          </div>
        </div>
      </div>
    `
  },

  releasing: {
    heroTitle: "6. Releasing Process & Lab/Imaging Test Preps",
    heroDesc: "How results are released (Online, Pick-up, Email), Turnaround Time (TAT), and exact specimen/preparation rules you must know.",
    html: `
      <div class="callout warn">
        <strong>Note on Day 3 Releasing Handouts:</strong> This section covers all Releasing procedures, Online Results rules, TATs, and Test Preparations from your uploaded Day 1 &amp; Day 2 materials. If you have separate Day 3 Releasing handouts/photos, upload them anytime and I will add every Day 3-specific detail!
      </div>

      <div class="card">
        <h3>Releasing Procedure &amp; Online Results Rule</h3>
        <ol>
          <li><strong>Online Results – Authorization to Collect Results:</strong> Ask the patient if they know how to view their results online and/or if they will personally pick up the results:
            <ul>
              <li><strong>If YES (knows how to view online / will personally pick up):</strong> No need to give a copy of the authorization form.</li>
              <li><strong>If NO:</strong> Kindly attach the Authorization to Collect Results form to the patient's <strong>Service Invoice</strong>.</li>
            </ul>
          </li>
          <li><strong>Releasing Channels:</strong> Results are released via <strong>Pick-up</strong>, <strong>Online Result</strong>, or <strong>Email</strong> (encode PX email in Walk-In Remarks if dispatch is email; encode PX address if delivery).</li>
          <li><strong>Turnaround Time (TAT) after Messenger Arrival:</strong>
            <ul>
              <li><strong>Routine Laboratory:</strong> <code>4 hours</code></li>
              <li><strong>STAT Laboratory:</strong> <code>1.5 hours</code></li>
            </ul>
          </li>
          <li><strong>Web LIS Releasing Feature:</strong> Use the <code>Releasing</code> module in Web LIS to check result status and release verified reports. For HMO/Corporate transactions, ensure <code>Remarks</code> has Company Address and ID Presented for Releasing/Accounting.</li>
        </ol>
      </div>

      <div class="card">
        <h3>Lab &amp; Imaging Test Preparations Quick Reference (<code>Web LIS &rarr; Reference &rarr; Lab Test Info</code>)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Test</th><th>Lab Section</th><th>Patient Preparation</th><th>Container / Notes</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>FBS (Fasting Blood Sugar)</strong></td>
                <td>Chemistry</td>
                <td><strong>8–12 hrs fasting</strong> (water intake allowed)</td>
                <td>Gold tube</td>
              </tr>
              <tr>
                <td><strong>Lipid Profile</strong></td>
                <td>Chemistry</td>
                <td><strong>10–12 hrs fasting</strong></td>
                <td>Gold tube. Individual: Cholesterol, Triglycerides. Lipid: HDL, Non-HDL, LDL, VLDL, Chol/HDL.</td>
              </tr>
              <tr>
                <td><strong>Urinalysis</strong></td>
                <td>Clinical Microscopy</td>
                <td>Midstream clean-catch; <strong>after 3 days of last mens (4th day)</strong></td>
                <td>Clean, leak-proof container. Toddler: <strong>Weebag</strong>. (<code>URINAL</code> = manual, <code>URINUF</code> = automated).</td>
              </tr>
              <tr>
                <td><strong>Routine Fecalysis</strong></td>
                <td>Clinical Microscopy</td>
                <td>Submit within <strong>30 mins (mushy/watery)</strong> or <strong>1 hr (formed)</strong>; after mens</td>
                <td>Clean, leak-proof container. Checks parasite infection, worms &amp; ova.</td>
              </tr>
              <tr>
                <td><strong>Semen Analysis</strong></td>
                <td>Clinical Microscopy</td>
                <td><strong>2–7 days of sexual abstinence</strong></td>
                <td>Pre-weighed clean wide-mouth container (provided by HP). Male fertility / post-vasectomy.</td>
              </tr>
              <tr>
                <td><strong>Prolactin / PSA</strong></td>
                <td>Immunology (ECLIA)</td>
                <td>Check Lab Test Info</td>
                <td>ECLIA methodology.</td>
              </tr>
              <tr>
                <td><strong>Lower Abdomen UTZ</strong></td>
                <td>Imaging</td>
                <td><strong>Full bladder</strong></td>
                <td>LAM (Male) = KUB + Prostate; LAF (Female) = KUB + Ovaries/Uterus.</td>
              </tr>
              <tr>
                <td><strong>Upper Abdomen UTZ</strong></td>
                <td>Imaging</td>
                <td><strong>No food intake for at least 6 hrs</strong></td>
                <td>HBT (Liver, Pancreas, Gallbladder, Common Bile Duct) + Spleen.</td>
              </tr>
              <tr>
                <td><strong>Whole Abdomen UTZ</strong></td>
                <td>Imaging</td>
                <td><strong>Full bladder + No food intake for 6 hrs</strong></td>
                <td>Combines Lower + Upper Abdomen.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  }
};

const DRILL_ITEMS = [
  // Queuing & Patient Type/Source
  {
    id: 1,
    category: "queuing",
    prompt: "A 73-year-old patient with a PWD card brings a doctor's request (doctor is tagged in the system) for FBS. Which Queuing Category and Web LIS Source should be used?",
    options: [
      "Queue: SENIOR/PWD (S1815) | Source: DOCTORS REFERRAL (WI-SENIOR)",
      "Queue: SENIOR/PWD (S1815) | Source: DOCTORS REFERRAL (PWD)",
      "Queue: REGULAR (R0344) | Source: REFERRAL (SENIOR)",
      "Queue: OTHERS (V0982) | Source: STAT RUNNING DAY (SENIOR)"
    ],
    answer: "Queue: SENIOR/PWD (S1815) | Source: DOCTORS REFERRAL (WI-SENIOR)",
    explanation: "Senior (60+) takes precedence over PWD, and the doctor is tagged in the system -> S1815 and DOCTORS REFERRAL (WI-SENIOR)."
  },
  {
    id: 2,
    category: "queuing",
    prompt: "A patient arrives with an HMO card that STILL NEEDS APPROVAL (papa-approve pa lang). Which Queuing Category code do you select?",
    options: [
      "HMO/INSURANCE (H0817)",
      "REGULAR (R0344)",
      "CORPORATE (C0097)",
      "OTHERS (V0982)"
    ],
    answer: "HMO/INSURANCE (H0817)",
    explanation: "H0817 is for HMO cards that still need approval or Insurance. (Already-approved LOAs go to R0344 or S1815)."
  },
  {
    id: 3,
    category: "queuing",
    prompt: "A 30-year-old Walk-In patient has a doctor's request, but the doctor's name is NOT found in the system. What Source do you use and where do you put the doctor's name?",
    options: [
      "Source: REFERRAL | Put doctor's name in Remarks",
      "Source: DOCTORS REFERRAL (WI) | Put doctor's name in Last Name",
      "Source: REFERRAL (MEMBER) | Leave Remarks blank",
      "Source: CORPORATE | Email IT Helpdesk"
    ],
    answer: "Source: REFERRAL | Put doctor's name in Remarks",
    explanation: "When the referring doctor is NOT yet tagged in the system, use REFERRAL and encode the doctor's name in Remarks."
  },
  {
    id: 4,
    category: "websites",
    prompt: "In the LOA Dashboard, a patient's Status is 'NEW' and they arrived EARLY for 142905 Medgrocer – Accenture PEME. What must you do?",
    options: [
      "Do NOT accommodate early visits (specific exception for 142905 Medgrocer – Accenture PEME)",
      "Accommodate because Status is 'NEW'",
      "Email IT Helpdesk to change the appointment date",
      "Switch them from Charge to Cash automatically"
    ],
    answer: "Do NOT accommodate early visits (specific exception for 142905 Medgrocer – Accenture PEME)",
    explanation: "Normally Status 'NEW' accommodates early/past visits, EXCEPT 142905 Medgrocer – Accenture PEME (do NOT accommodate early visits)."
  },
  {
    id: 5,
    category: "websites",
    prompt: "You cannot view the LOA Dashboard because of an internet issue and had to encode manually. Who do you email and what 3 details do you send?",
    options: [
      "Email IT Helpdesk with Transaction Date, Patient's full name, and Lab number",
      "Email Sales Helpdesk with OR Number, Queue Number, and Change Fund",
      "Email HR with Patient's Birthdate and Address",
      "Email the HMO Hotline with the Mesh Bag total"
    ],
    answer: "Email IT Helpdesk with Transaction Date, Patient's full name, and Lab number",
    explanation: "For internet/manual encoding issues, coordinate with IT Helpdesk (not Sales Helpdesk) with Transaction Date, Patient's full name, and Lab number."
  },
  {
    id: 6,
    category: "websites",
    prompt: "In the LOA Dashboard, a patient has a Wrong DOB/Gender (or a minor 1–2 letter typo in their name). What should you do?",
    options: [
      "No need to inform HR — proceed and update directly in Web LIS based on the valid ID presented",
      "Turn the patient away and tell them to have HR fix it first",
      "Email Sales Helpdesk and wait for a new LOA",
      "Delete the patient's PID"
    ],
    answer: "No need to inform HR — proceed and update directly in Web LIS based on the valid ID presented",
    explanation: "Wrong DOB/Gender and minor 1–2 letter typos are corrected directly by staff in Web LIS based on the valid ID. (Major mismatches must be referred to HR)."
  },
  {
    id: 7,
    category: "websites",
    prompt: "Which two Modes of Endorsement (MOE) are raised to the SALES HELPDESK when there is an issue?",
    options: [
      "Voucher and Sales Endorsement ONLY",
      "LOA Dashboard and Google Drive",
      "External Email and HP Referral Form",
      "All 6 Modes of Endorsement"
    ],
    answer: "Voucher and Sales Endorsement ONLY",
    explanation: "LOA Dashboard, Google Drive, External Email, and Referral Form escalate to the Client. Only Voucher and Sales Endorsement raise to Sales Helpdesk."
  },
  {
    id: 8,
    category: "encoding",
    prompt: "How do you encode a Pet/Animal (Juan Dela Cruz's dog named Hachiko) and a Human with Suffix (Juan Dela Cruz Jr.) in Web LIS?",
    options: [
      "Pet: Last=HACHIKO-DOG, First=(JUAN DELA CRUZ) | Suffix: Last=DELA CRUZ, First=JUAN JR DE JESUS",
      "Pet: Last=DELA CRUZ, First=HACHIKO | Suffix: Last=DELA CRUZ JR, First=JUAN",
      "Pet: Last=DOG, First=HACHIKO | Suffix: put Jr. in Remarks",
      "Both go in Clinical Info"
    ],
    answer: "Pet: Last=HACHIKO-DOG, First=(JUAN DELA CRUZ) | Suffix: Last=DELA CRUZ, First=JUAN JR DE JESUS",
    explanation: "Pet format: PET-ANIMAL in Last Name, (OWNER) in First Name. Human suffix goes in First Name after the given name."
  },
  {
    id: 9,
    category: "encoding",
    prompt: "What is the STAT surcharge for Running Day vs Non-Running Day, and what color ink/marker is used on the Order Slip vs container?",
    options: [
      "Running Day: +50% | Non-Running Day: +100% (Lab Mgr approval) | RED ink on OS, BLACK marker on container",
      "Running Day: +30% | Non-Running Day: +50% | BLACK ink on OS, RED marker on container",
      "Running Day: +100% | Non-Running Day: +50% | Blue pen on both",
      "Running Day: Free | Non-Running Day: +50% | Pencil only"
    ],
    answer: "Running Day: +50% | Non-Running Day: +100% (Lab Mgr approval) | RED ink on OS, BLACK marker on container",
    explanation: "Running Day STAT = +50%; Non-Running Day STAT = +100% (requires Lab Manager approval). Mark STAT in RED ink on OS; write Test, Date, TC, Name in BLACK marker on container."
  },
  {
    id: 10,
    category: "encoding",
    prompt: "A patient adds Coombs Test (HEMA, EDTASI+REDSI) after CBC PLT (HEMA, EDTASI) was already encoded. What must you do?",
    options: [
      "Write the additional lab no. near the original lab no. on the PRS/DRS using RED ballpen, and encode 'ADDL TO lab no. ___' in Clinical Info",
      "Delete the CBC PLT and re-encode both together",
      "Just use the same EDTASI tube without any remarks",
      "Mark it with a black marker on the Service Invoice"
    ],
    answer: "Write the additional lab no. near the original lab no. on the PRS/DRS using RED ballpen, and encode 'ADDL TO lab no. ___' in Clinical Info",
    explanation: "Scenario 4 (different tube/supply): Write the additional lab no. near the original lab no. on PRS/DRS using RED ballpen and put 'ADDL TO lab no. ___' in Clinical Info."
  },
  {
    id: 11,
    category: "cashiering",
    prompt: "At BNC cut-off, you have ₱14,200 cash sales on hand, ₱2,000 Change Fund, and BNC expects ₱14,500. What is your status and action?",
    options: [
      "SHORTAGE of ₱300 — Encoder-cashier must pay for the balance within the day (keep ₱2,000 Change Fund separate)",
      "EXCESS of ₱1,700 — Include the ₱2,000 Change Fund in the cash sales",
      "TALLY — Surrender everything including the ₱2,000 Change Fund",
      "Delete a ₱300 transaction so it tallies"
    ],
    answer: "SHORTAGE of ₱300 — Encoder-cashier must pay for the balance within the day (keep ₱2,000 Change Fund separate)",
    explanation: "Never include the ₱2,000 Change Fund in Cash Sales. ₱14,200 vs ₱14,500 = ₱300 Shortage, which the encoder-cashier must pay within the day."
  },
  {
    id: 12,
    category: "cashiering",
    prompt: "You accidentally encoded CASH instead of CREDIT CARD on a transaction before cut-off. What should you do?",
    options: [
      "Use CPM (Change Payment Mode) in BNC BEFORE posting cut-off (do NOT delete the transaction; get Supervisor approval)",
      "Delete the transaction in Web LIS immediately",
      "Post the cut-off first, then fix it tomorrow",
      "Issue a Cash Voucher"
    ],
    answer: "Use CPM (Change Payment Mode) in BNC BEFORE posting cut-off (do NOT delete the transaction; get Supervisor approval)",
    explanation: "Do not delete for wrong payment mode! Use CPM in BNC BEFORE posting sales (CPM cannot be done after posting)."
  },
  {
    id: 13,
    category: "cashiering",
    prompt: "A corporate CHARGE patient brings an OLD version HP Referral Form, while another corporate CHARGE patient brings a 119583 Far Eastern University referral with a date range (June 10–20). What are the rules?",
    options: [
      "Old version Charge: Do Not Proceed (NEW Version ONLY) | 119583 FEU: Use the END date (June 20) to count 7-day validity",
      "Old version Charge: Proceed if they sign PRS | 119583 FEU: Use the start date",
      "Both must be turned away",
      "Switch both from Cash to Charge without approval"
    ],
    answer: "Old version Charge: Do Not Proceed (NEW Version ONLY) | 119583 FEU: Use the END date (June 20) to count 7-day validity",
    explanation: "Charge requires NEW Version ONLY. For 119583 FEU with a date range, use the End Date as reference for counting validity."
  },
  {
    id: 14,
    category: "releasing",
    prompt: "When releasing, you ask the patient if they know how to view results online / will pick them up personally, and they say NO. What do you do?",
    options: [
      "Attach the 'Online Results – Authorization to Collect Results' form to the patient's Service Invoice",
      "Throw the form away",
      "Require an Affidavit of Loss",
      "Tell them results are only released after 7 days"
    ],
    answer: "Attach the 'Online Results – Authorization to Collect Results' form to the patient's Service Invoice",
    explanation: "If YES: no need to give a copy. If NO: attach the Authorization to Collect Results form to the Service Invoice."
  },
  {
    id: 15,
    category: "releasing",
    prompt: "A patient asks for the preparation for Whole Abdomen Ultrasound, Urinalysis, and Routine Fecalysis (mushy stool). What do you tell them?",
    options: [
      "Whole Abdomen UTZ: Full bladder + 6 hrs no food | Urinalysis: Midstream, 4th day after mens | Mushy stool: within 30 mins",
      "Whole Abdomen UTZ: 12 hrs fasting, empty bladder | Urinalysis: anytime | Mushy stool: within 24 hrs",
      "Whole Abdomen UTZ: Full bladder only | Urinalysis: Gold tube | Mushy stool: 1 hr",
      "All three require 2–7 days sexual abstinence"
    ],
    answer: "Whole Abdomen UTZ: Full bladder + 6 hrs no food | Urinalysis: Midstream, 4th day after mens | Mushy stool: within 30 mins",
    explanation: "Whole Abdomen UTZ = Full bladder + No food intake 6 hrs; Urinalysis = midstream, after 3 days of last mens (4th day); Mushy/watery stool = 30 mins (formed = 1 hr)."
  }
];
