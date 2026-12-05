// Videos from Dr. Vinod Raina's YouTube channel (@drvinodbhartiraina).
// Curated & categorised for the website. To add a video: copy an entry, set the 11-character
// YouTube id, date (YYYY-MM-DD), length in seconds, category and related treatment slugs.

export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@drvinodbhartiraina";
export const YOUTUBE_SUBSCRIBE_URL = "https://www.youtube.com/@drvinodbhartiraina?sub_confirmation=1";

export type VideoCategory =
  | "hiv" | "pep" | "sti" | "ed" | "pe" | "masturbation" | "fertility" | "lifestyle" | "stories" | "media";

export type Video = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  date: string;
  seconds: number;
  category: VideoCategory;
  treatments: string[];
};

export const VIDEO_CATEGORIES: { id: VideoCategory; label: string; blurb: string }[] = [
  { id: "pep", label: "PEP & PrEP", blurb: "What to do after a possible HIV exposure — the 72-hour window." },
  { id: "hiv", label: "HIV & AIDS", blurb: "Testing, ART, CD4 count, diet and living well with HIV." },
  { id: "sti", label: "STI / STD", blurb: "Syphilis, herpes, HPV, condoms and infection prevention." },
  { id: "ed", label: "Erectile Dysfunction", blurb: "Causes, diabetes, smoking, heart disease and treatment." },
  { id: "pe", label: "Premature Ejaculation", blurb: "Why it happens and how it is treated." },
  { id: "masturbation", label: "Masturbation, Nightfall & Porn", blurb: "Myths, facts and when to seek help." },
  { id: "fertility", label: "Male Infertility", blurb: "Low sperm count, smoking and fertility." },
  { id: "lifestyle", label: "Men's Health & Relationships", blurb: "Gym, diet, diabetes, confidence and intimacy." },
  { id: "stories", label: "Patient Stories", blurb: "Real patients share their treatment experience." },
  { id: "media", label: "Dr. Raina on TV", blurb: "Expert appearances on national news channels." },
];

