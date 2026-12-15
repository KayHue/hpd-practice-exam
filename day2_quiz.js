const DAY2_QUIZ_QUESTIONS = [
  // --- TOPIC 9: STAT REQUESTS (1–25) ---
  {
    id: 1,
    prompt: "In HPD operations, what does 'STAT' mean?",
    options: [
      "Urgent / immediate (rush specimen given priority in processing)",
      "Standard / routine 24-hour processing",
      "Send-out test to another country",
      "Self-paid corporate annual physical exam"
    ],
    answer: "Urgent / immediate (rush specimen given priority in processing)",
    explanation: "Per Topic 9: Stat specimens are considered a RUSH and are given PRIORITY in processing (STAT = urgent/immediate)."
  },
  {
    id: 2,
    prompt: "What are the three questions a Customer Care Specialist must ask first for a STAT request?",
    options: [
      "'Anong pong test ang gagawin?', 'Para saan po ito gagamitin?', and 'Anong oras po kailangan ang result?'",
      "'May HMO card po ba?', 'Saan po kayo nakatira?', and 'May senior ID po ba?'",
      "'Anong company po kayo?', 'PEME or APE?', and 'Cash or Charge?'",
      "'May aso po ba kayo?', 'Ilang taon na?', and 'May resibo ba?'"
    ],
    answer: "'Anong pong test ang gagawin?', 'Para saan po ito gagamitin?', and 'Anong oras po kailangan ang result?'",
    explanation: "Topic 9 Step 1 lists those exact 3 questions for both Lab and Imaging STAT requests."
  },
  {
    id: 3,
    prompt: "Where in Web LIS do you check a test's Running Day, Cut-off, and TAT Releasing for a STAT request?",
    options: [
      "LAB TEST INFO system (Web LIS – Reference – Lab Test Info)",
      "BNC Cashier window (F1)",
      "Sales Portal (JOVIEW)",
      "Delete Logs"
    ],
    answer: "LAB TEST INFO system (Web LIS – Reference – Lab Test Info)",
    explanation: "Topic 9 Step 2: Check Test Running Day (Daily / Non-Running Day / Cut-Off) and TAT Releasing in the LAB TEST INFO system."
  },
  {
    id: 4,
    prompt: "What is the standard Turnaround Time (TAT) for ROUTINE vs STAT laboratory processing after messenger specimen arrival?",
    options: [
      "Routine: 4 hours | STAT: 1.5 hours",
      "Routine: 24 hours | STAT: 6 hours",
      "Routine: 1.5 hours | STAT: 30 minutes",
      "Routine: 8 hours | STAT: 4 hours"
    ],
    answer: "Routine: 4 hours | STAT: 1.5 hours",
    explanation: "Per Page 1 of 6: Routine = 4 hours after receipt of specimen arrival of messenger; STAT = 1.5 hours."
  },
  {
    id: 5,
    prompt: "When a STAT request is for a NON-RUNNING DAY test, whose approval is ALWAYS required before offering the service?",
    options: [
      "Laboratory Managers",
      "Sales Helpdesk",
      "IT Helpdesk",
      "Company HR"
    ],
    answer: "Laboratory Managers",
    explanation: "Per Topic 9 Condition 3: NON-RUNNING DAY tests must always be APPROVED by the Laboratory Managers before the service is offered to patients."
  },
  {
    id: 6,
    prompt: "If a STAT test is part of DAILY RUNNING and the required result release time can be met, do you need Laboratory Manager approval?",
    options: [
      "No, there is no need to ask for Laboratory Manager approval",
      "Yes, always get written approval from the CEO",
      "Yes, call the HMO hotline first",
      "Only if the patient is a Senior Citizen"
    ],
    answer: "No, there is no need to ask for Laboratory Manager approval",
    explanation: "Per Topic 9: If the test is part of DAILY RUNNING and the required result release time can be met, there is NO NEED to ask for Laboratory Manager approval."
  },
  {
    id: 7,
    prompt: "What percentage is automatically added to the list price for a STAT request on a RUNNING DAY?",
    options: [
      "50% of the test amount",
      "100% of the test amount",
      "30% of the test amount",
      "10% of the test amount"
    ],
    answer: "50% of the test amount",
    explanation: "For STAT request on RUNNING DAY, 50% of the test amount is automatically added to the list price."
  },
  {
    id: 8,
    prompt: "What percentage is automatically added to the list price for a STAT request on a NON-RUNNING DAY?",
    options: [
      "100% of the test amount",
      "30% of the test amount",
      "20% of the test amount",
      "5% of the test amount"
    ],
    answer: "100% of the test amount",
    explanation: "For STAT request on NON-RUNNING DAY, 100% of the test amount is automatically added to the list price."
  },
  {
    id: 9,
    prompt: "Which Source code is used for a Senior Citizen requesting a STAT test on a RUNNING DAY?",
    options: [
      "STAT RUNNING DAY (SENIOR)",
      "STAT NON-RUNNING DAY (WI-SENIOR)",
      "DOCTORS REFERRAL (WI-SENIOR)",
      "REFERRAL (SENIOR)"
    ],
    answer: "STAT RUNNING DAY (SENIOR)",
    explanation: "Screenshot on Page 1 of 6 shows: STAT RUNNING DAY, STAT RUNNING DAY (MEMBER), STAT RUNNING DAY (PWD), STAT RUNNING DAY (SENIOR)."
  },
  {
    id: 10,
    prompt: "Which Source code is used for a PWD patient requesting a STAT test on a NON-RUNNING DAY?",
    options: [
      "STAT NON-RUNNING DAY (WI-PWD)",
      "STAT RUNNING DAY (PWD)",
      "DOCTORS REFERRAL (PWD)",
      "STAT NON-RUNNING DAY (PWD)"
    ],
    answer: "STAT NON-RUNNING DAY (WI-PWD)",
    explanation: "Screenshot on Page 1 of 6 shows: STAT NON-RUNNING DAY (WI), STAT NON-RUNNING DAY (WI-PWD), STAT NON-RUNNING DAY (WI-SENIOR)."
  },
  {
    id: 11,
    prompt: "How should you mark a STAT order on the Order Slip so the laboratory can easily identify it?",
    options: [
      "Mark STAT using a RED INK or designated marker on the Order Slip",
      "Highlight it in yellow only",
      "Write 'ROUTINE' in pencil",
      "Fold the Order Slip in half"
    ],
    answer: "Mark STAT using a RED INK or designated marker on the Order Slip",
    explanation: "Per Topic 9 item 2a: Mark STAT order using a RED INK or designated MARKER on the Order Slip."
  },
  {
    id: 12,
    prompt: "What must be written with a BLACK marker on clean leak-proof / sterile containers for STAT samples?",
    options: [
      "Test name, Date, TC (time of collection), and Patient name",
      "OR Number and HMO Approval Code only",
      "Doctor's address and telephone number",
      "Queue number and counter number only"
    ],
    answer: "Test name, Date, TC (time of collection), and Patient name",
    explanation: "Per Topic 9 item 2b: Use a BLACK marker to write test name, Date, TC (time of collection), and patient name."
  },
  {
    id: 13,
    prompt: "Before accepting an IMAGING STAT request, what condition must be verified with the imaging section?",
    options: [
      "If there is an AVAILABLE DOCTOR (and willing) to read the result",
      "If the Laboratory Manager approves a 100% surcharge",
      "If the patient has a Weebag",
      "If the patient is endorsed via Sales Portal"
    ],
    answer: "If there is an AVAILABLE DOCTOR (and willing) to read the result",
    explanation: "Per Topic 9 (Imaging STAT): Before accepting, verify with the imaging section if there is an AVAILABLE DOCTOR (and willing) to read the result."
  },
  {
    id: 14,
    prompt: "In the Web LIS item finder for STAT Fees, what is the code for 'StatFee ECG' and 'StatFee UTZ'?",
    options: [
      "STECG8 and STUTZ8",
      "SRCM7X and STCXR8",
      "ST2DE8 and STTRM8",
      "ECGST and UTZST"
    ],
    answer: "STECG8 and STUTZ8",
    explanation: "From the STATFEE screenshot: StatFee ECG = STECG8, StatFee UTZ = STUTZ8, StatFee X-Ray = STCXR8, StatFee 2DEcho = ST2DE8."
  },
  {
    id: 15,
    prompt: "In the STATFEE screenshot, what is the code for 'StatFee (Chemistry) 7X' and 'StatFee X-Ray'?",
    options: [
      "SRCM7X and STCXR8",
      "STECG8 and STTRM8",
      "STSE08 and ST2DE8",
      "CHEM7X and XRAY8"
    ],
    answer: "SRCM7X and STCXR8",
    explanation: "StatFee (Chemistry) 7X = SRCM7X; StatFee X-Ray = STCXR8."
  },
  {
    id: 16,
    prompt: "When must STAT specimens be delivered to the laboratory?",
    options: [
      "BEFORE the designated cut-off time",
      "Anytime after 9:00 PM",
      "Only the next morning",
      "Only after sales cut-off"
    ],
    answer: "BEFORE the designated cut-off time",
    explanation: "Topic 9 Condition 3: Ensure all specimens are delivered to the laboratory BEFORE the designated cut-off time."
  },
  {
    id: 17,
    prompt: "What are the releasing options for STAT laboratory and imaging results?",
    options: [
      "Pick-up, Online Result, and Email",
      "Courier only (no online)",
      "Fax only",
      "Via Sales Helpdesk only"
    ],
    answer: "Pick-up, Online Result, and Email",
    explanation: "Bottom right of Page 1 of 6: Releasing of Stat Request for Lab and Imaging Tests = Pick-up, Online Result, Email."
  },
  {
    id: 18,
    prompt: "If a STAT patient has NO blood test (e.g., urine/stool only), what do you prepare on the container?",
    options: [
      "Date and Time of collection (TC), test name, and patient's name",
      "Send directly to Phlebo for blood draw",
      "Leave the container blank",
      "Attach a Cash Voucher"
    ],
    answer: "Date and Time of collection (TC), test name, and patient's name",
    explanation: "Handwritten note on Page 1: If no blood test -> prepare Date and Time collection, Px name; if they have blood test -> Phlebo."
  },
  {
    id: 19,
    prompt: "What does 'CUT-OFF' mean in the Lab Test Info system?",
    options: [
      "The latest time to receive the sample to run (e.g., Mon–Sat, 6PM)",
      "The time the cashier closes the drawer",
      "The maximum discount percentage for Senior Citizens",
      "The expiration date of a Referral Form"
    ],
    answer: "The latest time to receive the sample to run (e.g., Mon–Sat, 6PM)",
    explanation: "Topic 9 defines CUT-OFF as the latest time to receive the sample to run."
  },
  {
    id: 20,
    prompt: "A regular walk-in patient requests a STAT test whose list price is ₱1,000 on a RUNNING DAY. How much is added automatically?",
    options: [
      "₱500 (50% added, total ₱1,500)",
      "₱1,000 (100% added, total ₱2,000)",
      "₱300 (30% added, total ₱1,300)",
      "₱0 (free of charge)"
    ],
    answer: "₱500 (50% added, total ₱1,500)",
    explanation: "STAT on a Running Day automatically adds 50% of the test amount (50% of ₱1,000 = ₱500)."
  },
  {
    id: 21,
    prompt: "A regular walk-in patient requests a STAT test whose list price is ₱1,000 on a NON-RUNNING DAY (after Lab Manager approval). How much is added?",
    options: [
      "₱1,000 (100% added, total ₱2,000)",
      "₱300 (30% added, total ₱1,300)",
      "₱200 (20% added, total ₱1,200)",
      "₱0 (free of charge)"
    ],
    answer: "₱1,000 (100% added, total ₱2,000)",
    explanation: "STAT on a Non-Running Day automatically adds 100% of the test amount (100% of ₱1,000 = ₱1,000)."
  },
  {
    id: 22,
    prompt: "Which StatFee code is used for Treadmill Stress Test?",
    options: [
      "STTRM8",
      "STSE08",
      "ST2DE8",
      "STECG8"
    ],
    answer: "STTRM8",
    explanation: "Screenshot shows: StatFee Treadmill = STTRM8; StatFee Stress Echo = STSE08."
  },
  {
    id: 23,
    prompt: "Which StatFee code is used for 2D-Echo?",
    options: [
      "ST2DE8",
      "STECG8",
      "STUTZ8",
      "SRCM7X"
    ],
    answer: "ST2DE8",
    explanation: "Screenshot shows: StatFee 2DEcho = ST2DE8."
  },
  {
    id: 24,
    prompt: "What does 'Non-Running Day' mean in Lab Test Info?",
    options: [
      "Tests processed according to a specific schedule (e.g., Mon & Fri or Mon to Fri) rather than daily",
      "Tests that are permanently discontinued",
      "Tests that only run on Sundays",
      "Tests that do not require any specimen"
    ],
    answer: "Tests processed according to a specific schedule (e.g., Mon & Fri or Mon to Fri) rather than daily",
    explanation: "Topic 9: Non-Running Day = tests processed according to a schedule (e.g., Mon & Fri or Mon to Fri)."
  },
  {
    id: 25,
    prompt: "Which Source code is used for a Walk-In Regular patient requesting a STAT test on a NON-RUNNING DAY?",
    options: [
      "STAT NON-RUNNING DAY (WI)",
      "STAT RUNNING DAY",
      "STAT RUNNING DAY (MEMBER)",
      "STAT NON-RUNNING DAY (WI-SENIOR)"
    ],
    answer: "STAT NON-RUNNING DAY (WI)",
    explanation: "Walk-in regular on Non-Running Day uses STAT NON-RUNNING DAY (WI)."
  },

  // --- TOPIC 10: PROCESSING ADDITIONAL TESTS & DELETION (26–50) ---
  {
    id: 26,
    prompt: "When does an 'Additional Request' occur in HPD?",
    options: [
      "When a patient desires an additional test after their transaction has already been encoded or after extraction has been done",
      "When a patient asks for a price list before registering",
      "When a patient cancels all tests before payment",
      "When a corporate client sends an email endorsement"
    ],
    answer: "When a patient desires an additional test after their transaction has already been encoded or after extraction has been done",
    explanation: "Topic 10: An additional request occurs when a patient desires an additional test after transaction encoding or after extraction."
  },
  {
    id: 27,
    prompt: "Which of the following is a valid source of an additional test request BEFORE extraction?",
    options: [
      "Patient request, missed-out test noticed by CCS, or missed-out test noticed by Phlebotomist",
      "Only when the Sales Helpdesk calls",
      "Only after the patient leaves the branch",
      "Only for animal specimens"
    ],
    answer: "Patient request, missed-out test noticed by CCS, or missed-out test noticed by Phlebotomist",
    explanation: "Topic 10 lists all 3 under BEFORE EXTRACTION: 1. Patient Request, 2. Missed out test noticed by CCS, 3. Missed out test noticed by Phlebotomist."
  },
  {
    id: 28,
    prompt: "AFTER extraction, where might the patient's sample be located when an additional test is requested?",
    options: [
      "Still in the Phlebo section OR already in the Laboratory system",
      "At the patient's house",
      "In the Cashier's mesh bag",
      "At the Sales Portal"
    ],
    answer: "Still in the Phlebo section OR already in the Laboratory system",
    explanation: "Topic 10 AFTER EXTRACTION: 1. Sample is still in Phlebo section, 2. Sample is already in the Laboratory system."
  },
  {
    id: 29,
    prompt: "What does it mean if an additional test's sample is 'DEPENDENT' on the original transaction's sample?",
    options: [
      "The sample from the first transaction will be used to process the second/additional transaction",
      "The patient must undergo a brand new blood extraction",
      "The additional test cannot be performed at HPD",
      "The patient must pay with an HMO card"
    ],
    answer: "The sample from the first transaction will be used to process the second/additional transaction",
    explanation: "Topic 10 Condition 1: If sample is DEPENDENT, the sample from the 1st transaction is used to process the 2nd/additional transaction."
  },
  {
    id: 30,
    prompt: "If the second (additional) transaction's sample is NOT DEPENDENT on the original sample, what must the CCS explain to the patient?",
    options: [
      "That another extraction will be required to obtain the sample",
      "That no sample is needed at all",
      "That the test is automatically free of charge",
      "That they must wait 7 days"
    ],
    answer: "That another extraction will be required to obtain the sample",
    explanation: "Topic 10 Condition 2: If NOT DEPENDENT, CCS must explain to the patient that another extraction will be required."
  },
  {
    id: 31,
    prompt: "Scenario 1: 1st transaction is FBS (CHEM, GOLD, SERUM) and additional test is LIPID (CHEM, GOLD, SERUM). Is another tube needed?",
    options: [
      "No, same lab section, same tube/supply (GOLD), same specimen (SERUM) — no need for another tube",
      "Yes, a Lavender EDTA tube is required",
      "Yes, a Red tube is required",
      "No, because Lipid Profile uses urine"
    ],
    answer: "No, same lab section, same tube/supply (GOLD), same specimen (SERUM) — no need for another tube",
    explanation: "Scenario 1: FBS + Lipid = same section (CHEM), same tube (GOLD), same specimen (SERUM) -> no need for another tube."
  },
  {
    id: 32,
    prompt: "Scenario 2: 1st transaction is CREA (CHEM, GOLD, SERUM) and additional test is TSH (IMMUNO, GOLD, SERUM). Why can it still use 1 sample?",
    options: [
      "Same tube/supply (GOLD) and same specimen (SERUM), just shared across different lab sections (CHEM & IMMUNO)",
      "TSH uses whole blood in an EDTA tube",
      "CREA is an imaging test",
      "TSH does not require serum"
    ],
    answer: "Same tube/supply (GOLD) and same specimen (SERUM), just shared across different lab sections (CHEM & IMMUNO)",
    explanation: "Scenario 2: Different lab section (CHEM vs IMMUNO), but same tube (GOLD) and same specimen (SERUM) -> sharing of sample."
  },
  {
    id: 33,
    prompt: "Scenario 3: 1st transaction is PKG 1, CBC PLT (GOLD, EDTA) and additional tests are CEA, HBA1C (GOLD, EDTA). What do you do after encoding?",
    options: [
      "Print 1 OS copy, stamp with ADDL, and encode 'ADDL TO lab no. ___' in the Clinical Info field",
      "Write the lab number with a green highlighter on the Service Invoice",
      "Delete the first transaction and re-encode both together",
      "Nothing, the system links them automatically without remarks"
    ],
    answer: "Print 1 OS copy, stamp with ADDL, and encode 'ADDL TO lab no. ___' in the Clinical Info field",
    explanation: "Scenario 3: Print 1 OS copy and stamp with ADDL; encode in a separate transaction with 'ADDL TO lab no. ____' in Clinical Info."
  },
  {
    id: 34,
    prompt: "Scenario 4: 1st transaction is CBC PLT (HEMA, EDTASI, Whole Blood) and additional test is COOMBS TEST (HEMA, EDTASI + REDSI, Whole Blood). What is required after encoding?",
    options: [
      "Write the additional lab no. near (above/beside) the original lab no. on the PRS/DRS Req using a RED ballpen, and encode 'ADDL TO lab no. ___' in Clinical Info",
      "Stamp the Service Invoice with 'VOID'",
      "Use a BLACK marker on the Order Slip",
      "Email IT Helpdesk to merge the two transactions"
    ],
    answer: "Write the additional lab no. near (above/beside) the original lab no. on the PRS/DRS Req using a RED ballpen, and encode 'ADDL TO lab no. ___' in Clinical Info",
    explanation: "Scenario 4 (different tube/supply): Write additional lab no. near original lab no. on PRS/DRS Req using RED ballpen + 'ADDL TO lab no. ___' in Clinical Info."
  },
  {
    id: 35,
    prompt: "In which Web LIS field must you encode 'ADDL TO lab no. _______' for an additional test?",
    options: [
      "Clinical Info field",
      "Last Name field",
      "OR Number field",
      "Telephone No. field"
    ],
    answer: "Clinical Info field",
    explanation: "Per Scenarios 3 & 4 and handwritten notes: Indicate the lab no. of the first transaction in the Clinical Info field using 'ADDL TO lab no. ____'."
  },
  {
    id: 36,
    prompt: "What color ballpen is used to write the additional lab number on the PRS or DRS Request in Scenario 4?",
    options: [
      "Red ballpen",
      "Blue ballpen",
      "Black ballpen",
      "Pencil"
    ],
    answer: "Red ballpen",
    explanation: "Scenario 4 & handwritten note: 'Red is the additional test in Patient Registration Slip' -> using red ballpen."
  },
  {
    id: 37,
    prompt: "Which of the following is a valid reason for DELETION OF TRANSACTION?",
    options: [
      "Patient request, wrong account PID, wrong source (e.g., PWD), wrong test code/package, wrong doctor, or wrong test supply",
      "Wrong payment mode (when you can just use CPM)",
      "Patient is 5 minutes late",
      "Sales cut-off has already been posted"
    ],
    answer: "Patient request, wrong account PID, wrong source (e.g., PWD), wrong test code/package, wrong doctor, or wrong test supply",
    explanation: "Handwritten note on Page 2 & Page 5: Deletion is for patient request, wrong PID, wrong source, wrong test code/package, wrong doctor, wrong supply (NOT wrong payment mode, which uses CPM)."
  },
  {
    id: 38,
    prompt: "After deleting a transaction in Web LIS, whose approval must you ask?",
    options: [
      "Supervisor's approval",
      "IT Helpdesk's approval",
      "HMO Agent's approval",
      "Patient's employer HR"
    ],
    answer: "Supervisor's approval",
    explanation: "Handwritten note on Page 2: 'after deleting ask for approval to sup'."
  },
  {
    id: 39,
    prompt: "If a patient wants to add an additional test BEFORE blood extraction, what should the CCS confirm first?",
    options: [
      "Confirm if the patient needs blood extraction (if yes, encode new supply)",
      "Confirm if the patient has an IT Helpdesk ticket",
      "Confirm if the patient has a Cash Voucher",
      "Confirm if the patient is a Clinical Trial subject"
    ],
    answer: "Confirm if the patient needs blood extraction (if yes, encode new supply)",
    explanation: "Handwritten note under BEFORE EXTRACTION: 'confirm if patient need blood extraction; if yes, encode new supply'."
  },
  {
    id: 40,
    prompt: "In Scenario 4 (CBC PLT + Coombs Test), why is the tube/supply marked 'DIFFERENT'?",
    options: [
      "CBC PLT uses EDTASI, while Coombs Test uses EDTASI and REDSI",
      "CBC PLT uses urine, while Coombs Test uses stool",
      "CBC PLT is Chemistry, while Coombs Test is Imaging",
      "Coombs Test does not use whole blood"
    ],
    answer: "CBC PLT uses EDTASI, while Coombs Test uses EDTASI and REDSI",
    explanation: "Scenario 4 table: 1st Trxn Tube Supply = EDTASI; Add'l Test Tube Supply = EDTASI, REDSI -> Remarks: DIFFERENT."
  },
  {
    id: 41,
    prompt: "What does the 'ADDL' stamp on the printed Order Slip copy indicate?",
    options: [
      "That the transaction is an additional test linked to an earlier lab number",
      "That the transaction is a STAT non-running day test",
      "That the transaction is a Refund",
      "That the patient is a VIP"
    ],
    answer: "That the transaction is an additional test linked to an earlier lab number",
    explanation: "Sample OS image on Page 2 shows 'ADDL TO 1811166486' and the red 'ADD'L' stamp."
  },
  {
    id: 42,
    prompt: "In Scenario 1 (FBS + Lipid Profile), what is the specimen type for both tests?",
    options: [
      "SERUM",
      "WHOLE BLOOD",
      "URINE",
      "STOOL"
    ],
    answer: "SERUM",
    explanation: "Scenario 1 table: Both FBS and Lipid Profile use CHEM, GOLD tube, and SERUM."
  },
  {
    id: 43,
    prompt: "In Scenario 3 (PKG 1, CBC PLT + CEA, HBA1C), why is 'Lab Section' marked DIFFERENT while 'Tube Supply' is SAME?",
    options: [
      "PKG 1 is CHEM/HEMA and CEA is IMMUNO, yet both use GOLD and EDTA tubes",
      "Both are in Bacteriology",
      "Both are Imaging procedures",
      "CEA uses a Weebag"
    ],
    answer: "PKG 1 is CHEM/HEMA and CEA is IMMUNO, yet both use GOLD and EDTA tubes",
    explanation: "Scenario 3 table: Lab Section = CHEM, HEMA vs IMMUNO, HEMA (DIFFERENT); Tube Supply = GOLD, EDTA (SAME)."
  },
  {
    id: 44,
    prompt: "If you encoded the WRONG payment mode (e.g., Cash instead of Credit Card) on a transaction, should you delete the transaction?",
    options: [
      "No — use Change Payment Mode (CPM) in BNC instead of deleting",
      "Yes — always delete and re-encode",
      "Yes — email IT Helpdesk to delete",
      "No — leave it wrong until next month"
    ],
    answer: "No — use Change Payment Mode (CPM) in BNC instead of deleting",
    explanation: "Page 5 handwritten note under CPM: '(Do not delete transaction when you got it wrong) approve by sup'."
  },
  {
    id: 45,
    prompt: "What is an LOA (Letter of Authorization) in Topic 11?",
    options: [
      "A formal document granting permission to an individual/entity to act on behalf of the member within the HMO's policies/procedures",
      "A handwritten letter requesting a cash refund",
      "A certificate for completing 5S training",
      "A laboratory result slip for FBS"
    ],
    answer: "A formal document granting permission to an individual/entity to act on behalf of the member within the HMO's policies/procedures",
    explanation: "Topic 11 Page 2 of 6: LOA serves as a formal document granting permission to act on behalf of the member (Endorsement / Proof of transaction)."
  },
  {
    id: 46,
    prompt: "Which of the following is an HMO / Insurance provider listed in the Topic 11 table?",
    options: [
      "Maxicare, Intellicare/Avega, Medicard, Etiqa, Generali, Pacific Cross, Sunlife Grepa (HMO)",
      "Google, Microsoft, Apple",
      "LTO, SSS, Pag-IBIG",
      "PGH, FUMC, FEU"
    ],
    answer: "Maxicare, Intellicare/Avega, Medicard, Etiqa, Generali, Pacific Cross, Sunlife Grepa (HMO)",
    explanation: "All of those are listed in the Topic 11 HMO and Corporate table."
  },
  {
    id: 47,
    prompt: "When a patient has already paid for CBC PLT and wants to add a Urinalysis (which requires a urine cup, not blood), is the sample DEPENDENT?",
    options: [
      "No, it is NOT dependent — explain to the patient that a urine specimen collection is required",
      "Yes, use the EDTA blood tube for urinalysis",
      "Yes, use the Gold serum tube",
      "No, delete the CBC PLT"
    ],
    answer: "No, it is NOT dependent — explain to the patient that a urine specimen collection is required",
    explanation: "Per Topic 10 Condition 2: If the additional test sample is NOT dependent on the original sample, explain that another collection/extraction is required."
  },
  {
    id: 48,
    prompt: "Where on the PRS/DRS Request do you write the additional lab number in Scenario 4?",
    options: [
      "Near (either above or beside) the original lab number using a red ballpen",
      "On the back of the patient's Senior ID",
      "Over the barcode with a black marker",
      "Inside the Consent Form signature box"
    ],
    answer: "Near (either above or beside) the original lab number using a red ballpen",
    explanation: "Scenario 4: 'Write the additional lab no. near, either above or beside, the original lab no. on the PRS OR DRS Req using red ballpen.'"
  },
  {
    id: 49,
    prompt: "Which sample scenario requires printing 1 Order Slip copy and stamping it with 'ADDL'?",
    options: [
      "Scenario 3 (e.g., PKG 1, CBC PLT + CEA, HBA1C — 2 samples, same tube/supply)",
      "Scenario 1 (FBS + Lipid — 1 sample, same section)",
      "Refund Request",
      "Cash Voucher withdrawal"
    ],
    answer: "Scenario 3 (e.g., PKG 1, CBC PLT + CEA, HBA1C — 2 samples, same tube/supply)",
    explanation: "Scenario 3 explicitly states: 'Print 1 OS copy and stamp with ADDL.'"
  },
  {
    id: 50,
    prompt: "In Scenario 2 (1st: CREA, Add'l: TSH), why would a patient share the same Gold tube sample?",
    options: [
      "Because both use Serum in a Gold tube, and the patient doesn't want another blood extraction",
      "Because CREA and TSH are both Imaging tests",
      "Because TSH is free of charge",
      "Because Gold tubes cannot be drawn twice"
    ],
    answer: "Because both use Serum in a Gold tube, and the patient doesn't want another blood extraction",
    explanation: "Handwritten note on Scenario 2: 'for sharing of sample (diff department) if patient don't want to get another blood'."
  },

  // --- TOPIC 11: LOA, HMO APPROVAL, SALES PORTAL, LOA DASHBOARD, REFERRAL FORMS, TROUBLESHOOTING (51–105) ---
  {
    id: 51,
    prompt: "Which 6 requirements must an LOA meet to be valid?",
    options: [
      "Approval code, within validity date, tagged to correct provider, issued by accredited doctor, patient's signature, and doctor's signature/request attachment",
      "Queue number, OR number, 5S checklist, Weebag, Gold tube, and Mesh bag",
      "Senior ID, Passport, Driver's License, UMID, TIN, and PhilHealth",
      "Cash Voucher, Affidavit of Loss, and Handwritten Letter"
    ],
    answer: "Approval code, within validity date, tagged to correct provider, issued by accredited doctor, patient's signature, and doctor's signature/request attachment",
    explanation: "Page 3 of 6 lists those exact 6 LOA requirements."
  },
  {
    id: 52,
    prompt: "According to the handwritten note on LOA validity, how long is an HMO LOA typically valid?",
    options: [
      "Valid for 2 days + the day of approval (or 2 days)",
      "Valid for 1 year",
      "Valid for 30 minutes only",
      "Valid for 6 months"
    ],
    answer: "Valid for 2 days + the day of approval (or 2 days)",
    explanation: "Handwritten note on Page 3: 'Valid for 2 days + day of approval'."
  },
  {
    id: 53,
    prompt: "If a patient presents an LOA that is NOT tagged to your branch, what should you do?",
    options: [
      "Call the HMO provider to re-tag/re-approve it to your branch and get the name of the agent",
      "Proceed anyway without calling",
      "Email IT Helpdesk to change the branch",
      "Charge it to Corporate APE"
    ],
    answer: "Call the HMO provider to re-tag/re-approve it to your branch and get the name of the agent",
    explanation: "Handwritten note at top of Page 3: 'If patient's LOA is not tagged in the branch, call the HMO provider, get the name of the agent'."
  },
  {
    id: 54,
    prompt: "What are the 3 requirements for a patient coming in 'With Approval' (already approved HMO LOA)?",
    options: [
      "1. Valid ID, 2. Valid LOA, 3. LOA is tagged to your branch",
      "1. HMO Card only, 2. Cash payment, 3. Birth certificate",
      "1. Company HR letter, 2. Weebag, 3. Affidavit of Loss",
      "1. Passport, 2. Flight No., 3. Cash Voucher"
    ],
    answer: "1. Valid ID, 2. Valid LOA, 3. LOA is tagged to your branch",
    explanation: "Page 3 table 'With Approval': 1. Valid ID, 2. Valid (LOA), 3. LOA is tagged to your branch."
  },
  {
    id: 55,
    prompt: "What are the requirements for a patient coming in 'For Approval of HMO' (still needs approval)?",
    options: [
      "HMO Card (physical or digital), Valid ID, and Test request from an accredited doctor with diagnosis",
      "Only a Queue Number",
      "Only a Service Invoice",
      "Corporate PEME endorsement"
    ],
    answer: "HMO Card (physical or digital), Valid ID, and Test request from an accredited doctor with diagnosis",
    explanation: "Page 3 table 'For Approval of HMO': 1. HMO Card, 2. Valid ID, 3. Test request from accredited doctor w/ diagnosis."
  },
  {
    id: 56,
    prompt: "What are the 4 ways to obtain HMO Approval?",
    options: [
      "1. Veridata or Medlink Terminal, 2. HMO Hotline, 3. HMO Provider's Portal, 4. Branch HMO Program (BHA)",
      "1. Facebook, 2. Viber, 3. SMS, 4. Fax",
      "1. BNC Cashier, 2. Change Cash, 3. Credit Memo, 4. Mesh Bag",
      "1. PRS, 2. Routing Slip, 3. Order Slip, 4. Service Invoice"
    ],
    answer: "1. Veridata or Medlink Terminal, 2. HMO Hotline, 3. HMO Provider's Portal, 4. Branch HMO Program (BHA)",
    explanation: "Page 3 of 6 lists those 4 exact ways to obtain HMO Approval."
  },
  {
    id: 57,
    prompt: "When computing the amount of tests for an HMO LOA, what must you use as the Source?",
    options: [
      "The HMO name as Source (e.g., MAXICARE, INTELLICARE)",
      "REFERRAL (WI)",
      "STAT RUNNING DAY",
      "ABC (APE)"
    ],
    answer: "The HMO name as Source (e.g., MAXICARE, INTELLICARE)",
    explanation: "Page 3: 'Compute for the amount of the test using HMO name as source and take note of the total amount on the LOA.'"
  },
  {
    id: 58,
    prompt: "After obtaining manual HMO approval via Phone Hotline, what two things must you write on the LOA/form?",
    options: [
      "The approval code and the name of the HMO call center agent",
      "The patient's email and Facebook name",
      "The lab manager's signature and OR number",
      "The 5S score and counter number"
    ],
    answer: "The approval code and the name of the HMO call center agent",
    explanation: "Page 3: 'Once approved, write the approval code and name of the HMO call center agent.'"
  },
  {
    id: 59,
    prompt: "What serves as proof that a corporate patient is scheduled or endorsed by their company for APE or PEME?",
    options: [
      "TMCS (or endorsement in Sales Portal / LOA Dashboard)",
      "Service Invoice",
      "Affidavit of Loss",
      "Cash Voucher"
    ],
    answer: "TMCS (or endorsement in Sales Portal / LOA Dashboard)",
    explanation: "Page 3: 'TMCS serves as a proof that the patient is scheduled or endorsed by their company to undergo APE or PEME.'"
  },
  {
    id: 60,
    prompt: "What are the two screening questions a CCS asks a Corporate patient?",
    options: [
      "'Verify ko lang po kung anong company po kayo?' and 'Confirm ko lang din po kung papasok pa lang kayo ng company or nagwowork na sa company?'",
      "'May senior card po ba?' and 'Anong oras po kayo kumain?'",
      "'Cash or GCash?' and 'May resibo po ba?'",
      "'Anong breed ng aso?' and 'May vet request ba?'"
    ],
    answer: "'Verify ko lang po kung anong company po kayo?' and 'Confirm ko lang din po kung papasok pa lang kayo ng company or nagwowork na sa company?'",
    explanation: "Asking which company AND whether they are newly entering (PEME) or currently working (APE) determines the exact exam type."
  },
  {
    id: 61,
    prompt: "Where do you check Customer Service and Encoding Instructions (Branch, Source, Mode of Payment, Mode of Endorsement) for a corporate account?",
    options: [
      "SALES PORTAL / JOB ORDER DETAILS (http://io.hpdlab.com:91/JO/JOVIEW)",
      "BNC Program (F12)",
      "Queue Number Generator",
      "Lab Test Info"
    ],
    answer: "SALES PORTAL / JOB ORDER DETAILS (http://io.hpdlab.com:91/JO/JOVIEW)",
    explanation: "Page 3: Proceed to SALES PORTAL or JOB ORDER DETAILS http://io.hpdlab.com:91/JO/JOVIEW and check Branch, Source, Mode of Payment, Mode of Endorsement."
  },
  {
    id: 62,
    prompt: "In the LOA Dashboard, what should you tell a patient if their name is NOT FOUND?",
    options: [
      "Ask them to check for a confirmation email; if none, coordinate with their HR to create an endorsement in the LOA dashboard",
      "Tell them to go to IT Helpdesk personally",
      "Encode them under Walk-In Regular without asking",
      "Tell them the branch is closed"
    ],
    answer: "Ask them to check for a confirmation email; if none, coordinate with their HR to create an endorsement in the LOA dashboard",
    explanation: "LOA Dashboard table: Patient's name not found -> ask about confirmation email; if none, coordinate with HR to create endorsement."
  },
  {
    id: 63,
    prompt: "In the LOA Dashboard, what should you do if the endorsement status is 'Expired' or 'Cancelled'?",
    options: [
      "If Expired: ask HR to update validity date; if Cancelled: inform HR to create a new endorsement",
      "Proceed anyway and override it in Web LIS",
      "Email IT Helpdesk to reactivate it",
      "Ask the patient to write a Refund Request Letter"
    ],
    answer: "If Expired: ask HR to update validity date; if Cancelled: inform HR to create a new endorsement",
    explanation: "LOA Dashboard table: Expired -> HR updates validity date; Cancelled -> HR creates a new one."
  },
  {
    id: 64,
    prompt: "In the LOA Dashboard, if there is a MAJOR name mismatch (e.g., Married vs Single name not matching the valid ID), what is the correct action?",
    options: [
      "Refer to HR to correct the name on the endorsement",
      "Edit the name directly in Web LIS without informing HR",
      "Proceed with the mismatched name",
      "Use Delete Logs"
    ],
    answer: "Refer to HR to correct the name on the endorsement",
    explanation: "Major mismatch (not matching valid ID): Refer to HR to correct name on endorsement."
  },
  {
    id: 65,
    prompt: "In the LOA Dashboard, if there is only a MINOR typo error in the name (1–2 letters only), what should you do?",
    options: [
      "Proceed with encoding and correct the name in Web LIS based on the valid ID presented",
      "Turn the patient away and tell them to come back next week",
      "Email Sales Helpdesk and wait 24 hours",
      "Create a Cash Voucher"
    ],
    answer: "Proceed with encoding and correct the name in Web LIS based on the valid ID presented",
    explanation: "Misspelled Name (minor typo 1-2 letters only): Proceed with encoding and correct name in Web LIS based on valid ID presented."
  },
  {
    id: 66,
    prompt: "In the LOA Dashboard, if the patient's Date of Birth (DOB) or Gender is wrong, do you need to inform HR?",
    options: [
      "No need to inform HR — staff can update it directly in Web LIS based on the valid ID presented",
      "Yes, always refer to HR and refuse service",
      "Yes, email IT Helpdesk",
      "Yes, file an Affidavit of Loss"
    ],
    answer: "No need to inform HR — staff can update it directly in Web LIS based on the valid ID presented",
    explanation: "LOA Dashboard table: Wrong DOB/Gender -> 'No need to inform HR. Staff can update directly in Web LIS based on valid ID presented.'"
  },
  {
    id: 67,
    prompt: "In the LOA Dashboard, if the LOA is tagged to the WRONG BRANCH (you cannot view the endorsement), what should you tell the patient?",
    options: [
      "Inform HR to change the selected branch so your branch can view the endorsement",
      "Encode it manually and email Sales Helpdesk",
      "Tell the patient to go to IT Helpdesk",
      "Use STAT Running Day source"
    ],
    answer: "Inform HR to change the selected branch so your branch can view the endorsement",
    explanation: "Wrong Branch: Inform HR to change the selected branch so your branch can see the endorsement."
  },
  {
    id: 68,
    prompt: "In the LOA Dashboard, if the remarks say individual test/s only but a package is selected (Unclear Tests/Package), what do you do?",
    options: [
      "Ask the patient to verify with their HR whether to do the package or individual tests only",
      "Do both the package and individual tests",
      "Guess whichever is cheaper",
      "Change payment mode to Cash"
    ],
    answer: "Ask the patient to verify with their HR whether to do the package or individual tests only",
    explanation: "Unclear Tests/Package: Ask patient to verify with HR if package or individual test/s only."
  },
  {
    id: 69,
    prompt: "If an LOA Dashboard endorsement has Status = 'NEW', can you accommodate a patient who arrives EARLY or PAST their appointment date?",
    options: [
      "Yes, accommodate as long as Status is 'NEW' — EXCEPT for 142905 Medgrocer – Accenture PEME (do NOT accommodate early visits)",
      "No, strictly accommodate only on the exact appointment date",
      "Yes, accommodate all accounts including 142905 Medgrocer – Accenture PEME",
      "Only past visits are allowed, never early visits"
    ],
    answer: "Yes, accommodate as long as Status is 'NEW' — EXCEPT for 142905 Medgrocer – Accenture PEME (do NOT accommodate early visits)",
    explanation: "Page 3: Accommodate Early or Past visits when Status is 'NEW', EXCEPTION: 142905 Medgrocer – Accenture PEME (Do NOT accommodate early visits)."
  },
  {
    id: 70,
    prompt: "Which account is the specific EXCEPTION where early visits MUST NOT be accommodated even if LOA Status is 'NEW'?",
    options: [
      "142905 Medgrocer – Accenture PEME",
      "119583 Far Eastern University",
      "Bangko Sentral ng Pilipinas",
      "Abenson Inc APE"
    ],
    answer: "142905 Medgrocer – Accenture PEME",
    explanation: "Page 3: 'EXCEPTION: If the account is under 142905 Medgrocer – Accenture PEME, Do NOT accommodate early visits.'"
  },
  {
    id: 71,
    prompt: "If you can't view the LOA Dashboard due to internet issues, who should you contact?",
    options: [
      "IT Helpdesk (no need to email Sales Helpdesk)",
      "Sales Helpdesk",
      "The patient's HR",
      "The HMO call center"
    ],
    answer: "IT Helpdesk (no need to email Sales Helpdesk)",
    explanation: "Page 4 LOA Dashboard Reminders: Contact IT Helpdesk to restore access; no need to email Sales Helpdesk."
  },
  {
    id: 72,
    prompt: "If you had to encode an LOA Dashboard transaction MANUALLY due to internet/system issues, what 3 details must you email to IT Helpdesk?",
    options: [
      "Transaction Date, Patient's full name, and Lab number (so they can tag the endorsement as served)",
      "OR Number, Change Fund, and Counter Number",
      "Patient's address, telephone number, and weight",
      "Doctor's license number, clinic address, and HMO card CVV"
    ],
    answer: "Transaction Date, Patient's full name, and Lab number (so they can tag the endorsement as served)",
    explanation: "Page 4: Email IT Helpdesk with Transaction Date, Patient's full name, and Lab number so they can tag it as served."
  },
  {
    id: 73,
    prompt: "When a patient's endorsement cannot be found in the Sales Portal, who can you ask for help?",
    options: [
      "Sales Helpdesk",
      "IT Helpdesk",
      "Phlebotomy Section",
      "Security Guard"
    ],
    answer: "Sales Helpdesk",
    explanation: "Handwritten note at bottom of Page 4: 'If patient can't be found on portal, ask for help in Sales Portal (Sales Helpdesk)'."
  },
  {
    id: 74,
    prompt: "For a CHARGE Corporate transaction using an HP Referral Form, which version is accepted?",
    options: [
      "NEW Version ONLY (strictly required with complete details)",
      "OLD or NEW Version",
      "Verbal confirmation without any form",
      "Handwritten sticky note"
    ],
    answer: "NEW Version ONLY (strictly required with complete details)",
    explanation: "Referral Forms Guidelines (Page 4): CASH = OLD or NEW Version; CHARGE = NEW Version ONLY."
  },
  {
    id: 75,
    prompt: "For a CASH Corporate transaction, what should you do if the HP Referral Form is incomplete, old version, or not available?",
    options: [
      "Proceed as long as the patient knows the Company Name & Tests/Package, have them sign the referral form or PRS as confirmation, and scan/save a copy",
      "Do NOT proceed under any circumstances",
      "Charge the transaction to the company anyway",
      "Send the patient to IT Helpdesk"
    ],
    answer: "Proceed as long as the patient knows the Company Name & Tests/Package, have them sign the referral form or PRS as confirmation, and scan/save a copy",
    explanation: "Page 5 WHAT TO DO (CASH): Proceed if PX knows Company Name & Tests/Package; have them sign referral form or PRS; scan & save copy."
  },
  {
    id: 76,
    prompt: "For a CHARGE Corporate transaction, what should you do if the Referral Form is incomplete or an old version?",
    options: [
      "Do NOT proceed; advise the patient to coordinate with HR to secure an updated referral form with complete details",
      "Proceed anyway and let the patient sign the PRS",
      "Convert it to STAT Non-Running Day",
      "Use a Cash Voucher"
    ],
    answer: "Do NOT proceed; advise the patient to coordinate with HR to secure an updated referral form with complete details",
    explanation: "Page 5 WHAT TO DO (CHARGE): Do Not Proceed if form is incomplete or old version (except FEU 119583 rule)."
  },
  {
    id: 77,
    prompt: "What is the special expiration rule for 119583 Far Eastern University (Charge) when a date range is provided on the referral form?",
    options: [
      "Expiration is 7 days after issuance, OR if a date range is given (e.g., June 10–June 20), use the END date (June 20) as reference for counting validity",
      "It never expires",
      "It expires 1 day after the start date",
      "It is only valid for Cash transactions"
    ],
    answer: "Expiration is 7 days after issuance, OR if a date range is given (e.g., June 10–June 20), use the END date (June 20) as reference for counting validity",
    explanation: "Page 5 EXCEPTION: 119583 Far Eastern University (Charge) — use the End date as reference for counting validity."
  },
  {
    id: 78,
    prompt: "Is switching a transaction from CASH to CHARGE allowed?",
    options: [
      "Not allowed, unless approved by BOTH the Account Holder and Accounting",
      "Yes, always allowed without approval",
      "Yes, with Supervisor approval only",
      "Never allowed under any circumstance"
    ],
    answer: "Not allowed, unless approved by BOTH the Account Holder and Accounting",
    explanation: "Page 5 REMINDER: Cash -> Charge is NOT allowed unless approved by both Account Holder and Accounting."
  },
  {
    id: 79,
    prompt: "Is switching a transaction from CHARGE to CASH allowed?",
    options: [
      "Allowed if the patient agrees to pay in cash (use the same source and package MOD; follow JO)",
      "Not allowed unless approved by IT Helpdesk",
      "Not allowed under any circumstance",
      "Allowed only for Senior Citizens"
    ],
    answer: "Allowed if the patient agrees to pay in cash (use the same source and package MOD; follow JO)",
    explanation: "Page 5 REMINDER: Charge -> Cash is ALLOWED if patient agrees to pay in cash; use same source and package MOD, follow JO."
  },
  {
    id: 80,
    prompt: "In the Troubleshooting Table (Page 5), which Modes of Endorsement (MOE) are raised to the SALES HELPDESK?",
    options: [
      "Voucher and Sales Endorsement ONLY",
      "LOA Dashboard and Google Drive",
      "External Email and HP/Company Referral Form",
      "All 6 Modes of Endorsement"
    ],
    answer: "Voucher and Sales Endorsement ONLY",
    explanation: "Troubleshooting table: LOA Dashboard, Google Drive, External Email, and Referral Form = X No (escalate to Client); Voucher & Sales Endorsement = ✓ Yes (Sales Helpdesk)."
  },
  {
    id: 81,
    prompt: "In the Troubleshooting Table, who controls 'LOA Dashboard', 'Google Drive', 'External Email', 'Referral Form', and 'Voucher'?",
    options: [
      "Client (whereas 'Sales Endorsement' is controlled by Sales Encoder)",
      "IT Helpdesk",
      "Branch Cashier",
      "Phlebotomist"
    ],
    answer: "Client (whereas 'Sales Endorsement' is controlled by Sales Encoder)",
    explanation: "Troubleshooting table 'WHO CONTROLS?' column: Client controls the first 5; Sales Encoder controls Sales Endorsement."
  },
  {
    id: 82,
    prompt: "If a Voucher (e.g., gBRCA or M2BPGi Multi Center Study) has a wrong facility, is expired, or has incomplete details, where do you escalate?",
    options: [
      "Sales Helpdesk / Account Holder",
      "IT Helpdesk",
      "Laboratory Manager",
      "BNC Cashier"
    ],
    answer: "Sales Helpdesk / Account Holder",
    explanation: "Troubleshooting table: Voucher issues -> Raise to Sales Helpdesk? Yes -> Escalate to Sales Helpdesk / Account Holder."
  },
  {
    id: 83,
    prompt: "What important number is highlighted on the M2BPGi Multi Center Study (PGH / FUMC) vouchers on Page 4?",
    options: [
      "Control No.",
      "OR Number",
      "Queue Number",
      "Change Fund Number"
    ],
    answer: "Control No.",
    explanation: "Page 4 shows red arrows pointing to 'Control No.' on the M2BPGi Multi Center Study vouchers."
  },
  {
    id: 84,
    prompt: "Which 6 details are strictly required on the NEW HP Referral Form for CHARGE transactions?",
    options: [
      "Company Name, Date of Issuance & Validity, Patient's Name, Tests/Package, Name & Signature of Authorized Signatory, and Agreed MOP (from JO)",
      "Only Patient's Name and Birthdate",
      "Only Company Name and Queue Number",
      "Doctor's PRC No., HMO Card, and OR Number"
    ],
    answer: "Company Name, Date of Issuance & Validity, Patient's Name, Tests/Package, Name & Signature of Authorized Signatory, and Agreed MOP (from JO)",
    explanation: "Referral Forms Guidelines table on Page 4 lists those 6 exact details."
  },
  {
    id: 85,
    prompt: "If an LOA Dashboard endorsement has an issue (name not found, expired, cancelled, wrong package), should you raise it to Sales Helpdesk?",
    options: [
      "No — escalate to the Client (patient coordinates with HR)",
      "Yes — always email Sales Helpdesk",
      "Yes — always email IT Helpdesk",
      "No — delete the patient's PID"
    ],
    answer: "No — escalate to the Client (patient coordinates with HR)",
    explanation: "Troubleshooting table: LOA Dashboard -> Raise to Sales Helpdesk? X No -> Where to Escalate? Client."
  },
  {
    id: 86,
    prompt: "If an External Email (Branch) endorsement is expired or not yet emailed, where do you escalate?",
    options: [
      "Client",
      "Sales Helpdesk",
      "IT Helpdesk",
      "Accounting"
    ],
    answer: "Client",
    explanation: "Troubleshooting table: External Email (Branch) -> Raise to Sales Helpdesk? X No -> Where to Escalate? Client."
  },
  {
    id: 87,
    prompt: "If a Sales Endorsement is missing, expired, or has unclear test/s, who controls it and where do you escalate?",
    options: [
      "Controlled by Sales Encoder -> Raise to Sales Helpdesk (Yes)",
      "Controlled by Client -> Escalate to Client",
      "Controlled by IT -> Escalate to IT Helpdesk",
      "Controlled by Cashier -> Escalate to Supervisor"
    ],
    answer: "Controlled by Sales Encoder -> Raise to Sales Helpdesk (Yes)",
    explanation: "Troubleshooting table: Sales Endorsement -> Who controls: Sales Encoder -> Raise to Sales Helpdesk: Yes -> Escalate to: Sales Helpdesk."
  },
  {
    id: 88,
    prompt: "In HMO Approval via Branch HMO Program (BHA), what is the 3rd step after asking for ID, HMO card, and doctor's request?",
    options: [
      "Inform the patient that you will send a message regarding the approval status and other preparation needed for the test request",
      "Immediately draw blood without waiting for approval",
      "Ask the patient to pay cash first",
      "Issue a Credit Memo"
    ],
    answer: "Inform the patient that you will send a message regarding the approval status and other preparation needed for the test request",
    explanation: "Page 3 'Via Branch HMO Program' Step 3: Inform patient you will send a message regarding approval status and preparation needed."
  },
  {
    id: 89,
    prompt: "In HMO Approval for Consultation, what must you ask the patient to do at Step 9 after getting the approval code?",
    options: [
      "Ask the patient to sign the LOA / LOE",
      "Ask the patient to email IT Helpdesk",
      "Ask the patient to count the Change Fund",
      "Ask the patient for a Cash Voucher"
    ],
    answer: "Ask the patient to sign the LOA / LOE",
    explanation: "Page 3 'HMO Approval: Consultation' Step 9: Ask the patient to sign the LOA/LOE."
  },
  {
    id: 90,
    prompt: "What happens if a patient presents an HMO test request from an OUTSIDE (non-accredited) doctor?",
    options: [
      "Per Page 3 notes: LOA must be issued by an accredited doctor (if not, patient pays / personal, or attach accredited doctor's LOA)",
      "Outside doctors are automatically accredited",
      "It is billed to Corporate APE",
      "It is free of charge"
    ],
    answer: "Per Page 3 notes: LOA must be issued by an accredited doctor (if not, patient pays / personal, or attach accredited doctor's LOA)",
    explanation: "Page 3 item 4: 'Issued by an accredited doctor - Dr. Request (patient will pay)'."
  },
  {
    id: 91,
    prompt: "On the HP Medical Exam Request Form (Page 4, Schneider Electric PEME), why might an ECG exam note '35 years old and above only'?",
    options: [
      "Because corporate packages can have age-specific additional tests/conditions noted on the referral form",
      "Because patients under 35 cannot have ECGs at HPD",
      "Because 35 is Senior Citizen age",
      "Because ECG is only for animals"
    ],
    answer: "Because corporate packages can have age-specific additional tests/conditions noted on the referral form",
    explanation: "The sample HP Medical Exam Request Form for Schneider Electric (PEME) shows package conditions like 'ECG exam is for 35 years old and above only'."
  },
  {
    id: 92,
    prompt: "On the HP Medical Exam Request Form, which 'Mode of Dispatch' options can be checked?",
    options: [
      "Hard Copy (Pick Up / Deliver) or Online (HR Only / Patient Only / HR and Patient)",
      "SMS only",
      "Radio broadcast",
      "Mesh bag"
    ],
    answer: "Hard Copy (Pick Up / Deliver) or Online (HR Only / Patient Only / HR and Patient)",
    explanation: "The HP Medical Exam Request Form on Page 4 shows Mode of Dispatch: Hard Copy (Pick Up / Deliver) and Online (HR Only / Patient Only / HR and Patient)."
  },
  {
    id: 93,
    prompt: "On the Bangko Sentral ng Pilipinas (BSP) Out-Patient Referral Form (Page 4), how many days is it valid from the date of issue?",
    options: [
      "15 days from date of issue",
      "2 days from date of issue",
      "30 days from date of issue",
      "1 year from date of issue"
    ],
    answer: "15 days from date of issue",
    explanation: "The BSP Out-Patient Referral Form stamp reads: 'VALID WITHIN 15 DAYS FROM DATE OF ISSUE'."
  },
  {
    id: 94,
    prompt: "What does '4.4 LOA (INSURANCE)' on Page 4 show as an example?",
    options: [
      "InLife (Insular Life) Letter of Authorization",
      "Maxicare Walk-In Referral",
      "Pag-IBIG Loyalty Card",
      "M2BPGi Study Voucher"
    ],
    answer: "InLife (Insular Life) Letter of Authorization",
    explanation: "Section 4.4 LOA (INSURANCE) on Page 4 displays an InLife Letter of Authorization."
  },
  {
    id: 95,
    prompt: "If a patient's HMO LOA is for 'With Approval' and you also need to verify tests, what must you counter-check on the LOA?",
    options: [
      "Counter-check if all tests are indicated in the LOA, from an HMO-accredited physician, and with diagnosis",
      "Counter-check only the patient's shoe size",
      "Counter-check only if the patient has a Weebag",
      "Counter-check only the Change Fund"
    ],
    answer: "Counter-check if all tests are indicated in the LOA, from an HMO-accredited physician, and with diagnosis",
    explanation: "Page 3 under HMO Approval: Laboratory and Imaging Tests lists those 3 exact counter-checks."
  },
  {
    id: 96,
    prompt: "Which of the following is an HMO service category listed on Page 3?",
    options: [
      "Outpatient consultation, Outpatient laboratory and diagnostics, and Annual Physical Exam (APE)",
      "Inpatient surgery only",
      "Veterinary grooming",
      "Real estate appraisal"
    ],
    answer: "Outpatient consultation, Outpatient laboratory and diagnostics, and Annual Physical Exam (APE)",
    explanation: "Page 3 'HMO Services': 1. Outpatient consultation, 2. Outpatient laboratory and diagnostics, 3. Annual Physical Exam (APE)."
  },
  {
    id: 97,
    prompt: "In Corporate Endorsement searching (Page 3), what 4 items do you check under 'Customer Service and Encoding Instructions'?",
    options: [
      "Branch, Source, Mode of Payment, and Mode of Endorsement",
      "Name, Age, Sex, and Weight",
      "Sort, Set in Order, Shine, and Sustain",
      "FBS, Lipid, Urinalysis, and Fecalysis"
    ],
    answer: "Branch, Source, Mode of Payment, and Mode of Endorsement",
    explanation: "Page 3 item 2.2: a. Branch, b. Source, c. Mode of Payment, d. Mode of Endorsement."
  },
  {
    id: 98,
    prompt: "If a patient has an HMO card and wants to use it, what should you check in the Queuing System vs Web LIS?",
    options: [
      "Queuing: H0817 if for approval (R0344/S1815 if already approved LOA); Web LIS: encode HMO card no. & Accounting Ref Num (Approval Code)",
      "Always use C0097 for personal HMO cards",
      "Always use Walk-In Referral",
      "Never ask for a valid ID"
    ],
    answer: "Queuing: H0817 if for approval (R0344/S1815 if already approved LOA); Web LIS: encode HMO card no. & Accounting Ref Num (Approval Code)",
    explanation: "Combines Day 1 & Day 2 rules accurately: H0817 for approval, R0344/S1815 for approved LOA, and Accounting Ref Num = HMO Approval Code."
  },
  {
    id: 99,
    prompt: "What is the purpose of the 'External Email (Branch)' (e.g., hpbinondo@hi-precision.com.ph) shown on Page 4?",
    options: [
      "Receiving corporate endorsements and branch communications from clients",
      "Deleting patient records",
      "Running Lab Test Info queries",
      "Printing Order Slips"
    ],
    answer: "Receiving corporate endorsements and branch communications from clients",
    explanation: "External Email (Branch) is listed as one of the Modes of Endorsement (MOE) controlled by the Client."
  },
  {
    id: 100,
    prompt: "When a patient's LOA Status is 'NEW' and their appointment date is June 10, 2025, but they arrive on June 12, 2025 (Past appointment), what should you do?",
    options: [
      "Accommodate the patient (Scenario 1: Past Appointment)",
      "Refuse the patient because it is past June 10",
      "Email IT Helpdesk",
      "Ask for a Cash Voucher"
    ],
    answer: "Accommodate the patient (Scenario 1: Past Appointment)",
    explanation: "Page 3 Scenario 1: LOA Appointment June 10, Arrival June 12 -> Action: Accommodate (as long as Status is NEW)."
  },
  {
    id: 101,
    prompt: "When a patient's LOA Status is 'NEW' and their appointment date is June 15, 2025, but they arrive on June 13, 2025 (Early visit) for a regular corporate account (NOT 142905 Medgrocer-Accenture PEME), what should you do?",
    options: [
      "Accommodate the patient (Scenario 2: Early Visit)",
      "Refuse all early visits",
      "Charge them 100% STAT fee",
      "Ask for an Affidavit of Loss"
    ],
    answer: "Accommodate the patient (Scenario 2: Early Visit)",
    explanation: "Page 3 Scenario 2: Early visit is accommodated as long as Status is NEW, EXCEPT for 142905 Medgrocer – Accenture PEME."
  },
  {
    id: 102,
    prompt: "When a corporate patient's referral form is NOT available, but they are paying CASH, what must they sign as confirmation?",
    options: [
      "The referral form or the Patient Registration Slip (PRS)",
      "A Cash Voucher",
      "A Handwritten Refund Request Letter",
      "A Microbiology Request Form"
    ],
    answer: "The referral form or the Patient Registration Slip (PRS)",
    explanation: "Page 5 WHAT TO DO (CASH): 'Have them sign the referral form or PRS as confirmation. Scan & save a copy.'"
  },
  {
    id: 103,
    prompt: "Why does Page 5 say 'CHARGE AND LOA ALWAYS TOGETHER, SAME (N)'?",
    options: [
      "Because Charge transactions and LOA sales are tallied together with their corresponding attachments during BNC cut-off",
      "Because Charge transactions are always paid in cash",
      "Because LOA means Loss of Amount",
      "Because Charge patients never get a Routing Slip"
    ],
    answer: "Because Charge transactions and LOA sales are tallied together with their corresponding attachments during BNC cut-off",
    explanation: "Page 5 & 6 BNC notes: Charge / With LOA sales are tallied together with corresponding attachments."
  },
  {
    id: 104,
    prompt: "If a Google Drive endorsement has an expired validity or the patient's name is not found, who do you escalate to?",
    options: [
      "Client (no need to raise to Sales Helpdesk)",
      "Sales Helpdesk",
      "IT Helpdesk",
      "Laboratory Manager"
    ],
    answer: "Client (no need to raise to Sales Helpdesk)",
    explanation: "Troubleshooting table: Google Drive -> Controlled by Client -> Raise to Sales Helpdesk? No -> Escalate to Client."
  },
  {
    id: 105,
    prompt: "What should you always do after verifying a Cash Corporate patient's signed PRS/referral confirmation?",
    options: [
      "Scan and save a copy",
      "Throw it away immediately",
      "Mail it to IT Helpdesk",
      "Put it inside the mesh bag with the cash"
    ],
    answer: "Scan and save a copy",
    explanation: "Page 5 WHAT TO DO (CASH): 'Scan & save a copy.'"
  },

  // --- TOPIC 12: BILLING AND COLLECTION (BNC) (106–150) ---
  {
    id: 106,
    prompt: "What does 'BNC' stand for in Topic 12?",
    options: [
      "Billing and Collection (Program)",
      "Branch Network Control",
      "Blood and Chemistry",
      "Basic Nursing Care"
    ],
    answer: "Billing and Collection (Program)",
    explanation: "Topic 12: Billing and Collection (BNC Program)."
  },
  {
    id: 107,
    prompt: "How much is the standard Change Fund issued to a cashier at the start of the shift?",
    options: [
      "₱2,000 (with various bills and coins)",
      "₱500",
      "₱5,000",
      "₱10,000"
    ],
    answer: "₱2,000 (with various bills and coins)",
    explanation: "Page 5: 'Change Fund – A ₱2,000 change fund (with various bills and coins) is used for giving change.'"
  },
  {
    id: 108,
    prompt: "At the end of your shift, what do you do with the ₱2,000 Change Fund?",
    options: [
      "Return it to the supervisor SEPARATELY from sales (to be reused daily)",
      "Mix it into the cash sales inside the mesh bag",
      "Keep it in your personal wallet overnight",
      "Donate it to Petty Cash"
    ],
    answer: "Return it to the supervisor SEPARATELY from sales (to be reused daily)",
    explanation: "Page 5: 'At the end of your shift, return it to the supervisor separately from sales. The same fund will be reused daily.'"
  },
  {
    id: 109,
    prompt: "How many sales cut-offs does a branch usually set per operating day?",
    options: [
      "2 or 3 sales cut-offs per operating day",
      "1 cut-off per week",
      "10 cut-offs per hour",
      "Only 1 cut-off at midnight"
    ],
    answer: "2 or 3 sales cut-offs per operating day",
    explanation: "Page 5 Daily Sales Process: 'The branch usually sets 2 or 3 sales cut-offs per operating day.'"
  },
  {
    id: 110,
    prompt: "When tallying cash on hand, should you include the ₱2,000 Change Fund or any collections in the cash sales total?",
    options: [
      "No — DO NOT include the Change Fund or any collection in the total",
      "Yes — always add the ₱2,000 Change Fund to Cash Sales",
      "Yes — include collections in Cash Sales",
      "Only include the coins from the Change Fund"
    ],
    answer: "No — DO NOT include the Change Fund or any collection in the total",
    explanation: "Page 5 Tallying Sales Step 1: 'Count the total number of cash on hand (DO NOT include the Change Fund or any collection in the total).'"
  },
  {
    id: 111,
    prompt: "Which keyboard shortcut opens the CASHIER window in the BNC Program?",
    options: [
      "F1",
      "F6",
      "F12",
      "Alt + 165"
    ],
    answer: "F1",
    explanation: "Page 5 Step 3: Click CASHIER icon, Transactions > Cashier, or press F1 on the keyboard."
  },
  {
    id: 112,
    prompt: "Which keyboard shortcut opens 'LOA Checking' in the BNC Program?",
    options: [
      "F6",
      "F1",
      "F12",
      "F5"
    ],
    answer: "F6",
    explanation: "BNC Transactions menu screenshot on Page 5: 'LOA Checking   F6'."
  },
  {
    id: 113,
    prompt: "Which keyboard shortcut opens the 'Change Cash' window in BNC?",
    options: [
      "F12",
      "F1",
      "F6",
      "F2"
    ],
    answer: "F12",
    explanation: "Handwritten note on Page 5: 'Click F12 on the keyboard to open the Change Cash window'."
  },
  {
    id: 114,
    prompt: "What are the 4 main functions of the BNC Program?",
    options: [
      "Generating and tallying sales, Correcting payment methods, Correcting sales sources, and Requesting refunds",
      "Creating PIDs, Printing Order Slips, Checking Lab Test Info, and Generating Queue Numbers",
      "Taking patient photos, Scanning DPA forms, and Approving HMO LOAs",
      "Drawing blood, Processing urine, and Reading X-rays"
    ],
    answer: "Generating and tallying sales, Correcting payment methods, Correcting sales sources, and Requesting refunds",
    explanation: "Page 5 Tallying Sales Step 2 lists those 4 exact functions of the BNC Program."
  },
  {
    id: 115,
    prompt: "In the BNC Program, what do 'CPM' and 'CM' stand for?",
    options: [
      "CPM = Change Payment Mode; CM = Credit Memo",
      "CPM = Clinical Microscopy; CM = Cash Manager",
      "CPM = Corporate Payment Mode; CM = Cashier Monitor",
      "CPM = Cut-off Per Month; CM = Collection Memo"
    ],
    answer: "CPM = Change Payment Mode; CM = Credit Memo",
    explanation: "BNC toolbar & menu on Page 5: CPM = Change Payment Mode, CM = Credit Memo."
  },
  {
    id: 116,
    prompt: "Why must CPM (Change Payment Mode) be requested BEFORE posting sales per cut-off?",
    options: [
      "Because CPM CANNOT be done once sales are posted",
      "Because CPM deletes all patient records",
      "Because CPM resets the Change Fund to ₱0",
      "Because CPM is only for the 1st cut-off"
    ],
    answer: "Because CPM CANNOT be done once sales are posted",
    explanation: "Page 6 'Before Posting Sales per Cut-off': 'CPM is requested as this can't be done once sales are posted.'"
  },
  {
    id: 117,
    prompt: "If a patient pays using MIXED payment (e.g., partial Cash + partial GCash/Card), what should you change the payment mode to?",
    options: [
      "Change the payment mode to 'CHARGE' (and note/handle mixed payment properly)",
      "Leave it as 'CASH' only",
      "Delete the transaction",
      "Issue a Cash Voucher"
    ],
    answer: "Change the payment mode to 'CHARGE' (and note/handle mixed payment properly)",
    explanation: "Handwritten note on Page 5: 'If the payment is mixed, change the payment mode to \"CHARGE\"'."
  },
  {
    id: 118,
    prompt: "If there is a SHORTAGE in your cash tally at cut-off, whose responsibility is it?",
    options: [
      "It is the responsibility of the encoder-cashier to pay for the balance within the day",
      "The Branch Supervisor pays for it automatically",
      "It is deducted from the patient's next visit",
      "It is ignored until the end of the year"
    ],
    answer: "It is the responsibility of the encoder-cashier to pay for the balance within the day",
    explanation: "Page 6: 'In SHORTAGE, it is the responsibility of encoder-cashier to pay for the balance within the day.'"
  },
  {
    id: 119,
    prompt: "If there is an EXCESS in your cash tally at cut-off, what must you do?",
    options: [
      "Surrender all sales (including the excess) and report to the Branch Supervisor/Deputy/OIC or Head Cashier",
      "Keep the excess as a tip",
      "Add the excess to your ₱2,000 Change Fund",
      "Give it to the next patient"
    ],
    answer: "Surrender all sales (including the excess) and report to the Branch Supervisor/Deputy/OIC or Head Cashier",
    explanation: "Page 6: 'while in EXCESS, it is the responsibility of encoder-cashier to surrender all sales and report to Branch Supervisor/Deputy/OIC or head cashier.'"
  },
  {
    id: 120,
    prompt: "How much money should be left inside the cashier's drawer after surrendering sales?",
    options: [
      "No money left inside the drawer or kept by the encoder, EXCEPT the Change Fund",
      "At least ₱500 for petty cash",
      "All excess cash",
      "All collection sales"
    ],
    answer: "No money left inside the drawer or kept by the encoder, EXCEPT the Change Fund",
    explanation: "Page 6 NOTE: 'There should be no money left inside the drawer or being kept by the encoder, except the change fund.'"
  },
  {
    id: 121,
    prompt: "Where do you place the endorsed money after tallying and having the Supervisor/Head Cashier verify it?",
    options: [
      "Inside the mesh bag and give it to the Supervisor or Head Cashier",
      "Inside an unsealed envelope in the Phlebo room",
      "Inside the Lab Test Info binder",
      "Inside the patient's PRS"
    ],
    answer: "Inside the mesh bag and give it to the Supervisor or Head Cashier",
    explanation: "Page 6: 'Insert the money inside the MESH BAG and give to the SUPERVISOR or HEAD CASHIER.'"
  },
  {
    id: 122,
    prompt: "Why should the Supervisor or Head Cashier initial each amount on the Daily Sales Report Logbook?",
    options: [
      "To verify the endorsed money against the BNC tally and prevent any changes afterwards",
      "To approve a patient's HMO LOA",
      "To authorize a STAT non-running day test",
      "To register a new patient"
    ],
    answer: "To verify the endorsed money against the BNC tally and prevent any changes afterwards",
    explanation: "Page 6: 'The Supervisor or Head Cashier should verify the endorsed money, compare it to the BNC tally, and initial each amount to prevent any changes afterwards.'"
  },
  {
    id: 123,
    prompt: "What are the 5 columns in the Daily Sales Report Logbook?",
    options: [
      "Date, CTR# (Counter number), Cash, Collection, and Encoder's Name",
      "PID, PN, OR Number, Source, and Doctor",
      "Sort, Set in Order, Shine, Standardize, and Sustain",
      "Last Name, First Name, Birthdate, Address, and Contact No."
    ],
    answer: "Date, CTR# (Counter number), Cash, Collection, and Encoder's Name",
    explanation: "Page 6 Tallying Sales table: Date, CTR#, Cash, Collection, Encoder's Name."
  },
  {
    id: 124,
    prompt: "In the Daily Sales Report Logbook, what extra detail must be noted under 'Collection'?",
    options: [
      "The lab number of the transaction along with the collection amount",
      "The patient's home address",
      "The doctor's PRC number",
      "The change fund serial numbers"
    ],
    answer: "The lab number of the transaction along with the collection amount",
    explanation: "Page 6 table: 'Total collection sales per counter (note the lab number of transaction along with the collection amount)'."
  },
  {
    id: 125,
    prompt: "Which of the following is one of the 6 'Possible Reasons Why Sales Do Not Tally'?",
    options: [
      "For Delete transactions, Payment mode not changed/matched, Mixed payment, Borrowed money from other counters, Change not given, or Manually encoded transaction",
      "Patient forgot their Senior ID",
      "Lab Test Info was offline",
      "Patient had a Weebag"
    ],
    answer: "For Delete transactions, Payment mode not changed/matched, Mixed payment, Borrowed money from other counters, Change not given, or Manually encoded transaction",
    explanation: "Page 6 lists those exact 6 reasons (a through f)."
  },
  {
    id: 126,
    prompt: "What are the 3 handwritten reasons on Page 5 why Change Cash might not tally?",
    options: [
      "Wrong input, Included Change Fund in the total, Borrowed change from another counter / Wrong count",
      "Too many STAT requests",
      "Wrong patient birthdate",
      "Expired Referral Form"
    ],
    answer: "Wrong input, Included Change Fund in the total, Borrowed change from another counter / Wrong count",
    explanation: "Handwritten note bottom right of Page 5: 'wrong input, included change fund in the total, wrong input/borrowed change from counter, wrong count'."
  },
  {
    id: 127,
    prompt: "How many Credit Card slips are printed/required for a Credit Card payment according to the Page 5 handwritten note?",
    options: [
      "2 slips (1 for HP, 1 for Customer)",
      "1 slip only",
      "4 slips",
      "0 slips"
    ],
    answer: "2 slips (1 for HP, 1 for Customer)",
    explanation: "Handwritten note bottom left of Page 5: 'Credit Card Slips x2 (HP, Customer)'."
  },
  {
    id: 128,
    prompt: "What documents are issued for a standard CASH payment transaction (Page 5 handwritten note)?",
    options: [
      "Order Slip and Service Invoice (also for mixed)",
      "Routing Slip only",
      "Cash Voucher and Affidavit of Loss",
      "Microbiology Request Form only"
    ],
    answer: "Order Slip and Service Invoice (also for mixed)",
    explanation: "Handwritten note bottom left of Page 5: 'Cash payment -> Order Slip, Service Invoice (also for mixed); Charge -> Routing Slip'."
  },
  {
    id: 129,
    prompt: "How must 'Other Modes' of payment be posted before sales cut-off?",
    options: [
      "Must have remarks and be posted with a SINGLE CM (Credit Memo) number",
      "Must be posted as Unpaid Cash",
      "Must be deleted before cut-off",
      "Must be paid out of the Change Fund"
    ],
    answer: "Must have remarks and be posted with a SINGLE CM (Credit Memo) number",
    explanation: "Page 6 'Before Posting Sales per Cut-off': 'Other Modes must have remarks and be posted with a SINGLE CM no.'"
  },
  {
    id: 130,
    prompt: "Which of the following transactions can use a Credit Memo (CM) under 'Free of Charge with Management Approval'?",
    options: [
      "Exchange deals, Authorized repeat collection, Quality control (parallel/reagent/water/environmental), and Re-encoded transactions (for result purpose only)",
      "Regular walk-in patients who forgot their wallet",
      "Corporate PEME paid by HR",
      "STAT non-running day surcharges"
    ],
    answer: "Exchange deals, Authorized repeat collection, Quality control (parallel/reagent/water/environmental), and Re-encoded transactions (for result purpose only)",
    explanation: "Page 6 under Credit Memo item (a) lists those exact 4 categories."
  },
  {
    id: 131,
    prompt: "Which other 4 items (b–e) are valid uses of a Credit Memo (CM)?",
    options: [
      "Additional supplies used upon extraction, Confirmatory tests charged to HPD, Employee benefit availment, and Gift certificate availment",
      "Senior discount, PWD discount, Pag-IBIG discount, and Animal discount",
      "Cash Voucher, Petty Cash, Mesh Bag, and Logbook",
      "HMO Hotline, BHA, Veridata, and Medlink"
    ],
    answer: "Additional supplies used upon extraction, Confirmatory tests charged to HPD, Employee benefit availment, and Gift certificate availment",
    explanation: "Page 6 Credit Memo items b, c, d, e."
  },
  {
    id: 132,
    prompt: "What is HPD's policy on Refunds, and whose approval is needed if a patient insists?",
    options: [
      "Refunds are strictly discouraged; if the patient insists, processed only with management's approval",
      "Refunds are given automatically at the counter without approval",
      "Refunds are handled by IT Helpdesk",
      "Refunds are paid out of the ₱2,000 Change Fund without documentation"
    ],
    answer: "Refunds are strictly discouraged; if the patient insists, processed only with management's approval",
    explanation: "Page 6 Refund Process: 'Refunds are strictly discouraged, but if the patient insists on receiving one, it will be processed with management's approval.'"
  },
  {
    id: 133,
    prompt: "What documents must be collected from a patient for a Refund Request?",
    options: [
      "Service Invoice (or Affidavit of Loss if lost), Order Slip, and a Handwritten Refund Request Letter",
      "Only the patient's Senior ID",
      "Only a verbal request",
      "Microbiology Request Form and Weebag"
    ],
    answer: "Service Invoice (or Affidavit of Loss if lost), Order Slip, and a Handwritten Refund Request Letter",
    explanation: "Page 6 Collect Required Documents: a. Service Invoice* (*Affidavit of Loss if lost) & Order Slip, b. Handwritten Refund Request Letter."
  },
  {
    id: 134,
    prompt: "If a patient lost their Service Invoice and is requesting a refund, what document must they submit in place of it?",
    options: [
      "Affidavit of Loss",
      "Birth Certificate",
      "Company Referral Form",
      "Cash Voucher"
    ],
    answer: "Affidavit of Loss",
    explanation: "Page 6: '*Affidavit of Loss, if the service invoice is lost'."
  },
  {
    id: 135,
    prompt: "When is a 'Cash Voucher' used?",
    options: [
      "When someone wants to withdraw cash from the Petty Cash Fund",
      "When a patient wants a 30% STAT discount",
      "When an HMO LOA is expired",
      "When encoding a pet's name in Web LIS"
    ],
    answer: "When someone wants to withdraw cash from the Petty Cash Fund",
    explanation: "Page 6: 'Cash Voucher – this form is used when someone wants to withdraw cash from the Petty Cash Fund.'"
  },
  {
    id: 136,
    prompt: "In the BNC Program, can an encoder adjust the cut-off time range manually?",
    options: [
      "No — the encoder has no function to adjust the cut-off range; the program covers the period from the previous report generation until the counter receives a new transaction",
      "Yes — by pressing F12",
      "Yes — by editing the Daily Sales Report Logbook",
      "Yes — by calling Sales Helpdesk"
    ],
    answer: "No — the encoder has no function to adjust the cut-off range; the program covers the period from the previous report generation until the counter receives a new transaction",
    explanation: "Page 5 Daily Sales Process: 'The encoder has no function to adjust the cut-off range...'"
  },
  {
    id: 137,
    prompt: "After clicking 'Get Data' and entering the cash amount in the BNC Cashier window, what does the system compare it against?",
    options: [
      "The system compares the entered cash on hand against the expected BNC tally to check for Excess or Shortage",
      "It compares it against the patient's age",
      "It compares it against the Lab Test Info cut-off",
      "It compares it against the HMO validity date"
    ],
    answer: "The system compares the entered cash on hand against the expected BNC tally to check for Excess or Shortage",
    explanation: "Page 5 Step 6 & screenshot: Shows 'Entered Cash' and 'Excess/Shortage'."
  },
  {
    id: 138,
    prompt: "In the BNC 'Change Cash' window (F12), what is the final step after checking the amounts?",
    options: [
      "Click 'Send Request' then 'OK', and inform the Supervisor for approval",
      "Press Delete and close the browser",
      "Email IT Helpdesk",
      "Put the Change Fund in the mesh bag"
    ],
    answer: "Click 'Send Request' then 'OK', and inform the Supervisor for approval",
    explanation: "Handwritten note bottom right of Page 5: 'Click Send Request then OK, Inform Supervisor for approval'."
  },
  {
    id: 139,
    prompt: "Once your Supervisor approves your Change Cash and CPM Request, what can you finally do in BNC?",
    options: [
      "Post the cut-off (click 'Post')",
      "Delete all transactions",
      "Change the patient's PID",
      "Withdraw from Petty Cash"
    ],
    answer: "Post the cut-off (click 'Post')",
    explanation: "Page 6: 'Once your Supervisor approved your Change Cash and CPM Request, you can now post the cut-off.'"
  },
  {
    id: 140,
    prompt: "Which payment modes are visible in the BNC Transactions menu screenshot (Page 5)?",
    options: [
      "Credit Card, G-Cash, Starpay QR, ShopeePay, Bank Transfer, Pending LOA, Pending Unpaid Cash, Maya QR",
      "Bitcoin, Ethereum, Apple Pay",
      "Cheque only",
      "Walk-In, Senior, PWD"
    ],
    answer: "Credit Card, G-Cash, Starpay QR, ShopeePay, Bank Transfer, Pending LOA, Pending Unpaid Cash, Maya QR",
    explanation: "All 8 of those payment/pending items appear in the BNC Transactions dropdown screenshot on Page 5."
  },
  {
    id: 141,
    prompt: "Why must Delete transactions with mixed payment be identified before posting sales per cut-off?",
    options: [
      "Because un-identified deleted mixed-payment transactions are one of the reasons sales do not tally",
      "Because they automatically turn into STAT requests",
      "Because they require a Microbiology Request Form",
      "Because they double the Change Fund"
    ],
    answer: "Because un-identified deleted mixed-payment transactions are one of the reasons sales do not tally",
    explanation: "Page 6 lists Delete transactions and Mixed payment as reasons sales do not tally, and requires identifying them before posting."
  },
  {
    id: 142,
    prompt: "If you borrowed ₱500 in loose change from Counter 2 and forgot to return it before cut-off, what will happen to your tally?",
    options: [
      "Your sales will NOT tally (Reason d: Borrowed money from other counters due to lack of loose change)",
      "Your sales will automatically balance",
      "It becomes a Credit Memo",
      "It is covered by the patient's HMO"
    ],
    answer: "Your sales will NOT tally (Reason d: Borrowed money from other counters due to lack of loose change)",
    explanation: "Page 6 Reason d: 'Borrowed money from other counters due to lack of loose change.'"
  },
  {
    id: 143,
    prompt: "What happens if a patient walks away and you forgot to give them their ₱20 change (Change not given to patient)?",
    options: [
      "You will have an EXCESS of ₱20; you must surrender all sales (including the excess) and report it to the Supervisor/Head Cashier",
      "You can pocket the ₱20",
      "You add it to the ₱2,000 Change Fund",
      "You delete the patient's Order Slip"
    ],
    answer: "You will have an EXCESS of ₱20; you must surrender all sales (including the excess) and report it to the Supervisor/Head Cashier",
    explanation: "Reason e ('Change not given to patient') causes an Excess, and in Excess you must surrender all sales and report to Supervisor/Head Cashier."
  },
  {
    id: 144,
    prompt: "What is the 1st cut-off vs 2nd cut-off in the Daily Sales Process?",
    options: [
      "1st cut-off: from branch opening until first report generation; 2nd cut-off: succeeding transactions after first tally until second report generation",
      "1st cut-off: Senior patients only; 2nd cut-off: Corporate patients only",
      "1st cut-off: morning lab tests; 2nd cut-off: imaging only",
      "1st cut-off: ₱1,000; 2nd cut-off: ₱2,000"
    ],
    answer: "1st cut-off: from branch opening until first report generation; 2nd cut-off: succeeding transactions after first tally until second report generation",
    explanation: "Page 5 Daily Sales Process defines 1st cut-off and 2nd cut-off exactly this way."
  },
  {
    id: 145,
    prompt: "Who must write down their own sales in the Daily Sales Report Logbook?",
    options: [
      "The Customer Care Specialist (CCS) / Encoder-Cashier",
      "The patient",
      "The Phlebotomist",
      "The IT Helpdesk"
    ],
    answer: "The Customer Care Specialist (CCS) / Encoder-Cashier",
    explanation: "Page 6: 'CCS must write down their own sales.'"
  },
  {
    id: 146,
    prompt: "What must be attached when tallying Credit Card and 'With LOA' sales before posting cut-off?",
    options: [
      "Their corresponding attachments (e.g., HP copy of credit card slips, signed LOAs/endorsements)",
      "A Weebag",
      "An Affidavit of Loss",
      "A Cash Voucher"
    ],
    answer: "Their corresponding attachments (e.g., HP copy of credit card slips, signed LOAs/endorsements)",
    explanation: "Page 6: 'Credit card and with LOA sales are tallied, with corresponding attachments.'"
  },
  {
    id: 147,
    prompt: "In Topic 12, what does 'Unpaid Cash transactions are well accounted for' refer to before posting cut-off?",
    options: [
      "Ensuring any Pending Unpaid Cash transactions are verified/resolved before posting sales",
      "Giving free tests to walk-in patients",
      "Paying for shortages using Petty Cash",
      "Deleting all cash transactions"
    ],
    answer: "Ensuring any Pending Unpaid Cash transactions are verified/resolved before posting sales",
    explanation: "BNC menu includes 'Pending Unpaid Cash', which must be accounted for before posting cut-off."
  },
  {
    id: 148,
    prompt: "A patient has a repeat blood collection authorized by management due to a hemolyzed sample. Which BNC tool is used to make it free of charge?",
    options: [
      "Credit Memo (CM) — Authorized repeat collection with Management Approval",
      "Change Cash (F12)",
      "STAT Non-Running Day",
      "Sales Portal (JOVIEW)"
    ],
    answer: "Credit Memo (CM) — Authorized repeat collection with Management Approval",
    explanation: "Page 6 Credit Memo item (a): 'Transaction is free of charge with Management Approval: Authorized repeat collection'."
  },
  {
    id: 149,
    prompt: "An employee of Hi-Precision avails of their employee medical benefit. Which BNC feature is used?",
    options: [
      "Credit Memo (CM) — Employee benefit availment",
      "Refund Request Letter",
      "Cash Voucher",
      "STAT Running Day"
    ],
    answer: "Credit Memo (CM) — Employee benefit availment",
    explanation: "Page 6 Credit Memo item (d): 'Employee benefit availment'."
  },
  {
    id: 150,
    prompt: "What is the golden rule of the 4 BNC Cashier responsibilities at the start and end of every shift?",
    options: [
      "Secure the ₱2,000 Change Fund at start, generate/tally sales per cut-off, surrender Change Fund separately at end, and troubleshoot any non-tallying",
      "Keep all cash in the drawer overnight and post cut-off once a week",
      "Delete wrong payment modes instead of using CPM",
      "Always include the ₱2,000 Change Fund in Cash Sales"
    ],
    answer: "Secure the ₱2,000 Change Fund at start, generate/tally sales per cut-off, surrender Change Fund separately at end, and troubleshoot any non-tallying",
    explanation: "Topic 12 Responsibilities and Tasks (Page 5): 1. Securing Change Fund, 2. Generating Sales per cut-off, 3. Surrendering Change Fund, 4. Troubleshooting why sales do not tally."
  }
];
