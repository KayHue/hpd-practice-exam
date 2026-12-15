const PATIENT_TYPES = [
  "WALK-IN",
  "HMO/INSURANCE",
  "CORPORATE",
  "CORPORATE HMO"
];

const SOURCE_GROUPS = [
  {
    label: "Walk-In — REFERRAL (No Request / Doctor Not Tagged / Prefers Not to Encode)",
    options: [
      "REFERRAL",
      "REFERRAL (SENIOR)",
      "REFERRAL (PWD)",
      "REFERRAL (MEMBER)",
      "REFERRAL (ANIMAL)"
    ]
  },
  {
    label: "Walk-In — DOCTORS REFERRAL (Tagged Doctor's Request)",
    options: [
      "DOCTORS REFERRAL (WI)",
      "DOCTORS REFERRAL (WI-SENIOR)",
      "DOCTORS REFERRAL (PWD)",
      "DOCTORS REFERRAL (MEMBER)",
      "DOCTORS REFERRAL (WI-ANIMAL)"
    ]
  },
  {
    label: "HMO / Insurance",
    options: [
      "MAXICARE",
      "MAXICARE (SENIOR)",
      "INTELLICARE (ASALUS)",
      "INTELLICARE (ASALUS) PWD",
      "INTELLICARE (ASALUS) SENIOR",
      "SUNLIFE"
    ]
  },
  {
    label: "Corporate",
    options: [
      "ABC (APE)",
      "MEDGROCER-ACCENTURE (APE)",
      "MEDGROCER-ACCENTURE (PEME)",
      "MEDGROCER-ACCENTURE (DT)",
      "PUNONGBAYAN & ARAULLO (APE)",
      "PUNONGBAYAN & ARAULLO (PEME)",
      "PUNONGBAYAN & ARAULLO (ECU)",
      "ARLINGTON MEMORIAL CHAPELS INC (APE) - MISWI"
    ]
  },
  {
    label: "Corporate HMO",
    options: [
      "MAXICARE-AFNI PHILIPPINES INC (PEME)",
      "INTELLICARE (ABENSON INC) APE",
      "INTELLICARE (ABENSON INC) ECU",
      "INTELLICARE (ABENSON LIBERTY APPLIANCE) APE",
      "INTELLICARE (ABENSON VENTURES INC) APE",
      "MAXICARE (ABS CBN SHARED SERVICES CENTER) APE",
      "MAXICARE (AIQON UNICORP INC) APE",
      "MAXICARE (ALPHA CENTURY CONSULTANCY INC) APE"
    ]
  }
];

