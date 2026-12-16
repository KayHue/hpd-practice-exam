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
