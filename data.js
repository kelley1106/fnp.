/* FNP Link content file.
   The weekly update task edits ONLY this file. Rules for editors:
   - Every item needs a working source url taken from the issuing body or a search result, never guessed.
   - date is "YYYY-MM" of publication or last amendment. Items dated within 12 months of `updated` show as New.
   - Keep points short, factual, and traceable to the linked source. No dosing tables.
   - Procedure `video` links must come from search results and name who made the video.
   - Add a line to `log` (newest first) for every change. */
window.FNP = {
  updated: "2026-12-11",
  categories: [
    { id: "cardio", name: "Cardiovascular" },
    { id: "endo", name: "Endocrine and metabolic" },
    { id: "pulm", name: "Pulmonary" },
    { id: "peds", name: "Pediatrics" },
    { id: "women", name: "Women's health" },
    { id: "men", name: "Men's health" },
    { id: "prevent", name: "Screening and prevention" },
    { id: "imm", name: "Immunizations" },
    { id: "mental", name: "Mental health" },
    { id: "id", name: "Infectious disease" },
    { id: "renal", name: "Kidney and GI" },
    { id: "msk", name: "Pain, neuro and MSK" },
    { id: "geri", name: "Older adults" }
  ],
  guidelines: [
    /* ---------- Cardiovascular ---------- */
    { id: "htn-2025", cat: "cardio", org: "AHA/ACC", title: "High blood pressure in adults", date: "2025-08",
      points: [
        "Replaces the 2017 guideline. Categories are unchanged: normal <120/80, elevated 120–129/<80, stage 1 130–139 or 80–89, stage 2 ≥140 or ≥90.",
        "Treatment goal stays <130/80 mm Hg for most adults.",
        "Risk is now estimated with the PREVENT equations, replacing the Pooled Cohort Equations.",
        "Stage 1 with PREVENT 10-year risk <7.5%: lifestyle first, then medication if BP stays at or above 130/80 after 3–6 months.",
        "First-line classes: ACE inhibitor, ARB, long-acting dihydropyridine CCB, thiazide-type diuretic.",
        "New emphasis on brain health (earlier treatment to lower dementia risk) and on BP before, during and after pregnancy."
      ],
      url: "https://www.acc.org/About-ACC/Press-Releases/2025/08/13/20/03/New-high-blood-pressure-guideline-emphasizes-prevention-early-treatment-to-reduce-cvd-risk" },
    { id: "lipids-2026", cat: "cardio", org: "ACC/AHA", title: "Management of dyslipidemia", date: "2026-03",
      points: [
        "Retires and replaces the 2018 blood cholesterol guideline. Covers LDL-C, triglycerides and Lp(a) in one document.",
        "Treatment goals are back: LDL-C <100 mg/dL at borderline or intermediate risk, <70 mg/dL at high risk.",
        "PREVENT replaces the Pooled Cohort Equations for primary prevention risk.",
        "LDL-lowering therapy is reasonable at borderline 10-year PREVENT risk (3% to <5%) and recommended at intermediate risk.",
        "Measure Lp(a) at least once in every adult's lifetime. Selective use of coronary calcium scoring and apoB.",
        "Theme: lower sooner. Start lifestyle work in childhood and reduce lifetime exposure."
      ],
      url: "https://www.acc.org/latest-in-cardiology/journal-scans/2026/03/13/15/20/acc-aha-release-new-clinical-guideline-for-managing-dyslipidemia" },
    { id: "ckm-2026", cat: "cardio", org: "AHA/ACC/ADA/ASN", title: "Cardiovascular-kidney-metabolic (CKM) syndrome", date: "2026-06",
      points: [
        "First clinical practice guideline on CKM syndrome. Retires the 2013 overweight and obesity guideline.",
        "Stages 0–4 describe progression from no risk factors to clinical cardiovascular disease.",
        "PREVENT gives 10- and 30-year risk; predicted 10-year CVD risk ≥20% is one criterion for stage 3.",
        "Use both eGFR and urine albumin-to-creatinine ratio to find and stage CKD.",
        "GLP-1-based therapies are recommended for selected people with obesity and/or type 2 diabetes plus other CVD risk factors.",
        "Calls for interdisciplinary care with a named coordination point person."
      ],
      url: "https://professional.heart.org/en/science-news/2026-guideline-for-the-prevention-detection-evaluation-and-management-of-ckm-syndrome/top-things-to-know" },
    { id: "prevention-2026", cat: "cardio", org: "ACC/AHA", title: "Primary prevention of cardiovascular disease", date: "2026-12",
      points: [
        "Released 10 December 2026. Retires and replaces the 2019 primary prevention guideline, with AAFP and AANP among the partner societies.",
        "Life-course approach: first ACC/AHA prevention guidance for children and adolescents, plus specific guidance for adults over 75 that weighs frailty, life expectancy and competing risks.",
        "PREVENT estimates 10- and 30-year risk from age 30. Risk enhancers refine it, and coronary calcium scanning is an option when subclinical disease testing is warranted.",
        "Take a reproductive, obstetric and sex-specific history from all adults. Preeclampsia, gestational diabetes and preterm delivery count as risk factors; reassess risk at perimenopause and menopause.",
        "Aspirin for primary prevention is selective, not routine. Menopausal hormone therapy is not recommended solely to prevent heart disease or stroke.",
        "Lifestyle: at least 150 minutes a week of aerobic activity plus muscle strengthening on 2 or more days; avoid all tobacco and nicotine products; alcohol is not considered heart-healthy.",
        "Completes the prevention set with the hypertension, dyslipidemia and CKM guidelines. Read the full text for drug thresholds."
      ],
      url: "https://newsroom.heart.org/news/updated-accaha-guideline-emphasizes-primary-prevention-of-heart-disease-stroke-across-the-life-course" },
    { id: "rhtn-2026", cat: "cardio", org: "ACC", title: "Resistant hypertension expert consensus decision pathway", date: "2026-10",
      points: [
        "Published 5 October 2026. Puts the 2025 high blood pressure guideline into practice for resistant hypertension; it does not replace it.",
        "Definition: BP at or above 130/80 despite maximally tolerated doses of 3 complementary classes including a diuretic, or controlled BP that needs 4 or more classes.",
        "Do not diagnose from office readings alone. Confirm with validated home or 24-hour ambulatory monitoring.",
        "Before adding drugs: check measurement technique and adherence, and look for interfering substances and secondary causes.",
        "Gives a stepwise plan covering nonpharmacologic, pharmacologic and device-based options."
      ],
      url: "https://www.acc.org/Latest-in-Cardiology/Journal-Scans/2026/10/05/20/22/ACC-Releases-New-Guidance-For-Managing-Resistant-Hypertension" },
    { id: "pe-2026", cat: "cardio", org: "AHA/ACC", title: "Acute pulmonary embolism in adults", date: "2026-02",
      points: [
        "First AHA/ACC guideline on acute PE, covering symptom onset through follow-up.",
        "Introduces five clinical categories, A to E, to grade severity and guide treatment.",
        "Many lower-category patients can be treated with an oral anticoagulant without admission. Categories C to E should be hospitalized.",
        "CT pulmonary angiography is the standard imaging test to diagnose or rule out PE.",
        "Follow-up: at every visit for at least a year, ask about symptoms or functional limits that suggest chronic thromboembolic pulmonary disease."
      ],
      url: "https://professional.heart.org/en/science-news/2026-guideline-for-the-evaluation-and-management-of-acute-pulmonary-embolism" },
    { id: "hfpef-2026", cat: "cardio", org: "ACC", title: "HFpEF expert consensus decision pathway (update)", date: "2026-10",
      points: [
        "Updates the 2023 pathway for heart failure with preserved ejection fraction.",
        "Read alongside the 2022 AHA/ACC/HFSA heart failure guideline, which remains the US guideline of record.",
        "Related 2026 documents: second universal definition of heart failure and the fifth universal definition of MI."
      ],
      url: "https://www.acc.org/latest-in-cardiology/articles/2026/10/01/01/new-in-clinical-guidance" },
    { id: "periop-2026", cat: "cardio", org: "ACC/AHA", title: "Perioperative cardiovascular management for noncardiac surgery (reaffirmed 2026)", date: "2026-09",
      points: [
        "The joint committee reviewed two years of new evidence and reaffirmed the 2024 guideline as valid and current.",
        "Recommendations are identical to the 2024 document, so no practice change. Use it for pre-op questions that come to primary care."
      ],
      url: "https://www.acc.org/Latest-in-Cardiology/Articles/2026/11/01/01/New-in-Clinical-Guidance-Overall-Diet-Quality" },
    { id: "cv-older", cat: "cardio", org: "AHA/ACC", title: "Heart failure (2022), atrial fibrillation (2023), chronic coronary disease (2023), PAD (2024), acute coronary syndromes (2025)", date: "2025-02",
      points: [
        "These remain the current US guidelines for each condition.",
        "Heart failure: four pillars for HFrEF (ARNI/ACEi/ARB, beta-blocker, MRA, SGLT2 inhibitor); SGLT2 inhibitors also for HFpEF and HFmrEF.",
        "Atrial fibrillation: staged as a continuum; CHA2DS2-VASc guides anticoagulation; DOACs preferred over warfarin for most.",
        "Watch list from ACC: valvular heart disease and pulmonary hypertension in mid-2027, heart failure update in late 2027, chronic coronary disease update in 2028."
      ],
      url: "https://www.acc.org/Guidelines/Guidelines-and-Clinical-Documents-in-Progress" },

    /* ---------- Endocrine and metabolic ---------- */
    { id: "ada-2026", cat: "endo", org: "ADA", title: "Standards of Care in Diabetes 2026", date: "2025-12",
      points: [
        "Current edition as of this update. ADA normally releases the next edition in December, so check for the 2027 edition.",
        "CGM is recommended at diabetes onset and any time after for anyone who could benefit.",
        "No treatment prerequisites before starting an insulin pump or automated insulin delivery.",
        "New guidance on individualizing obesity medication doses in people with diabetes, and on treating obesity in type 1 diabetes.",
        "New recommendations for managing hyperglycemia during cancer therapy.",
        "Now a living guideline, updated online during the year."
      ],
      url: "https://professional.diabetes.org/standards-of-care" },
    { id: "ada-revisions", cat: "endo", org: "ADA", title: "Summary of revisions, Standards of Care 2026", date: "2025-12",
      points: [
        "Section-by-section list of what changed. The fastest way to see the differences from 2025.",
        "An abridged version for primary care is published each spring."
      ],
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12690167" },
    { id: "aace", cat: "endo", org: "AACE", title: "Obesity/ABCD algorithm and dyslipidemia algorithm (2025 updates)", date: "2025-06",
      points: [
        "Consensus algorithms built for shared decision making in obesity (adiposity-based chronic disease) and lipids.",
        "Useful visual companions to the ADA and ACC/AHA documents."
      ],
      url: "https://pro.aace.com/clinical-guidance" },
    { id: "thyroid", cat: "endo", org: "ATA", title: "Thyroid disease guidelines", date: "2025-01",
      points: [
        "American Thyroid Association guidelines for hypothyroidism, hyperthyroidism, nodules and thyroid disease in pregnancy.",
        "Check the ATA page for the edition year of each document before quoting it."
      ],
      url: "https://www.thyroid.org/professionals/ata-professional-guidelines/" },
    { id: "osteo-acp", cat: "endo", org: "ACP", title: "Osteoporosis pharmacologic treatment (living guideline)", date: "2023-01",
      points: [
        "Bisphosphonates are first-line for primary osteoporosis in postmenopausal women and in men.",
        "Denosumab is second-line; anabolic agents are for very high fracture risk, followed by an antiresorptive.",
        "Maintained as a living guideline, so check the ACP page for update alerts."
      ],
      url: "https://www.acponline.org/clinical-information/guidelines-recommendations" },

    /* ---------- Pulmonary ---------- */
    { id: "gina-2026", cat: "pulm", org: "GINA", title: "Global Strategy for Asthma Management and Prevention 2026", date: "2026-05",
      points: [
        "Published 5 May 2026. Summary Guide (July 2026) and Severe Asthma Guide (June 2026) are also out.",
        "Children 6–11 years: SABA-only treatment is no longer recommended.",
        "Track 1 (preferred) for adults and adolescents: low-dose ICS-formoterol as the reliever, as needed in steps 1–2 and as MART in steps 3–5.",
        "Track 2: as-needed ICS-SABA anti-inflammatory reliever added at step 1.",
        "Acute asthma: oxygen only if saturation is under 92%; upper saturation target 95% for ages 6 and up.",
        "More emphasis on discharge planning, follow-up after exacerbations and oral corticosteroid stewardship."
      ],
      url: "https://ginasthma.org/2026-gina-strategy-report/" },
    { id: "gina-new", cat: "pulm", org: "GINA", title: "What's new in GINA 2026 (webinar and slide sets)", date: "2026-06",
      points: [
        "Recorded overview of major changes, severe asthma, acute asthma in adults, and diagnosis and acute asthma in children.",
        "Executive summary and key changes published in AJRCCM in October 2026."
      ],
      url: "https://ginasthma.org/whats-new-in-gina-2026/" },
    { id: "gold-2027", cat: "pulm", org: "GOLD", title: "GOLD 2027 report (COPD)", date: "2026-11",
      points: [
        "Final report released on World COPD Day, 18 November 2026.",
        "Initial treatment for group A now favors a long-acting bronchodilator, LAMA in particular.",
        "New framework naming six groups that count as pre-COPD (for example symptoms, CT abnormalities, low diffusion capacity, PRISm) without airflow obstruction.",
        "Refined definitions of early COPD, mild COPD and COPD in young people.",
        "Rehabilitation chapter fully revised; cardiovascular and CT sections reworked; new joint section with GINA.",
        "Reviews biologic evidence for selected patients."
      ],
      url: "https://www.healio.com/news/pulmonology/20261109/2027-gold-report-discusses-ct-use-nonpharmacological-treatments-cvd-in-copd" },
    { id: "gold-home", cat: "pulm", org: "GOLD", title: "GOLD reports and pocket guide (official site)", date: "2026-11",
      points: [
        "Free download of the full report, pocket guide, key-changes summary and teaching slides.",
        "GOLD 2026 carried forward: lower threshold for group E, eosinophil-guided ICS use, CT in diagnostic gray areas."
      ],
      url: "https://goldcopd.org/" },
    { id: "lung-ca", cat: "pulm", org: "USPSTF", title: "Lung cancer screening", date: "2021-03",
      points: [
        "Annual low-dose CT for adults 50–80 with a 20 pack-year history who smoke now or quit within 15 years (grade B).",
        "Stop once a person has not smoked for 15 years or has limited life expectancy."
      ],
      url: "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation-topics/uspstf-a-and-b-recommendations" },

    /* ---------- Pediatrics ---------- */
    { id: "aap-imm-2026", cat: "peds", org: "AAP", title: "Recommended childhood and adolescent immunization schedule 2026", date: "2026-01",
      points: [
        "AAP published its own schedule on 26 January 2026. It keeps routine immunization against 18 diseases.",
        "It differs from the CDC schedule released 5 January 2026, which recommends fewer routine childhood vaccines.",
        "Endorsed by 12 organizations, including AAFP.",
        "Parent-friendly version is on HealthyChildren.org."
      ],
      url: "https://www.aap.org/en/news-room/news-releases/aap/2025/american-academy-of-pediatric-issues-recommended-childhood-and-adolescent-immunization-schedule-for-2026/" },
    { id: "aap-uti-2026", cat: "peds", org: "AAP", title: "UTI in children 8 days to 5 years", date: "2026-09",
      points: [
        "First update since 2011. Age range widened from 2–24 months to 8 days–5 years.",
        "For most children, antibiotic courses of 7 days or less are preferred; tailor to age, severity and response.",
        "More attention to constipation and bladder-bowel dysfunction.",
        "Aims to cut both overdiagnosis and missed diagnosis. Three technical reports accompany it."
      ],
      url: "https://www.aap.org/en/patient-care/urinary-tract-infection-clinical-practice-guideline/" },
    { id: "aap-fw-2026", cat: "peds", org: "AAP/NASPGHAN", title: "Faltering weight: diagnosis and management", date: "2026-03",
      points: [
        "First AAP guideline on faltering weight (the term replacing failure to thrive).",
        "Gives a consistent approach to evaluating, diagnosing and managing children with suspected faltering weight.",
        "Two technical reports accompany the guideline."
      ],
      url: "https://www.aap.org/en/patient-care/clinical-practice-guidelines-for-diagnosis-and-management-of-faltering-weight/" },
    { id: "aap-current", cat: "peds", org: "AAP", title: "Current AAP clinical practice guidelines (full list)", date: "2026-09",
      points: [
        "Current: faltering weight, hyperbilirubinemia, infant fever, obesity, opioid pain management, UTI.",
        "In development: ADHD.",
        "Under review or expired: sinusitis, acute otitis media, BRUE, bronchiolitis, obstructive sleep apnea, hypertension, infantile hemangiomas, maintenance IV fluids, simple febrile seizure, type 2 diabetes. Still useful, but check dates.",
        "New AAP guidelines from 2025 onward use GRADE."
      ],
      url: "https://www.aap.org/en/patient-care/clinical-practice-guidelines/" },
    { id: "aap-policy", cat: "peds", org: "AAP", title: "Recent AAP policy statements and clinical reports", date: "2026-08",
      points: [
        "2026 items include a clinical report on preventing, screening for and treating iron deficiency and iron deficiency anemia.",
        "April 2026 policy statement updates office emergency preparedness for pediatric primary care.",
        "The page lists every new statement in date order."
      ],
      url: "https://www.aap.org/en/policy/" },
    { id: "bright-futures", cat: "peds", org: "AAP", title: "Bright Futures periodicity schedule", date: "2025-01",
      points: [
        "The well-child visit schedule: what to screen for and when, from newborn to 21 years.",
        "Check the footnotes each year for changed screening ages."
      ],
      url: "https://www.aap.org/periodicityschedule" },
    { id: "gina-peds", cat: "peds", org: "GINA", title: "Asthma in children (GINA 2026 pediatric changes)", date: "2026-05",
      points: [
        "Ages 6–11: SABA-only treatment no longer recommended; every child with asthma gets an ICS-containing regimen.",
        "As-needed low-dose budesonide-formoterol cut moderate-to-severe exacerbations by almost half versus SABA alone in children 5–15 years (CARE study).",
        "Updated guidance on diagnosis and acute asthma in children 5 and under."
      ],
      url: "https://ginasthma.org/reports/" },

    /* ---------- Women's health ---------- */
    { id: "acog-meno-2026", cat: "women", org: "ACOG", title: "Menopause symptoms: vasomotor, sleep and mood (Clinical Practice Guideline No. 13)", date: "2026-10",
      points: [
        "Published 15 October 2026. Replaces Practice Bulletin No. 141 from 2014.",
        "Systemic menopausal hormone therapy is strongly recommended for vasomotor symptoms and vasomotor-related sleep disturbance.",
        "Estrogen plus a progestogen with a uterus; estrogen alone when endometrial protection is not needed.",
        "Nonhormonal options covered: neurokinin receptor antagonists, SSRIs/SNRIs and gabapentin, plus nonpharmacologic care.",
        "Stresses individualized decisions by age and time since menopause."
      ],
      url: "https://www.patientcareonline.com/view/acog-issues-expanded-guideline-on-managing-menopause-related-vasomotor-sleep-and-mood-symptoms" },
    { id: "acp-vms-2026", cat: "women", org: "ACP", title: "Pharmacologic treatment of menopausal vasomotor symptoms", date: "2026-04",
      points: [
        "ACP's 2026 guideline with a visual summary. Narrower in scope than ACOG's (vasomotor symptoms only).",
        "Compare the two when counseling; Healio's coverage outlines where they differ."
      ],
      url: "https://www.acponline.org/clinical-information/guidelines-recommendations" },
    { id: "cervix-acs", cat: "women", org: "ACS", title: "Cervical cancer screening update", date: "2025-12",
      points: [
        "Start at age 25. Primary HPV testing every 5 years is preferred.",
        "Self-collected vaginal samples for HPV testing are now an accepted option, repeated every 3 years.",
        "Exit screening after negative HPV tests at ages 60 and 65.",
        "USPSTF and ACOG still start at 21 with cytology for ages 21–29."
      ],
      url: "https://pressroom.cancer.org/updated-cervical-cancer-screening-guidelines-2025" },
    { id: "cervix-hrsa", cat: "women", org: "HRSA", title: "Women's preventive services: cervical screening with self-collection", date: "2026-01",
      points: [
        "Announced 5 January 2026: average-risk women 30–65 may self-collect samples for HPV testing.",
        "High-risk HPV testing is named the preferred method for ages 30–65.",
        "Coverage requirement takes effect 1 January 2027."
      ],
      url: "https://www.hhs.gov/press-room/wtas-new-cervical-cancer-screening-guidelines.html" },
    { id: "breast", cat: "women", org: "USPSTF and ACP", title: "Breast cancer screening", date: "2026-04",
      points: [
        "USPSTF (2024): mammography every other year from 40 through 74 (grade B). Evidence insufficient for supplemental ultrasound or MRI in dense breasts.",
        "ACP (2026, version 2): reaffirms its 2019 position to start routine screening at 50.",
        "The two differ for ages 40–49, so use shared decision making and document it."
      ],
      url: "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/breast-cancer-screening" },
    { id: "contraception", cat: "women", org: "CDC", title: "US Medical Eligibility Criteria and Selected Practice Recommendations for contraception (2024)", date: "2024-08",
      points: [
        "MEC: which methods are safe with which conditions (categories 1–4).",
        "SPR: how to start, follow up and manage problems, including pain management options for IUD placement."
      ],
      url: "https://www.cdc.gov/contraception/hcp/contraceptive-guidance/index.html" },
    { id: "asccp", cat: "women", org: "ASCCP", title: "Risk-based management of abnormal cervical screening results", date: "2024-01",
      points: [
        "Management follows the patient's estimated risk of CIN 3+, using current and past results.",
        "Use the ASCCP app or web tool for the lookup."
      ],
      url: "https://www.asccp.org/guidelines" },

    /* ---------- Men's health ---------- */
    { id: "aua-psa-2026", cat: "men", org: "AUA/SUO", title: "Early detection of prostate cancer (2023, amended 2026)", date: "2026-02",
      points: [
        "Amendment released 26 February 2026: new information on MRI before initial biopsy, updated biomarker guidance, and changes to repeat and systematic biopsy statements.",
        "PSA screening with shared decision making remains the core recommendation.",
        "Offer a baseline PSA at 45–50. Start at 40–45 for higher risk: Black ancestry, germline mutations or strong family history.",
        "Offer regular screening every 2–4 years for ages 50–69.",
        "35 recommendations in all; the algorithm PDF is the quick reference."
      ],
      url: "https://www.auanet.org/guidelines-and-quality/guidelines/early-detection-of-prostate-cancer" },
    { id: "uspstf-psa", cat: "men", org: "USPSTF", title: "Prostate cancer screening (2018)", date: "2018-05",
      points: [
        "Ages 55–69: individual decision after discussing benefits and harms (grade C).",
        "Age 70 and older: recommends against PSA-based screening (grade D).",
        "Older than the AUA guidance and starts later, so know both when counseling."
      ],
      url: "https://www.uspreventiveservicestaskforce.org/uspstf/home" },
    { id: "testosterone-2026", cat: "men", org: "FDA/HHS", title: "Testosterone therapy: requested label changes", date: "2026-06",
      points: [
        "18 June 2026: FDA asked manufacturers to update testosterone product labels.",
        "Would remove the limitation of use for age-related hypogonadism.",
        "Would update prostate cancer risk information and revise BPH warnings.",
        "Check the current label before changing practice; these were requested changes."
      ],
      url: "https://www.hhs.gov/press-room/fda-requests-updates-testosterone-therapy-labeling.html" },
    { id: "aua-all", cat: "men", org: "AUA", title: "AUA guidelines: BPH, erectile dysfunction, testosterone deficiency, vasectomy", date: "2026-02",
      points: [
        "One index for every AUA guideline with its publication and amendment year.",
        "Access is free for individual clinical use."
      ],
      url: "https://www.auanet.org/guidelines-and-quality/guidelines" },

    /* ---------- Screening and prevention ---------- */
    { id: "uspstf-ab", cat: "prevent", org: "USPSTF", title: "A and B recommendations (complete list)", date: "2026-11",
      points: [
        "The list that drives no-cost preventive coverage. Sort by topic or date.",
        "Staples: colorectal cancer screening from 45; hepatitis C once for adults 18–79; HIV screening 15–65; depression and anxiety screening in adults.",
        "Task Force membership changed in 2026 with new HHS appointments, so watch for revised or new statements.",
        "Draft open in late 2026: unhealthy alcohol use screening and interventions."
      ],
      url: "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation-topics/uspstf-a-and-b-recommendations" },
    { id: "uspstf-home", cat: "prevent", org: "USPSTF", title: "Recommendations in progress and public comment", date: "2026-11",
      points: [
        "Shows drafts, final research plans and newly posted final statements.",
        "The Prevention TaskForce app gives age- and sex-specific lookups."
      ],
      url: "https://www.uspreventiveservicestaskforce.org/uspstf/home" },
    { id: "prevent-calc", cat: "prevent", org: "AHA", title: "PREVENT risk calculator", date: "2025-08",
      points: [
        "10- and 30-year risk of total CVD, ASCVD and heart failure for ages 30–79.",
        "Now the calculator named in the hypertension, dyslipidemia and CKM guidelines."
      ],
      url: "https://professional.heart.org/en/guidelines-and-statements/prevent-calculator" },

    /* ---------- Immunizations ---------- */
    { id: "aafp-adult-2026", cat: "imm", org: "AAFP", title: "Adult immunization schedule 2026", date: "2026-03",
      points: [
        "AAFP now publishes its own adult schedule (dated 1 March 2026), by age group and by medical condition.",
        "ACP reviewed and supports the 2026 AAFP and ACOG schedules.",
        "The CDC 2025 schedules are linked from the page but are not endorsed by AAFP."
      ],
      url: "https://www.aafp.org/family-physician/patient-care/prevention-wellness/immunizations-vaccines/immunization-schedules/adult-immunization-schedule" },
    { id: "aafp-resp-2026", cat: "imm", org: "AAFP", title: "2026–2027 influenza, RSV and COVID-19 immunization recommendations", date: "2026-10",
      points: [
        "All adults 19 and older should get an annual influenza vaccine and an updated COVID-19 vaccine.",
        "Favors an enhanced (for example high-dose) influenza product for adults 65 and older.",
        "ACOG guidance applies in pregnancy; AAP guidance applies to children."
      ],
      url: "https://www.aafp.org/afp/2026/1100/2026-2027-immunization-recommendations" },
    { id: "cdc-imm", cat: "imm", org: "CDC", title: "CDC immunization schedules", date: "2026-01",
      points: [
        "The federal schedules. The January 2026 childhood schedule lists fewer routine vaccines than the AAP schedule.",
        "Federal vaccine policy was the subject of court rulings and ACIP changes during 2026, so confirm current status and your state's requirements.",
        "Know both schedules: coverage and school-entry rules may follow either."
      ],
      url: "https://www.cdc.gov/vaccines/hcp/imz-schedules/index.html" },
    { id: "aap-imm-parent", cat: "imm", org: "AAP", title: "AAP schedule explained for families", date: "2026-01",
      points: [
        "Plain-language explanation of the AAP schedule and how it differs from other schedules. Useful for visit handouts."
      ],
      url: "https://www.healthychildren.org/English/safety-prevention/immunizations/Pages/Recommended-Immunization-Schedules.aspx" },

    /* ---------- Mental health ---------- */
    { id: "acp-mdd", cat: "mental", org: "ACP", title: "Major depressive disorder, acute phase (living guideline)", date: "2026-03",
      points: [
        "Update alert 4 posted March 2026.",
        "Initial treatment: cognitive behavioral therapy or a second-generation antidepressant for moderate to severe depression.",
        "Living guideline, so read the newest update alert first."
      ],
      url: "https://www.acponline.org/clinical-information/guidelines-recommendations" },
    { id: "uspstf-mh", cat: "mental", org: "USPSTF", title: "Depression, suicide risk and anxiety screening", date: "2023-06",
      points: [
        "Adults: screen for depression (B) and for anxiety up to age 64 (B), including pregnant and postpartum people.",
        "Youth: screen for depression at 12–18 and anxiety at 8–18 (B).",
        "Evidence is insufficient for suicide-risk screening in people without symptoms."
      ],
      url: "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation-topics/uspstf-a-and-b-recommendations" },
    { id: "vadod", cat: "mental", org: "VA/DoD", title: "VA/DoD clinical practice guidelines", date: "2025-01",
      points: [
        "Free, primary-care-friendly guidelines with pocket cards: depression, PTSD, substance use, insomnia, chronic pain, plus lipids and diabetes.",
        "The VA/DoD lipid approach differs from ACC/AHA; AFP's November 2026 editorial compares them."
      ],
      url: "https://www.healthquality.va.gov/" },

    /* ---------- Infectious disease ---------- */
    { id: "cdc-sti", cat: "id", org: "CDC", title: "STI treatment guidelines", date: "2021-07",
      points: [
        "Gonorrhea: single-dose ceftriaxone, weight-based; treat chlamydia with doxycycline when not excluded.",
        "Doxycycline post-exposure prophylaxis guidance was added in 2024 for selected groups.",
        "Use the CDC page or app for current regimens."
      ],
      url: "https://www.cdc.gov/std/treatment-guidelines/default.htm" },
    { id: "idsa", cat: "id", org: "IDSA", title: "IDSA practice guidelines", date: "2025-01",
      points: [
        "Index for UTI, skin and soft tissue infection, pneumonia, C. difficile, and others, each with its year.",
        "ACP best practice advice (2021) supports short antibiotic courses for common infections."
      ],
      url: "https://www.idsociety.org/practice-guideline/practice-guidelines/" },

    /* ---------- Kidney and GI ---------- */
    { id: "kdigo", cat: "renal", org: "KDIGO", title: "CKD evaluation and management (2024) and anemia in CKD (2026)", date: "2026-01",
      points: [
        "CKD 2024: stage by cause, GFR and albuminuria; SGLT2 inhibitors are foundational for most people with CKD.",
        "Anemia in CKD 2026: first KDIGO update on this topic in more than a decade.",
        "ESC published its first cardiovascular disease and CKD guideline in August 2026."
      ],
      url: "https://kdigo.org/guidelines/" },
    { id: "acg", cat: "renal", org: "ACG", title: "ACG guidelines: H. pylori, GERD, IBS, colorectal screening", date: "2024-09",
      points: [
        "H. pylori (2024): bismuth quadruple therapy for 14 days is preferred first-line when susceptibility is unknown.",
        "One index with the year for each GI guideline."
      ],
      url: "https://gi.org/guidelines/" },
    { id: "aasld", cat: "renal", org: "AASLD", title: "MASLD and other liver practice guidance", date: "2023-05",
      points: [
        "Screen at-risk patients (type 2 diabetes, obesity with metabolic risks) for advanced fibrosis with FIB-4 first.",
        "The 2026 CKM guideline also names FIB-4 for liver fibrosis risk."
      ],
      url: "https://www.aasld.org/practice-guidelines" },

    /* ---------- Pain, neuro, MSK ---------- */
    { id: "acp-migraine", cat: "msk", org: "ACP", title: "Migraine: acute treatment and prevention (2025)", date: "2025-03",
      points: [
        "Two 2025 guidelines for outpatient care, each with a visual summary.",
        "Acute: add a triptan to an NSAID or acetaminophen when either alone is not enough.",
        "Prevention: start with a beta-blocker, valproate, venlafaxine or amitriptyline before CGRP-targeted drugs, weighing cost."
      ],
      url: "https://www.acponline.org/clinical-information/guidelines-recommendations" },
    { id: "cdc-opioid", cat: "msk", org: "CDC", title: "Prescribing opioids for pain (2022)", date: "2022-11",
      points: [
        "Nonopioid therapies are preferred for subacute and chronic pain.",
        "Start with immediate-release opioids at the lowest effective dose; no rigid dose or duration caps.",
        "Do not abruptly stop or rapidly taper long-term opioids."
      ],
      url: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm" },

    /* ---------- Older adults ---------- */
    { id: "beers", cat: "geri", org: "AGS", title: "Beers Criteria (2023)", date: "2023-05",
      points: [
        "Medications to avoid or use with caution in adults 65 and older.",
        "2023 changes: avoid starting warfarin for AF or VTE when a DOAC is suitable; avoid aspirin for primary prevention; caution with sulfonylureas.",
        "Use it as a prompt for review, not as a hard stop list."
      ],
      url: "https://www.americangeriatrics.org/" }
  ],

  pharm: [
    { id: "p-asundexian", kind: "approval", date: "2026-11", name: "Asundexian", cls: "Factor XIa inhibitor (first in class)",
      text: "Approved 11 November 2026 for stroke prevention after ischemic stroke or TIA, added to antiplatelet therapy. Reported 26% relative reduction in ischemic stroke; bleeding caution in older adults.",
      url: "https://www.patientcareonline.com/view/5-fda-decisions-for-primary-care-to-know-from-november-2026" },
    { id: "p-upa-vitiligo", kind: "approval", date: "2026-11", name: "Upadacitinib (new indication)", cls: "Oral JAK inhibitor",
      text: "Approved 25 November 2026 for nonsegmental vitiligo in patients 12 and older, described as the first systemic treatment for this condition.",
      url: "https://www.patientcareonline.com/view/5-fda-decisions-for-primary-care-to-know-from-november-2026" },
    { id: "p-dex-film", kind: "approval", date: "2026-11", name: "Dexmedetomidine film (at-home use)", cls: "Alpha-2 agonist",
      text: "17 November 2026: first at-home treatment for acute agitation in adults with schizophrenia, schizoaffective disorder or bipolar I or II disorder.",
      url: "https://www.patientcareonline.com/view/5-fda-decisions-for-primary-care-to-know-from-november-2026" },
    { id: "p-efsitora", kind: "approval", date: "2026-09", name: "Insulin efsitora alfa (Onswik)", cls: "Once-weekly basal insulin",
      text: "First once-weekly basal insulin approved for adults with type 2 diabetes.",
      url: "https://www.patientcareonline.com/view/9-drugs-approved-for-primary-care-q3-2026" },
    { id: "p-finerenone-t1d", kind: "approval", date: "2026-09", name: "Finerenone (new indication)", cls: "Nonsteroidal MRA",
      text: "Now approved for chronic kidney disease associated with type 1 diabetes, based on albuminuria reduction in FINE-ONE.",
      url: "https://www.patientcareonline.com/view/9-drugs-approved-for-primary-care-q3-2026" },
    { id: "p-injectafer", kind: "safety", date: "2026-09", name: "Ferric carboxymaltose (Injectafer)", cls: "Boxed warning added",
      text: "1 September 2026: boxed warning for symptomatic hypophosphatemia. FDA found phosphate was checked in fewer than 20% of administration episodes. Check phosphate in patients needing repeat courses or at risk.",
      url: "https://www.fda.gov/drugs/drug-safety-communications/fda-adds-boxed-warning-labeling-ferric-carboxymaltose-injection-injectafer-describe-risk-low" },
    { id: "p-enlicitide", kind: "approval", date: "2026-07", name: "Enlicitide (Lipfendra)", cls: "Oral PCSK9 inhibitor (first oral)",
      text: "Approved 16 July 2026. Once-daily 20 mg tablet, adjunct to diet and exercise to lower LDL-C in adults with hypercholesterolemia, including HeFH. LDL-C fell 56–59% on top of statins in trials. Cardiovascular outcome benefit is not yet established.",
      url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-oral-pcsk9-inhibitor-lower-ldl-cholesterol-adults-high-cholesterol" },
    { id: "p-testosterone", kind: "safety", date: "2026-06", name: "Testosterone products", cls: "Label changes requested",
      text: "18 June 2026: FDA requested class-wide label updates, removing the age-related hypogonadism limitation of use and revising prostate cancer and BPH warnings. TRAVERSE found no meaningful rise in major cardiovascular events.",
      url: "https://www.hhs.gov/press-room/fda-requests-updates-testosterone-therapy-labeling.html" },
    { id: "p-baxdrostat", kind: "approval", date: "2026-05", name: "Baxdrostat (Baxfendy)", cls: "Aldosterone synthase inhibitor (first in class)",
      text: "Approved 18 May 2026 with other antihypertensives for adults whose hypertension is not adequately controlled. In BaxHTN, 2 mg lowered seated systolic BP 9.8 mm Hg versus placebo at 12 weeks. Check potassium and sodium before starting and periodically; hyperkalemia is the main risk.",
      url: "https://www.acc.org/latest-in-cardiology/articles/2026/05/19/15/49/fda-update-agency-approves-baxdrostat-to-treat-adults-with-htn" },
    { id: "p-orforglipron", kind: "approval", date: "2026-04", name: "Orforglipron (Foundayo)", cls: "Oral small-molecule GLP-1 receptor agonist",
      text: "Approved 1 April 2026 for chronic weight management in adults with obesity, or overweight with a weight-related condition. Once daily with no food or water restrictions. Up to 12.4% weight loss at 72 weeks in ATTAIN-1.",
      url: "https://www.healio.com/news/endocrinology/20260401/fda-approves-orforglipron-an-oral-glp1-for-adults-with-obesity" },
    { id: "p-icotrokinra", kind: "approval", date: "2026-03", name: "Icotrokinra (Icotyde)", cls: "Oral IL-23 receptor antagonist (first oral)",
      text: "For moderate-to-severe plaque psoriasis in adults and in patients 12 and older weighing at least 40 kg who are candidates for systemic therapy or phototherapy.",
      url: "https://www.fda.gov/drugs/development-approval-process-drugs/novel-drug-approvals-fda" },
    { id: "p-mht", kind: "safety", date: "2026-02", name: "Menopausal hormone therapy", cls: "Boxed warning statements removed",
      text: "12 February 2026: FDA approved label changes for six products, removing cardiovascular disease, breast cancer and probable dementia statements from the boxed warning. More products to follow. Counsel by age, time since menopause and comorbidities.",
      url: "https://www.fda.gov/news-events/press-announcements/fda-approves-labeling-changes-menopausal-hormone-therapy-products" },
    { id: "p-difamilast", kind: "approval", date: "2026-02", name: "Difamilast (Adquey)", cls: "Topical PDE4 inhibitor",
      text: "Approved 12 February 2026 for mild-to-moderate atopic dermatitis.",
      url: "https://www.fda.gov/drugs/development-approval-process-drugs/novel-drug-approvals-fda" },
    { id: "p-milsaperidone", kind: "approval", date: "2026-02", name: "Milsaperidone (Bysanti)", cls: "Atypical antipsychotic",
      text: "Approved 20 February 2026 for schizophrenia and for manic or mixed episodes of bipolar I disorder.",
      url: "https://www.fda.gov/drugs/development-approval-process-drugs/novel-drug-approvals-fda" },
    { id: "p-wegovy-pill", kind: "approval", date: "2025-12", name: "Oral semaglutide for obesity (Wegovy pill)", cls: "Oral peptide GLP-1 receptor agonist",
      text: "Approved December 2025 as the first oral GLP-1 for chronic weight management. Unlike orforglipron, it has dosing restrictions around food and water.",
      url: "https://www.ajmc.com/view/fda-approves-lilly-s-oral-glp-1-orforglipron-for-obesity" }
  ],
  pharmSources: [
    { name: "FDA novel drug approvals", note: "Every new molecular entity by year", url: "https://www.fda.gov/drugs/development-approval-process-drugs/novel-drug-approvals-fda" },
    { name: "FDA drug safety communications", note: "Boxed warnings and safety alerts; email sign-up", url: "https://www.fda.gov/drugs/drug-safety-and-availability/drug-safety-communications" },
    { name: "DailyMed", note: "Current official labels", url: "https://dailymed.nlm.nih.gov/" },
    { name: "Patient Care Online FDA roundups", note: "Monthly and quarterly primary care approval lists", url: "https://www.patientcareonline.com/view/5-fda-decisions-for-primary-care-to-know-from-november-2026" },
    { name: "UIC Drug Information Group FAQs", note: "Short evidence summaries on new drugs and guidelines", url: "https://dig.pharmacy.uic.edu/faqs/2026-2/may-2026-faqs/what-are-key-updates-from-the-2026-acc-aha-aacvpr-abc-acpm-ada-ags-apha-aspc-nla-pcna-guideline-on-dyslipidemia-management/" }
  ],

  procedures: [
    { id: "pr-joint", video: { title: "Knee aspiration and injection, lateral approach", by: "Dr. Raj Carmona, McMaster University", url: "https://www.youtube.com/watch?v=ikXvLLlpoas" }, name: "Joint and soft-tissue injection", group: "Musculoskeletal",
      pearls: ["Confirm the diagnosis and rule out infection first; never inject through cellulitis.", "Mark landmarks before skin prep; aspirate before injecting.", "Space corticosteroid injections in the same joint; a common limit is every 3 months.", "Warn about post-injection flare, skin depigmentation and a glucose rise in diabetes."] },
    { id: "pr-splint", video: { title: "Volar splint application", by: "Bhardwaj and Hagedorn, physician-made teaching video", url: "https://www.youtube.com/watch?v=McHwMdXsDaA" }, name: "Splinting and fracture care", group: "Musculoskeletal",
      pearls: ["Check neurovascular status before and after.", "Pad bony prominences and leave room for swelling.", "Arrange follow-up imaging or orthopedics by fracture type."] },
    { id: "pr-biopsy", video: { title: "Punch biopsy under local anesthetic", by: "Dr. David Buckley, Kerry Skin Clinic", url: "https://www.youtube.com/watch?v=fh7JqyxmYDw" }, name: "Shave and punch skin biopsy", group: "Skin",
      pearls: ["Shave for raised or superficial lesions; punch for rashes and full-thickness sampling.", "If melanoma is possible, sample the full depth of the lesion: excision, deep saucerization or a punch that takes the whole lesion.", "Photograph and label the site before biopsy.", "Lidocaine with epinephrine is acceptable on digits, nose and ears in most patients."] },
    { id: "pr-id", video: { title: "Incision and drainage of cutaneous abscesses", by: "Core EM", url: "https://www.youtube.com/watch?v=7tt-KZTUH4A" }, name: "Incision and drainage of abscess", group: "Skin",
      pearls: ["Drainage is the main treatment.", "Routine packing of small abscesses is often unnecessary.", "Adding an antibiotic modestly improves cure in trials; decide by size, systemic signs and host risk.", "Culture when it will change care."] },
    { id: "pr-lac", video: { title: "Simple interrupted suture and instrument tie", by: "Linked to the CHOP laceration pathway", url: "https://www.youtube.com/watch?v=ld14-8Tq6a0" }, name: "Laceration repair", group: "Skin",
      pearls: ["Irrigating with clean tap water works as well as sterile saline.", "Tissue adhesive suits clean, low-tension wounds.", "Check tetanus status.", "Timing of suture removal depends on site: face earliest, joints and back latest."] },
    { id: "pr-cryo", name: "Cryosurgery", group: "Skin",
      pearls: ["Suits actinic keratoses, warts and seborrheic keratoses.", "Do not freeze a lesion that needs a tissue diagnosis.", "Warn about blistering and pigment change, more visible in darker skin."] },
    { id: "pr-nail", name: "Ingrown toenail, paronychia and subungual hematoma", group: "Skin",
      pearls: ["Partial nail avulsion with phenol matricectomy lowers recurrence of ingrown nails.", "Digital block first; a tourniquet gives a dry field.", "Trephinate a painful subungual hematoma; the nail can stay in place."] },
    { id: "pr-iud", video: { title: "Addressing and preventing pain and anxiety with IUD placement", by: "Clinician education lecture", url: "https://www.youtube.com/watch?v=G-Rve8YBh-s" }, name: "IUD insertion and removal", group: "Reproductive health",
      pearls: ["Offer pain management options before every placement; discuss them as part of consent.", "CDC's 2024 guidance says lidocaine, as a paracervical block or topical, may help; misoprostol is not recommended routinely.", "ACOG's 2025 consensus calls for pain-management counseling for all in-office gynecologic procedures.", "Same-day placement is reasonable once pregnancy is reasonably excluded."],
      url: "https://www.cdc.gov/contraception/hcp/contraceptive-guidance/index.html" },
    { id: "pr-implant", video: { title: "Removing the non-palpable contraceptive implant, part 2", by: "Global Health Media Project", url: "https://www.youtube.com/watch?v=rRsKU8Mt2rs" }, name: "Contraceptive implant insertion and removal", group: "Reproductive health",
      pearls: ["Manufacturer training is required before placing or removing the implant.", "Palpate the implant right after placement, and have the patient feel it too.", "Refer for imaging-guided removal if you cannot palpate it."] },
    { id: "pr-emb", video: { title: "How to do an endometrial biopsy", by: "Miss Amanda Tozer, MRCOG", url: "https://www.youtube.com/watch?v=hW6x6SH1THA" }, name: "Endometrial biopsy", group: "Reproductive health",
      pearls: ["Exclude pregnancy first.", "Main uses: abnormal uterine bleeding with risk factors and postmenopausal bleeding.", "An insufficient sample with ongoing bleeding needs further evaluation."] },
    { id: "pr-cerumen", video: { title: "Ear irrigation for cerumen", by: "Vicky Pittman, PA", url: "https://www.youtube.com/watch?v=i67xh1mJDMU" }, name: "Cerumen removal", group: "Ear, nose and throat",
      pearls: ["Treat only when symptomatic or when it blocks a needed exam.", "Options: cerumenolytic drops, irrigation or manual removal.", "Avoid irrigation with a perforated drum, ear tubes or prior ear surgery."] },
    { id: "pr-epistaxis", video: { title: "How to place an epistaxis TXA pack", by: "Dr. Jess Mason", url: "https://www.youtube.com/watch?v=ekGsM9CZSpY" }, name: "Epistaxis control", group: "Ear, nose and throat",
      pearls: ["Firm pressure on the soft nose for 10–15 minutes comes first.", "Topical vasoconstrictor, then cautery of a visible anterior site, then packing.", "Posterior bleeding or instability goes to the emergency department."] },
    { id: "pr-spiro", video: { title: "Peak flow and spirometry", by: "Oxford University Medical School", url: "https://www.youtube.com/watch?v=M4C8EInOMOI" }, name: "Office spirometry", group: "Diagnostics",
      pearls: ["Needed to confirm COPD and supports an asthma diagnosis before long-term treatment.", "Check effort and repeatability before reading the numbers.", "GOLD 2027 widens attention to people with symptoms but no obstruction (pre-COPD, PRISm)."] },
    { id: "pr-pocus", video: { title: "Intro to scanning with point-of-care ultrasound", by: "Stanford Medicine 25", url: "https://www.youtube.com/watch?v=F1C57PR2iX8" }, name: "Point-of-care ultrasound", group: "Diagnostics",
      pearls: ["Ask one focused question per scan.", "Common primary care uses: abscess versus cellulitis, joint effusion, bladder volume, AAA screening, guided injections.", "Save images and document like any other procedure."] }
  ],
  procedureSources: [
    { name: "AAFP procedures collection", note: "American Family Physician how-to articles for each office procedure", url: "https://www.aafp.org/afp/topics/procedures" },
    { name: "AAFP procedural skills CME", note: "Hands-on courses: suturing, injections, skin procedures", url: "https://www.aafp.org/cme-and-events/topics/clinical-procedural-skills" },
    { name: "CDC contraception guidance", note: "IUD and implant placement, timing and pain management", url: "https://www.cdc.gov/contraception/hcp/contraceptive-guidance/index.html" }
  ],

  sources: [
    { name: "AHA guidelines and statements", area: "Cardiovascular", url: "https://professional.heart.org/guidelines-statements" },
    { name: "ACC documents in progress", area: "Cardiovascular", url: "https://www.acc.org/Guidelines/Guidelines-and-Clinical-Documents-in-Progress" },
    { name: "ADA Standards of Care", area: "Endocrine", url: "https://professional.diabetes.org/standards-of-care" },
    { name: "AACE clinical guidance", area: "Endocrine", url: "https://pro.aace.com/clinical-guidance" },
    { name: "American Thyroid Association", area: "Endocrine", url: "https://www.thyroid.org/professionals/ata-professional-guidelines/" },
    { name: "GINA reports", area: "Pulmonary", url: "https://ginasthma.org/reports/" },
    { name: "GOLD", area: "Pulmonary", url: "https://goldcopd.org/" },
    { name: "AAP clinical practice guidelines", area: "Pediatrics", url: "https://www.aap.org/en/patient-care/clinical-practice-guidelines/" },
    { name: "AAP policy statements", area: "Pediatrics", url: "https://www.aap.org/en/policy/" },
    { name: "USPSTF", area: "Prevention", url: "https://www.uspreventiveservicestaskforce.org/uspstf/home" },
    { name: "ACP guidelines", area: "Internal medicine", url: "https://www.acponline.org/clinical-information/guidelines-recommendations" },
    { name: "AAFP immunization schedules", area: "Immunizations", url: "https://www.aafp.org/family-physician/patient-care/prevention-wellness/immunizations-vaccines/immunization-schedules/adult-immunization-schedule" },
    { name: "CDC immunization schedules", area: "Immunizations", url: "https://www.cdc.gov/vaccines/hcp/imz-schedules/index.html" },
    { name: "AUA guidelines", area: "Men's health", url: "https://www.auanet.org/guidelines-and-quality/guidelines" },
    { name: "ACOG clinical guidance", area: "Women's health", url: "https://www.acog.org/clinical" },
    { name: "ASCCP guidelines", area: "Women's health", url: "https://www.asccp.org/guidelines" },
    { name: "CDC STI treatment", area: "Infectious disease", url: "https://www.cdc.gov/std/treatment-guidelines/default.htm" },
    { name: "IDSA guidelines", area: "Infectious disease", url: "https://www.idsociety.org/practice-guideline/practice-guidelines/" },
    { name: "KDIGO", area: "Kidney", url: "https://kdigo.org/guidelines/" },
    { name: "ACG guidelines", area: "GI", url: "https://gi.org/guidelines/" },
    { name: "AASLD practice guidelines", area: "Liver", url: "https://www.aasld.org/practice-guidelines" },
    { name: "VA/DoD guidelines", area: "Multiple", url: "https://www.healthquality.va.gov/" },
    { name: "FDA drug safety communications", area: "Pharmacology", url: "https://www.fda.gov/drugs/drug-safety-and-availability/drug-safety-communications" },
    { name: "DailyMed", area: "Pharmacology", url: "https://dailymed.nlm.nih.gov/" }
  ],

  quiz: [
    { q: "Which risk calculator do the 2025 hypertension, 2026 dyslipidemia and 2026 CKM guidelines all use?", a: ["Pooled Cohort Equations", "PREVENT", "Framingham", "SCORE2"], c: 1, why: "All three moved to the AHA PREVENT equations. The Pooled Cohort Equations overestimated risk.", ref: "lipids-2026" },
    { q: "Under the 2026 ACC/AHA dyslipidemia guideline, what is the LDL-C goal for a high-risk patient?", a: ["<130 mg/dL", "<100 mg/dL", "<70 mg/dL", "No numeric goal"], c: 2, why: "Numeric goals returned: <100 mg/dL at borderline or intermediate risk and <70 mg/dL at high risk.", ref: "lipids-2026" },
    { q: "How often does the 2026 dyslipidemia guideline say to measure Lp(a)?", a: ["Never routinely", "Yearly with the lipid panel", "At least once in every adult's lifetime", "Only with premature ASCVD"], c: 2, why: "This is the first ACC/AHA guideline to recommend universal one-time Lp(a) measurement.", ref: "lipids-2026" },
    { q: "A 9-year-old with mild asthma uses albuterol alone. What does GINA 2026 say?", a: ["Continue; SABA-only is fine at step 1", "SABA-only is no longer recommended for ages 6–11", "Switch to LABA alone", "Stop all inhalers until spirometry"], c: 1, why: "GINA 2026 removed SABA-only treatment for children 6–11. Every child needs an ICS-containing regimen.", ref: "gina-2026" },
    { q: "GOLD 2027 changed the initial treatment recommendation for group A to favor which option?", a: ["SABA as needed only", "ICS", "A long-acting bronchodilator, LAMA in particular", "Roflumilast"], c: 2, why: "The 2027 report says evidence now supports a long-acting bronchodilator, particularly a LAMA, for group A.", ref: "gold-2027" },
    { q: "ADA Standards of Care 2026: when can CGM be started?", a: ["Only on multiple daily insulin injections", "After 6 months of fingersticks", "At diabetes onset and any time after, for anyone who could benefit", "Only in type 1 diabetes"], c: 2, why: "The 2026 Standards recommend CGM at onset and any time after to improve outcomes.", ref: "ada-2026" },
    { q: "The 2026 AAP UTI guideline covers which age range?", a: ["2–24 months", "8 days to 5 years", "Birth to 18 years", "2 months to 12 years"], c: 1, why: "The range widened from 2–24 months to 8 days–5 years, and courses of 7 days or less are preferred for most.", ref: "aap-uti-2026" },
    { q: "Per the AUA/SUO guideline, when should a baseline PSA be offered to a man at average risk?", a: ["Age 30–35", "Age 45–50", "Age 60", "Only with symptoms"], c: 1, why: "Offer a baseline PSA at 45–50, or 40–45 for higher-risk men, always with shared decision making.", ref: "aua-psa-2026" },
    { q: "Which change did the ACS make to cervical cancer screening in December 2025?", a: ["Stop screening at 50", "Cytology yearly from 18", "Self-collected HPV samples accepted, every 3 years", "Co-testing only"], c: 2, why: "ACS added self-collected vaginal HPV testing as an option and set exit testing at ages 60 and 65.", ref: "cervix-acs" },
    { q: "For mammography in a 42-year-old at average risk, how do USPSTF and ACP differ?", a: ["They agree: start at 50", "USPSTF: every other year from 40. ACP: start at 50", "USPSTF: yearly from 40. ACP: yearly from 45", "They agree: every other year from 40"], c: 1, why: "USPSTF (2024) gives a B grade from age 40. ACP (2026) reaffirmed starting at 50. Use shared decision making.", ref: "breast" },
    { q: "ACOG's 2026 menopause guideline says what about systemic hormone therapy for vasomotor symptoms?", a: ["Avoid in all women", "Strongly recommended", "Only after two nonhormonal failures", "Only transdermal is acceptable"], c: 1, why: "Clinical Practice Guideline No. 13 strongly recommends systemic MHT for vasomotor symptoms, with a progestogen when the uterus is present.", ref: "acog-meno-2026" },
    { q: "Baxdrostat (Baxfendy), approved May 2026, belongs to which class?", a: ["Endothelin receptor antagonist", "Aldosterone synthase inhibitor", "Direct renin inhibitor", "Nonsteroidal MRA"], c: 1, why: "It is the first aldosterone synthase inhibitor, used with other antihypertensives. Monitor potassium.", ref: "p-baxdrostat" },
    { q: "What new boxed warning was added to ferric carboxymaltose (Injectafer) in September 2026?", a: ["Anaphylaxis", "Symptomatic hypophosphatemia", "Iron overload", "QT prolongation"], c: 1, why: "FDA added a boxed warning for symptomatic hypophosphatemia and noted phosphate is rarely checked.", ref: "p-injectafer" },
    { q: "How does orforglipron differ from the oral semaglutide obesity pill?", a: ["It is injected weekly", "It is a small molecule taken without food or water restrictions", "It is a dual GIP/GLP-1 agonist", "It is approved only for type 2 diabetes"], c: 1, why: "Orforglipron is a nonpeptide small-molecule GLP-1 receptor agonist that can be taken with or without food.", ref: "p-orforglipron" },
    { q: "How many diseases does the AAP 2026 childhood immunization schedule cover with routine vaccination?", a: ["11", "14", "18", "21"], c: 2, why: "The AAP schedule keeps routine immunization against 18 diseases and differs from the January 2026 CDC schedule.", ref: "aap-imm-2026" },
    { q: "What does the December 2026 ACC/AHA primary prevention guideline say about aspirin for adults without known cardiovascular disease?", a: ["Give it to everyone over 50", "Use it selectively, not routinely", "Never use it", "Use it only in women"], c: 1, why: "Aspirin for primary prevention is selective. The guideline also says menopausal hormone therapy should not be used solely to prevent heart disease or stroke.", ref: "prevention-2026" },
    { q: "Under the 2026 ACC pathway, what should you do before labeling hypertension resistant?", a: ["Add a fourth drug", "Confirm with home or 24-hour ambulatory BP monitoring", "Refer for renal denervation", "Repeat one office reading"], c: 1, why: "Office readings alone are not enough. Confirm out of office, and check technique, adherence, interfering substances and secondary causes.", ref: "rhtn-2026" },
    { q: "In the 2026 CKM guideline, which two tests characterize chronic kidney disease?", a: ["BUN and creatinine", "eGFR and urine albumin-to-creatinine ratio", "Cystatin C and renal ultrasound", "Urinalysis and 24-hour protein"], c: 1, why: "Both eGFR and UACR are recommended to find and stage CKD and to guide kidney-protective therapy.", ref: "ckm-2026" }
  ],

  log: [
    { date: "2026-12-11", text: "Cardiovascular update: added the ACC/AHA primary prevention guideline (10 Dec 2026), the acute pulmonary embolism guideline (Feb 2026) and the ACC resistant hypertension pathway (Oct 2026). Corrected the perioperative entry: it is a 2026 reaffirmation of the 2024 guideline, not a new one." },
    { date: "2026-12-11", text: "Added YouTube teaching videos to 12 office procedures. Cryosurgery and ingrown toenail have none yet; no institutional video was found." },
    { date: "2026-12-11", text: "Site launched. Added GOLD 2027, GINA 2026, ACC/AHA dyslipidemia 2026, CKM 2026, AAP UTI and faltering weight 2026, ACOG menopause 2026, AUA prostate amendment 2026, and 2026 FDA approvals and safety changes. ADA Standards of Care 2027 not yet posted; 2026 edition listed as current." }
  ]
};