const BASE_SCENARIOS = [
  {
    id: 1,
    prompt: "A 43-year-old patient is requesting Fasting Blood Sugar (FBS) without a doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL",
    explanation: "Regular walk-in (0–59 yrs) with no doctor's request uses WALK-IN and REFERRAL."
  },
  {
    id: 2,
    prompt: "A 67-year-old patient is requesting an ECG test ordered by his doctor (referring doctor is tagged in the system).",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (WI-SENIOR)",
    explanation: "Senior citizen (60+) with a tagged doctor's request uses WALK-IN and DOCTORS REFERRAL (WI-SENIOR)."
  },
  {
    id: 3,
    prompt: "A 30-year-old patient is requesting a laboratory test ordered by his doctor, but the doctor's name is NOT found in the system.",
    patientType: "WALK-IN",
    source: "REFERRAL",
    explanation: "When the referring doctor is NOT YET TAGGED in the system, use REFERRAL (and encode the doctor's name in Remarks)."
  },
  {
    id: 4,
    prompt: "A 28-year-old patient has a doctor's request for CBC and Urinalysis, but prefers NOT to encode the clinician's name.",
    patientType: "WALK-IN",
    source: "REFERRAL",
    explanation: "A patient who PREFERS NOT TO ENCODE the clinician's name is tagged under REFERRAL."
  },
  {
    id: 5,
    prompt: "A 65-year-old patient with a PH Senior Citizen ID wants a Lipid Profile without any doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL (SENIOR)",
    explanation: "Senior walk-in patient without a doctor's request uses WALK-IN and REFERRAL (SENIOR)."
  },
  {
    id: 6,
    prompt: "A 73-year-old patient with a PWD card was ordered by their doctor (tagged in the system) to take a Fasting Blood Sugar Test.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (WI-SENIOR)",
    explanation: "Because the patient is 73 years old (Senior), Senior classification takes precedence over PWD: DOCTORS REFERRAL (WI-SENIOR)."
  },
  {
    id: 7,
    prompt: "A 34-year-old patient with a valid PWD ID (within 3–5 years validity) requests an X-ray without a doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL (PWD)",
    explanation: "PWD walk-in patient with a valid PWD ID and no doctor's request uses WALK-IN and REFERRAL (PWD)."
  },
  {
    id: 8,
    prompt: "A 40-year-old patient with a valid PWD ID was ordered by his doctor (tagged in the system) to undergo an ECG and Chest X-ray.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (PWD)",
    explanation: "PWD walk-in with a tagged doctor's request uses DOCTORS REFERRAL (PWD) — note there is no 'WI-' prefix for PWD."
  },
  {
    id: 9,
    prompt: "A 52-year-old patient with a valid PWD ID has a doctor's request, but the referring doctor is NOT yet tagged in the system.",
    patientType: "WALK-IN",
    source: "REFERRAL (PWD)",
    explanation: "Even with a doctor's request, if the doctor is NOT tagged in the system, fall back to REFERRAL (PWD) and note the doctor in Remarks."
  },
  {
    id: 10,
    prompt: "A 26-year-old patient with a PWD card wants to pay personally for Basic 5 laboratory tests and a drug test before applying for a job (no company endorsement).",
    patientType: "WALK-IN",
    source: "REFERRAL (PWD)",
    explanation: "Paying personally without company HR endorsement is WALK-IN (not Corporate). With no doctor's request and a valid PWD ID, use REFERRAL (PWD)."
  },
  {
    id: 11,
    prompt: "A 45-year-old Pag-IBIG Loyalty / HPD Member requests a routine Urinalysis without a doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL (MEMBER)",
    explanation: "Walk-in Member without a doctor's request uses WALK-IN and REFERRAL (MEMBER)."
  },
  {
    id: 12,
    prompt: "A 38-year-old HPD Member has a doctor's request (referring doctor is tagged in the system) for a Thyroid Panel.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (MEMBER)",
    explanation: "Walk-in Member with a tagged doctor's request uses DOCTORS REFERRAL (MEMBER) — note there is no 'WI-' prefix for MEMBER."
  },
  {
    id: 13,
    prompt: "A 29-year-old HPD Member has a doctor's request, but the clinician's name is NOT found in the system.",
    patientType: "WALK-IN",
    source: "REFERRAL (MEMBER)",
    explanation: "Because the doctor is not tagged in the system, use REFERRAL (MEMBER) and put the doctor's name in Remarks."
  },
  {
    id: 14,
    prompt: "A nurse in a veterinary clinic brought a blood sample of a dog with a doctor's (veterinarian's) request tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (WI-ANIMAL)",
    explanation: "Animal specimen with a tagged doctor's request uses WALK-IN and DOCTORS REFERRAL (WI-ANIMAL)."
  },
  {
    id: 15,
    prompt: "A female client brought a urine sample of her cat without a doctor's request because she needed the results before going to a veterinarian.",
    patientType: "WALK-IN",
    source: "REFERRAL (ANIMAL)",
    explanation: "Animal specimen without a doctor's request uses WALK-IN and REFERRAL (ANIMAL)."
  },
  {
    id: 16,
    prompt: "A 35-year-old patient has a doctor's request for laboratory tests and wants to use her personal Maxicare HMO card.",
    patientType: "HMO/INSURANCE",
    source: "MAXICARE",
    explanation: "Personal HMO card usage is categorized under HMO/INSURANCE with the HMO provider name: MAXICARE."
  },
  {
    id: 17,
    prompt: "A 68-year-old senior patient came to your branch to perform his laboratory tests, which were already approved by Maxicare yesterday.",
    patientType: "HMO/INSURANCE",
    source: "MAXICARE (SENIOR)",
    explanation: "Senior patient using Maxicare HMO is tagged under HMO/INSURANCE and MAXICARE (SENIOR)."
  },
  {
    id: 18,
    prompt: "A PWD patient was ordered by his doctor to undergo an ECG test to diagnose chest pain and requested to use his Intellicare Health Card.",
    patientType: "HMO/INSURANCE",
    source: "INTELLICARE (ASALUS) PWD",
    explanation: "PWD patient using an Intellicare (Asalus) HMO card is tagged under HMO/INSURANCE and INTELLICARE (ASALUS) PWD."
  },
  {
    id: 19,
    prompt: "A 64-year-old senior citizen presents his Senior ID, doctor's request, and personal Intellicare HMO card for blood chemistry.",
    patientType: "HMO/INSURANCE",
    source: "INTELLICARE (ASALUS) SENIOR",
    explanation: "Senior patient using Intellicare (Asalus) HMO is tagged under HMO/INSURANCE and INTELLICARE (ASALUS) SENIOR."
  },
  {
    id: 20,
    prompt: "A 32-year-old regular patient presents a doctor's request and her personal Intellicare HMO card for an ultrasound.",
    patientType: "HMO/INSURANCE",
    source: "INTELLICARE (ASALUS)",
    explanation: "Regular patient using Intellicare HMO is tagged under HMO/INSURANCE and INTELLICARE (ASALUS)."
  },
  {
    id: 21,
    prompt: "A 25-year-old patient arrived at your branch and submitted a urine sample for the completion of her tests under Sun Life.",
    patientType: "HMO/INSURANCE",
    source: "SUNLIFE",
    explanation: "Insurance-covered tests under Sun Life use Patient Type HMO/INSURANCE and Source SUNLIFE."
  },
  {
    id: 22,
    prompt: "A female employee under ABC company was instructed by her company to undergo Annual Physical Examination (APE) at Hi-Precision.",
    patientType: "CORPORATE",
    source: "ABC (APE)",
    explanation: "Company-instructed APE is CORPORATE with the company name and exam type: ABC (APE)."
  },
  {
    id: 23,
    prompt: "A patient was instructed by her company's HR (Accenture / MedGrocer) to undergo Annual Physical Examination (APE) at HPD.",
    patientType: "CORPORATE",
    source: "MEDGROCER-ACCENTURE (APE)",
    explanation: "Accenture APE via MedGrocer is CORPORATE with Source MEDGROCER-ACCENTURE (APE)."
  },
  {
    id: 24,
    prompt: "A newly hired applicant was instructed by Accenture HR (MedGrocer) to undergo Pre-Employment Medical Examination (PEME) at HPD.",
    patientType: "CORPORATE",
    source: "MEDGROCER-ACCENTURE (PEME)",
    explanation: "Company-endorsed Pre-Employment Medical Examination (HR only) uses CORPORATE and MEDGROCER-ACCENTURE (PEME)."
  },
  {
    id: 25,
    prompt: "A patient was instructed by her company's HR (Punongbayan & Araullo) to undergo Pre-Employment Medical Examination (PEME) at HPD.",
    patientType: "CORPORATE",
    source: "PUNONGBAYAN & ARAULLO (PEME)",
    explanation: "Punongbayan HR-instructed PEME uses CORPORATE and PUNONGBAYAN & ARAULLO (PEME)."
  },
  {
    id: 26,
    prompt: "An employee was instructed by Punongbayan & Araullo HR to undergo an Executive Check-Up (ECU) at Hi-Precision.",
    patientType: "CORPORATE",
    source: "PUNONGBAYAN & ARAULLO (ECU)",
    explanation: "Corporate Executive Check-Up under Punongbayan & Araullo uses CORPORATE and PUNONGBAYAN & ARAULLO (ECU)."
  },
  {
    id: 27,
    prompt: "A patient submitted a stool sample at the branch for the completion of her APE under Arlington Memorial Chapels INC, which was done at the company's premises last week.",
    patientType: "CORPORATE",
    source: "ARLINGTON MEMORIAL CHAPELS INC (APE) - MISWI",
    explanation: "Tests originally done on-site at the company's premises (Mobile On-Site / Mission) and completed in-branch are Mission Walk-In (- MISWI) under CORPORATE."
  },
  {
    id: 28,
    prompt: "A patient presented a Maxicare LOA for his Pre-Employment Medical Examination (PEME) under AFNI Philippines, Inc.",
    patientType: "CORPORATE HMO",
    source: "MAXICARE-AFNI PHILIPPINES INC (PEME)",
    explanation: "When a patient presents an HMO LOA tied to a specific company's PEME/APE, it is CORPORATE HMO with Source = HMO + Company Name: MAXICARE-AFNI PHILIPPINES INC (PEME)."
  },
  {
    id: 29,
    prompt: "A patient presented an Intellicare LOA for his Annual Physical Examination (APE) under Abenson Inc.",
    patientType: "CORPORATE HMO",
    source: "INTELLICARE (ABENSON INC) APE",
    explanation: "HMO LOA for a company's APE is CORPORATE HMO with Source INTELLICARE (ABENSON INC) APE."
  },
  {
    id: 30,
    prompt: "A patient presented a Maxicare LOA for her Annual Physical Examination (APE) under ABS-CBN Shared Services Center.",
    patientType: "CORPORATE HMO",
    source: "MAXICARE (ABS CBN SHARED SERVICES CENTER) APE",
    explanation: "HMO LOA for ABS-CBN Shared Services Center APE is CORPORATE HMO with Source MAXICARE (ABS CBN SHARED SERVICES CENTER) APE."
  },
  {
    id: 31,
    prompt: "A 55-year-old regular patient has a doctor's request for 2D-Echo with Doppler, and the referring doctor is tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (WI)",
    explanation: "Regular walk-in (0–59 yrs) with a tagged doctor's request uses WALK-IN and DOCTORS REFERRAL (WI)."
  },
  {
    id: 32,
    prompt: "A 19-year-old college student walks in requesting a Chest X-ray for school clearance without any doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL",
    explanation: "Regular walk-in (0–59 yrs) paying personally without a doctor's request uses WALK-IN and REFERRAL."
  },
  {
    id: 33,
    prompt: "A 61-year-old patient with a PH Senior Citizen ID has a doctor's request for HbA1c, and the doctor is tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (WI-SENIOR)",
    explanation: "Senior citizen (60+) with a tagged doctor's request uses WALK-IN and DOCTORS REFERRAL (WI-SENIOR)."
  },
  {
    id: 34,
    prompt: "A 70-year-old patient with a Senior Citizen ID has a doctor's request for Ultrasound (UTZ), but the doctor's name is NOT in the system.",
    patientType: "WALK-IN",
    source: "REFERRAL (SENIOR)",
    explanation: "When the referring doctor is NOT tagged in the system, use REFERRAL (SENIOR) and encode the doctor's name in Remarks."
  },
  {
    id: 35,
    prompt: "A 63-year-old Senior Citizen brings a doctor's request for Creatinine but tells the front desk she prefers NOT to encode her clinician's name.",
    patientType: "WALK-IN",
    source: "REFERRAL (SENIOR)",
    explanation: "If a senior patient prefers NOT to encode the clinician's name, use WALK-IN and REFERRAL (SENIOR)."
  },
  {
    id: 36,
    prompt: "A 22-year-old patient with an apparent physical disability and a valid PWD ID (valid for 5 years) requests a CBC without a doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL (PWD)",
    explanation: "Valid PWD walk-in without a doctor's request uses WALK-IN and REFERRAL (PWD)."
  },
  {
    id: 37,
    prompt: "A 48-year-old patient with a valid PWD ID has a doctor's request for Mammography, and the doctor is tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (PWD)",
    explanation: "PWD walk-in with a tagged doctor's request uses WALK-IN and DOCTORS REFERRAL (PWD)."
  },
  {
    id: 38,
    prompt: "A 36-year-old patient with a valid PWD ID has a doctor's request for Spirometry, but prefers NOT to encode the doctor's name.",
    patientType: "WALK-IN",
    source: "REFERRAL (PWD)",
    explanation: "When a PWD patient prefers NOT to encode the clinician's name, use WALK-IN and REFERRAL (PWD)."
  },
  {
    id: 39,
    prompt: "An 80-year-old patient holding both a PH Senior Citizen ID and a PWD card requests a Urinalysis without a doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL (SENIOR)",
    explanation: "When a patient is both Senior (60+) and PWD, Senior classification applies: WALK-IN and REFERRAL (SENIOR)."
  },
  {
    id: 40,
    prompt: "A 33-year-old HPD Member walks in for a Fasting Blood Sugar test without a doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL (MEMBER)",
    explanation: "Walk-in Member without a doctor's request uses WALK-IN and REFERRAL (MEMBER)."
  },
  {
    id: 41,
    prompt: "A 50-year-old Pag-IBIG Loyalty / HPD Member presents a doctor's request for Stress Echo, and the cardiologist is tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (MEMBER)",
    explanation: "Walk-in Member with a tagged doctor's request uses WALK-IN and DOCTORS REFERRAL (MEMBER)."
  },
  {
    id: 42,
    prompt: "A 41-year-old HPD Member brings a doctor's request for Holter Monitoring, but prefers NOT to encode the clinician's name.",
    patientType: "WALK-IN",
    source: "REFERRAL (MEMBER)",
    explanation: "Member preferring not to encode the doctor's name uses WALK-IN and REFERRAL (MEMBER)."
  },
  {
    id: 43,
    prompt: "A pet owner brings a stool sample of his dog with a veterinarian's request that IS tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (WI-ANIMAL)",
    explanation: "Animal specimen with a tagged doctor/veterinarian request uses WALK-IN and DOCTORS REFERRAL (WI-ANIMAL)."
  },
  {
    id: 44,
    prompt: "A pet owner brings a blood sample of her dog with a veterinarian's request, but the vet's name is NOT found in the system.",
    patientType: "WALK-IN",
    source: "REFERRAL (ANIMAL)",
    explanation: "Animal specimen whose referring vet is NOT tagged in the system uses WALK-IN and REFERRAL (ANIMAL) with remarks."
  },
  {
    id: 45,
    prompt: "A client brings a urine sample of his rabbit for routine microscopy before consulting a veterinarian (no doctor's request).",
    patientType: "WALK-IN",
    source: "REFERRAL (ANIMAL)",
    explanation: "Animal specimen without a doctor's request uses WALK-IN and REFERRAL (ANIMAL)."
  },
  {
    id: 46,
    prompt: "A 27-year-old patient has a doctor's request for Pap Smear and wants to charge it to her personal Maxicare HMO card.",
    patientType: "HMO/INSURANCE",
    source: "MAXICARE",
    explanation: "Regular patient using a personal Maxicare HMO card is tagged under HMO/INSURANCE and MAXICARE."
  },
  {
    id: 47,
    prompt: "A 66-year-old senior patient presents his Senior ID, doctor's request for Chest X-ray, and his Maxicare HMO card.",
    patientType: "HMO/INSURANCE",
    source: "MAXICARE (SENIOR)",
    explanation: "Senior patient using Maxicare HMO uses HMO/INSURANCE and MAXICARE (SENIOR)."
  },
  {
    id: 48,
    prompt: "A 39-year-old patient presents a doctor's request for Carotid Duplex Scan and uses her personal Intellicare HMO card.",
    patientType: "HMO/INSURANCE",
    source: "INTELLICARE (ASALUS)",
    explanation: "Regular patient using a personal Intellicare HMO card uses HMO/INSURANCE and INTELLICARE (ASALUS)."
  },
  {
    id: 49,
    prompt: "A 31-year-old patient with a valid PWD ID presents a doctor's request for CT Scan along with his Intellicare HMO card.",
    patientType: "HMO/INSURANCE",
    source: "INTELLICARE (ASALUS) PWD",
    explanation: "PWD patient using an Intellicare HMO card uses HMO/INSURANCE and INTELLICARE (ASALUS) PWD."
  },
  {
    id: 50,
    prompt: "A 71-year-old senior patient presents a doctor's request for 2D-Echo and his personal Intellicare HMO card.",
    patientType: "HMO/INSURANCE",
    source: "INTELLICARE (ASALUS) SENIOR",
    explanation: "Senior patient using an Intellicare HMO card uses HMO/INSURANCE and INTELLICARE (ASALUS) SENIOR."
  },
  {
    id: 51,
    prompt: "A 44-year-old patient arrives at the branch for insurance-ordered blood chemistry and ECG under Sun Life.",
    patientType: "HMO/INSURANCE",
    source: "SUNLIFE",
    explanation: "Insurance-ordered tests under Sun Life use HMO/INSURANCE and SUNLIFE."
  },
  {
    id: 52,
    prompt: "An employee under Accenture (MedGrocer) was instructed by HR to undergo a Drug Test (DT) at Hi-Precision.",
    patientType: "CORPORATE",
    source: "MEDGROCER-ACCENTURE (DT)",
    explanation: "HR-instructed corporate Drug Test for Accenture (MedGrocer) uses CORPORATE and MEDGROCER-ACCENTURE (DT)."
  },
  {
    id: 53,
    prompt: "An employee of Punongbayan & Araullo was endorsed by company HR to undergo Annual Physical Examination (APE) at HPD.",
    patientType: "CORPORATE",
    source: "PUNONGBAYAN & ARAULLO (APE)",
    explanation: "Corporate APE under Punongbayan & Araullo uses CORPORATE and PUNONGBAYAN & ARAULLO (APE)."
  },
  {
    id: 54,
    prompt: "A patient was instructed by her company HR (ABC) to undergo her Annual Physical Examination (APE) at Hi-Precision.",
    patientType: "CORPORATE",
    source: "ABC (APE)",
    explanation: "Company-endorsed APE under ABC company uses CORPORATE and ABC (APE)."
  },
  {
    id: 55,
    prompt: "An employee of Arlington Memorial Chapels INC visits the branch to complete a pending chest X-ray from last week's on-site company APE.",
    patientType: "CORPORATE",
    source: "ARLINGTON MEMORIAL CHAPELS INC (APE) - MISWI",
    explanation: "In-branch completion of an on-site company mission APE is Mission Walk-In (- MISWI) under CORPORATE."
  },
  {
    id: 56,
    prompt: "An employee presents an Intellicare LOA for his Executive Check-Up (ECU) under Abenson Inc.",
    patientType: "CORPORATE HMO",
    source: "INTELLICARE (ABENSON INC) ECU",
    explanation: "HMO LOA for a company's ECU under Abenson Inc uses CORPORATE HMO and INTELLICARE (ABENSON INC) ECU."
  },
  {
    id: 57,
    prompt: "An employee presents an Intellicare LOA for her Annual Physical Examination (APE) under Abenson Liberty Appliance.",
    patientType: "CORPORATE HMO",
    source: "INTELLICARE (ABENSON LIBERTY APPLIANCE) APE",
    explanation: "HMO LOA for Abenson Liberty Appliance APE uses CORPORATE HMO and INTELLICARE (ABENSON LIBERTY APPLIANCE) APE."
  },
  {
    id: 58,
    prompt: "An employee presents an Intellicare LOA for his Annual Physical Examination (APE) under Abenson Ventures Inc.",
    patientType: "CORPORATE HMO",
    source: "INTELLICARE (ABENSON VENTURES INC) APE",
    explanation: "HMO LOA for Abenson Ventures Inc APE uses CORPORATE HMO and INTELLICARE (ABENSON VENTURES INC) APE."
  },
  {
    id: 59,
    prompt: "An employee presents a Maxicare LOA for his Annual Physical Examination (APE) under Aiqon Unicorp Inc.",
    patientType: "CORPORATE HMO",
    source: "MAXICARE (AIQON UNICORP INC) APE",
    explanation: "HMO LOA for Aiqon Unicorp Inc APE uses CORPORATE HMO and MAXICARE (AIQON UNICORP INC) APE."
  },
  {
    id: 60,
    prompt: "An employee presents a Maxicare LOA for her Annual Physical Examination (APE) under Alpha Century Consultancy Inc.",
    patientType: "CORPORATE HMO",
    source: "MAXICARE (ALPHA CENTURY CONSULTANCY INC) APE",
    explanation: "HMO LOA for Alpha Century Consultancy Inc APE uses CORPORATE HMO and MAXICARE (ALPHA CENTURY CONSULTANCY INC) APE."
  },
  {
    id: 61,
    prompt: "A 47-year-old patient has a doctor's request for Paternity DNA / Special Test, and the doctor is tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (WI)",
    explanation: "Regular walk-in (0–59 yrs) with a tagged doctor's request uses WALK-IN and DOCTORS REFERRAL (WI)."
  },
  {
    id: 62,
    prompt: "A 33-year-old patient comes in for a PPD skin test for personal travel clearance without a doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL",
    explanation: "Regular walk-in paying personally without a doctor's request uses WALK-IN and REFERRAL."
  },
  {
    id: 63,
    prompt: "A 69-year-old patient with a Senior Citizen ID has a doctor's request for Uroflowmetry, and the urologist is tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (WI-SENIOR)",
    explanation: "Senior walk-in with a tagged doctor's request uses WALK-IN and DOCTORS REFERRAL (WI-SENIOR)."
  },
  {
    id: 64,
    prompt: "A 62-year-old Senior Citizen walks in requesting a Fasting Blood Sugar and Lipid Profile without a doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL (SENIOR)",
    explanation: "Senior walk-in without a doctor's request uses WALK-IN and REFERRAL (SENIOR)."
  },
  {
    id: 65,
    prompt: "A 25-year-old patient with a valid PWD ID has a doctor's request for Sleep Test, and the doctor is tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (PWD)",
    explanation: "PWD walk-in with a tagged doctor's request uses WALK-IN and DOCTORS REFERRAL (PWD)."
  },
  {
    id: 66,
    prompt: "A 58-year-old patient with a valid PWD ID wants a routine Urinalysis and Stool Exam without any doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL (PWD)",
    explanation: "PWD walk-in without a doctor's request uses WALK-IN and REFERRAL (PWD)."
  },
  {
    id: 67,
    prompt: "A 51-year-old HPD Member has a doctor's request for Arterial & Venous Duplex Scan, and the doctor is tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (MEMBER)",
    explanation: "Member walk-in with a tagged doctor's request uses WALK-IN and DOCTORS REFERRAL (MEMBER)."
  },
  {
    id: 68,
    prompt: "A 37-year-old HPD Member wants to get a CBC and Platelet Count without a doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL (MEMBER)",
    explanation: "Member walk-in without a doctor's request uses WALK-IN and REFERRAL (MEMBER)."
  },
  {
    id: 69,
    prompt: "A 24-year-old regular patient brings a doctor's request for Ambulatory BP Monitoring (ABPM), but the doctor is NOT yet tagged in the system.",
    patientType: "WALK-IN",
    source: "REFERRAL",
    explanation: "Doctor not yet tagged in the system falls back to WALK-IN and REFERRAL (with doctor's name placed in Remarks)."
  },
  {
    id: 70,
    prompt: "A 46-year-old regular patient has a doctor's request for DVT Screening, but asks the front desk NOT to encode the doctor's name.",
    patientType: "WALK-IN",
    source: "REFERRAL",
    explanation: "When the patient prefers not to encode the clinician's name, use WALK-IN and REFERRAL."
  },
  {
    id: 71,
    prompt: "A veterinary assistant brings a cat's blood sample with a veterinarian's request that IS tagged in the system.",
    patientType: "WALK-IN",
    source: "DOCTORS REFERRAL (WI-ANIMAL)",
    explanation: "Animal specimen with a tagged doctor/vet request uses WALK-IN and DOCTORS REFERRAL (WI-ANIMAL)."
  },
  {
    id: 72,
    prompt: "A dog owner brings a fecal sample of his puppy without any veterinarian's request.",
    patientType: "WALK-IN",
    source: "REFERRAL (ANIMAL)",
    explanation: "Animal specimen without a doctor's request uses WALK-IN and REFERRAL (ANIMAL)."
  },
  {
    id: 73,
    prompt: "A 75-year-old patient with a PWD card and Senior Citizen ID walks in without a doctor's request for Chest X-ray.",
    patientType: "WALK-IN",
    source: "REFERRAL (SENIOR)",
    explanation: "Senior (75 yrs) takes precedence over PWD when both are present: WALK-IN and REFERRAL (SENIOR)."
  },
  {
    id: 74,
    prompt: "A 30-year-old applicant paying out-of-pocket (not endorsed by any company HR) wants a Pre-Employment Chest X-ray and Drug Test without a doctor's request.",
    patientType: "WALK-IN",
    source: "REFERRAL",
    explanation: "Self-paid pre-employment tests without company HR endorsement are WALK-IN (not Corporate), so use REFERRAL."
  },
  {
    id: 75,
    prompt: "A 42-year-old patient has a doctor's request for Treadmill Stress Test and wants to use her personal Maxicare HMO card.",
    patientType: "HMO/INSURANCE",
    source: "MAXICARE",
    explanation: "Personal Maxicare HMO card usage for a regular patient is HMO/INSURANCE and MAXICARE."
  },
  {
    id: 76,
    prompt: "A 65-year-old senior patient has a doctor's request for Thyroid Function Tests and presents his Maxicare HMO card.",
    patientType: "HMO/INSURANCE",
    source: "MAXICARE (SENIOR)",
    explanation: "Senior patient using a Maxicare HMO card uses HMO/INSURANCE and MAXICARE (SENIOR)."
  },
  {
    id: 77,
    prompt: "A 29-year-old patient with a valid PWD ID has a doctor's request for Abdominal Ultrasound and presents her Intellicare HMO card.",
    patientType: "HMO/INSURANCE",
    source: "INTELLICARE (ASALUS) PWD",
    explanation: "PWD patient using an Intellicare HMO card uses HMO/INSURANCE and INTELLICARE (ASALUS) PWD."
  },
  {
    id: 78,
    prompt: "A 60-year-old senior patient has a doctor's request for Liver Profile and presents his Intellicare HMO card.",
    patientType: "HMO/INSURANCE",
    source: "INTELLICARE (ASALUS) SENIOR",
    explanation: "Senior patient using an Intellicare HMO card uses HMO/INSURANCE and INTELLICARE (ASALUS) SENIOR."
  },
  {
    id: 79,
    prompt: "A 34-year-old applicant was instructed by Accenture HR (MedGrocer) to undergo Pre-Employment Medical Examination (PEME) at HPD.",
    patientType: "CORPORATE",
    source: "MEDGROCER-ACCENTURE (PEME)",
    explanation: "HR-instructed PEME for Accenture (MedGrocer) uses CORPORATE and MEDGROCER-ACCENTURE (PEME)."
  },
  {
    id: 80,
    prompt: "An applicant presents a Maxicare LOA for his Pre-Employment Medical Examination (PEME) under AFNI Philippines, Inc.",
    patientType: "CORPORATE HMO",
    source: "MAXICARE-AFNI PHILIPPINES INC (PEME)",
    explanation: "HMO LOA for a company's PEME under AFNI Philippines, Inc uses CORPORATE HMO and MAXICARE-AFNI PHILIPPINES INC (PEME)."
  }
];

