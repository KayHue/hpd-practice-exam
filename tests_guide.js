const TEST_LESSONS = [
  {
    id: 1,
    title: "Lesson 1: The Main Package Ladder (Basic 5 → General Healthcare)",
    whyPatientsWantIt: [
      "<strong>Basic 5 (₱850):</strong> Job applicants or employees who just need basic pre-employment/annual clearance (blood, urine, stool, chest X-ray, physical exam).",
      "<strong>Standard Chem (₱1,700):</strong> Patients who say <em>\"Gusto ko lang magpa-blood chem\"</em> — checking sugar, cholesterol, uric acid (gout), kidneys, and liver without needing X-ray or urine.",
      "<strong>Routine Check Up (₱3,200):</strong> Walk-ins wanting a starter full check-up that adds CBC, Urinalysis, Chest X-Ray, and ECG (heart).",
      "<strong>Basic Health Check Up (₱7,800):</strong> Patients wanting a deeper check-up with <strong>3-month sugar (HbA1c)</strong>, <strong>Thyroid (TSH)</strong>, <strong>Electrolytes (Na/K)</strong>, and <strong>Whole Abdomen Ultrasound</strong>.",
      "<strong>General Healthcare Program (₱11,350):</strong> Adults 35–40+ wanting inflammation (ESR), deeper liver/alcohol (GGT/Bili), protein (TPAG), and colon screening (CEA + stool occult blood)."
    ],
    discussion: `
      <p>Think of HPD's main check-up packages like a <strong>staircase</strong> — each step up keeps almost everything from the package below it and just adds deeper organ checks:</p>
      <ul>
        <li><strong>Step 1 — Basic 5 / Pre-Employment &amp; Basic APE (₱850):</strong> This is the minimum clearance package for job applicants and annual employees. It checks 5 basics: <em>blood</em> (<code>CBCPLT</code>), <em>urine</em> (<code>URINAL</code>), <em>stool</em> (<code>FECA</code>), <em>lungs</em> (<code>CHEST PA</code>), and <em>physical exam</em> (<code>PE/FME</code>).</li>
        <li><strong>Step 2 — Standard Chem (₱1,700):</strong> Purely blood chemistry (no urine, no stool, no X-ray). It checks the 4 metabolic pillars: <strong>Sugar</strong> (<code>FBS</code>), <strong>Kidneys</strong> (<code>BUN</code>, <code>CREA</code>, <code>UA</code>), <strong>Fats</strong> (<code>LIPID</code>), and <strong>Liver</strong> (<code>SGPT</code>, <code>SGOT</code>).</li>
        <li><strong>Step 3 — Routine Check Up (₱3,200):</strong> Takes <strong>Standard Chem</strong> and adds <code>CBCPLT</code>, <code>ALP</code> (liver/bone enzyme), <code>URINAL</code>, plus <code>CHEST PA</code> and <code>ECG</code> (heart rhythm).</li>
        <li><strong>Step 4 — Basic Health Check Up (₱7,800):</strong> Takes <strong>Routine Check Up</strong> and adds <strong>electrolytes</strong> (<code>SODIUM</code>, <code>POTASSIUM</code>), <strong>3-month average sugar</strong> (<code>HBA1C</code> — unlike <code>FBS</code> which only shows today's sugar!), <strong>Calcium</strong> (<code>TCA</code>), <strong>Thyroid</strong> (<code>TSH</code>), and <strong>Whole Abdomen UTZ</strong> (<code>WAB</code>) to look at all abdominal organs.</li>
        <li><strong>Step 5 — General Healthcare Program (₱11,350):</strong> Takes <strong>Basic Health</strong> and adds deeper liver/inflammation/cancer checks: <code>CHLORIDE</code>, <code>ESR</code> (inflammation), <code>TPAG</code> (total protein/albumin), <code>BILI</code> (bilirubin/jaundice), <code>GGT</code> (liver/alcohol), <code>CEA</code> (colon/general cancer), and <code>OCCFIT</code> (hidden blood in stool).</li>
      </ul>
    `,
    mnemonic: "Basic 5 = C-U-F-X-P (See You For X-ray & PE) | Standard Chem = Sugar, 2 Kidneys, Gout, Fats, 2 Livers | Basic Health adds Na-K-A1c-Ca-TSH + WAB | General adds Cl-E-T-B-G-C-O.",
    table: [
      ["FBS", "Blood sugar (today)", "Screens for diabetes (requires 8–12h fasting)"],
      ["HBA1C", "3-month average sugar", "Shows blood sugar control over the past 2–3 months (no fasting)"],
      ["BUN & CREA", "Kidney waste markers", "Checks how well kidneys filter waste from blood"],
      ["UA (Uric Acid)", "Gout / uric acid level", "High levels cause joint pain (gout) or kidney stones"],
      ["LIPID", "Cholesterol & fats", "Checks heart/stroke risk (Cholesterol, Triglycerides, HDL/LDL/VLDL)"],
      ["SGPT & SGOT", "Liver enzymes", "Checks for liver inflammation or fatty liver"],
      ["ALP & GGT", "Liver / bile / bone", "GGT spots bile duct/alcohol stress; ALP checks liver & bones"],
      ["BILI (B1B2)", "Bilirubin (yellow pigment)", "High levels cause jaundice (yellowing of eyes/skin)"],
      ["TPAG", "Total Protein & A/G Ratio", "Checks nutrition, liver protein production, and kidney loss"],
      ["SODIUM / POTASSIUM / CHLORIDE", "Electrolytes (salts)", "Controls hydration, heart rhythm, and nerve/muscle function"],
      ["ESR", "Inflammation marker", "Rises when there is infection or inflammation in the body"],
      ["OCCFIT", "Hidden blood in stool", "Screens for colon bleeding or polyps"]
    ],
    quiz: [
      {
        id: "l1q1",
        prompt: "What are the 5 tests in Basic 5 (Pre-Employment & Basic APE, ₱850)?",
        options: [
          "CBCPLT, URINAL, FECA, CHEST PA, PE/FME",
          "FBS, BUN, CREA, UA, LIPID",
          "FT3, FT4, T3, T4, TSH",
          "CEA, AFP, CA 19-9, CA 125, PSA"
        ],
        answer: "CBCPLT, URINAL, FECA, CHEST PA, PE/FME"
      },
      {
        id: "l1q2",
        prompt: "Why would a doctor order HBA1C on top of FBS?",
        options: [
          "FBS only shows today's fasting sugar, while HBA1C shows the 3-month average blood sugar",
          "HBA1C checks kidney stones",
          "HBA1C checks thyroid hormones",
          "HBA1C is an ultrasound of the liver"
        ],
        answer: "FBS only shows today's fasting sugar, while HBA1C shows the 3-month average blood sugar"
      },
      {
        id: "l1q3",
        prompt: "In Standard Chem (₱1,700), which tests check Kidneys and Liver?",
        options: [
          "Kidneys: BUN & CREA (plus UA) | Liver: SGPT & SGOT",
          "Kidneys: ECG | Liver: CBCPLT",
          "Kidneys: OCCFIT | Liver: CEA",
          "Kidneys: PSA | Liver: FT4"
        ],
        answer: "Kidneys: BUN & CREA (plus UA) | Liver: SGPT & SGOT"
      },
      {
        id: "l1q4",
        prompt: "Which test in General Healthcare Program checks for hidden blood in the stool?",
        options: [
          "OCCFIT (Occult Blood FIT)",
          "TPAG",
          "ESR",
          "GGT"
        ],
        answer: "OCCFIT (Occult Blood FIT)"
      }
    ]
  },
  {
    id: 2,
    title: "Lesson 2: Prime & Executive Healthcare (Male vs Female)",
    whyPatientsWantIt: [
      "<strong>Prime Healthcare (Male ₱11,350 / Female ₱8,250):</strong> Men &amp; women 40+ wanting gender-specific screening — men check <strong>prostate (PSA &amp; PACPT)</strong>, women can add <strong>Breast w/ Axilla UTZ</strong>.",
      "<strong>Executive Healthcare (Male ₱14,150 / Female ₱12,300):</strong> Executives, seniors, or annual VIP check-ups wanting a head-to-toe screen including <strong>Pancreas (Amylase/Lipase)</strong>, <strong>Muscle/Heart (CK-TOT/LDH)</strong>, and <strong>Vitamin D</strong>."
    ],
    discussion: `
      <p>Once a patient wants an <strong>Executive / Comprehensive Check-Up</strong>, HPD splits into <strong>Male</strong> and <strong>Female</strong> packages because men and women need different cancer &amp; imaging checks:</p>
      <ul>
        <li><strong>Prime Healthcare Male (₱11,350 Lab) vs Female (₱8,250 Lab):</strong> Both start from <em>General Healthcare</em> and add <code>FT4</code> (active thyroid hormone) and <code>MG</code> (magnesium). <strong>Male</strong> adds two prostate cancer checks: <code>PSA</code> and <code>PACPT</code> (Prostatic ACP). <strong>Female</strong> does NOT have prostate tests, and instead offers <em>Breast w/ Axilla UTZ</em> in Imaging B/C!</li>
        <li><strong>Executive Healthcare (Male ₱14,150 / Female ₱12,300):</strong> This is the top-tier blood panel. On top of Prime, it checks the <strong>Pancreas</strong> (<code>Amylase</code> &amp; <code>Lipase</code>), <strong>Muscle &amp; Heart damage</strong> (<code>CK-TOT</code> &amp; <code>LDH</code>), <strong>Bone/Kidney minerals</strong> (<code>Inorganic Phosphorus</code>, <code>Ionized Calcium</code>, <code>Vitamin D</code>), and <strong>Acid-Base balance</strong> (<code>CO2</code>).</li>
      </ul>
    `,
    mnemonic: "Prime = General + FT4 + MG (Male adds PSA & PACPT). Executive adds Pancreas (Amylase/Lipase) + Muscle (CK-TOT/LDH) + Bone/Acid (Phos, CO2, IonCa, Vit D).",
    table: [
      ["FT4", "Free Thyroxine (thyroid)", "Works with TSH to check hyper/hypothyroidism"],
      ["MG", "Magnesium", "Mineral for heart rhythm, nerves, and muscles"],
      ["PSA & PACPT", "Prostate markers (Male)", "Screens for prostate enlargement or prostate cancer"],
      ["Amylase & Lipase", "Pancreas enzymes", "Checks for pancreatitis (pancreas inflammation)"],
      ["CK-TOT & LDH", "Muscle / tissue enzymes", "Rises when muscle, heart, or body tissue is damaged"],
      ["Phosphorus & Ionized Ca", "Active bone minerals", "Checks bone health, parathyroid, and kidney mineral balance"],
      ["CO2", "Bicarbonate / Acid-base", "Checks blood acidity (acidosis/alkalosis)"],
      ["Vitamin D", "Bone & immune vitamin", "Screens for Vitamin D deficiency"]
    ],
    quiz: [
      {
        id: "l2q1",
        prompt: "What two prostate tests are in Prime Healthcare MALE (₱11,350) that are NOT in Prime Healthcare FEMALE (₱8,250)?",
        options: [
          "PSA and PACPT (Total/Prostatic ACP)",
          "FT4 and Magnesium",
          "CA 125 and CA 15-3",
          "SGPT and SGOT"
        ],
        answer: "PSA and PACPT (Total/Prostatic ACP)"
      },
      {
        id: "l2q2",
        prompt: "What are Amylase and Lipase (added in Executive Healthcare) used to check?",
        options: [
          "Pancreas (pancreatitis)",
          "Prostate",
          "Thyroid",
          "Urine infection"
        ],
        answer: "Pancreas (pancreatitis)"
      },
      {
        id: "l2q3",
        prompt: "Which two tests in Executive Healthcare check muscle or tissue damage?",
        options: [
          "CK-TOT and LDH",
          "FT4 and TSH",
          "BUN and CREA",
          "CO2 and Vitamin D"
        ],
        answer: "CK-TOT and LDH"
      }
    ]
  },
  {
    id: 3,
    title: "Lesson 3: Organ & Condition Packages (Heart, Sugar, Liver, Thyroid, Kidney)",
    whyPatientsWantIt: [
      "<strong>Cardiac (₱4,750 Lab):</strong> Chest tightness, high blood pressure, palpitations, or family history of heart attack.",
      "<strong>Diabetic (₱6,100) / Prediabetic (₱3,150):</strong> Always thirsty/peeing often, sweet cravings, overweight, or monitoring diabetes meds &amp; kidney protection.",
      "<strong>Liver (₱2,200) / Fatty Liver (₱2,300):</strong> Right-side belly discomfort, drinks alcohol, high cholesterol, or ultrasound showed \"fatty liver\".",
      "<strong>Thyroid (₱2,400):</strong> Sudden weight gain/loss, hair fall, neck lump (goiter), tremors, or feeling too hot/cold.",
      "<strong>Renal (₱3,600):</strong> Swollen feet/face, foamy urine, painful urination, kidney stone history, or high blood pressure."
    ],
    discussion: `
      <p>Sometimes a patient doesn't want a full-body executive package — they only want to check <strong>one specific organ or condition</strong> (like their heart, diabetes, liver, thyroid, or kidneys). That's what these targeted packages are for:</p>
      <ul>
        <li><strong>Cardiac Healthcare (₱4,750 Lab):</strong> Focuses on heart attack &amp; blood vessel risk using <code>CKMM</code> (heart/muscle enzyme) and <code>HSCRP</code> (blood vessel inflammation).</li>
        <li><strong>Diabetic Healthcare (₱6,100 Lab) &amp; Prediabetic Panel (₱3,150):</strong> Diabetic checks <code>HBA1C</code>, <code>Microalbumin/Crea Ratio</code> (catches early kidney damage in diabetics), and <code>GlycoMark</code> (2-week sugar spikes). Prediabetic uses <code>Insulin Resistance (HOMA)</code> and <code>OGTT 75g</code> (drinking glucose water to see how the body handles sugar).</li>
        <li><strong>Liver (₱2,200) &amp; Fatty Liver (₱2,300):</strong> Liver Health includes <code>PTPA</code> (blood clotting — because the liver makes clotting factors!). Fatty Liver includes <code>FIB-4</code> (calculates liver scarring/fibrosis).</li>
        <li><strong>Thyroid (₱2,400 Lab) &amp; Renal (₱3,600 Lab):</strong> Thyroid checks all 5 thyroid hormones (<code>FT3, FT4, T3, T4, TSH</code>). Renal checks <code>E-GFR</code> (kidney filtering speed) and <code>Urine Microalbumin/Micral</code> (protein leaking in urine).</li>
      </ul>
    `,
    mnemonic: "CKMM/HSCRP = Heart | Microalbumin/GlycoMark = Diabetes | PTPA/FIB-4 = Liver | FT3/FT4/T3/T4/TSH = Thyroid | E-GFR/Micral = Kidney.",
    table: [
      ["CKMM", "Muscle / heart enzyme", "Checks heart & skeletal muscle injury"],
      ["HSCRP", "High-Sensitivity CRP", "Checks blood vessel inflammation (heart risk)"],
      ["Microalbumin / Micral", "Tiny protein in urine", "Early warning sign of kidney damage (esp. in diabetics)"],
      ["GlycoMark (1,5 AG)", "2-week sugar spikes", "Shows recent after-meal blood sugar spikes"],
      ["OGTT (75g) & HOMA", "Sugar drink & Insulin test", "Diagnoses prediabetes and insulin resistance"],
      ["PTPA", "Prothrombin Time (clotting)", "Checks blood clotting & liver protein function"],
      ["FIB-4", "Fibrosis-4 score", "Estimates liver scarring in fatty liver"],
      ["E-GFR", "Kidney filter rate", "Shows how fast/well the kidneys filter blood"]
    ],
    quiz: [
      {
        id: "l3q1",
        prompt: "Which 5 tests are inside the Thyroid Health Check (₱2,400 Lab)?",
        options: [
          "FT3, FT4, T3, T4, TSH",
          "FBS, BUN, CREA, UA, LIPID",
          "CKMM, HSCRP, LDH, ESR, MG",
          "PTPA, PTT, CBC, PBS, Ferritin"
        ],
        answer: "FT3, FT4, T3, T4, TSH"
      },
      {
        id: "l3q2",
        prompt: "Why does Diabetic Healthcare include Microalbumin/Crea Ratio?",
        options: [
          "It catches early kidney damage caused by diabetes",
          "It checks thyroid hormones",
          "It checks lung infection",
          "It checks dengue fever"
        ],
        answer: "It catches early kidney damage caused by diabetes"
      },
      {
        id: "l3q3",
        prompt: "What are CKMM and HSCRP used for in Cardiac Healthcare?",
        options: [
          "Heart muscle & blood vessel inflammation markers",
          "Liver scarring & bile",
          "Stool parasites & ova",
          "Prostate screening"
        ],
        answer: "Heart muscle & blood vessel inflammation markers"
      }
    ]
  },
  {
    id: 4,
    title: "Lesson 4: Cancer Screening Markers (Easy Memory Tricks!)",
    whyPatientsWantIt: [
      "<strong>Why patients ask for these:</strong> Family history of cancer, unexplained weight loss, persistent lumps/pain, or doctor monitoring after cancer treatment.",
      "<strong>Male (₱9,150 Lab):</strong> Focuses on Colon (<code>CEA</code>), Liver (<code>AFP</code>), Pancreas (<code>CA 19-9</code>), Stomach (<code>CA 72-4</code>), and <strong>Prostate (<code>PSA</code>)</strong>.",
      "<strong>Female (₱10,600 Lab):</strong> Same GI markers + <strong>Ovary (<code>CA 125</code>)</strong> and <strong>Breast (<code>CA 15-3</code>)</strong>."
    ],
    discussion: `
      <p><strong>Tumor markers</strong> are blood tests that help screen for or monitor specific cancers. Every marker targets a specific organ — memorize them in pairs (Shared vs Male vs Female):</p>
      <ul>
        <li><strong>Shared (Both Male &amp; Female):</strong> <code>CEA</code> (Colon/general), <code>AFP</code> (Liver), <code>CA 19-9</code> (Pancreas), <code>CA 72-4</code> (Stomach/GI), plus <code>OCCFIT</code> (hidden blood in stool).</li>
        <li><strong>Male Cancer Screening (₱9,150 Lab):</strong> Adds <code>Free PSA w/ Total PSA</code> (Prostate).</li>
        <li><strong>Female Cancer Screening (₱10,600 Lab):</strong> Swaps PSA for <code>CA 125</code> (Ovary) and <code>CA 15-3</code> (Breast).</li>
      </ul>
    `,
    mnemonic: "A-FP = Liver (A-liver) | CA 19-9 = Pancreas | CA 72-4 = Stomach (GI) | CEA = Colon | PSA = Prostate | CA 125 = Ovary | CA 15-3 = Breast (1-5-3 looks like 'B'!).",
    table: [
      ["CEA", "Colon / general cancer", "Most common GI/colon tumor marker"],
      ["AFP", "Liver cancer", "Alpha-fetoprotein — screens for liver cancer"],
      ["CA 19-9", "Pancreatic cancer", "Screens/monitors pancreas tumors"],
      ["CA 72-4", "Stomach (GI) cancer", "Screens for gastric/stomach cancer"],
      ["Free PSA w/ Total PSA", "Prostate cancer (Male)", "Prostate-specific antigen for men"],
      ["CA 125", "Ovarian cancer (Female)", "Screens/monitors ovarian tumors"],
      ["CA 15-3", "Breast cancer (Female)", "Monitors breast cancer"]
    ],
    quiz: [
      {
        id: "l4q1",
        prompt: "Match the female cancer markers: CA 125 and CA 15-3.",
        options: [
          "CA 125 = Ovarian CA | CA 15-3 = Breast CA",
          "CA 125 = Liver CA | CA 15-3 = Pancreatic CA",
          "CA 125 = Prostate CA | CA 15-3 = Colon CA",
          "CA 125 = Thyroid CA | CA 15-3 = Kidney CA"
        ],
        answer: "CA 125 = Ovarian CA | CA 15-3 = Breast CA"
      },
      {
        id: "l4q2",
        prompt: "Which cancer marker is for Liver CA and which is for Pancreatic CA?",
        options: [
          "AFP = Liver CA | CA 19-9 = Pancreatic CA",
          "CEA = Liver CA | PSA = Pancreatic CA",
          "CA 72-4 = Liver CA | CA 125 = Pancreatic CA",
          "OCCFIT = Liver CA | FT4 = Pancreatic CA"
        ],
        answer: "AFP = Liver CA | CA 19-9 = Pancreatic CA"
      }
    ]
  },
  {
    id: 5,
    title: "Lesson 5: Hepa, STD, Anemia, Coagulation, Dengue & Prenatal",
    whyPatientsWantIt: [
      "<strong>Hepa ABC (₱2,850):</strong> Checking if vaccinated/immune to Hepa B, or if yellowing eyes/fatigue is from Hepatitis A, B, or C.",
      "<strong>STD (₱3,000 / ₱5,200):</strong> Burning urination, unusual discharge, unprotected contact, or pre-marriage/partner screening.",
      "<strong>Anemia (₱2,850):</strong> Always pale, dizzy, weak, heavy periods, or low hemoglobin on CBC.",
      "<strong>Coagulation (₱1,400):</strong> Easy bruising, frequent nosebleeds, or <strong>pre-operative clearance before surgery</strong>.",
      "<strong>Dengue (₱3,200):</strong> High fever for 2–3+ days, body/eye pain, rashes, or checking if platelets are dropping.",
      "<strong>Prenatal (₱4,850):</strong> Pregnant moms doing routine OB check-up (blood type/Rh, sugar, urine, infections)."
    ],
    discussion: `
      <p>Finally, here are the <strong>infection, blood, and pregnancy packages</strong> you'll encode often at the counter:</p>
      <ul>
        <li><strong>Hepa ABC Screening (₱2,850):</strong> Tells the difference between <em>active infection</em> and <em>immunity/vaccine protection</em>! <code>HBsAg</code> = active Hepa B, while <code>A-HBS</code> = Hepa B immunity. <code>A-HAV IgM</code> = active Hepa A (food/water), while <code>A-HAV IgG</code> = past/immune Hepa A. <code>A-HCV</code> = Hepa C.</li>
        <li><strong>STD Screening (₱3,000) / Comprehensive STD (₱5,200):</strong> Checks <code>HIV 1&amp;2</code>, <code>HBsAg</code>, <code>A-HCV</code>, and <strong>Syphilis</strong> (<code>RPR</code> &amp; <code>TP-PA</code>). Remember: HIV &amp; Drug Test are strictly confidential on release!</li>
        <li><strong>Anemia (₱2,850) vs Coagulation (₱1,400):</strong> Anemia checks <em>why</em> blood is low (<code>Reticulocyte</code> = baby RBCs, <code>TIBC + Fe</code> = iron, <code>Ferritin</code> = stored iron, <code>PBS</code> = blood smear under microscope). Coagulation checks <em>clotting</em> (<code>PTPA</code> &amp; <code>PTT</code>).</li>
        <li><strong>Dengue (₱3,200) &amp; Prenatal (₱4,850):</strong> Dengue pairs <code>CBCPLT</code> (dropping platelets!) with <code>NS1</code> (early Day 1–5) and <code>IgG/IgM</code> (antibodies). Prenatal checks mom's sugar, blood type (<code>Blood &amp; Rh</code>), infections (<code>HBsAg</code>, <code>RPR</code>, <code>HIV</code>), and <code>Rubella IgG</code>.</li>
      </ul>
    `,
    mnemonic: "HBsAg = Active Hepa B | A-HBS = Immune | RPR/TP-PA = Syphilis | Retic/Ferritin = Anemia | PTPA/PTT = Clotting | NS1 = Early Dengue.",
    table: [
      ["HBsAg vs A-HBS", "Hepa B infection vs immunity", "HBsAg (+) = infected; A-HBS (+) = protected/vaccinated"],
      ["A-HAV IgM vs IgG", "Hepa A active vs past", "IgM = active now (also in Household ₱950); IgG = past/immune"],
      ["RPR & TP-PA", "Syphilis tests", "Screens & confirms Syphilis (STD)"],
      ["Reticulocyte Count", "New/baby red blood cells", "Shows if bone marrow is making new RBCs"],
      ["TIBC + Fe & Ferritin", "Iron & stored iron", "Diagnoses iron-deficiency anemia"],
      ["PTPA & PTT", "Blood clotting times", "Checks bleeding/clotting disorders before surgery"],
      ["Dengue NS1 vs IgG/IgM", "Early vs antibody dengue", "NS1 catches dengue on Day 1–5; IgG/IgM catches antibodies"]
    ],
    quiz: [
      {
        id: "l5q1",
        prompt: "What is the difference between Dengue NS1 and Dengue IgG/IgM?",
        options: [
          "NS1 detects early dengue (Day 1–5); IgG/IgM checks dengue antibodies",
          "NS1 is for Hepa A; IgG/IgM is for Syphilis",
          "NS1 is for clotting; IgG/IgM is for iron",
          "They are both thyroid tests"
        ],
        answer: "NS1 detects early dengue (Day 1–5); IgG/IgM checks dengue antibodies"
      },
      {
        id: "l5q2",
        prompt: "What are RPR and TP-PA used to test for?",
        options: [
          "Syphilis (STD)",
          "Blood sugar",
          "Liver scarring",
          "Dengue"
        ],
        answer: "Syphilis (STD)"
      },
      {
        id: "l5q3",
        prompt: "What is the difference between HBsAg and A-HBS?",
        options: [
          "HBsAg checks active Hepa B infection; A-HBS checks Hepa B immunity/protection",
          "HBsAg is for Hepa A; A-HBS is for Hepa C",
          "Both are cancer markers",
          "Both are clotting tests"
        ],
        answer: "HBsAg checks active Hepa B infection; A-HBS checks Hepa B immunity/protection"
      }
    ]
  },
  {
    id: 6,
    title: "Lesson 6: Household, Metabolic Panel, Liver Transplant & Executive Cancer",
    whyPatientsWantIt: [
      "<strong>Household (₱950):</strong> Employers bringing their kasambahay, nanny, or driver before hiring (checks food-borne Hepa A, stool, Hepa B, and TB on Chest X-ray).",
      "<strong>Comprehensive Metabolic Panel (₱3,550):</strong> Patients wanting a complete blood chemistry + electrolytes + acid-base check in one draw.",
      "<strong>Liver Transplant (₱35,000):</strong> Patients scheduled for liver transplant surgery needing full organ, clotting, and viral immunity clearance."
    ],
    discussion: `
      <p>These 4 packages appear on your <strong>HPD PLUS-2</strong> and <strong>HPD PLUS-4</strong> sheets and are super easy to remember once you know <em>who</em> they are for:</p>
      <ul>
        <li><strong>Household Package (₱950):</strong> Made for household helpers/kasambahay. Checks <code>Fecalysis</code> (stool parasites), <code>A-HAV IgM</code> (food/water Hepa A), <code>HBsAg</code> (Hepa B), and <code>Chest X-Ray PA</code> (TB/lungs), plus optional <code>Drug Test (Meth &amp; THC)</code>.</li>
        <li><strong>Comprehensive Metabolic Panel (₱3,550):</strong> Purely blood chemistry — checks Sugar (<code>FBS</code>), Kidneys (<code>BUN, CREA, UA</code>), Fats (<code>Lipid</code>), Liver (<code>SGPT, SGOT, ALP, TPAG, B1B2</code>), and Electrolytes + Acid-base (<code>Na, K, Cl, CO2/Bicarbonate, Total Calcium</code>).</li>
        <li><strong>Liver Transplant Package (₱35,000):</strong> The most complete package at HPD! Combines full blood chemistry, clotting (<code>PT, APTT</code>), urine, stool, AND a massive viral/immunity screen (<code>HBsAg Titer, A-HBS, A-HAV, A-HCV, RPR, CMV, EBV, Varicella, HSV 1&amp;2, Rubeola, Mumps, Rubella</code>) before transplant surgery.</li>
        <li><strong>Executive Cancer Screening (Male ₱7,650 Lab / Female ₱8,900 Lab):</strong> Standalone tumor-marker packages (or bundled with Executive Healthcare + Imaging A/B/C/D).</li>
      </ul>
    `,
    mnemonic: "Household (₱950) = Food/Lung/Hepa check (Feca, Hepa A, Hepa B, Chest PA) | Metabolic (₱3,550) = Full Chem + Electrolytes + CO2 | Liver Transplant (₱35,000) = Everything + Viral Immunity (CMV, EBV, MMR, Varicella, HSV).",
    table: [
      ["Household (₱950)", "Kasambahay / helper screen", "Fecalysis, HBsAg, A-HAV IgM, Chest X-Ray PA (+ optional Drug Test)"],
      ["Comprehensive Metabolic (₱3,550)", "Full blood chemistry + salts", "Sugar, Kidneys, Lipid, Liver, Calcium, Na/K/Cl, CO2"],
      ["CMV / EBV IgG & IgM", "Viral infection checks", "Cytomegalovirus & Epstein-Barr Virus (needed before transplant)"],
      ["Varicella / Rubeola / Mumps / Rubella", "Chickenpox & MMR immunity", "Checks viral immunity before Liver Transplant"],
      ["HSV 1 & 2 IgG", "Herpes virus antibodies", "Checks past exposure to Herpes Simplex 1 & 2"]
    ],
    quiz: [
      {
        id: "l6q1",
        prompt: "What 4 tests are inside the Household Package (₱950)?",
        options: [
          "Fecalysis, HBsAg, A-HAV IgM (Hepa-A), and Chest X-Ray PA",
          "FBS, BUN, CREA, and Lipid Profile",
          "FT3, FT4, T3, and T4",
          "CEA, AFP, CA 125, and CA 15-3"
        ],
        answer: "Fecalysis, HBsAg, A-HAV IgM (Hepa-A), and Chest X-Ray PA"
      },
      {
        id: "l6q2",
        prompt: "Which ₱35,000 package includes CMV, EBV, Varicella, HSV 1&2, Rubeola, Mumps, and Rubella?",
        options: [
          "Liver Transplant Package",
          "Household Package",
          "Standard Chem",
          "Routine Check Up"
        ],
        answer: "Liver Transplant Package"
      }
    ]
  },
  {
    id: 7,
    title: "Lesson 7: All 'Optional' Add-On Tests (Short Meanings)",
    whyPatientsWantIt: [
      "<strong>Why doctors/patients add these:</strong> When a standard package needs an extra specialized check — e.g., <code>Troponin</code> for sudden chest pain, <code>Holter/ABPM</code> for intermittent palpitations/BP spikes, <code>FibroScan/Liver Fast</code> for fatty liver, or <code>HPV/CT-NG PCR</code> for OB/STD follow-up."
    ],
    discussion: `
      <p>At the bottom of every HPD Plus package box, you'll see an <strong>Optional:</strong> list. Patients often ask what these add-ons mean — here is every single one in plain words:</p>
    `,
    mnemonic: "Plac = Artery risk | Liver Fast / FibroScan = Liver fat/scarring | PIVKA-II = Liver cancer | HE4 = Ovary | HPV/CT-NG = STD/Cervical | Troponin = Heart attack | Holter/ABPM = 24h Heart/BP.",
    table: [
      ["Plac Test", "Artery inflammation marker", "Checks risk of plaque rupture (heart attack/stroke)"],
      ["Liver Fast / FibroScan / Elastography", "Liver fat & scarring scan", "Non-invasive check for fatty liver and fibrosis"],
      ["Food Intolerance Test", "Food sensitivity panel", "Checks which foods cause delayed reactions"],
      ["PSA Health Index & PIVKA-II", "Advanced Prostate & Liver CA", "More specific cancer markers for prostate (PHI) and liver (PIVKA-II)"],
      ["HE4 (HE Ovarian)", "Ovarian cancer marker", "Pairs with CA 125 for ovarian cancer screening"],
      ["HPV Genotyping", "Cervical cancer virus DNA", "Identifies high-risk HPV strains (pairs with Pap Smear)"],
      ["CT/NG PCR (Swab or Urine)", "Chlamydia & Gonorrhea DNA", "Accurate PCR test for bacterial STDs"],
      ["Troponin I / T (Quali)", "Heart attack marker", "Checks if heart muscle is currently injured"],
      ["24 HR Holter & ABPM", "24-hour Heart & BP monitor", "Wearable devices for 24h ECG (Holter) or 24h BP (ABPM)"],
      ["Cystatin C w/ EGFR & PTH", "Kidney & Parathyroid check", "Sensitive kidney filter test + calcium-regulating hormone"],
      ["Fibrinogen / Silica Clotting / Vit K1", "Advanced clotting tests", "Deep bleeding/clotting disorder workup"]
    ],
    quiz: [
      {
        id: "l7q1",
        prompt: "What are Troponin I / T and 24 HR Holter / ABPM used for?",
        options: [
          "Troponin = heart attack marker | Holter = 24h ECG | ABPM = 24h Blood Pressure",
          "Troponin = liver cancer | Holter = urine | ABPM = stool",
          "Troponin = thyroid | Holter = bone | ABPM = eye",
          "All three are STD tests"
        ],
        answer: "Troponin = heart attack marker | Holter = 24h ECG | ABPM = 24h Blood Pressure"
      },
      {
        id: "l7q2",
        prompt: "What do PIVKA-II, HE4, and CT/NG PCR check?",
        options: [
          "PIVKA-II = Liver CA | HE4 = Ovarian CA | CT/NG PCR = Chlamydia & Gonorrhea",
          "PIVKA-II = Dengue | HE4 = Diabetes | CT/NG = Thyroid",
          "PIVKA-II = Kidney | HE4 = Prostate | CT/NG = Cholesterol",
          "All three check Vitamin D"
        ],
        answer: "PIVKA-II = Liver CA | HE4 = Ovarian CA | CT/NG PCR = Chlamydia & Gonorrhea"
      }
    ]
  }
];

