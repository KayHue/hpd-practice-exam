const QUIZ1_QUESTIONS = [
  // --- TOPIC 1: BRANCHES & TYPES OF SERVICES (1–18) ---
  {
    id: 1,
    prompt: "Which type of branch is Hi-Precision Diagnostics Plus known for?",
    options: [
      "Advance tests with higher prices",
      "Basic laboratory tests only",
      "Metro Cebu branches only",
      "Animal specimen testing only"
    ],
    answer: "Advance tests with higher prices",
    explanation: "Per Day 1 notes, Hi-Precision Diagnostics Plus offers advance services with higher prices."
  },
  {
    id: 2,
    prompt: "Which tests are included in a PRIMARY Clinical Lab?",
    options: [
      "Clinical Microscopy (CM), Hematology (HEMA), and Serology (SERO)",
      "Basic Lab + Chemistry (CHEM) only",
      "Immunology, Bacteriology, and Histopathology",
      "Special Tests (ST) and Drug Testing only"
    ],
    answer: "Clinical Microscopy (CM), Hematology (HEMA), and Serology (SERO)",
    explanation: "A Primary Clinical Lab covers Basic Lab: Clinical Microscopy (CM), Hematology (HEMA), and Serology (SERO)."
  },
  {
    id: 3,
    prompt: "What distinguishes a SECONDARY Clinical Lab from a Primary Clinical Lab?",
    options: [
      "Basic Lab + Chemistry (CHEM)",
      "Basic Lab + Immunology (IMMUNO)",
      "Basic Lab + Histopathology (HISTOPATH)",
      "Basic Lab + Bacteriology (BACTE)"
    ],
    answer: "Basic Lab + Chemistry (CHEM)",
    explanation: "A Secondary Clinical Lab includes Basic Lab (CM, HEMA, SERO) plus Chemistry (CHEM) (e.g., Las Piñas)."
  },
  {
    id: 4,
    prompt: "Which of the following is a TERTIARY Clinical Lab capability?",
    options: [
      "Basic Lab + CHEM + IMMUNO, BACTE, HISTOPATH, and Special Test (ST)",
      "Basic Lab + CHEM only",
      "CM, HEMA, and SERO only",
      "Imaging and Doctor's Clinic only"
    ],
    answer: "Basic Lab + CHEM + IMMUNO, BACTE, HISTOPATH, and Special Test (ST)",
    explanation: "A Tertiary Clinical Lab (e.g., D. Tuazon) performs Basic Lab + CHEM + Immunology, Bacteriology, Histopathology, and Special Test (ST)."
  },
  {
    id: 5,
    prompt: "What are the three most common imaging procedures at Hi-Precision Diagnostics?",
    options: [
      "X-Ray, ECG, and UTZ",
      "CT Scan, MRI, and Mammography",
      "Spirometry, Sleep Test, and Uroflowmetry",
      "2D-Echo, Holter Monitoring, and Treadmill"
    ],
    answer: "X-Ray, ECG, and UTZ",
    explanation: "The most common imaging procedures listed are X-Ray (bones/lungs), ECG (heart), and UTZ (organs)."
  },
  {
    id: 6,
    prompt: "Which part of the body is primarily examined by Ultrasound (UTZ)?",
    options: [
      "Organs",
      "Bones and lungs",
      "Heart electrical rhythm only",
      "Hair follicles"
    ],
    answer: "Organs",
    explanation: "Per Topic 1 notes: UTZ = Organs, X-Ray = Bones/Lungs, ECG = Heart."
  },
  {
    id: 7,
    prompt: "In Doctor's Clinic, what is the difference between Physical Exam (PE) and Full Medical Exam (FME)?",
    options: [
      "PE is for medical purposes; FME is for insurance",
      "PE is for animals; FME is for seniors",
      "PE is done at home; FME is done on-site",
      "PE is for drug testing; FME is for paternity"
    ],
    answer: "PE is for medical purposes; FME is for insurance",
    explanation: "Per Day 1 notes: PE is for medical purposes, while FME is for insurance."
  },
  {
    id: 8,
    prompt: "Who performs Pap Smear Collection in the Doctor's Clinic?",
    options: [
      "Inhouse GP or OB",
      "Veterinarian",
      "Customer Care Specialist",
      "Radiologic Technologist"
    ],
    answer: "Inhouse GP or OB",
    explanation: "Pap Smear Collection is performed by an Inhouse GP (General Physician) or OB."
  },
  {
    id: 9,
    prompt: "In Doctor's Clinic, what is PPD used for?",
    options: [
      "Tuberculosis (TB) skin testing",
      "Paternity DNA testing",
      "Cholesterol screening",
      "Urine culture"
    ],
    answer: "Tuberculosis (TB) skin testing",
    explanation: "Per notes under Doctor's Clinic: 'For TB: PPD'."
  },
  {
    id: 10,
    prompt: "Under what test category does Paternity Testing fall?",
    options: [
      "DNA — Special Test",
      "Primary Clinical Microscopy",
      "Routine Hematology",
      "Imaging Procedure"
    ],
    answer: "DNA — Special Test",
    explanation: "Paternity Testing is a DNA Special Test."
  },
  {
    id: 11,
    prompt: "What is 'Mobile On-Site Service' also called in HPD operations?",
    options: [
      "Mission (and Mission Walk-In when completed in-branch)",
      "Send Out",
      "Home Service",
      "Send In"
    ],
    answer: "Mission (and Mission Walk-In when completed in-branch)",
    explanation: "Mobile On-Site Service is called Mission; in-branch completion is Mission Walk-In (MISWI)."
  },
  {
    id: 12,
    prompt: "What does 'Send In' mean in HPD branch operations?",
    options: [
      "Specimens sent to HPD from hospitals or representatives",
      "Specimens sent from HPD to other clinics or countries",
      "Walk-in senior citizens",
      "Patients booking via the online store"
    ],
    answer: "Specimens sent to HPD from hospitals or representatives",
    explanation: "Send In = from hospitals / from representatives; Send Out = Hi-Precision to other clinics / countries."
  },
  {
    id: 13,
    prompt: "What does 'Send Out' mean in HPD branch operations?",
    options: [
      "Tests sent from Hi-Precision to other clinics or countries",
      "Patients sent home to fast",
      "Specimens received from veterinary clinics",
      "Corporate APE done on-site"
    ],
    answer: "Tests sent from Hi-Precision to other clinics or countries",
    explanation: "Send Out = Hi-Precision sending specimens to other clinics or countries."
  },
  {
    id: 14,
    prompt: "Which of the following is NOT an imaging procedure listed under 'Other imaging procedures'?",
    options: [
      "Prolactin (ECLIA)",
      "2D-Echo with Doppler",
      "Carotid Duplex Scan",
      "Uroflowmetry"
    ],
    answer: "Prolactin (ECLIA)",
    explanation: "Prolactin (ECLIA) is a laboratory test, not an imaging procedure."
  },
  {
    id: 15,
    prompt: "What is the validity period you must check for a PWD ID?",
    options: [
      "3 to 5 years validity",
      "1 month validity",
      "Lifetime with no expiration check",
      "10 years validity"
    ],
    answer: "3 to 5 years validity",
    explanation: "Day 1 notes specify checking PWD ID for 3–5 years validity (and apparent disability or valid ID)."
  },
  {
    id: 16,
    prompt: "If a PWD patient has an apparent disability but an expired PWD ID or no PWD ID at all, what should be presented as support?",
    options: [
      "An alternative government ID",
      "A company HR endorsement",
      "A veterinarian's request",
      "No ID is needed at all"
    ],
    answer: "An alternative government ID",
    explanation: "Per Page 4 of 6: 'For those with apparent disability only, Expired PWD ID or No PWD ID at all - present alternative government ID as support'."
  },
  {
    id: 17,
    prompt: "In HPD's Metro Cebu branch note, which branch is specifically cited under Hi-Precision Diagnostics – Metro Cebu?",
    options: [
      "Capitol Cebu",
      "D. Tuazon",
      "Las Piñas",
      "Ortigas"
    ],
    answer: "Capitol Cebu",
    explanation: "Capitol Cebu is noted under Hi-Precision Diagnostics – Metro Cebu."
  },
  {
    id: 18,
    prompt: "What is the 5% loyalty discount noted at the bottom of Page 1 for Pag-IBIG / Walk-in?",
    options: [
      "Pag-IBIG Loyalty card (5%, Walk-In)",
      "50% Senior discount",
      "Corporate APE 5% rebate",
      "Animal specimen 5% discount"
    ],
    answer: "Pag-IBIG Loyalty card (5%, Walk-In)",
    explanation: "Handwritten note on Page 1: 'Pag-IBIG loyalty type: 5%, walk-in'."
  },

  // --- TOPIC 2: FORMS & 5S PRINCIPLE (19–35) ---
  {
    id: 19,
    prompt: "What are the three main parts of the Patient Registration Slip (PRS)?",
    options: [
      "Patient Information, Test Request, and Consent Form",
      "Order Slip, Service Invoice, and Routing Slip",
      "PID, PN, and OR Number",
      "Sort, Set in Order, and Shine"
    ],
    answer: "Patient Information, Test Request, and Consent Form",
    explanation: "The PRS consists of 1) Patient Information, 2) Test Request, and 3) Consent Form."
  },
  {
    id: 20,
    prompt: "Which details are included in the 'Test Request' part of the PRS?",
    options: [
      "List of tests and Test preparation details",
      "Data Privacy and Authorization to Release Information",
      "Birth Date and Gender only",
      "OR Number and Payment Mode"
    ],
    answer: "List of tests and Test preparation details",
    explanation: "The Test Request section of the PRS lists the tests and test preparation details."
  },
  {
    id: 21,
    prompt: "When should the Gynecological and Anogenital Consent Form be filled out by patients?",
    options: [
      "When the patient will undergo Transvaginal/Transrectal Ultrasound or Pap Smear",
      "When the patient is undergoing Fasting Blood Sugar",
      "When the patient is submitting a stool sample",
      "When the patient is a corporate PEME applicant"
    ],
    answer: "When the patient will undergo Transvaginal/Transrectal Ultrasound or Pap Smear",
    explanation: "The Gynecological and Anogenital Consent Form is required for Ultrasound (Transvaginal / Transrectal) or Pap Smear."
  },
  {
    id: 22,
    prompt: "When should you give a copy of the 'Online Results - Authorization to Collect Results' form to a patient?",
    options: [
      "Only if the patient says NO (does not know how to view online / will pick up results)",
      "Always, even if the patient says YES to viewing online",
      "Only for animal specimens",
      "Only for Clinical Trial patients"
    ],
    answer: "Only if the patient says NO (does not know how to view online / will pick up results)",
    explanation: "If YES: no need to give a copy. If NO: kindly attach it to the patient's Service Invoice."
  },
  {
    id: 23,
    prompt: "Which of the following tests requires a Microbiology Request Form?",
    options: [
      "Culture and Sensitivity, Gram Stain, and Sputum AFB/DSSM",
      "Fasting Blood Sugar and Lipid Profile",
      "Chest X-Ray and ECG",
      "Prolactin (ECLIA) and PSA (ECLIA)"
    ],
    answer: "Culture and Sensitivity, Gram Stain, and Sputum AFB/DSSM",
    explanation: "Microbiology Request Form is used for Culture & Sensitivity, Gram Stain, Sputum AFB/DSSM, KOH Smear, India Ink, Strep B Antigen, CTG Identification, Environmental Analysis, Fungal C&S, and Water Analysis."
  },
  {
    id: 24,
    prompt: "Which of these tests ALSO requires a Microbiology Request Form?",
    options: [
      "KOH Smear, India Ink, and Fungal Culture and Sensitivity",
      "Urinalysis and Routine Fecalysis",
      "2D-Echo and Stress Echo",
      "HbA1c and Creatinine"
    ],
    answer: "KOH Smear, India Ink, and Fungal Culture and Sensitivity",
    explanation: "KOH Smear, India Ink, and Fungal Culture and Sensitivity are listed under Microbiology Request Form."
  },
  {
    id: 25,
    prompt: "Which environmental/water tests require the Microbiology Request Form?",
    options: [
      "Environmental Analysis and Water Analysis",
      "Upper Abdomen Ultrasound and Chest X-ray",
      "Drug Test and Semen Analysis",
      "Complete Blood Count and Platelet Count"
    ],
    answer: "Environmental Analysis and Water Analysis",
    explanation: "Environmental Analysis and Water Analysis are both listed on the Microbiology Request Form table."
  },
  {
    id: 26,
    prompt: "When should a Routing Slip be provided to a patient?",
    options: [
      "When submitting 2+ specimen types, 2+ tests in different sections, 2+ imaging procedures, OR any CHARGE transaction",
      "Only for walk-in cash patients with a single blood test",
      "Only for animal specimens",
      "Only when the patient refuses to take a photo"
    ],
    answer: "When submitting 2+ specimen types, 2+ tests in different sections, 2+ imaging procedures, OR any CHARGE transaction",
    explanation: "Routing Slip is provided for multiple specimens, multiple sections/departments, multiple imaging/medical procedures, or ANY Charge (HMO, Insurance, Corporate) transaction."
  },
  {
    id: 27,
    prompt: "If a patient's transaction is CHARGE (HMO, Insurance, or Corporate) with only ONE test, should a Routing Slip still be provided?",
    options: [
      "Yes, regardless of the other conditions",
      "No, only if there are 2 or more tests",
      "No, give a Service Invoice instead",
      "Only if the patient is a Senior Citizen"
    ],
    answer: "Yes, regardless of the other conditions",
    explanation: "Per Page 3 of 6: 'If patient's transaction is CHARGE (HMO, INSURANCE, CORPORATE) regardless of the conditions above' -> provide a Routing Slip."
  },
  {
    id: 28,
    prompt: "If a CASH walk-in patient has only ONE blood test (e.g., FBS only), do they get a Routing Slip?",
    options: [
      "No, only a Service Invoice / Order Slip (Routing Slip is for multiple tests or Charge)",
      "Yes, every cash patient gets a Routing Slip",
      "Yes, if they are under 60 years old",
      "No, they get a Microbiology Request Form"
    ],
    answer: "No, only a Service Invoice / Order Slip (Routing Slip is for multiple tests or Charge)",
    explanation: "Handwritten note on Page 3: 'Cash payment, multiple test = Routing Slip; Charge = only Routing Slip'."
  },
  {
    id: 29,
    prompt: "When should an Order Slip (OS) be given, and when is an extra copy provided?",
    options: [
      "Given to walk-in patients; provide another copy if the patient has imaging procedure/s",
      "Given only to Corporate APE patients; extra copy for blood tests",
      "Given only to HMO patients; extra copy for drug testing",
      "Given only to veterinary clinics"
    ],
    answer: "Given to walk-in patients; provide another copy if the patient has imaging procedure/s",
    explanation: "Order Slip (OS) should be given to walk-in patients, with another copy if the patient has imaging procedure(s)."
  },
  {
    id: 30,
    prompt: "To whom should a Service Invoice be given?",
    options: [
      "Walk-in patients who pay for any diagnostic procedures",
      "Corporate APE patients billed to their company",
      "HMO patients with approved LOA",
      "Send Out clinics only"
    ],
    answer: "Walk-in patients who pay for any diagnostic procedures",
    explanation: "Service Invoice is given to walk-in patients who pay for any diagnostic procedures."
  },
  {
    id: 31,
    prompt: "What are the 5 steps of the 5S Principle in order?",
    options: [
      "Sort, Set in Order, Shine, Standardize, Sustain",
      "Search, Select, Save, Submit, Sign",
      "Sort, Scan, Store, Send, Sustain",
      "Standardize, Simplify, Shine, Sort, Secure"
    ],
    answer: "Sort, Set in Order, Shine, Standardize, Sustain",
    explanation: "The 5S Principle: 1. Sort (Organization), 2. Set in Order (Orderliness), 3. Shine (Cleanliness), 4. Standardize (Adherence), 5. Sustain (Self-Discipline)."
  },
  {
    id: 32,
    prompt: "In the 5S Principle, what does 'Set in Order' mean?",
    options: [
      "Orderliness",
      "Cleanliness",
      "Self-Discipline",
      "Adherence"
    ],
    answer: "Orderliness",
    explanation: "1. Sort (Organization), 2. Set in Order (Orderliness), 3. Shine (Cleanliness), 4. Standardize (Adherence), 5. Sustain (Self-Discipline)."
  },
  {
    id: 33,
    prompt: "In the 5S Principle, what does 'Sustain' represent?",
    options: [
      "Self-Discipline",
      "Organization",
      "Cleanliness",
      "Orderliness"
    ],
    answer: "Self-Discipline",
    explanation: "5. Sustain stands for Self-Discipline."
  },
  {
    id: 34,
    prompt: "What are the three sections in the Basic Set-Up of Customer Service & Encoding?",
    options: [
      "Queuing / Customer Service Section, Encoding / Cashiering Section, and Releasing Section",
      "Laboratory, Imaging, and Pharmacy",
      "Primary, Secondary, and Tertiary",
      "Walk-In, HMO, and Corporate"
    ],
    answer: "Queuing / Customer Service Section, Encoding / Cashiering Section, and Releasing Section",
    explanation: "Per handwritten notes: 1. Queuing or Customer Service Section, 2. Encoding or Cashiering Section, 3. Releasing Section."
  },
  {
    id: 35,
    prompt: "What does the handwritten '1 doc per transaction' rule refer to?",
    options: [
      "One doctor's request / clinician per transaction",
      "One document per branch per day",
      "One drug test per company",
      "One DPA form per year"
    ],
    answer: "One doctor's request / clinician per transaction",
    explanation: "In HPD transactions, only 1 referring doctor is encoded per transaction."
  },

  // --- TOPIC 3: HPD QUEUING SYSTEM (36–48) ---
  {
    id: 36,
    prompt: "What are the two major software systems used by Customer Care Specialists at HPD?",
    options: [
      "HPD Queuing System and Web LIS",
      "SAP and Salesforce",
      "MedGrocer and Maxicare Portal",
      "Excel and Google Forms"
    ],
    answer: "HPD Queuing System and Web LIS",
    explanation: "The two major systems are the Queuing System and Web LIS."
  },
  {
    id: 37,
    prompt: "Which of the following is a function of the HPD Queuing System?",
    options: [
      "Generate a Queue Number and verify patient records from any branch",
      "Process histopathology slides",
      "Approve HMO LOAs automatically",
      "Print official BIR tax returns"
    ],
    answer: "Generate a Queue Number and verify patient records from any branch",
    explanation: "HPD Queuing System functions: Purpose of visit, Service availability, Patient test preparation, Patient record verification (any branch), Create a new patient record, Generate a Queue Number."
  },
  {
    id: 38,
    prompt: "Which of the following are the 6 Program Features of the HPD Queuing System?",
    options: [
      "Patient tab, Extraction tab, Reports, Reception monitoring, Extraction monitoring, Queue Number Generator",
      "Patient, Orders, Delete Logs, Releasing, Reference, Audit Trail",
      "Sort, Set in Order, Shine, Standardize, Sustain, Safety",
      "Walk-In, HMO, Corporate, Corporate HMO, Send In, Send Out"
    ],
    answer: "Patient tab, Extraction tab, Reports, Reception monitoring, Extraction monitoring, Queue Number Generator",
    explanation: "Those 6 are the Program Features of the HPD Queuing System (whereas Patient, Orders, Delete Logs, Releasing, Reference, Audit Trail, LOA are Web LIS features)."
  },
  {
    id: 39,
    prompt: "In the HPD Queuing System, what is the Patient Category code for REGULAR?",
    options: [
      "R0344",
      "S1815",
      "H0817",
      "C0097"
    ],
    answer: "R0344",
    explanation: "Patient Category codes: REGULAR (R0344), SENIOR/PWD (S1815), HMO/INSURANCE (H0817), CORPORATE (C0097), OTHERS (V0982)."
  },
  {
    id: 40,
    prompt: "In the HPD Queuing System, what is the Patient Category code for SENIOR/PWD?",
    options: [
      "S1815",
      "R0344",
      "H0817",
      "V0982"
    ],
    answer: "S1815",
    explanation: "SENIOR/PWD queue category code is S1815."
  },
  {
    id: 41,
    prompt: "Which patients qualify for the SENIOR/PWD (S1815) priority queue?",
    options: [
      "Senior (60+), valid PWD ID, pregnant women, infant/toddler (0–3 y/o), adult with infant/toddler, and approved LOA from HMOs",
      "Only Senior Citizens aged 70 and above",
      "Corporate APE employees",
      "Patients with HMO cards that still need approval"
    ],
    answer: "Senior (60+), valid PWD ID, pregnant women, infant/toddler (0–3 y/o), adult with infant/toddler, and approved LOA from HMOs",
    explanation: "All 6 groups are listed under SENIOR/PWD (S1815) on Page 4 of 6."
  },
  {
    id: 42,
    prompt: "Which queue category is used for a patient with an approved LOA from an HMO?",
    options: [
      "REGULAR (R0344) or SENIOR/PWD (S1815) priority",
      "HMO/INSURANCE (H0817)",
      "OTHERS (V0982)",
      "CORPORATE (C0097)"
    ],
    answer: "REGULAR (R0344) or SENIOR/PWD (S1815) priority",
    explanation: "Notice on Page 4: 'With approved LOA from HMOs' is under REGULAR (R0344) and SENIOR/PWD (S1815); H0817 is for 'With HMO card for approval' (still to be approved) or 'Under Insurance'."
  },
  {
    id: 43,
    prompt: "When should you select HMO/INSURANCE (H0817) in the Queuing System?",
    options: [
      "When the patient has an HMO card for approval or is under Insurance",
      "When the patient already has an approved LOA from yesterday",
      "When the patient is a Corporate APE employee",
      "When the patient is a VIP"
    ],
    answer: "When the patient has an HMO card for approval or is under Insurance",
    explanation: "HMO/INSURANCE (H0817) is for 'With HMO card for approval' (papa-approve pa lang) or 'Under Insurance'."
  },
  {
    id: 44,
    prompt: "What is the Queuing System Patient Category code for CORPORATE?",
    options: [
      "C0097",
      "H0817",
      "V0982",
      "R0344"
    ],
    answer: "C0097",
    explanation: "CORPORATE queue category code is C0097 (for APE/PEME under Corporate or Corporate HMO, endorsement via Sales Portal, or with HMO LOA)."
  },
  {
    id: 45,
    prompt: "Which patients fall under OTHERS (V0982) in the HPD Queuing System?",
    options: [
      "VIP (endorsed by Sales/management), Clinical Trial, Specimen brought in, and Appointment for Imaging Procedure",
      "Regular walk-in patients with no doctor's request",
      "Senior citizens and pregnant women",
      "Corporate PEME applicants"
    ],
    answer: "VIP (endorsed by Sales/management), Clinical Trial, Specimen brought in, and Appointment for Imaging Procedure",
    explanation: "OTHERS (V0982) covers VIP, Clinical Trial, Specimen brought in, and Appointment for Imaging Procedure."
  },
  {
    id: 46,
    prompt: "In the Queuing Number letter prefixes (handwritten notes), what do R, S, C, and H stand for?",
    options: [
      "R = Regular, S = Special/Senior, C = Corporate, H = HMO",
      "R = Releasing, S = Send Out, C = Cash, H = Home Service",
      "R = Referral, S = Stool, C = Chemistry, H = Hematology",
      "R = Remarks, S = Source, C = Clinic, H = Histopath"
    ],
    answer: "R = Regular, S = Special/Senior, C = Corporate, H = HMO",
    explanation: "Per handwritten notes on Page 3: R = Reg, S = Special, C = Corporate, H = HMO."
  },
  {
    id: 47,
    prompt: "What keyboard shortcut is noted in the training for typing 'Ñ' (enye) in patient names?",
    options: [
      "Alt + 165",
      "Ctrl + N",
      "Alt + 123",
      "Shift + F5"
    ],
    answer: "Alt + 165",
    explanation: "Handwritten note on notebook page 2: 'Alt 165' for Ñ."
  },
  {
    id: 48,
    prompt: "What are the items in the '5 Point Check' when verifying a patient's record?",
    options: [
      "Name, Contact Number, Birthdate, Address (and Middle Name/Verification)",
      "Patient Type, Source, OR Number, Price, Discount",
      "Sort, Set in Order, Shine, Standardize, Sustain",
      "CM, HEMA, SERO, CHEM, IMMUNO"
    ],
    answer: "Name, Contact Number, Birthdate, Address (and Middle Name/Verification)",
    explanation: "Handwritten 5-point check: Name, # (Contact No.), B-day (Birthdate), Address."
  },

  // --- TOPIC 3: WEB LIS — SEARCHING, REGISTRATION, CUSTOMER BILLS (49–76) ---
  {
    id: 49,
    prompt: "Which of the following are the 7 Program Features of Web LIS?",
    options: [
      "Patient, Orders, Delete Logs, Releasing, Reference, Audit Trail, LOA",
      "Patient tab, Extraction tab, Reports, Reception monitoring, Extraction monitoring, Queue Generator",
      "Walk-In, Senior, PWD, Member, Animal, HMO, Corporate",
      "PRS, Consent Form, Routing Slip, Order Slip, Service Invoice, Micro Form, Online Results"
    ],
    answer: "Patient, Orders, Delete Logs, Releasing, Reference, Audit Trail, LOA",
    explanation: "Web LIS Program Features: 1. Patient, 2. Orders, 3. Delete Logs, 4. Releasing, 5. Reference, 6. Audit Trail, 7. LOA."
  },
  {
    id: 50,
    prompt: "In Web LIS, how do you double-check a patient's existing record after searching by name and birthdate?",
    options: [
      "Verify their middle name or birth date",
      "Ask for their mother's maiden blood type",
      "Check only their queue number",
      "Create a new PID immediately"
    ],
    answer: "Verify their middle name or birth date",
    explanation: "Per Page 3/4 of 6: 'Double-check the patient's record by verifying their middle name or birth date.'"
  },
  {
    id: 51,
    prompt: "If MORE THAN ONE Patient ID (PID) is encountered for the same patient, what should you do?",
    options: [
      "No need to select which PID to use; indicate 'PX HAS MULTIPLE PIDs' in the Remarks/Notes field",
      "Delete the older PID using Delete Logs",
      "Create a third PID",
      "Refuse to process the transaction"
    ],
    answer: "No need to select which PID to use; indicate 'PX HAS MULTIPLE PIDs' in the Remarks/Notes field",
    explanation: "Per Page 4 of 6: If more than one PID is encountered, indicate 'PX HAS MULTIPLE PIDs' in the Remarks/Notes field."
  },
  {
    id: 52,
    prompt: "If a patient has a suffix (e.g., Jr., Sr., II), where do you encode it in Web LIS?",
    options: [
      "In the First Name field, right after the first name (e.g., First Name: JUAN JR DE JESUS)",
      "In the Last Name field before the surname",
      "In the Remarks field only",
      "In the Telephone No. field"
    ],
    answer: "In the First Name field, right after the first name (e.g., First Name: JUAN JR DE JESUS)",
    explanation: "Per Page 3 of 6: 'If the patient has suffix (e.g. Jr., Sr., II), enter it in the First Name field' -> Last Name: DELA CRUZ, First Name: JUAN JR DE JESUS."
  },
  {
    id: 53,
    prompt: "How do you encode an ANIMAL/PET's name in Web LIS (using Juan Dela Cruz's dog named Hachiko)?",
    options: [
      "Last Name: HACHIKO-DOG | First Name: (JUAN DELA CRUZ)",
      "Last Name: DELA CRUZ | First Name: HACHIKO",
      "Last Name: DOG | First Name: JUAN DELA CRUZ",
      "Last Name: (JUAN DELA CRUZ) | First Name: HACHIKO-DOG"
    ],
    answer: "Last Name: HACHIKO-DOG | First Name: (JUAN DELA CRUZ)",
    explanation: "Per Page 3 of 6: Pet's name + animal type in Last Name (HACHIKO-DOG); owner's name in parentheses in First Name ((JUAN DELA CRUZ))."
  },
  {
    id: 54,
    prompt: "In Web LIS Patient Registration, what is the character limit for the Last Name* field?",
    options: [
      "Limited to 25 characters",
      "Limited to 23 characters",
      "Limited to 15 characters",
      "Unlimited characters"
    ],
    answer: "Limited to 25 characters",
    explanation: "Last Name* is limited to 25 characters; First Name* (first + middle name) is limited to 23 characters."
  },
  {
    id: 55,
    prompt: "In Web LIS Patient Registration, what is the character limit for the First Name* field (first name + middle name)?",
    options: [
      "Limited to 23 characters",
      "Limited to 25 characters",
      "Limited to 50 characters",
      "Limited to 10 characters"
    ],
    answer: "Limited to 23 characters",
    explanation: "First Name* (first name and middle name) is limited to 23 characters."
  },
  {
    id: 56,
    prompt: "What date format must be used when encoding Birth date/Age* in Web LIS?",
    options: [
      "MM-DD-YYYY",
      "DD-MM-YYYY",
      "YYYY-MM-DD",
      "MM/YY"
    ],
    answer: "MM-DD-YYYY",
    explanation: "Encode Birth date using MM-DD-YYYY; the system automatically computes age."
  },
  {
    id: 57,
    prompt: "For a patient with an EXISTING record, what do you click/use for the Signed DPA Form* date?",
    options: [
      "USE DATE TODAY",
      "Leave it blank",
      "Use the patient's birth date",
      "Use the original 2024 date only"
    ],
    answer: "USE DATE TODAY",
    explanation: "Per Page 4 of 6: For patients with existing record, click 'USE DATE TODAY' for the Signed DPA Form."
  },
  {
    id: 58,
    prompt: "If a patient has no Telephone No.*, what should you encode in that required field?",
    options: [
      "0 or N/A",
      "Leave it completely blank",
      "9999999",
      "Same as OR Number"
    ],
    answer: "0 or N/A",
    explanation: "Per Page 4 of 6: 'Telephone No.* – Encode patient or guardian's telephone number. Encode 0 or N/A if none.'"
  },
  {
    id: 59,
    prompt: "When does the Sr. Citizen ID* field / START WEB CAM trigger appear in Web LIS?",
    options: [
      "Only for patients aged 60 and above",
      "For all patients aged 50 and above",
      "For all Walk-In patients",
      "Only for Corporate patients"
    ],
    answer: "Only for patients aged 60 and above",
    explanation: "Per Page 4 of 6: 'This field only appears for patients aged 60 and above.'"
  },
  {
    id: 60,
    prompt: "What is the correct format for encoding a Senior Citizen ID in Web LIS?",
    options: [
      "SC#4434 (ID code followed by # and ID number)",
      "SENIOR-4434",
      "#4434-SC",
      "4434 ONLY"
    ],
    answer: "SC#4434 (ID code followed by # and ID number)",
    explanation: "Indicate the ID code (SC) then '#' before the ID number (e.g., SC#4434)."
  },
  {
    id: 61,
    prompt: "What must be encoded in the PWD ID field to make the START WEB CAM button appear?",
    options: [
      "The ID number and issued date (e.g., #137404-01234567 / ISSUED: 05-12-2021)",
      "The patient's employer name",
      "The doctor's license number",
      "Only the word 'PWD'"
    ],
    answer: "The ID number and issued date (e.g., #137404-01234567 / ISSUED: 05-12-2021)",
    explanation: "PWD ID requires encoding both the ID number and the issued date to make START WEB CAM appear."
  },
  {
    id: 62,
    prompt: "In the Web LIS ID Code table, what ID code is used for Driver's License?",
    options: [
      "LTD",
      "DL",
      "LTO",
      "DRV"
    ],
    answer: "LTD",
    explanation: "Per the ID Code table on Page 4 of 6: Driver's License = LTD (e.g., LTD# C04-02-0000000)."
  },
  {
    id: 63,
    prompt: "In the Web LIS ID Code table, what ID code is used for PhilHealth ID and PhilID (National ID)?",
    options: [
      "PHIC for PhilHealth ID; PSN for PhilID",
      "PHIL for PhilHealth ID; NID for PhilID",
      "PH for PhilHealth ID; PID for PhilID",
      "SSS for PhilHealth ID; TIN for PhilID"
    ],
    answer: "PHIC for PhilHealth ID; PSN for PhilID",
    explanation: "Per ID Code table: PhilHealth ID = PHIC, Postal ID = PID, Phil ID = PSN."
  },
  {
    id: 64,
    prompt: "In Web LIS, how should the HMO Card No. be encoded?",
    options: [
      "HMO type, card number, and company name (e.g., MAXICARE: 1168-0110-1234-4321 / HEWL)",
      "Card number only without HMO name",
      "Company address only",
      "Doctor's name and OR number"
    ],
    answer: "HMO type, card number, and company name (e.g., MAXICARE: 1168-0110-1234-4321 / HEWL)",
    explanation: "Per Page 4 of 6: Encode HMO type, card number, and company name."
  },
  {
    id: 65,
    prompt: "What is the proper script/procedure when taking a Patient's Photo in Web LIS?",
    options: [
      "Inform the patient that his/her photo will be taken for record purposes (instead of asking permission)",
      "Ask 'Is it okay if I take your picture?' and skip if they say no",
      "Take the photo secretly without telling them",
      "Only take photos for Senior Citizens"
    ],
    answer: "Inform the patient that his/her photo will be taken for record purposes (instead of asking permission)",
    explanation: "Per Page 4 of 6: 'Inform the patient that his/her photo will be taken for record purposes, instead of asking for permission.'"
  },
  {
    id: 66,
    prompt: "Which patient type is EXEMPTED from the mandatory Patient's Photo procedure?",
    options: [
      "Clinical Trial",
      "Corporate APE/PEME",
      "Walk-In Regular",
      "HMO/Insurance"
    ],
    answer: "Clinical Trial",
    explanation: "Per Page 4 of 6: 'this is only a required procedure for all patient types, however, this is a required procedure for corporate clients (except for Clinical Trial).'"
  },
  {
    id: 67,
    prompt: "On the Customer Bills Page, can the PID (Patient ID) field be manually edited?",
    options: [
      "No, it cannot be edited; the system automatically assigns a PID upon saving a new patient record",
      "Yes, the encoder types any 6-digit number",
      "Yes, only for Corporate patients",
      "Yes, by clicking Delete Logs"
    ],
    answer: "No, it cannot be edited; the system automatically assigns a PID upon saving a new patient record",
    explanation: "PID cannot be edited; the system automatically assigns a Patient ID upon saving."
  },
  {
    id: 68,
    prompt: "On the Customer Bills Page, what is the default Patient Type?",
    options: [
      "Walk-In",
      "Corporate",
      "HMO/Insurance",
      "Corporate HMO"
    ],
    answer: "Walk-In",
    explanation: "Per Page 4 of 6: '3. Patient Type – The default is Walk-In.'"
  },
  {
    id: 69,
    prompt: "What is the exact format for encoding Clinician's Name on the Customer Bills Page?",
    options: [
      "(LAST NAME)(COMMA)(SPACE)(GIVEN NAME) — e.g., PE, ANGELIQUE",
      "(GIVEN NAME) (LAST NAME) — e.g., ANGELIQUE PE",
      "DR. (LAST NAME) — e.g., DR. PE",
      "(FIRST INITIAL). (LAST NAME) — e.g., A. PE"
    ],
    answer: "(LAST NAME)(COMMA)(SPACE)(GIVEN NAME) — e.g., PE, ANGELIQUE",
    explanation: "Format: (LAST NAME) (COMMA) (SPACE) (GIVEN NAME), e.g., PE, ANGELIQUE."
  },
  {
    id: 70,
    prompt: "What does the 'Clinical Info' field on the Customer Bills Page contain?",
    options: [
      "Data needed by the Laboratory / Imaging Department to process the sample or procedure (e.g., LM, LMP)",
      "The cashier's shift schedule",
      "The patient's GCash reference number",
      "The company's billing address"
    ],
    answer: "Data needed by the Laboratory / Imaging Department to process the sample or procedure (e.g., LM, LMP)",
    explanation: "Clinical Info is data needed by the Lab/Imaging Dept (such as LM = Last Meal, LMP = Last Menstrual Period)."
  },
  {
    id: 71,
    prompt: "For WALK-IN patients, what information is encoded in the 'Remarks' field?",
    options: [
      "PX email address (if email dispatch), PX address (if send to Px's address), or Doctor's name (if not tagged in system)",
      "Company address and HR email",
      "Only the OR Number",
      "Only the 5S checklist"
    ],
    answer: "PX email address (if email dispatch), PX address (if send to Px's address), or Doctor's name (if not tagged in system)",
    explanation: "Per Page 4 of 6 under Remarks (WALK-IN): PX email, PX address, and Doctor's name if not tagged in the system."
  },
  {
    id: 72,
    prompt: "For HMO/INSURANCE and CORPORATE transactions, what is encoded in the 'Remarks' field?",
    options: [
      "Data needed by Accounting, Sales, or Releasing Dept (Company address, ID Presented)",
      "Only 'No Doctor'",
      "The patient's fasting hours only",
      "The pet's breed"
    ],
    answer: "Data needed by Accounting, Sales, or Releasing Dept (Company address, ID Presented)",
    explanation: "Per Page 4 of 6 under Remarks (HMO/INSURANCE/CORPORATE): Company address, ID Presented."
  },
  {
    id: 73,
    prompt: "What should be input in the 'Accounting Reference Number' field for HMO transactions?",
    options: [
      "The HMO Approval Code",
      "The patient's PhilHealth ID",
      "The doctor's PRC number",
      "The Queue Number (PN)"
    ],
    answer: "The HMO Approval Code",
    explanation: "Per notebook page 1 & Page 5 of 6: Accounting Ref Num = HMO Approval Code."
  },
  {
    id: 74,
    prompt: "Which of the following is a valid Payment Reference Type in the Web LIS payment reference dropdown?",
    options: [
      "GCASH, MAYA QR, STARPAY, Employee ID, Flight No., Cif, Original Lab Number",
      "Bitcoin, PayPal, Check Only",
      "Senior ID, PWD ID, Passport",
      "R0344, S1815, H0817"
    ],
    answer: "GCASH, MAYA QR, STARPAY, Employee ID, Flight No., Cif, Original Lab Number",
    explanation: "Page 5 of 6 shows the Ref. Type dropdown: Cif, Flight No., Employee ID, GCASH, MAYA QR, STARPAY, ORIGINAL LAB NUMBER."
  },
  {
    id: 75,
    prompt: "How is the 'Payment Mode' field determined on the Customer Bills Page?",
    options: [
      "It is auto-selected depending on the Source",
      "It must always be manually typed as 'CASH'",
      "It is chosen by the Laboratory Technologist",
      "It is left blank until releasing"
    ],
    answer: "It is auto-selected depending on the Source",
    explanation: "Per Page 4 of 6: '10. Payment Mode – auto-selected depending on the source.'"
  },
  {
    id: 76,
    prompt: "When checking a patient's previous record in Web LIS, which dropdown options (number of months/years) are shown in the handout?",
    options: [
      "2, 5, 8",
      "1, 3, 6",
      "10, 20, 30",
      "3, 6, 12"
    ],
    answer: "2, 5, 8",
    explanation: "Per Page 4 of 6 item 2: 'click the dropdown arrow and choose among the option (2, 5, 8)'."
  },

  // --- TOPIC 4: LAB & IMAGING TESTS, PREPARATIONS, CONTAINERS, SECTIONS (77–100) ---
  {
    id: 77,
    prompt: "In Web LIS, which menu path do you navigate to answer queries about test prices, preparations, schedules, and availability?",
    options: [
      "WEB LIS – REFERENCE – LAB TEST INFO",
      "WEB LIS – DELETE LOGS – AUDIT TRAIL",
      "QUEUING SYSTEM – EXTRACTION TAB",
      "WEB LIS – RELEASING – LOA"
    ],
    answer: "WEB LIS – REFERENCE – LAB TEST INFO",
    explanation: "Per Topic 4 (Page 5 of 6): Navigate to WEB LIS – REFERENCE – LAB TEST INFO."
  },
  {
    id: 78,
    prompt: "What is the role of a Customer Care Specialist when answering test queries under Topic 4?",
    options: [
      "The 'information center' for test prices, promotions, preparations, schedules, and availability",
      "The physician who diagnoses the patient",
      "The phlebotomist who extracts blood",
      "The radiologist who reads X-rays"
    ],
    answer: "The 'information center' for test prices, promotions, preparations, schedules, and availability",
    explanation: "Topic 4 states: 'As a Customer Care Specialist, you will be the information center.'"
  },
  {
    id: 79,
    prompt: "What is the Laboratory Section, Patient Preparation, and Collection Container for FBS (Fasting Blood Sugar)?",
    options: [
      "Chemistry | 8–12 hrs fasting (water intake allowed) | Gold tube",
      "Hematology | No fasting | Lavender tube",
      "Clinical Microscopy | Full bladder | Clean container",
      "Immunology | 2–7 days abstinence | Wide-mouth container"
    ],
    answer: "Chemistry | 8–12 hrs fasting (water intake allowed) | Gold tube",
    explanation: "FBS: Intended to check blood sugar / detect diabetes; Chemistry; 8–12 hrs fasting (water intake); Gold tube."
  },
  {
    id: 80,
    prompt: "What is the Patient Preparation and Collection Container for a Lipid Profile?",
    options: [
      "Fasting 10–12 hrs | Gold tube (Chemistry)",
      "Fasting 2–4 hrs | Green tube (Hematology)",
      "No fasting | Clean leak-proof container (CM)",
      "Full bladder | Ultrasound gel"
    ],
    answer: "Fasting 10–12 hrs | Gold tube (Chemistry)",
    explanation: "Lipid Profile: Chemistry section, 10–12 hrs fasting, Gold tube."
  },
  {
    id: 81,
    prompt: "Which two tests in a Lipid Profile can be ordered individually, and which 5 are part of the full Lipid Profile?",
    options: [
      "Individual: Cholesterol, Triglycerides | Lipid: HDL, Non-HDL, LDL, VLDL, Chol/HDL",
      "Individual: FBS, HbA1c | Lipid: CBC, Platelet",
      "Individual: HDL, LDL | Lipid: Cholesterol, Triglycerides",
      "Individual: Prolactin, PSA | Lipid: BUN, Creatinine"
    ],
    answer: "Individual: Cholesterol, Triglycerides | Lipid: HDL, Non-HDL, LDL, VLDL, Chol/HDL",
    explanation: "Per notebook page 1: Cholesterol and Triglycerides can be individual; HDL, Non-HDL, LDL, VLDL, Chol/HDL are under Lipid."
  },
  {
    id: 82,
    prompt: "What is the Laboratory Section and Patient Preparation for Urinalysis?",
    options: [
      "Clinical Microscopy | Midstream clean-catch collection; after 3 days of last mens (4th day)",
      "Chemistry | 8–12 hrs fasting",
      "Hematology | 10–12 hrs fasting",
      "Bacteriology | 2–7 days sexual abstinence"
    ],
    answer: "Clinical Microscopy | Midstream clean-catch collection; after 3 days of last mens (4th day)",
    explanation: "Urinalysis: Clinical Microscopy; midstream clean-catch; after 3 days of last menstruation (4th day); clean, leak-proof container."
  },
  {
    id: 83,
    prompt: "What is the difference between URINAL and URINUF in HPD notes?",
    options: [
      "URINAL is manual counting; URINUF is automated",
      "URINAL is for animals; URINUF is for seniors",
      "URINAL is blood; URINUF is stool",
      "URINAL is for corporate; URINUF is for HMO"
    ],
    answer: "URINAL is manual counting; URINUF is automated",
    explanation: "Notebook page 1: 'URINAL - manual counting', 'URINUF - automated'."
  },
  {
    id: 84,
    prompt: "What urine collection container/aid is used specifically for a TODDLER?",
    options: [
      "Weebag",
      "Gold tube",
      "Pre-weighed wide-mouth container",
      "Microbiology swab"
    ],
    answer: "Weebag",
    explanation: "Notebook page 1: 'FOR TODDLER: WEEBAG'."
  },
  {
    id: 85,
    prompt: "For Routine Fecalysis, how soon must MUSHY / WATERY feces vs FORMED feces be brought to the lab?",
    options: [
      "Mushy/watery: within 30 minutes | Formed: within 1 hour",
      "Mushy/watery: within 6 hours | Formed: within 24 hours",
      "Mushy/watery: within 1 hour | Formed: within 30 minutes",
      "Both within 12 hours"
    ],
    answer: "Mushy/watery: within 30 minutes | Formed: within 1 hour",
    explanation: "Per Page 5 of 6 & notebook page 1: 30 mins (mushy/watery) and 1 hr (formed); clean, leak-proof container."
  },
  {
    id: 86,
    prompt: "What is the Intended Use and Laboratory Section of Routine Fecalysis?",
    options: [
      "To check for parasite infection, worms & ova | Clinical Microscopy",
      "To check blood sugar | Chemistry",
      "To check heart electrical activity | Imaging",
      "To check male fertility | Hematology"
    ],
    answer: "To check for parasite infection, worms & ova | Clinical Microscopy",
    explanation: "Routine Fecalysis: Intended Use = parasite infection, worm & ova; Lab Section = Clinical Microscopy."
  },
  {
    id: 87,
    prompt: "What is the Patient Preparation for Semen Analysis?",
    options: [
      "2–7 days of sexual abstinence",
      "8–12 hours of fasting",
      "Full bladder (drink 4–6 glasses of water)",
      "After 3 days of last menstruation"
    ],
    answer: "2–7 days of sexual abstinence",
    explanation: "Semen Analysis requires 2–7 days of sexual abstinence."
  },
  {
    id: 88,
    prompt: "What is the Intended Use, Lab Section, and Container for Semen Analysis?",
    options: [
      "Male fertility / post-vasectomy | Clinical Microscopy | Pre-weighed clean wide-mouth container",
      "UTI detection | Chemistry | Gold tube",
      "TB detection | Bacteriology | Sputum cup",
      "Prostate cancer screening | Immunology | Lavender tube"
    ],
    answer: "Male fertility / post-vasectomy | Clinical Microscopy | Pre-weighed clean wide-mouth container",
    explanation: "Semen Analysis: Male fertility/post-vasectomy, Clinical Microscopy, pre-weighed clean wide-mouth container (provided by HP)."
  },
  {
    id: 89,
    prompt: "What is the Patient Preparation for a Lower Abdomen Ultrasound (UTZ)?",
    options: [
      "Full bladder",
      "No food intake for at least 6 hours",
      "8–12 hours fasting with empty bladder",
      "2–7 days sexual abstinence"
    ],
    answer: "Full bladder",
    explanation: "Lower Abdomen Ultrasound requires a full bladder."
  },
  {
    id: 90,
    prompt: "What organs are covered in Lower Abdomen Male (LAM) vs Lower Abdomen Female (LAF) Ultrasound?",
    options: [
      "LAM: KUB + Prostate | LAF: KUB + Ovaries/Uterus",
      "LAM: Liver + Spleen | LAF: Heart + Lungs",
      "LAM: Thyroid + Parotid | LAF: Breast + Axilla",
      "LAM: Brain + Neck | LAF: Spine + Knees"
    ],
    answer: "LAM: KUB + Prostate | LAF: KUB + Ovaries/Uterus",
    explanation: "Per Page 5 of 6 notes: KUB + Prostate = Lower Abdomen Male (LAM); KUB + Ovaries/Uterus = Lower Abdomen Female (LAF)."
  },
  {
    id: 91,
    prompt: "What is the Patient Preparation for an Upper Abdomen Ultrasound?",
    options: [
      "No food intake for at least 6 hours",
      "Full bladder only (no fasting)",
      "30 minutes after last meal",
      "No preparation needed"
    ],
    answer: "No food intake for at least 6 hours",
    explanation: "Upper Abdomen Ultrasound requires no food intake for at least 6 hours."
  },
  {
    id: 92,
    prompt: "What structures are examined in an Upper Abdomen Ultrasound?",
    options: [
      "HBT (Liver, Pancreas, Gallbladder, Common Bile Duct) + Spleen",
      "KUB + Prostate + Ovaries",
      "Lungs and Ribs",
      "Carotid Arteries"
    ],
    answer: "HBT (Liver, Pancreas, Gallbladder, Common Bile Duct) + Spleen",
    explanation: "Upper Abdomen UTZ examines HBT (Liver, Pancreas, Gallbladder, Common Bile Duct) + Spleen."
  },
  {
    id: 93,
    prompt: "What is the Patient Preparation for a Whole Abdomen Ultrasound?",
    options: [
      "Full bladder + No food intake for 6 hours",
      "Full bladder only",
      "No food intake for 12 hours + empty bladder",
      "2–7 days abstinence"
    ],
    answer: "Full bladder + No food intake for 6 hours",
    explanation: "Whole Abdomen Ultrasound combines Lower + Upper Abdomen: Full bladder + No food intake for 6 hours."
  },
  {
    id: 94,
    prompt: "When asking a female patient about her Last Menstrual Period (LMP), what specific question is noted in your Day 1 training?",
    options: [
      "'Ma'am, kailan ang first at last day ng last menstruation?'",
      "'Ma'am, ano ang blood type niyo?'",
      "'Ma'am, saan kayo nagtatrabaho?'",
      "'Ma'am, may senior card po ba kayo?'"
    ],
    answer: "'Ma'am, kailan ang first at last day ng last menstruation?'",
    explanation: "Notebook page 2: 'Maam kaylan ang first ang last day ng last menstruation'."
  },
  {
    id: 95,
    prompt: "In Web LIS Remarks/Clinical Info, what do 'LM' and 'LMP' stand for?",
    options: [
      "LM = Last Meal; LMP = Last Menstrual Period",
      "LM = Lab Manager; LMP = Lab Medical Procedure",
      "LM = Lower Male; LMP = Lower Male Prostate",
      "LM = Lipid Profile; LMP = Liver Panel"
    ],
    answer: "LM = Last Meal; LMP = Last Menstrual Period",
    explanation: "Page 4 of 6: 'LM (last meal), LMP (last menstrual period)'."
  },
  {
    id: 96,
    prompt: "Which methodology is used for Prolactin and PSA as shown on Page 5 of 6?",
    options: [
      "ECLIA",
      "Manual Counting",
      "X-Ray",
      "Microbiology Culture"
    ],
    answer: "ECLIA",
    explanation: "Page 5 of 6 lists PROLACTIN (ECLIA) and PSA (ECLIA)."
  },
  {
    id: 97,
    prompt: "In the Web LIS ID Code table, what ID code is used for UMID Card and Voter's ID?",
    options: [
      "UMID for UMID Card; VIN for Voter's ID",
      "UMD for UMID Card; VID for Voter's ID",
      "SSS for UMID Card; TIN for Voter's ID",
      "PRC for UMID Card; OFW for Voter's ID"
    ],
    answer: "UMID for UMID Card; VIN for Voter's ID",
    explanation: "ID Code table: UMID Card = UMID, Voter's ID = VIN."
  },
  {
    id: 98,
    prompt: "For a Walk-In patient paying CASH, what should the Customer Care Specialist always ask after confirming Cash as mode of payment?",
    options: [
      "Ask if they have an ID for a discount (e.g., Senior, PWD, Member)",
      "Ask for their company HR endorsement",
      "Ask for an HMO Approval Code",
      "Skip the PRS"
    ],
    answer: "Ask if they have an ID for a discount (e.g., Senior, PWD, Member)",
    explanation: "Notebook page 2: 'CASH: IF YES - ASK FOR DISCOUNT IF THEY HAVE ID'."
  },
  {
    id: 99,
    prompt: "In the Queuing System, which group is priority ('NUM ONLY')?",
    options: [
      "Senior, PWD, Pregnant, Toddler, Adult with Infant, and Approved LOA from HMOs",
      "Patients still waiting for HMO approval",
      "Regular walk-in adults aged 20–59",
      "Send Out specimens"
    ],
    answer: "Senior, PWD, Pregnant, Toddler, Adult with Infant, and Approved LOA from HMOs",
    explanation: "Notebook page 2 & Page 4: Priority = Senior, PWD, Preg, Toddler, Adult with infant, Approved LOA from HMOs."
  },
  {
    id: 100,
    prompt: "Which of the following is TRUE about the 'Clinician's Name' and 'Doctor's Name not tagged in system'?",
    options: [
      "Clinician's Name is formatted 'LASTNAME, GIVENNAME'; if not tagged in the system, use REFERRAL and put the doctor's name in Remarks",
      "Always leave Remarks blank if the doctor is not in the system",
      "Type 'FIRSTNAME LASTNAME' in all lowercase",
      "Create a new Patient ID for the doctor"
    ],
    answer: "Clinician's Name is formatted 'LASTNAME, GIVENNAME'; if not tagged in the system, use REFERRAL and put the doctor's name in Remarks",
    explanation: "Per Page 4 of 6: Clinician's Name = (LAST NAME), (GIVEN NAME); if not tagged in system, use REFERRAL and encode Doctor's name in Remarks."
  }
];
