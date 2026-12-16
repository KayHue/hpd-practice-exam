const ANIMATED_SCENARIOS = [
  {
    id: 1,
    title: "1. Regular Walk-In Cash (No Doctor's Request — FBS + Urinalysis)",
    summary: "A 32-year-old walk-in patient arrives paying cash for FBS and Urinalysis without a doctor's request.",
    steps: [
      {
        station: "Station 1: Welcoming & Queuing",
        patientX: 115,
        counterLabel: "QUEUING",
        patientBubble: "Good morning! Pa-FBS at Urinalysis po, cash, walang doctor's request.",
        staffBubble: "Welcome to HPD! Nag-fasting na po ba ng 8–12 hrs? May ID po ba for discount?",
        actionTitle: "Triage, Preps & Queue Number",
        details: [
          "Greet (Corex): 'Good day po. Welcome to HPD! Ano po ang kailangan nila?'",
          "Check Web LIS -> Lab Test Info: FBS = 8–12 hrs fasting (water OK), Gold tube. Urinalysis = midstream clean-catch, after 3 days of last mens (4th day) — ask: 'Ma'am, kailan ang first at last day ng last menstruation?'",
          "Ask discount ID (Pag-IBIG Loyalty 5% Walk-In). Verify record (5-Point Check).",
          "Generate Queue Category: REGULAR (R0344) -> Prefix 'R'."
        ]
      },
      {
        station: "Station 2: Encoding (Web LIS)",
        patientX: 295,
        counterLabel: "ENCODING",
        patientBubble: "Ito po yung Queue Number ko at Valid ID.",
        staffBubble: "Verify ko lang po name, b-day, address, at kukuhanan po namin kayo ng photo.",
        actionTitle: "Web LIS Registration & Customer Bills",
        details: [
          "Call queue number: 'Patient R-015, please proceed to Customer Service Counter 1.'",
          "Patient Registration: Verify 25/23 char limits, DPA 'USE DATE TODAY', inform for Photo.",
          "Customer Bills: Patient Type = WALK-IN | Source = REFERRAL (no doctor's request).",
          "Clinical Info: Encode 'LM 9PM / LMP AUG 1-5, 2025'. Item Description: FBS, UA (or URINUF)."
        ]
      },
      {
        station: "Station 3: Cashiering (BNC)",
        patientX: 465,
        counterLabel: "CASHIER",
        patientBubble: "Ito po ang cash payment ko.",
        staffBubble: "Ito po ang Service Invoice, Order Slip, at Routing Slip (2 sections: Chem & CM).",
        actionTitle: "Payment & Slips Issuance",
        details: [
          "Collect Cash payment (keep ₱2,000 Change Fund separate).",
          "Issue Service Invoice + Order Slip + Routing Slip (required because 2 different lab sections: Chemistry & Clinical Microscopy!).",
          "Ask Online Results question: If NO -> attach Authorization to Collect Results to Service Invoice."
        ]
      },
      {
        station: "Station 4: Releasing (Walk-In)",
        patientX: 645,
        counterLabel: "RELEASING",
        patientBubble: "Claim ko na po ang FBS at Urinalysis results ko.",
        staffBubble: "Pakihiram po ng Official Receipt at Valid ID. Paki-sign po dito.",
        actionTitle: "Verify, Envelope & Sign-Out",
        details: [
          "Scan OR/OS in Patient Search -> generate results in Health Online (without header on HPD Results Form).",
          "Fold 4-step fold -> insert both in 1 Window Envelope.",
          "Type Claimed By -> Double-click to sign -> Remarks: COMPLETE (NAME, ID) -> 'Thank you. Ingat po!'"
        ]
      }
    ]
  },
  {
    id: 2,
    title: "2. Senior Citizen + PWD Card (Tagged Doctor's Request — FBS)",
    summary: "A 73-year-old patient holding BOTH a Senior Citizen ID and a PWD Card brings a tagged doctor's request for FBS.",
    steps: [
      {
        station: "Station 1: Welcoming & Queuing",
        patientX: 115,
        counterLabel: "QUEUING",
        patientBubble: "May Senior ID at PWD card ako, at doctor's request para sa FBS.",
        staffBubble: "Priority po kayo! Senior classification po ang gagamitin natin.",
        actionTitle: "Priority Queue (S1815)",
        details: [
          "Greet warmly, verify fasting (8–12 hrs).",
          "Senior + PWD Rule: Senior (60+) takes precedence over PWD.",
          "Generate Queue Category: SENIOR/PWD (S1815) -> Prefix 'S' (PRIORITY — NUM ONLY)."
        ]
      },
      {
        station: "Station 2: Encoding (Web LIS)",
        patientX: 295,
        counterLabel: "ENCODING",
        patientBubble: "Ito po ang Senior ID ko at request ni Dr. Pe.",
        staffBubble: "I-scan natin ang Senior ID sa webcam at i-encode si Dr. Pe.",
        actionTitle: "Senior Webcam Trigger & Source",
        details: [
          "Registration: Patient is 73 (>=60), so Sr. Citizen ID* field appears -> encode 'SC#4434' -> click START WEB CAM.",
          "Customer Bills: Patient Type = WALK-IN | Source = DOCTORS REFERRAL (WI-SENIOR).",
          "Clinician's Name: PE, ANGELIQUE (LAST NAME, GIVEN NAME)."
        ]
      },
      {
        station: "Station 3: Cashiering (BNC)",
        patientX: 465,
        counterLabel: "CASHIER",
        patientBubble: "Magbabayad na po ako ng cash.",
        staffBubble: "Ito po ang Service Invoice at Order Slip. Proceed na po sa Blood Extraction.",
        actionTitle: "Single Test Cash Slips",
        details: [
          "Apply Senior discount, collect cash.",
          "Single lab test paid in cash -> issue Service Invoice + Order Slip (no Routing Slip needed)."
        ]
      },
      {
        station: "Station 4: Releasing (Walk-In)",
        patientX: 645,
        counterLabel: "RELEASING",
        patientBubble: "Kukunin ko na po ang FBS result ko.",
        staffBubble: "May 5 past FBS results po kayo — gusto niyo ba i-print ang Cumulative Report?",
        actionTitle: "Cumulative Report & Release",
        details: [
          "FBS is a single-page test -> Cumulative Report popup appears (shows up to 5 past results of same test).",
          "Insert in Window Envelope -> Claimed By -> Double-click to sign -> Remarks: COMPLETE (NAME, SC ID)."
        ]
      }
    ]
  },
  {
    id: 3,
    title: "3. Walk-In Doctor NOT Tagged in System (ECG + Ultrasound)",
    summary: "A 40-year-old patient brings a doctor's request for ECG and Upper Abdomen Ultrasound, but the doctor is NOT in Web LIS.",
    steps: [
      {
        station: "Station 1: Welcoming & Queuing",
        patientX: 115,
        counterLabel: "QUEUING",
        patientBubble: "Magpapa-ECG at Upper Abdomen UTZ po ako, may request ni Dr. Reyes.",
        staffBubble: "Wala pong food intake for at least 6 hrs para sa Upper Abdomen UTZ?",
        actionTitle: "Imaging Prep Check & Queue",
        details: [
          "Verify Upper Abdomen UTZ prep: No food intake for at least 6 hours (HBT + Spleen).",
          "Queue Category: REGULAR (R0344)."
        ]
      },
      {
        station: "Station 2: Encoding (Web LIS)",
        patientX: 295,
        counterLabel: "ENCODING",
        patientBubble: "Wala raw po sa system yung pangalan ng doctor ko.",
        staffBubble: "Okay lang po! Ilalagay natin sa Remarks yung pangalan ng doctor.",
        actionTitle: "Doctor Not Tagged Fallback",
        details: [
          "Because the referring doctor is NOT tagged in the system, select Patient Type = WALK-IN and Source = REFERRAL.",
          "Encode the doctor's full name in the Remarks field."
        ]
      },
      {
        station: "Station 3: Cashiering (BNC)",
        patientX: 465,
        counterLabel: "CASHIER",
        patientBubble: "Bayad na po ako.",
        staffBubble: "Ito po ang 2 Order Slips (extra copy for Imaging) at Routing Slip.",
        actionTitle: "Imaging Extra OS & Routing Slip",
        details: [
          "2 imaging procedures (ECG + UTZ) -> issue Service Invoice + Routing Slip + TWO copies of Order Slip (extra copy for Imaging!).",
          "Note: ECG & UTZ are physical results Walk-In must release."
        ]
      },
      {
        station: "Station 4: Releasing (Walk-In)",
        patientX: 645,
        counterLabel: "RELEASING",
        patientBubble: "Claim ko na po ang ECG at UTZ results.",
        staffBubble: "Ito po ang ECG at UTZ results niyo sa envelope.",
        actionTitle: "Envelope Rule for ECG + UTZ",
        details: [
          "ECG = Window Envelope; UTZ Photo Paper = 10x12 HPD Envelope (or Thermal = Window Env).",
          "Multiple results = 1 envelope only (put ECG inside the 10x12 HPD envelope if UTZ uses photo paper)."
        ]
      }
    ]
  },
  {
    id: 4,
    title: "4. Animal / Pet Specimen (Dog Blood Sample w/ Tagged Vet Request)",
    summary: "A veterinary clinic nurse brings a dog's blood sample (Hachiko, owned by Juan Dela Cruz) with a tagged vet request.",
    steps: [
      {
        station: "Station 1: Welcoming & Queuing",
        patientX: 115,
        counterLabel: "QUEUING",
        patientBubble: "Dala ko po ang blood sample ng aso (Hachiko) with vet request.",
        staffBubble: "Sige po, under Others (Specimen brought in) ang queue natin.",
        actionTitle: "Queue Category: OTHERS (V0982)",
        details: [
          "Specimen brought in goes to OTHERS (V0982) in the HPD Queuing System."
        ]
      },
      {
        station: "Station 2: Encoding (Web LIS)",
        patientX: 295,
        counterLabel: "ENCODING",
        patientBubble: "Ang owner po ay si Juan Dela Cruz.",
        staffBubble: "I-encode ko po as HACHIKO-DOG at (JUAN DELA CRUZ).",
        actionTitle: "Animal Name, Source & Test Code",
        details: [
          "Last Name: HACHIKO-DOG | First Name: (JUAN DELA CRUZ) in parentheses.",
          "Patient Type: WALK-IN | Source: DOCTORS REFERRAL (WI-ANIMAL) because vet is tagged.",
          "Topic 7: Animal blood/urine test codes end in 'A' (stool/sepsis end in 'C')."
        ]
      },
      {
        station: "Station 3: Cashiering (BNC)",
        patientX: 465,
        counterLabel: "CASHIER",
        patientBubble: "Cash payment po.",
        staffBubble: "Ito po ang Service Invoice at Order Slip.",
        actionTitle: "Payment & Specimen Labeling",
        details: [
          "Collect cash, issue Service Invoice & Order Slip. Endorse specimen with proper label."
        ]
      },
      {
        station: "Station 4: Releasing (Walk-In)",
        patientX: 645,
        counterLabel: "RELEASING",
        patientBubble: "Kukunin ko na po ang result ni Hachiko.",
        staffBubble: "Pakihiram po ng OR at Valid ID.",
        actionTitle: "Standard Releasing",
        details: [
          "Verify OR + ID, release result in Window Envelope, log Claimed By & Double-click to sign."
        ]
      }
    ]
  },
  {
    id: 5,
    title: "5. HMO Card FOR APPROVAL (Maxicare Card + Accredited Doctor's Request)",
    summary: "A 35-year-old patient has a doctor's request with diagnosis and wants to use her Maxicare card (no LOA yet).",
    steps: [
      {
        station: "Station 1: Welcoming & Queuing",
        patientX: 115,
        counterLabel: "QUEUING",
        patientBubble: "Gagamitin ko po ang Maxicare card ko, papa-approve pa lang.",
        staffBubble: "May Valid ID at accredited doctor's request with diagnosis po?",
        actionTitle: "Queue Category: HMO/INSURANCE (H0817)",
        details: [
          "Check 'For Approval' requirements: HMO Card + Valid ID + Test request from accredited doctor w/ diagnosis.",
          "Generate Queue: HMO/INSURANCE (H0817) -> Prefix 'H'."
        ]
      },
      {
        station: "Station 2: Encoding & HMO Approval",
        patientX: 295,
        counterLabel: "ENCODING",
        patientBubble: "Ito po ang Maxicare card at ID ko.",
        staffBubble: "Tatawagan/i-check natin sa Veridata/Hotline/BHA para sa Approval Code.",
        actionTitle: "Obtain Approval & Encode HMO",
        details: [
          "Compute test amount using MAXICARE as Source.",
          "Get Approval via Veridata/Medlink, Hotline, Provider Portal, or BHA. Write Approval Code & Agent Name on LOA; have patient sign.",
          "Web LIS: Patient Type = HMO/INSURANCE | Source = MAXICARE | HMO Card No. = MAXICARE: 1168-... / COMPANY | Accounting Ref Num = HMO Approval Code | Remarks = Company address, ID Presented."
        ]
      },
      {
        station: "Station 3: Cashiering (BNC)",
        patientX: 465,
        counterLabel: "CASHIER",
        patientBubble: "Approved na po ang LOA.",
        staffBubble: "Ito po ang Routing Slip (Charge transaction). Proceed na po sa extraction.",
        actionTitle: "Charge Transaction -> Routing Slip",
        details: [
          "ALL Charge (HMO/Insurance/Corporate) transactions ALWAYS get a Routing Slip regardless of test count.",
          "At BNC cut-off: tally LOA with signed LOA attachment."
        ]
      },
      {
        station: "Station 4: Releasing (HMO)",
        patientX: 645,
        counterLabel: "RELEASING",
        patientBubble: "Claim ko na po ang HMO result ko.",
        staffBubble: "Pakihiram po ng Routing Slip at 1 Valid ID.",
        actionTitle: "HMO Claiming Requirements",
        details: [
          "HMO Patient needs: Routing Slip + 1 Valid ID (if Rep: + Signed Auth Letter + Patient Valid ID).",
          "Release in Window Envelope & log in Patient Search."
        ]
      }
    ]
  },
  {
    id: 6,
    title: "6. Corporate PEME Exception (142905 Medgrocer – Accenture Early Visit)",
    summary: "An applicant under 142905 Medgrocer – Accenture PEME arrives on June 13 for a June 15 LOA appointment.",
    steps: [
      {
        station: "Station 1: Welcoming & Queuing",
        patientX: 115,
        counterLabel: "QUEUING",
        patientBubble: "Magpapa-PEME po ako under Accenture (Medgrocer).",
        staffBubble: "Verify ko lang po kung papasok pa lang or nagwowork na sa company?",
        actionTitle: "Corporate Screening Questions",
        details: [
          "Ask: 'Verify ko lang po kung anong company?' + 'Papasok pa lang or nagwowork na?' -> PEME.",
          "Queue Category: CORPORATE (C0097) -> Prefix 'C'."
        ]
      },
      {
        station: "Station 2: Encoding — JOVIEW & LOA Dashboard",
        patientX: 295,
        counterLabel: "ENCODING",
        patientBubble: "June 15 pa po ang schedule ko pero nandito na ako today (June 13).",
        staffBubble: "Naku, under 142905 Medgrocer–Accenture PEME, hindi po allowed ang early visit.",
        actionTitle: "STOP! 142905 Early-Visit Exception",
        details: [
          "Check Sales Portal (http://io.hpdlab.com:91/JO/JOVIEW) -> 142905 Medgrocer-Accenture PEME.",
          "LOA Dashboard Rule: Normally Status 'NEW' accommodates early/past visits, EXCEPT 142905 Medgrocer – Accenture PEME: DO NOT accommodate early visits!",
          "Politely advise patient to return on their scheduled appointment date (June 15)."
        ]
      },
      {
        station: "Station 3: Cashiering (If On-Schedule)",
        patientX: 465,
        counterLabel: "CASHIER",
        patientBubble: "(On June 15) Bumalik na po ako sa tamang schedule ko!",
        staffBubble: "Welcome back! Ito po ang Routing Slip niyo under MEDGROCER-ACCENTURE (PEME).",
        actionTitle: "Corporate Charge -> Routing Slip",
        details: [
          "Encode Patient Type = CORPORATE | Source = MEDGROCER-ACCENTURE (PEME).",
          "Issue Routing Slip."
        ]
      },
      {
        station: "Station 5: Corporate Releasing",
        patientX: 645,
        counterLabel: "RELEASING",
        patientBubble: "HR na lang po ba makakakuha ng PEME result?",
        staffBubble: "Opo, PEME results are HR-only at i-didispatch sa cut-off.",
        actionTitle: "Patient Search Cut-Off & Dispatch",
        details: [
          "Monitor in Patient Search (1st cut-off 6AM–10AM; 2nd cut-off 10:01AM+).",
          "Update status (COMPLETE / PARTIAL RELEASE / PENDING) and dispatch per JOVIEW instructions."
        ]
      }
    ]
  },
  {
    id: 7,
    title: "7. STAT Request (Non-Running Day +100% vs Running Day +50%)",
    summary: "A walk-in patient needs an urgent STAT test today, and it happens to be a Non-Running Day test.",
    steps: [
      {
        station: "Station 1: Welcoming & Queuing",
        patientX: 115,
        counterLabel: "QUEUING",
        patientBubble: "Kailangan ko po ng rush (STAT) result today!",
        staffBubble: "Anong pong test? Para saan gagamitin? Anong oras po kailangan ang result?",
        actionTitle: "Ask 3 STAT Questions & Check Lab Test Info",
        details: [
          "Ask the 3 STAT questions.",
          "Check Web LIS -> Reference -> Lab Test Info: Daily Running vs Non-Running Day & Cut-off.",
          "TAT: Routine = 4 hrs | STAT = 1.5 hrs after messenger arrival."
        ]
      },
      {
        station: "Station 2: Encoding (Approval & STAT Source)",
        patientX: 295,
        counterLabel: "ENCODING",
        patientBubble: "Non-Running Day test pala ito today.",
        staffBubble: "Need muna po ng approval ng Laboratory Managers (+100% STAT fee).",
        actionTitle: "Lab Manager Approval & STAT Source",
        details: [
          "Non-Running Day STAT MUST be approved by Laboratory Managers before offering (+100% added automatically; Running Day = +50% with no Lab Mgr approval if within cut-off).",
          "Source: STAT NON-RUNNING DAY (WI) (or STAT RUNNING DAY for running day).",
          "If Imaging STAT: verify AVAILABLE & WILLING DOCTOR in Imaging section first."
        ]
      },
      {
        station: "Station 3: Cashiering & STAT Marking",
        patientX: 465,
        counterLabel: "CASHIER",
        patientBubble: "Nagbayad na po ako.",
        staffBubble: "Minarkahan ko na ng RED INK 'STAT' ang Order Slip at BLACK marker sa container.",
        actionTitle: "Red Ink on OS + Black Marker on Container",
        details: [
          "Mark STAT on Order Slip using RED INK or designated marker.",
          "On sterile/clean container, use BLACK marker to write: Test Name, Date, TC (Time of Collection), Patient Name.",
          "Deliver specimen BEFORE cut-off time."
        ]
      },
      {
        station: "Station 4: Releasing (STAT)",
        patientX: 645,
        counterLabel: "RELEASING",
        patientBubble: "Pwede ko na po ma-claim after 1.5 hours?",
        staffBubble: "Opo, via Pick-up, Online Result, o Email (with Waiver).",
        actionTitle: "STAT Releasing Channels",
        details: [
          "STAT releasing options: Pick-up, Online Result, or Email (No Waiver, No Email Policy if Walk-In)."
        ]
      }
    ]
  },
  {
    id: 8,
    title: "8. Additional Test After Extraction (Coombs Test after CBC PLT)",
    summary: "A patient already had blood drawn for CBC PLT (EDTASI) and comes back requesting Coombs Test (EDTASI + REDSI).",
    steps: [
      {
        station: "Station 1: Return to Counter",
        patientX: 115,
        counterLabel: "QUEUING",
        patientBubble: "Gusto ko pong magpa-add ng Coombs Test sa CBC PLT ko kanina.",
        staffBubble: "Check natin kung same tube/supply o kailangan ng another extraction.",
        actionTitle: "Check Sample Dependency",
        details: [
          "Check if sample is DEPENDENT on the 1st transaction.",
          "Scenario 4: CBC PLT uses EDTASI, Coombs Test uses EDTASI + REDSI (different tube/supply -> REDSI needed!)."
        ]
      },
      {
        station: "Station 2: Encoding Additional Transaction",
        patientX: 295,
        counterLabel: "ENCODING",
        patientBubble: "I-eencode po ba ito as bagong transaction?",
        staffBubble: "Opo, ilalagay natin ang 'ADDL TO lab no. ___' sa Clinical Info.",
        actionTitle: "Clinical Info + Red Ballpen Rule",
        details: [
          "Encode Coombs Test in a separate transaction.",
          "In Clinical Info field, encode: 'ADDL TO lab no. [1st Lab No.]'.",
          "Write the additional lab no. near (above/beside) the original lab no. on the PRS or DRS Request using a RED BALLPEN! (Scenario 3 uses 'ADDL' stamp on 1 OS copy)."
        ]
      },
      {
        station: "Station 3: Cashiering (BNC)",
        patientX: 465,
        counterLabel: "CASHIER",
        patientBubble: "Magbabayad na po ako para sa additional test.",
        staffBubble: "Ito po ang bagong Service Invoice at Order Slip.",
        actionTitle: "Collect Additional Payment",
        details: [
          "Issue Service Invoice & Order Slip for the additional transaction. Patient proceeds to Phlebo for REDSI extraction."
        ]
      },
      {
        station: "Station 4: Releasing",
        patientX: 645,
        counterLabel: "RELEASING",
        patientBubble: "Isasama na po ba sa isang envelope ang results?",
        staffBubble: "Opo, multiple results go into 1 Window Envelope.",
        actionTitle: "Combined Release",
        details: [
          "Place both CBC PLT and Coombs Test results in 1 Window Envelope upon claiming."
        ]
      }
    ]
  },
  {
    id: 9,
    title: "9. Releasing Confidential Results (HIV & Drug Test) to Authorized Rep",
    summary: "An authorized representative claims a patient's CBC, HIV 1 & 2, and Drug Test results.",
    steps: [
      {
        station: "Station 4 (Step 1): Screening Rep Documents",
        patientX: 220,
        counterLabel: "RELEASING",
        patientBubble: "Kukunin ko po ang CBC, HIV, at Drug Test results ng kapatid ko.",
        staffBubble: "May Authorization Letter, Valid ID ng patient, Valid ID niyo, at OR/OS po?",
        actionTitle: "Authorized Rep 4-Document Check",
        details: [
          "Required: (1) OR & OS, (2) Signed Authorization Letter, (3) Patient's Valid ID, (4) Rep's Valid ID.",
          "Exact Matrix (Day 3 Page 3): All 4 = YES. Missing 1 doc (3 of 4) = YES (if missing Auth Letter, call patient's contact number to confirm claimant; always remind to bring complete docs next time). Missing 2 or more = NO!"
        ]
      },
      {
        station: "Station 4 (Step 2): Confidentiality & Sealing",
        patientX: 420,
        counterLabel: "RELEASING",
        patientBubble: "Isang envelope lang po ba lahat?",
        staffBubble: "Hiwalay po ang HIV at Drug Test sa sariling window envelope with tape & initials.",
        actionTitle: "Strict HIV & Drug Test Sealing Rule",
        details: [
          "HIV 1 & 2 (with FFC Result) is a physical result Walk-In must release.",
          "For HIV and Drug Test: MUST always have its own separate window envelope!",
          "Seal the flap with SCOTCH TAPE and affix your INITIALS across the sealed edges using a MARKER."
        ]
      },
      {
        station: "Station 4 (Step 3): Pointing Out Name & Sign-Out",
        patientX: 620,
        counterLabel: "RELEASING",
        patientBubble: "Pirmahan ko na po.",
        staffBubble: "Verify lang po ang pangalan ng patient sa bawat page. Salamat po!",
        actionTitle: "Claimed By, Signature & Remarks",
        details: [
          "Because claimant is not the patient, point out the patient's name on each page without compromising confidentiality.",
          "Patient Search: Claimed By = REP NAME-RELATION -> Double-click to sign -> Remarks: COMPLETE."
        ]
      }
    ]
  },
  {
    id: 10,
    title: "10. Corporate & Insurance Dispatch + Transmittal (HPD1.com)",
    summary: "End-of-shift Corporate/Insurance releasing: REFLEX check (S-P-A-G-F-E-B), 24-hr FME#, Emailing, and HPD1.com Transmittal.",
    steps: [
      {
        station: "Station 5 (Step 1): Cut-Off & Reflex Check",
        patientX: 160,
        counterLabel: "CORP REL",
        patientBubble: "Cut-off na! Check natin ang 1st (6–10AM) at 2nd (10:01AM+) lists.",
        staffBubble: "Check natin kung may S-P-A-G-F-E-B Insurance Reflex o FME#!",
        actionTitle: "Patient Search & Insurance Rules",
        details: [
          "S-P-A-G-F-E-B Insurance companies require REFLEX tests (Sunlife, Phil. AXA, Allianz PNB, Generali, FWD, East West Ageas TROO, BDO Life).",
          "FME# (Full Medical Exam): Scan & email within 24 hours, zero omission, complete YES details, physician countersign on every error."
        ]
      },
      {
        station: "Station 5 (Step 2): Soft Copy Email (Outlook)",
        patientX: 390,
        counterLabel: "EMAIL",
        patientBubble: "I-send na natin ang soft copy sa HR / Insurance.",
        staffBubble: "Subject: LAB AND/OR IMAGING RESULT OF DELA CRUZ, JUAN (COMPLETE).",
        actionTitle: "Outlook/Thunderbird & Waiver Rule",
        details: [
          "For Walk-In/Home Service insisting on email: No Waiver, No Email Policy!",
          "Check JOVIEW for email recipients & zip password (e.g. PRU030624).",
          "Document in Patient Search: e.g. 'SENT 2/5/2026 Class B' or 'SENT 2/5/2026 Pending: TF U/A'."
        ]
      },
      {
        station: "Station 5 (Step 3): Transmittal (HPD1.com)",
        patientX: 620,
        counterLabel: "HPD1.COM",
        patientBubble: "Ready na ang hard copies + 2 transmittal slips para sa messenger!",
        staffBubble: "I-tag natin as Picked-Up pagkuha ng messenger.",
        actionTitle: "HPD1.com Transmittal Tagging",
        details: [
          "Login to HPD1.com -> Transmittal Tab -> Create New Transmittal -> attach slip to envelope.",
          "Branches scan 'Picked Up' when messenger gets the item; Main Branch tags 'Delivered' only upon messenger return."
        ]
      }
    ]
  }
];