let lessonQuizAnswers = {};

function renderTestsGuideSection(container, buildSectionPager, wirePager, escapeHtml) {
  const lessonsHtml = TEST_LESSONS.map((lesson) => {
    const tableRows = lesson.table
      .map(
        ([code, shortMeaning, why]) => `
        <tr>
          <td><code>${escapeHtml(code)}</code></td>
          <td><strong>${escapeHtml(shortMeaning)}</strong></td>
          <td>${escapeHtml(why)}</td>
        </tr>
      `
      )
      .join("");

    let qCorrect = 0;
    let qChecked = 0;
    const quizCards = lesson.quiz
      .map((q, qi) => {
        const ans = lessonQuizAnswers[q.id] || { choice: "", checked: false };
        const ok = ans.checked && ans.choice === q.answer;
        if (ans.checked) {
          qChecked++;
          if (ok) qCorrect++;
        }
        const opts = q.options
          .map(
            (o) =>
              `<option value="${escapeHtml(o)}" ${ans.choice === o ? "selected" : ""}>${escapeHtml(o)}</option>`
          )
          .join("");
        return `
          <div class="drill-card ${ans.checked ? (ok ? "ok" : "err") : ""}" style="margin-top:8px;">
            <div style="font-weight:600; font-size:13.5px;">Mini-Quiz ${qi + 1}: ${escapeHtml(q.prompt)}</div>
            <div class="drill-row">
              <div class="field">
                <select class="lg-q-sel" data-qid="${q.id}">
                  <option value="">-- Choose answer --</option>
                  ${opts}
                </select>
              </div>
              <button type="button" class="btn btn-primary lg-q-btn" data-qid="${q.id}">Check</button>
            </div>
            ${
              ans.checked
                ? `<div class="callout ${ok ? "ok" : "danger"}" style="margin-top:6px;">
                    <strong>${ok ? "Correct!" : "Incorrect."}</strong> Answer: <code>${escapeHtml(q.answer)}</code>
                   </div>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    const whyHtml = lesson.whyPatientsWantIt
      ? `<div class="callout" style="margin:10px 0;">
           <strong>Why Patients Ask for This (Real Counter Scenarios):</strong>
           <ul style="margin:6px 0 0;">${lesson.whyPatientsWantIt.map((w) => `<li>${w}</li>`).join("")}</ul>
         </div>`
      : "";

    return `
      <div class="card">
        <h3>${escapeHtml(lesson.title)}</h3>
        ${whyHtml}
        <div class="discussion-box">${lesson.discussion}</div>
        <div class="callout ok">
          <strong>Easy Mnemonic:</strong> ${escapeHtml(lesson.mnemonic)}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Test Code</th><th>Short Meaning</th><th>Why It's Ordered</th></tr></thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
        <h4 style="margin-top:14px;">Short Exam for Lesson ${lesson.id} ${qChecked > 0 ? `(${qCorrect}/${qChecked})` : ""}</h4>
        ${quizCards}
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="section-hero">
      <h2>11. Tests &amp; Packages Mastery (Discussion, Mnemonics &amp; Mini-Quizzes)</h2>
      <p>Understand <strong>why</strong> every test &amp; package is ordered, with short meanings (e.g. <code>FBS = blood sugar</code>), memory tricks, and a mini-exam after each lesson.</p>
    </div>
    ${lessonsHtml}
    ${buildSectionPager("testsguide")}
  `;
  wirePager();

  container.querySelectorAll(".lg-q-sel").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const qid = e.target.dataset.qid;
      if (!lessonQuizAnswers[qid]) lessonQuizAnswers[qid] = { choice: "", checked: false };
      lessonQuizAnswers[qid].choice = e.target.value;
      lessonQuizAnswers[qid].checked = false;
    });
  });

  container.querySelectorAll(".lg-q-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qid = btn.dataset.qid;
      const ans = lessonQuizAnswers[qid];
      if (!ans || !ans.choice) {
        alert("Please select an answer first.");
        return;
      }
      ans.checked = true;
      renderTestsGuideSection(container, buildSectionPager, wirePager, escapeHtml);
    });
  });
}