export const VIDEOS: Video[] = [
  {
    "id": "iFkaG7xgtHo",
    "slug": "hiv-drug-resistance-kya-hai",
    "title": "HIV Drug Resistance Kya Hai?",
    "summary": "Why HIV medicines can stop working when doses are missed, how drug resistance develops and how regular ART and viral-load testing prevent it.",
    "date": "2026-12-05",
    "seconds": 400,
    "category": "hiv",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "MgMdUp1lAX4",
    "slug": "hiv-positive-hai-kya-bachcha-ho-sakta-hai-hiv",
    "title": "HIV Positive Hai? Kya Bachcha Ho Sakta Hai? HIV & Pregnancy",
    "summary": "Can an HIV-positive man or woman plan a healthy baby? Dr. Raina explains safe conception, treatment during pregnancy and protecting the child.",
    "date": "2026-11-27",
    "seconds": 205,
    "category": "hiv",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "LGhG-jFZmMw",
    "slug": "hiv-positive-do-this-first-hiv-kaise-failta-hai",
    "title": "HIV Positive? Do This First — HIV Kaise Failta Hai, Kaise Bachein",
    "summary": "What to do immediately after an HIV-positive result, how HIV spreads and does not spread, and the most effective ways to protect yourself and your partner.",
    "date": "2026-04-21",
    "seconds": 530,
    "category": "hiv",
    "treatments": [
      "hiv-treatment",
      "hiv-aids-testing"
    ]
  },
  {
    "id": "aU-sThurTvs",
    "slug": "low-cd4-count-and-tb-hiv-tuberculosis-warning-signs",
    "title": "Low CD4 Count & TB: HIV Tuberculosis Warning Signs",
    "summary": "How a low CD4 count raises the risk of tuberculosis in people living with HIV, the warning signs to watch for and why early treatment matters.",
    "date": "2025-12-05",
    "seconds": 321,
    "category": "hiv",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "XnGoLuxmXzw",
    "slug": "what-happens-if-you-dont-take-hiv-treatment",
    "title": "What Happens If You Don't Take HIV Treatment?",
    "summary": "The role of daily ART medicines, what happens when HIV treatment is skipped or stopped, and how resistance can develop.",
    "date": "2025-01-01",
    "seconds": 448,
    "category": "hiv",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "_bUJqFsTFCE",
    "slug": "mother-to-child-hiv-transmission-risks-and-prevention",
    "title": "Mother-to-Child HIV Transmission: Risks & Prevention",
    "summary": "How HIV and other infections can pass from mother to baby during pregnancy and delivery, and the strategies that keep the baby safe.",
    "date": "2024-11-22",
    "seconds": 206,
    "category": "hiv",
    "treatments": [
      "hiv-treatment",
      "prep-pep"
    ]
  },
  {
    "id": "nJ85iRjYeAI",
    "slug": "hiv-treatment-in-delhi-weight-loss-and-cd4-count",
    "title": "HIV Treatment in Delhi: Weight Loss & CD4 Count",
    "summary": "Why people with HIV lose weight, which secondary infections to watch for, and why the CD4 count guides treatment.",
    "date": "2024-10-19",
    "seconds": 296,
    "category": "hiv",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "S16RW--yp6E",
    "slug": "hiv-symptoms-secondary-infections-and-treatment",
    "title": "HIV Symptoms, Secondary Infections & Treatment",
    "summary": "Early and late HIV symptoms, common secondary infections and how modern treatment keeps people healthy.",
    "date": "2024-09-06",
    "seconds": 521,
    "category": "hiv",
    "treatments": [
      "hiv-treatment",
      "hiv-aids-testing"
    ]
  },
  {
    "id": "17-UoELIvUk",
    "slug": "cd4-count-levels-in-hiv-and-how-to-increase",
    "title": "CD4 Count Levels in HIV & How to Increase CD4",
    "summary": "What different CD4 count levels mean, how viral load and CD4 are related, and practical ways to improve CD4 with treatment and diet.",
    "date": "2024-07-10",
    "seconds": 699,
    "category": "hiv",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "tG1s_oFYXcs",
    "slug": "right-test-for-hiv-which-hiv-test-should-you",
    "title": "Right Test for HIV: Which HIV Test Should You Do?",
    "summary": "Which HIV test to choose and when — screening vs confirmatory tests, window period, CD4 count and how results guide treatment.",
    "date": "2024-05-13",
    "seconds": 1101,
    "category": "hiv",
    "treatments": [
      "hiv-aids-testing",
      "hiv-treatment"
    ]
  },
  {
    "id": "F4SS1fJSMUA",
    "slug": "healthy-diet-for-hiv-patients",
    "title": "Healthy Diet for HIV Patients",
    "summary": "A practical, balanced diet plan for people living with HIV to support immunity, weight and overall health alongside ART.",
    "date": "2024-02-01",
    "seconds": 474,
    "category": "hiv",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "AItEJWdAzxA",
    "slug": "hiv-treatment-diet-and-prevention-complete-guide",
    "title": "HIV Treatment, Diet & Prevention — Complete Guide",
    "summary": "An in-depth talk on HIV treatment, diet, prevention and PEP — one of the most-watched videos on the channel.",
    "date": "2023-09-02",
    "seconds": 760,
    "category": "hiv",
    "treatments": [
      "hiv-treatment",
      "prep-pep"
    ]
  },
  {
    "id": "tAalOwaT27E",
    "slug": "hiv-causes-symptoms-transmission-and-prevention",
    "title": "HIV: Causes, Symptoms, Transmission & Prevention",
    "summary": "A short overview of what causes HIV, its symptoms, how it is transmitted and how it can be prevented, including PEP.",
    "date": "2023-07-04",
    "seconds": 218,
    "category": "hiv",
    "treatments": [
      "hiv-aids-testing",
      "prep-pep"
    ]
  },
  {
    "id": "7tK87tT5fJk",
    "slug": "how-to-increase-cd4-count-with-diet-in-hiv",
    "title": "How to Increase CD4 Count with Diet in HIV",
    "summary": "Foods and diet habits that support CD4 count and immunity in people living with HIV.",
    "date": "2022-04-29",
    "seconds": 372,
    "category": "hiv",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "YQcEHvdD9oM",
    "slug": "hiv-treatment-cd4-count-and-diet",
    "title": "HIV Treatment, CD4 Count & Diet",
    "summary": "Why the CD4 count is important in HIV, how treatment is started and how diet supports recovery.",
    "date": "2022-04-28",
    "seconds": 355,
    "category": "hiv",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "U8MovZfEC-c",
    "slug": "symptoms-of-hiv-and-early-treatment",
    "title": "Symptoms of HIV & Early Treatment",
    "summary": "The early symptoms of HIV infection and why starting treatment early leads to better long-term health.",
    "date": "2022-02-12",
    "seconds": 371,
    "category": "hiv",
    "treatments": [
      "hiv-aids-testing",
      "hiv-treatment"
    ]
  },
  {
    "id": "7XMioY1RwAI",
    "slug": "hiv-ka-ilaj-hiv-treatment-explained-hindi",
    "title": "HIV Ka Ilaj — HIV Treatment Explained (Hindi)",
    "summary": "Dr. Vinod Raina explains HIV treatment in simple Hindi: medicines, monitoring and living a normal life with HIV.",
    "date": "2021-07-05",
    "seconds": 307,
    "category": "hiv",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "LP5XzhtK-hE",
    "slug": "cd4-count-hiv-testing-and-treatment",
    "title": "CD4 Count, HIV Testing & Treatment",
    "summary": "How HIV testing is done, what the CD4 count tells the doctor and how treatment is planned.",
    "date": "2021-07-16",
    "seconds": 700,
    "category": "hiv",
    "treatments": [
      "hiv-aids-testing",
      "hiv-treatment"
    ]
  },
  {
    "id": "vOUMEZ6khO8",
    "slug": "can-hiv-be-cured-at-an-early-stage",
    "title": "Can HIV Be Cured at an Early Stage?",
    "summary": "What early HIV treatment and PEP can and cannot do — an honest explanation of early-stage HIV care.",
    "date": "2019-11-27",
    "seconds": 392,
    "category": "hiv",
    "treatments": [
      "hiv-treatment",
      "prep-pep"
    ]
  },
  {
    "id": "bpHnP0BC50g",
    "slug": "myths-and-facts-about-hiv",
    "title": "Myths and Facts about HIV",
    "summary": "Common HIV myths about transmission, testing and treatment — and the medical facts behind them.",
    "date": "2019-06-10",
    "seconds": 853,
    "category": "hiv",
    "treatments": [
      "hiv-aids-testing"
    ]
  },
  {
    "id": "X2xPEnW53Dg",
    "slug": "how-to-prevent-becoming-hiv-positive",
    "title": "How to Prevent Becoming HIV Positive",
    "summary": "Practical HIV prevention: safer sex, condoms, testing, PEP after exposure and PrEP for people at ongoing risk.",
    "date": "2019-05-31",
    "seconds": 762,
    "category": "hiv",
    "treatments": [
      "prep-pep",
      "hiv-aids-testing"
    ]
  },
  {
    "id": "7RvyIjFc_NE",
    "slug": "what-is-differential-diagnosis-and-why-doctors-do-it",
    "title": "What Is Differential Diagnosis and Why Doctors Do It",
    "summary": "Why a careful doctor considers several possible causes before diagnosing — and how this avoids wrong treatment.",
    "date": "2021-06-30",
    "seconds": 436,
    "category": "hiv",
    "treatments": [
      "hiv-aids-testing"
    ]
  },
  {
    "id": "id00vrGabtE",
    "slug": "hiv-exposure-what-is-pep-72-hours-ke-andar",
    "title": "HIV Exposure? What Is PEP — 72 Hours Ke Andar Kya Karein",
    "summary": "Step-by-step guidance on what to do after a possible HIV exposure and how PEP within 72 hours lowers the risk of infection.",
    "date": "2026-08-12",
    "seconds": 617,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "XC_ZA9rGqEY",
    "slug": "hiv-pep-after-exposure-how-it-works-and-when",
    "title": "HIV PEP After Exposure: How It Works & When to Take It",
    "summary": "How post-exposure prophylaxis works, the 72-hour window and why starting PEP early is critical.",
    "date": "2026-07-07",
    "seconds": 258,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "_zfROxjtheY",
    "slug": "condom-burst-ho-gaya-hiv-sti-and-pregnancy-risk",
    "title": "Condom Burst Ho Gaya? HIV, STI & Pregnancy Risk",
    "summary": "What to do if a condom breaks: HIV and STI risk, emergency contraception, PEP and the right time to get tested.",
    "date": "2025-12-23",
    "seconds": 416,
    "category": "pep",
    "treatments": [
      "prep-pep",
      "sti-testing"
    ]
  },
  {
    "id": "ItUF0Y2jG6Y",
    "slug": "pep-prevent-hiv-after-one-mistake-the-life-saving",
    "title": "PEP: Prevent HIV After One Mistake — The Life-Saving 72 Hours",
    "summary": "Types of PEP, how effective it is, resistant strains and what happens if the partner is HIV positive.",
    "date": "2025-09-15",
    "seconds": 419,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "2BZAnNKEsTo",
    "slug": "lets-talk-about-pep-what-is-pep-and-how",
    "title": "Let's Talk About PEP: What Is PEP and How It Works",
    "summary": "PEP as a multi-drug system, resistance strains, 4-drug therapy and why it must start within 72 hours.",
    "date": "2025-03-08",
    "seconds": 388,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "x5aT4BzC2O4",
    "slug": "pep-the-72-hour-window-that-can-save-lives",
    "title": "PEP: The 72-Hour Window That Can Save Lives",
    "summary": "When to take PEP, 3-drug vs 4-drug regimens, resistant strains and what PEP costs.",
    "date": "2024-12-12",
    "seconds": 407,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "vtRSZCM0BQ4",
    "slug": "hiv-treatment-within-72-hours-pep-types-of-pep",
    "title": "HIV Treatment Within 72 Hours (PEP) — Types of PEP",
    "summary": "Situations where PEP is needed and how the regimen is chosen based on the severity of exposure.",
    "date": "2024-08-24",
    "seconds": 517,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "rm7T57VvIvQ",
    "slug": "pep-treatment-in-delhi-post-exposure-prophylaxis",
    "title": "PEP Treatment in Delhi — Post Exposure Prophylaxis",
    "summary": "Key facts about PEP medicine after sexual exposure: timing, course length and follow-up testing.",
    "date": "2024-01-04",
    "seconds": 430,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "5U5nn49E_Cc",
    "slug": "post-exposure-prophylaxis-pep-for-hiv",
    "title": "Post Exposure Prophylaxis (PEP) for HIV",
    "summary": "A detailed explanation of PEP for HIV prevention and how the 28-day course is followed.",
    "date": "2023-04-12",
    "seconds": 536,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "kVRx7yTKhXo",
    "slug": "can-hiv-be-prevented-after-exposure",
    "title": "Can HIV Be Prevented After Exposure?",
    "summary": "How PEP can prevent HIV after a risky exposure and why every hour counts.",
    "date": "2022-05-30",
    "seconds": 348,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "Vhi5liNsXME",
    "slug": "pep-treatment-in-delhi-by-hiv-specialist-dr-vinod",
    "title": "PEP Treatment in Delhi by HIV Specialist Dr. Vinod Raina",
    "summary": "How PEP treatment is given at the clinic, what tests are done and how follow-up works.",
    "date": "2021-06-28",
    "seconds": 505,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "GXSjH2--j_8",
    "slug": "condom-breaks-during-sex-what-to-do",
    "title": "Condom Breaks During Sex — What to Do",
    "summary": "Quick guidance on the steps to take if a condom breaks during sex.",
    "date": "2020-10-10",
    "seconds": 150,
    "category": "pep",
    "treatments": [
      "prep-pep",
      "sti-testing"
    ]
  },
  {
    "id": "azLoiiCs9LA",
    "slug": "pep-for-hiv-best-treatment-in-india",
    "title": "PEP for HIV — Best Treatment in India",
    "summary": "An overview of PEP for HIV prevention after exposure.",
    "date": "2019-12-04",
    "seconds": 242,
    "category": "pep",
    "treatments": [
      "prep-pep"
    ]
  },
  {
    "id": "8jZlnUCjXn8",
    "slug": "condom-ke-baad-bhi-std-ho-sakta-hai-hiv",
    "title": "Condom Ke Baad Bhi STD Ho Sakta Hai? HIV, HPV, Herpes & Syphilis",
    "summary": "How much protection condoms give against HIV, HPV, herpes and syphilis — and when infections can still spread.",
    "date": "2026-07-28",
    "seconds": 125,
    "category": "sti",
    "treatments": [
      "sti-testing",
      "herpes",
      "syphilis-testing"
    ]
  },
  {
    "id": "Uv83qvTu8zg",
    "slug": "syphilis-and-hiv-the-dangerous-connection",
    "title": "Syphilis & HIV: The Dangerous Connection",
    "summary": "How syphilis raises HIV risk, its warning signs, testing and treatment.",
    "date": "2026-01-15",
    "seconds": 308,
    "category": "sti",
    "treatments": [
      "syphilis-testing",
      "hiv-aids-testing"
    ]
  },
  {
    "id": "sF-Yu5sxL3I",
    "slug": "can-v-shape-underwear-cause-infections",
    "title": "Can V-Shape Underwear Cause Infections?",
    "summary": "How tight or synthetic underwear can increase the risk of genital infections and what to wear instead.",
    "date": "2025-10-30",
    "seconds": 445,
    "category": "sti",
    "treatments": [
      "sti-testing"
    ]
  },
  {
    "id": "Ia0O1bsYcZk",
    "slug": "flavoured-condoms-sweet-and-sometimes-risky",
    "title": "Flavoured Condoms — Sweet and Sometimes Risky",
    "summary": "Why flavoured condoms are made, the infection risks they can carry and when plain condoms are the better choice.",
    "date": "2025-09-25",
    "seconds": 522,
    "category": "sti",
    "treatments": [
      "sti-testing"
    ]
  },
  {
    "id": "-HneOBHYr3w",
    "slug": "how-stds-and-stis-spread-common-types-explained",
    "title": "How STDs and STIs Spread — Common Types Explained",
    "summary": "What STDs and STIs are, how they spread, and the symptoms of herpes, syphilis, chlamydia and HPV.",
    "date": "2024-09-24",
    "seconds": 508,
    "category": "sti",
    "treatments": [
      "sti-testing",
      "herpes",
      "syphilis-testing",
      "chlamydia"
    ]
  },
  {
    "id": "n4eD4ASJp6M",
    "slug": "hpv-human-papillomavirus-genital-warts-and-cervical-cancer",
    "title": "HPV (Human Papillomavirus), Genital Warts & Cervical Cancer",
    "summary": "What HPV is, how it causes genital warts and cervical cancer, and how it can be prevented.",
    "date": "2024-03-21",
    "seconds": 546,
    "category": "sti",
    "treatments": [
      "sti-testing",
      "herpes"
    ]
  },
  {
    "id": "3KmPUWpAevY",
    "slug": "treatment-of-sexually-transmitted-diseases",
    "title": "Treatment of Sexually Transmitted Diseases",
    "summary": "How common STDs are diagnosed and treated, and how to prevent them.",
    "date": "2021-06-25",
    "seconds": 528,
    "category": "sti",
    "treatments": [
      "sti-testing",
      "gonorrhea",
      "chlamydia"
    ]
  },
  {
    "id": "Y-GzugH46yQ",
    "slug": "erectile-dysfunction-ed-kya-hai-symptoms-and-treatment",
    "title": "Erectile Dysfunction (ED) Kya Hai? Symptoms & Treatment",
    "summary": "What erectile dysfunction is, its symptoms and causes, and the treatment options available.",
    "date": "2026-11-02",
    "seconds": 433,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "zkes-UCuPhI",
    "slug": "heart-disease-and-erectile-dysfunction",
    "title": "Heart Disease & Erectile Dysfunction",
    "summary": "The link between heart disease and ED, and how heart patients can safely treat erection problems.",
    "date": "2026-11-20",
    "seconds": 421,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "LclOgfTJfhs",
    "slug": "diabetes-and-sex-life-effect-of-sugar-on-sexual",
    "title": "Diabetes & Sex Life: Effect of Sugar on Sexual Health",
    "summary": "How diabetes affects erections, desire and sexual performance, and what can be done about it.",
    "date": "2026-11-05",
    "seconds": 465,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction",
      "low-libido"
    ]
  },
  {
    "id": "r7e-WJ_eNZQ",
    "slug": "smoking-se-ho-sakti-hai-erectile-dysfunction",
    "title": "Smoking Se Ho Sakti Hai Erectile Dysfunction",
    "summary": "How cigarette smoking damages blood flow and leads to erectile dysfunction in men.",
    "date": "2026-10-31",
    "seconds": 445,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "2IJz6nFkGtY",
    "slug": "smoking-a-big-cause-of-ed",
    "title": "Smoking — A Big Cause of ED",
    "summary": "A short explanation of why smoking is one of the major causes of erection problems.",
    "date": "2026-09-21",
    "seconds": 251,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "GwMzpgfhXrQ",
    "slug": "erectile-dysfunction-diagnosis-and-treatment-options",
    "title": "Erectile Dysfunction: Diagnosis & Treatment Options",
    "summary": "Causes of ED including smoking, alcohol and stress, how it is diagnosed, and diet tips such as arginine-rich foods.",
    "date": "2024-11-09",
    "seconds": 482,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "Tq1QCLC6FZY",
    "slug": "causes-of-erectile-dysfunction-and-prevention",
    "title": "Causes of Erectile Dysfunction & Prevention",
    "summary": "The common causes of weak erections and the lifestyle steps that help prevent ED.",
    "date": "2023-05-03",
    "seconds": 410,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "kbYqowNJ_Iw",
    "slug": "anabolic-steroids-and-sexual-dysfunction",
    "title": "Anabolic Steroids & Sexual Dysfunction",
    "summary": "How anabolic steroids used for bodybuilding can damage hormones and cause sexual problems.",
    "date": "2022-12-10",
    "seconds": 355,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "xfolL6uQbng",
    "slug": "erectile-dysfunction-treatment-by-dr-vinod-raina",
    "title": "Erectile Dysfunction Treatment by Dr. Vinod Raina",
    "summary": "How ED is evaluated and treated at the clinic.",
    "date": "2021-08-18",
    "seconds": 540,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "zb5MXWy65UM",
    "slug": "erectile-dysfunction-ko-kaise-theek-karein-hindi",
    "title": "Erectile Dysfunction Ko Kaise Theek Karein (Hindi)",
    "summary": "Dr. Raina explains in Hindi how erectile dysfunction can be treated effectively.",
    "date": "2021-07-03",
    "seconds": 587,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "oNAhX0TJRP8",
    "slug": "penis-curvature-tedhapan-what-to-do",
    "title": "Penis Curvature (Tedhapan) — What to Do",
    "summary": "Causes of a curved penis, when it needs treatment and the options available.",
    "date": "2021-06-29",
    "seconds": 639,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "HzADZyoNIcY",
    "slug": "erectile-dysfunction-top-tips-hindi",
    "title": "Erectile Dysfunction — Top Tips (Hindi)",
    "summary": "Practical tips to manage and treat erectile dysfunction.",
    "date": "2020-09-07",
    "seconds": 392,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "0su-0WfyQz8",
    "slug": "coenzyme-q10-and-erectile-dysfunction",
    "title": "Coenzyme Q10 and Erectile Dysfunction",
    "summary": "Does Coenzyme Q10 help erectile function? What the evidence says.",
    "date": "2019-05-30",
    "seconds": 612,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "Q6k-Jo0rVvA",
    "slug": "side-effects-of-sex-power-pills",
    "title": "Side Effects of Sex Power Pills",
    "summary": "The risks of over-the-counter sex power and timing pills, and why they should not be taken without a doctor.",
    "date": "2020-11-17",
    "seconds": 422,
    "category": "ed",
    "treatments": [
      "erectile-dysfunction",
      "premature-ejaculation"
    ]
  },
  {
    "id": "SKwkSviPBhU",
    "slug": "premature-ejaculation-sheeghrapatan-kya-hai",
    "title": "Premature Ejaculation (Sheeghrapatan) Kya Hai?",
    "summary": "What premature ejaculation is, its causes and symptoms, and the treatment options.",
    "date": "2026-07-18",
    "seconds": 161,
    "category": "pe",
    "treatments": [
      "premature-ejaculation"
    ]
  },
  {
    "id": "huDFoWdp9qQ",
    "slug": "premature-ejaculation-treatment",
    "title": "Premature Ejaculation Treatment",
    "summary": "How premature ejaculation is treated with medical, behavioural and counselling approaches.",
    "date": "2022-11-21",
    "seconds": 577,
    "category": "pe",
    "treatments": [
      "premature-ejaculation"
    ]
  },
  {
    "id": "QvGrgrFzX1c",
    "slug": "sheeghrapatan-ka-ilaj-pe-treatment-in-delhi",
    "title": "Sheeghrapatan Ka Ilaj — PE Treatment in Delhi",
    "summary": "Treatment of premature ejaculation explained in Hindi.",
    "date": "2021-08-25",
    "seconds": 629,
    "category": "pe",
    "treatments": [
      "premature-ejaculation"
    ]
  },
  {
    "id": "VDVcle0pPj0",
    "slug": "premature-ejaculation-treatment-in-delhi-detailed-talk",
    "title": "Premature Ejaculation Treatment in Delhi — Detailed Talk",
    "summary": "An in-depth discussion of premature ejaculation, its causes and treatment.",
    "date": "2021-07-07",
    "seconds": 935,
    "category": "pe",
    "treatments": [
      "premature-ejaculation"
    ]
  },
  {
    "id": "hyO8c0hPvrs",
    "slug": "premature-ejaculation-causes-symptoms-and-treatment",
    "title": "Premature Ejaculation: Causes, Symptoms & Treatment",
    "summary": "The causes, symptoms and treatment of premature ejaculation in Hindi.",
    "date": "2020-08-20",
    "seconds": 447,
    "category": "pe",
    "treatments": [
      "premature-ejaculation"
    ]
  },
  {
    "id": "knID5o8sNfI",
    "slug": "how-long-should-sex-last",
    "title": "How Long Should Sex Last?",
    "summary": "What is a normal duration of sex, realistic expectations and when to seek help.",
    "date": "2021-01-29",
    "seconds": 298,
    "category": "pe",
    "treatments": [
      "premature-ejaculation",
      "performance-anxiety"
    ]
  },
  {
    "id": "hAA_9ENbj4Q",
    "slug": "ed-pe-and-sexual-dysfunction-treatment-with-diet-chart",
    "title": "ED, PE & Sexual Dysfunction Treatment — With Diet Chart",
    "summary": "A long talk on erectile dysfunction, premature ejaculation and sexual dysfunction, with diet guidance.",
    "date": "2021-06-15",
    "seconds": 1034,
    "category": "pe",
    "treatments": [
      "erectile-dysfunction",
      "premature-ejaculation"
    ]
  },
  {
    "id": "y4_mqmp2No0",
    "slug": "daily-masturbation-sahi-ya-galat",
    "title": "Daily Masturbation — Sahi Ya Galat?",
    "summary": "Is daily masturbation harmful? Myths about weakness, and when it becomes a problem.",
    "date": "2026-11-09",
    "seconds": 427,
    "category": "masturbation",
    "treatments": [
      "compulsive-masturbation"
    ]
  },
  {
    "id": "Z8s0L3L2tks",
    "slug": "is-nightfall-a-disease-myths-and-truth",
    "title": "Is Nightfall a Disease? Myths & Truth",
    "summary": "The truth about nightfall (nocturnal emissions) and the common myths that worry young men.",
    "date": "2026-05-13",
    "seconds": 390,
    "category": "masturbation",
    "treatments": [
      "compulsive-masturbation"
    ]
  },
  {
    "id": "kGIsW0lwUeQ",
    "slug": "porn-addiction-the-biggest-mistake-of-youth",
    "title": "Porn Addiction — The Biggest Mistake of Youth",
    "summary": "How porn affects dopamine and the brain, and how it can lead to erection problems with a real partner.",
    "date": "2026-01-24",
    "seconds": 214,
    "category": "masturbation",
    "treatments": [
      "porn-addiction",
      "erectile-dysfunction"
    ]
  },
  {
    "id": "nMOT-MQ29h8",
    "slug": "excessive-masturbation-myths-facts-and-benefits",
    "title": "Excessive Masturbation: Myths, Facts & Benefits",
    "summary": "When masturbation is normal, when it becomes excessive, and how it can be managed.",
    "date": "2024-06-07",
    "seconds": 320,
    "category": "masturbation",
    "treatments": [
      "compulsive-masturbation"
    ]
  },
  {
    "id": "flOf1BsH_f8",
    "slug": "masturbation-right-or-wrong-side-effects-and-treatment",
    "title": "Masturbation — Right or Wrong? Side Effects & Treatment",
    "summary": "Side effects and myths around masturbation and how treatment helps when it becomes compulsive.",
    "date": "2024-02-23",
    "seconds": 362,
    "category": "masturbation",
    "treatments": [
      "compulsive-masturbation"
    ]
  },
  {
    "id": "N8sDRgGbDjU",
    "slug": "masturbation-side-effects-myths-and-facts",
    "title": "Masturbation Side Effects — Myths and Facts",
    "summary": "Separating the myths from facts about masturbation side effects.",
    "date": "2022-07-26",
    "seconds": 419,
    "category": "masturbation",
    "treatments": [
      "compulsive-masturbation"
    ]
  },
  {
    "id": "4hd3f4LpxBw",
    "slug": "does-masturbation-cause-weakness-or-blindness",
    "title": "Does Masturbation Cause Weakness or Blindness?",
    "summary": "Answering the most common fears about masturbation, weakness and eyesight.",
    "date": "2021-04-27",
    "seconds": 597,
    "category": "masturbation",
    "treatments": [
      "compulsive-masturbation"
    ]
  },
  {
    "id": "KcHV3RJ6tNU",
    "slug": "is-nightfall-good-or-bad-for-health",
    "title": "Is Nightfall Good or Bad for Health?",
    "summary": "What nightfall (swapnadosh) does to the body and when it needs attention.",
    "date": "2021-03-19",
    "seconds": 299,
    "category": "masturbation",
    "treatments": [
      "compulsive-masturbation"
    ]
  },
  {
    "id": "a1U7sReaNIk",
    "slug": "does-smoking-cause-infertility",
    "title": "Does Smoking Cause Infertility?",
    "summary": "How smoking affects sperm, hormones and fertility, and diet changes that help.",
    "date": "2025-03-22",
    "seconds": 234,
    "category": "fertility",
    "treatments": []
  },
  {
    "id": "Ghy6AK8h09M",
    "slug": "male-infertility-causes-symptoms-and-treatment-hindi",
    "title": "Male Infertility — Causes, Symptoms & Treatment (Hindi)",
    "summary": "What male infertility is, its causes and symptoms, and how it is treated.",
    "date": "2023-03-20",
    "seconds": 683,
    "category": "fertility",
    "treatments": []
  },
  {
    "id": "ZmSbKm8rcGc",
    "slug": "male-infertility-causes-and-treatment",
    "title": "Male Infertility: Causes and Treatment",
    "summary": "The common causes of male infertility and the treatment options.",
    "date": "2022-07-04",
    "seconds": 365,
    "category": "fertility",
    "treatments": []
  },
  {
    "id": "l8qLEv8RSCM",
    "slug": "how-to-increase-low-sperm-count",
    "title": "How to Increase Low Sperm Count",
    "summary": "Practical treatment and lifestyle steps to improve a low sperm count.",
    "date": "2021-04-15",
    "seconds": 169,
    "category": "fertility",
    "treatments": []
  },
  {
    "id": "SadqebeU8kI",
    "slug": "scared-of-first-time-sex-tips-for-confidence",
    "title": "Scared of First-Time Sex? Tips for Confidence",
    "summary": "Why men feel nervous about first-time sex, possible reasons for failure and tips on diet, exercise and confidence.",
    "date": "2026-02-09",
    "seconds": 192,
    "category": "lifestyle",
    "treatments": [
      "performance-anxiety"
    ]
  },
  {
    "id": "uVELQ0FcYnY",
    "slug": "5-myths-about-mens-sexual-health",
    "title": "5 Myths About Men's Sexual Health",
    "summary": "Myths vs scientific facts about size, masturbation, stamina and sexual performance.",
    "date": "2026-03-07",
    "seconds": 316,
    "category": "lifestyle",
    "treatments": [
      "performance-anxiety"
    ]
  },
  {
    "id": "jpFZNVGqMqE",
    "slug": "relationship-mistakes-to-avoid",
    "title": "Relationship Mistakes to Avoid",
    "summary": "How anger, suspicion, ego and poor communication weaken relationships — and how to fix them.",
    "date": "2026-10-15",
    "seconds": 565,
    "category": "lifestyle",
    "treatments": [
      "couples-sex-issues",
      "couple-relationship-therapy"
    ]
  },
  {
    "id": "4VkWZDo8Aa0",
    "slug": "diabetes-kyon-hoti-hai-the-real-cause",
    "title": "Diabetes Kyon Hoti Hai? The Real Cause",
    "summary": "Why diabetes develops, why it is affecting younger people and how to lower your risk.",
    "date": "2026-11-14",
    "seconds": 471,
    "category": "lifestyle",
    "treatments": []
  },
  {
    "id": "7ePSd-Dibds",
    "slug": "parenthood-and-its-effect-on-sex-life",
    "title": "Parenthood and Its Effect on Sex Life",
    "summary": "How becoming parents changes a couple's sex life and how sharing responsibilities helps.",
    "date": "2024-08-06",
    "seconds": 316,
    "category": "lifestyle",
    "treatments": [
      "couples-sex-issues",
      "low-libido"
    ]
  },
  {
    "id": "7LMNjJzfsdc",
    "slug": "gym-and-mens-sexual-health-testosterone-and-arginine",
    "title": "Gym & Men's Sexual Health: Testosterone and Arginine",
    "summary": "How over-training, supplements and diet affect testosterone and sexual health.",
    "date": "2024-07-24",
    "seconds": 459,
    "category": "lifestyle",
    "treatments": [
      "low-libido",
      "erectile-dysfunction"
    ]
  },
  {
    "id": "n5NK30JLduI",
    "slug": "bodybuilders-avoid-steroids-from-coaches-and-quacks",
    "title": "Bodybuilders: Avoid Steroids from Coaches & Quacks",
    "summary": "The dangers of steroids and unprescribed medicines given in gyms.",
    "date": "2021-04-13",
    "seconds": 400,
    "category": "lifestyle",
    "treatments": [
      "erectile-dysfunction"
    ]
  },
  {
    "id": "ZYb6UsmjcEY",
    "slug": "how-to-improve-your-sex-life",
    "title": "How to Improve Your Sex Life",
    "summary": "Practical advice for improving intimacy and sexual satisfaction.",
    "date": "2021-06-26",
    "seconds": 729,
    "category": "lifestyle",
    "treatments": [
      "couples-sex-issues",
      "low-libido"
    ]
  },
  {
    "id": "b6zaiB4TlU0",
    "slug": "dr-vinod-raina-on-sexual-dysfunction",
    "title": "Dr. Vinod Raina on Sexual Dysfunction",
    "summary": "An overview of sexual dysfunction in men and when to see a doctor.",
    "date": "2021-04-09",
    "seconds": 267,
    "category": "lifestyle",
    "treatments": [
      "erectile-dysfunction",
      "low-libido"
    ]
  },
  {
    "id": "kHKFK3EMumk",
    "slug": "who-is-a-sexologist-and-how-do-they-treat",
    "title": "Who Is a Sexologist and How Do They Treat?",
    "summary": "What a sexologist does and how problems like ED, PE and infertility are treated.",
    "date": "2020-01-23",
    "seconds": 1200,
    "category": "lifestyle",
    "treatments": [
      "erectile-dysfunction",
      "premature-ejaculation"
    ]
  },
  {
    "id": "nvUNiz_iWs4",
    "slug": "real-patient-shares-their-hiv-recovery-journey",
    "title": "Real Patient Shares Their HIV Recovery Journey",
    "summary": "A patient shares their honest experience of HIV treatment at Dr. Raina's Safe Hands clinic.",
    "date": "2025-11-13",
    "seconds": 419,
    "category": "stories",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "hWP3gHTrAb4",
    "slug": "hiv-patient-review-after-treatment",
    "title": "HIV Patient Review After Treatment",
    "summary": "A patient's review of their HIV treatment with Dr. Vinod Raina.",
    "date": "2021-07-12",
    "seconds": 379,
    "category": "stories",
    "treatments": [
      "hiv-treatment"
    ]
  },
  {
    "id": "KvoDLjhUw_g",
    "slug": "low-sperm-count-patient-reviews-after-treatment",
    "title": "Low Sperm Count — Patient Reviews After Treatment",
    "summary": "Symptoms, causes and treatment of low sperm count, with patient reviews.",
    "date": "2021-06-10",
    "seconds": 307,
    "category": "stories",
    "treatments": []
  },
  {
    "id": "rGzzCPeOV3M",
    "slug": "dr-vinod-raina-live-on-news18",
    "title": "Dr. Vinod Raina Live on News18",
    "summary": "Dr. Vinod Raina speaks as a medical expert on News18 during the COVID-19 pandemic.",
    "date": "2021-05-15",
    "seconds": 638,
    "category": "media",
    "treatments": []
  },
  {
    "id": "dSiX7SzXVzw",
    "slug": "dr-vinod-raina-live-on-news-nation",
    "title": "Dr. Vinod Raina Live on News Nation",
    "summary": "Dr. Vinod Raina appears as a medical expert on News Nation.",
    "date": "2021-02-22",
    "seconds": 310,
    "category": "media",
    "treatments": []
  },
  {
    "id": "Y35xC6qZFzA",
    "slug": "dr-vinod-raina-live-on-news-nation-covid-19",
    "title": "Dr. Vinod Raina Live on News Nation — COVID-19",
    "summary": "Expert discussion on the COVID-19 pandemic on News Nation.",
    "date": "2021-05-13",
    "seconds": 264,
    "category": "media",
    "treatments": []
  },
  {
    "id": "OT4A72-ok4o",
    "slug": "sexual-awareness-discussion-on-national-tv",
    "title": "Sexual Awareness Discussion on National TV",
    "summary": "Dr. Vinod Raina discusses sexual awareness on a national television show.",
    "date": "2019-08-02",
    "seconds": 1433,
    "category": "media",
    "treatments": []
  },
  {
    "id": "XrWtD057ksE",
    "slug": "male-infertility-dr-vinod-raina-on-news-nation",
    "title": "Male Infertility — Dr. Vinod Raina on News Nation",
    "summary": "A television discussion on male infertility with Dr. Vinod Raina.",
    "date": "2013-06-05",
    "seconds": 915,
    "category": "media",
    "treatments": []
  }
];

export function getVideoBySlug(slug: string) {
  return VIDEOS.find((v) => v.slug === slug);
}

export function videosForTreatment(treatmentSlug: string, limit = 3) {
  return VIDEOS.filter((v) => v.treatments.includes(treatmentSlug))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

export function videosByCategory(cat: VideoCategory) {
  return VIDEOS.filter((v) => v.category === cat).sort((a, b) => b.date.localeCompare(a.date));
}

/** ISO 8601 duration for schema.org VideoObject, e.g. PT7M13S */
export function isoDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `PT${m ? `${m}M` : ""}${s}S`;
}

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export const ytThumb = (id: string, q: "hq" | "maxres" | "mq" = "hq") =>
  `https://i.ytimg.com/vi/${id}/${q === "maxres" ? "maxresdefault" : q === "mq" ? "mqdefault" : "hqdefault"}.jpg`;