let itemsByTopic = {
  patient_type: [...BASE_SCENARIOS],
  quiz1: typeof QUIZ1_QUESTIONS !== "undefined" ? [...QUIZ1_QUESTIONS] : [],
  day2: typeof DAY2_QUIZ_QUESTIONS !== "undefined" ? [...DAY2_QUIZ_QUESTIONS] : []
};

let state = {
  topic: "patient_type", // 'patient_type' | 'quiz1' | 'day2' | 'simulator'
  mode: "practice", // 'practice' | 'exam'
  submittedExam: { patient_type: false, quiz1: false, day2: false },
  filter: "all",
  answers: { patient_type: {}, quiz1: {}, day2: {} }
};

const examTopicSelect = document.getElementById("examTopicSelect");
const statusBarEl = document.querySelector(".status-bar");
const scenariosContainer = document.getElementById("scenariosContainer");
const answeredCountEl = document.getElementById("answeredCount");
const scoreCountEl = document.getElementById("scoreCount");
const examSubmitBar = document.getElementById("examSubmitBar");
const examReadyText = document.getElementById("examReadyText");
const submitExamBtn = document.getElementById("submitExamBtn");
const examResultBanner = document.getElementById("examResultBanner");
const filterSelect = document.getElementById("filterSelect");
const guideModal = document.getElementById("guideModal");

function currentItems() {
  return itemsByTopic[state.topic] || [];
}

function buildPatientTypeOptions(selected) {
  let html = `<option value="">-- Select Patient Type --</option>`;
  for (const pt of PATIENT_TYPES) {
    const sel = selected === pt ? "selected" : "";
    html += `<option value="${escapeHtml(pt)}" ${sel}>${escapeHtml(pt)}</option>`;
  }
  return html;
}

function buildSourceOptions(selected) {
  let html = `<option value="">-- Select Source --</option>`;
  for (const group of SOURCE_GROUPS) {
    html += `<optgroup label="${escapeHtml(group.label)}">`;
    for (const opt of group.options) {
      const sel = selected === opt ? "selected" : "";
      html += `<option value="${escapeHtml(opt)}" ${sel}>${escapeHtml(opt)}</option>`;
    }
    html += `</optgroup>`;
  }
  return html;
}

function buildQuizOptions(options, selected) {
  let html = `<option value="">-- Select Answer --</option>`;
  for (const opt of options) {
    const sel = selected === opt ? "selected" : "";
    html += `<option value="${escapeHtml(opt)}" ${sel}>${escapeHtml(opt)}</option>`;
  }
  return html;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getAnswer(id) {
  const bucket = state.answers[state.topic];
  if (!bucket[id]) {
    bucket[id] =
      state.topic === "patient_type"
        ? { patientType: "", source: "", checked: false }
        : { choice: "", checked: false };
  }
  return bucket[id];
}

function isAnswered(ans) {
  return state.topic === "patient_type"
    ? Boolean(ans.patientType && ans.source)
    : Boolean(ans.choice);
}

function evaluateItem(item, ans) {
  if (state.topic === "patient_type") {
    const ptOk = ans.patientType === item.patientType;
    const srcOk = ans.source === item.source;
    if (ptOk && srcOk) return "correct";
    if (ptOk || srcOk) return "partial";
    return "wrong";
  }
  return ans.choice === item.answer ? "correct" : "wrong";
}

function isRevealed(ans) {
  return state.mode === "practice"
    ? ans.checked
    : Boolean(state.submittedExam[state.topic]);
}

function render() {
  if (state.topic === "simulator") {
    statusBarEl.classList.add("hidden");
    examSubmitBar.classList.add("hidden");
    examResultBanner.classList.add("hidden");
    if (typeof renderSimulator === "function") {
      renderSimulator(scenariosContainer);
    }
    return;
  }

  statusBarEl.classList.remove("hidden");
  const items = currentItems();
  const total = items.length;
  filterSelect.options[0].textContent = `Show: All (${total})`;
  examReadyText.textContent = `Complete all ${total} items, then submit to grade.`;
  submitExamBtn.textContent = `Submit Exam (Grade All ${total})`;

  scenariosContainer.innerHTML = "";
  let visibleCount = 0;

  items.forEach((item, idx) => {
    const ans = getAnswer(item.id);
    const revealed = isRevealed(ans);
    const outcome = revealed ? evaluateItem(item, ans) : null;

    if (state.filter === "unanswered" && isAnswered(ans)) return;
    if (state.filter === "incorrect" && (!revealed || outcome === "correct")) return;

    visibleCount++;

    const card = document.createElement("article");
    card.className = "scenario-card card";
    if (outcome === "correct") card.classList.add("is-correct");
    if (outcome === "wrong") card.classList.add("is-wrong");
    if (outcome === "partial") card.classList.add("is-partial");

    let badgeHtml = "";
    if (revealed) {
      if (outcome === "correct") {
        badgeHtml = `<span class="status-badge correct">Correct</span>`;
      } else if (outcome === "partial") {
        badgeHtml = `<span class="status-badge partial">Partial (1 of 2)</span>`;
      } else {
        badgeHtml = `<span class="status-badge wrong">Incorrect</span>`;
      }
    }

    const checkBtnHtml =
      state.mode === "practice"
        ? `<button type="button" class="btn btn-secondary check-btn" data-id="${item.id}">Check</button>`
        : "";

    let fieldsHtml = "";
    let feedbackHtml = "";

    if (state.topic === "patient_type") {
      const ptClass = revealed
        ? ans.patientType === item.patientType
          ? "field-ok"
          : "field-err"
        : "";
      const srcClass = revealed
        ? ans.source === item.source
          ? "field-ok"
          : "field-err"
        : "";

      fieldsHtml = `
        <div class="fields-grid">
          <div class="field">
            <label for="pt-${item.id}">Patient Type</label>
            <select id="pt-${item.id}" data-id="${item.id}" data-field="patientType" class="${ptClass}">
              ${buildPatientTypeOptions(ans.patientType)}
            </select>
          </div>
          <div class="field">
            <label for="src-${item.id}">Source</label>
            <select id="src-${item.id}" data-id="${item.id}" data-field="source" class="${srcClass}">
              ${buildSourceOptions(ans.source)}
            </select>
          </div>
          ${checkBtnHtml}
        </div>
      `;

      if (revealed) {
        feedbackHtml = `
          <div class="feedback ${outcome}">
            <div class="answer-line">
              Correct Answer: <code>${escapeHtml(item.patientType)}</code> &rarr; <code>${escapeHtml(item.source)}</code>
            </div>
            <div>${escapeHtml(item.explanation)}</div>
          </div>
        `;
      }
    } else {
      const qClass = revealed
        ? ans.choice === item.answer
          ? "field-ok"
          : "field-err"
        : "";

      fieldsHtml = `
        <div class="fields-grid-single">
          <div class="field">
            <label for="q-${item.id}">Your Answer</label>
            <select id="q-${item.id}" data-id="${item.id}" data-field="choice" class="${qClass}">
              ${buildQuizOptions(item.options, ans.choice)}
            </select>
          </div>
          ${checkBtnHtml}
        </div>
      `;

      if (revealed) {
        feedbackHtml = `
          <div class="feedback ${outcome}">
            <div class="answer-line">
              Correct Answer: <code>${escapeHtml(item.answer)}</code>
            </div>
            <div>${escapeHtml(item.explanation)}</div>
          </div>
        `;
      }
    }

    const labelPrefix = state.topic === "patient_type" ? "Scenario" : "Question";
    card.innerHTML = `
      <div class="scenario-header">
        <div>
          <span class="scenario-num">${labelPrefix} ${idx + 1} of ${total}</span>
          <p class="scenario-prompt">${escapeHtml(item.prompt)}</p>
        </div>
        ${badgeHtml}
      </div>
      ${fieldsHtml}
      ${feedbackHtml}
    `;

    scenariosContainer.appendChild(card);
  });

  if (visibleCount === 0) {
    scenariosContainer.innerHTML = `
      <div class="card" style="padding: 28px; text-align: center; color: var(--muted);">
        No items match the current filter.
      </div>
    `;
  }

  updateStats();
}

function updateStats() {
  const items = currentItems();
  const total = items.length;
  let answered = 0;
  let correctCount = 0;
  let checkedTotal = 0;

  for (const item of items) {
    const ans = getAnswer(item.id);
    if (isAnswered(ans)) answered++;
    if (isRevealed(ans)) {
      checkedTotal++;
      if (evaluateItem(item, ans) === "correct") {
        correctCount++;
      }
    }
  }

  answeredCountEl.textContent = `${answered} / ${total}`;
  if (checkedTotal > 0) {
    const pct = Math.round((correctCount / checkedTotal) * 100);
    scoreCountEl.textContent = `${correctCount} / ${checkedTotal} (${pct}%)`;
  } else {
    scoreCountEl.textContent = "—";
  }

  const submitted = Boolean(state.submittedExam[state.topic]);
  if (state.mode === "exam" && !submitted) {
    examSubmitBar.classList.remove("hidden");
  } else {
    examSubmitBar.classList.add("hidden");
  }

  if (state.mode === "exam" && submitted) {
    const pct = Math.round((correctCount / total) * 100);
    const passed = pct >= 80;
    examResultBanner.className = `result-banner card ${passed ? "pass" : "fail"}`;
    examResultBanner.innerHTML = `
      <div>
        <h2>${passed ? "Great job! Exam Passed" : "Keep Reviewing — Exam Complete"}: ${correctCount} / ${total} (${pct}%)</h2>
        <p>${passed ? "You scored 80% or higher!" : "Review the highlighted incorrect items below and check the Quick Reference if needed."}</p>
      </div>
      <button type="button" id="retakeBtn" class="btn btn-primary">Retake Exam</button>
    `;
    examResultBanner.classList.remove("hidden");
    document.getElementById("retakeBtn").addEventListener("click", resetAll);
  } else {
    examResultBanner.classList.add("hidden");
  }
}

// Exam Topic Switcher
examTopicSelect.addEventListener("change", (e) => {
  state.topic = e.target.value;
  state.filter = "all";
  filterSelect.value = "all";
  render();
});

// Event delegation for dropdowns and Check buttons
scenariosContainer.addEventListener("change", (e) => {
  const target = e.target;
  if (target.tagName !== "SELECT") return;
  const id = Number(target.dataset.id);
  const field = target.dataset.field;
  const ans = getAnswer(id);
  ans[field] = target.value;
  if (state.mode === "practice") {
    ans.checked = false;
  }
  updateStats();
});

scenariosContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".check-btn");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const ans = getAnswer(id);
  if (!isAnswered(ans)) {
    alert(
      state.topic === "patient_type"
        ? "Please select both a Patient Type and a Source before checking."
        : "Please select an answer before checking."
    );
    return;
  }
  ans.checked = true;
  render();
});

// Mode switch
document.querySelectorAll('input[name="examMode"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    state.mode = e.target.value;
    render();
  });
});

// Submit Exam
submitExamBtn.addEventListener("click", () => {
  const items = currentItems();
  const unanswered = items.filter((item) => !isAnswered(getAnswer(item.id))).length;

  if (unanswered > 0) {
    const proceed = confirm(
      `You still have ${unanswered} unanswered item(s). Submit anyway?`
    );
    if (!proceed) return;
  }

  state.submittedExam[state.topic] = true;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Filter
filterSelect.addEventListener("change", (e) => {
  state.filter = e.target.value;
  render();
});

// Shuffle & Reset
function resetAll() {
  state.answers[state.topic] = {};
  state.submittedExam[state.topic] = false;
  state.filter = "all";
  filterSelect.value = "all";
  render();
}

document.getElementById("resetBtn").addEventListener("click", resetAll);

document.getElementById("shuffleBtn").addEventListener("click", () => {
  const list = itemsByTopic[state.topic];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  resetAll();
});

// Quick Reference Modal
document.getElementById("toggleGuideBtn").addEventListener("click", () => {
  guideModal.classList.remove("hidden");
});
document.getElementById("closeGuideBtn").addEventListener("click", () => {
  guideModal.classList.add("hidden");
});
document.getElementById("guideBackdrop").addEventListener("click", () => {
  guideModal.classList.add("hidden");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !guideModal.classList.contains("hidden")) {
    guideModal.classList.add("hidden");
  }
});

render();
