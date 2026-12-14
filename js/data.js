/**
 * Structured career narrative, public projects, toolkit, and decision-lab presets
 * for Adedayo Adediran. All biographical content strictly matches source material.
 */

export const PROFILE = {
  name: "Adedayo Adediran",
  initials: "AA",
  roleLine: "Fraud and credit risk strategy · Risk analytics",
  location: "United States of America",
  year: "2026",
  githubHandle: "dayoadediran",
  githubUrl: "https://github.com/dayoadediran",
  linkedinHandle: "adedayo-adediran",
  linkedinUrl: "https://www.linkedin.com/in/adedayo-adediran",
  email: "adedayo.a.adediran@gmail.com",
  lead:
    "I started out studying agricultural economics at Ladoke Akintola University of Technology in Nigeria and working with development program data at the International Institute of Tropical Agriculture before moving to the United States for graduate work in econometrics at the University of Georgia. Now I work on fraud and credit risk strategy at one of the largest financial institutions in US digital banking. Long term, I want to bring all those experiences and skills together and apply them to enhancing the efficiency and outcomes of development finance and programs in Africa.",
  thesisQuestion:
    "One question runs through all of it: where should money go, and did it do what it was meant to do?",
  pathIntro:
    "Each stop asks the same question at a wider scale: a household, a program, a product, an institution, an economy. The node grows as the scope grows, and the bridge between stops explains why one step led to the next.",
  contactPrompt:
    "I'm happy to talk about fraud and credit risk strategy, portfolio and AI model risk, enterprise risk management, or development finance."
};

export const CAREER_STOPS = [
  {
    id: "s0",
    index: "01",
    horizon: "Past",
    horizonKey: "past",
    period: "2014 to 2018",
    status: "p",
    dotSize: 22,
    ringRadius: 34,
    scale: "A household",
    scaleShort: "Household",
    title: "Agricultural economics",
    org: "BTech, Ladoke Akintola University of Technology, Nigeria",
    ask: "Where do farm households put scarce money?",
    story:
      "It started with farm families in Nigeria, who make careful money decisions with very little room for error. My degree in agricultural economics was about those decisions: how households, rural markets and policy shape what gets planted, sold and invested.",
    lessonLabel: "What I took from it",
    lesson:
      "Economics is about real people deciding where scarce money goes, and they live with the result.",
    carryLabel: "Why the next step followed",
    carry:
      "I wanted to know whether the programs built to help these households actually worked. That question took me to IITA.",
    relatedSkills: ["Econometrics"]
  },
  {
    id: "s1",
    index: "02",
    horizon: "Past",
    horizonKey: "past",
    period: "2019 to 2020",
    status: "p",
    dotSize: 26,
    ringRadius: 56,
    scale: "A program",
    scaleShort: "Program",
    title: "Development data",
    org: "Data Analyst, International Institute of Tropical Agriculture (IITA), Nigeria",
    ask: "Is program money reaching the outcomes funders paid for?",
    story:
      "At IITA I moved from studying households to studying the programs funded to help them. I analyzed program data for agricultural development projects backed by USAID and the Gates Foundation.",
    lessonLabel: "What I took from it",
    lesson:
      "Funders keep money flowing based on what the data shows, and field data is messy. I learned to get sound decisions out of imperfect data.",
    carryLabel: "Why the next step followed",
    carry:
      "The data could show that outcomes improved. It could not show whether the program caused the improvement. I went to graduate school to learn how to answer that.",
    relatedSkills: ["SQL", "Python", "Power BI"]
  },
  {
    id: "s2",
    index: "03",
    horizon: "Past",
    horizonKey: "past",
    period: "2021 to 2023",
    status: "p",
    dotSize: 30,
    ringRadius: 78,
    scale: "A program's true impact",
    scaleShort: "True impact",
    title: "Econometrics and impact evaluation",
    org: "MS Quantitative Economics and Econometrics, University of Georgia",
    ask: "Did the program cause the change, or would it have happened anyway?",
    story:
      "At Georgia I trained in the methods that separate cause from coincidence. My research supported an impact evaluation of a pay-for-results program promoting a crop safety technology in Africa, and I taught and graded undergraduate macroeconomics.",
    lessonLabel: "What I took from it",
    lesson:
      "A result only counts if you can show what would have happened without the intervention.",
    carryLabel: "Why the next step followed",
    carry:
      "Banking runs that same test millions of times a day. Every approval or decline decides where money goes, and losses show whether the call was right. That is why I moved into fraud and credit risk.",
    relatedSkills: ["Econometrics", "Causal inference", "Experiment design", "Python"]
  },
  {
    id: "s3",
    index: "04",
    horizon: "Present",
    horizonKey: "present",
    period: "Aug 2023 to now",
    status: "n",
    dotSize: 40,
    ringRadius: 102,
    scale: "A product portfolio",
    scaleShort: "Product portfolio",
    title: "Fraud and credit risk strategy",
    org: "Manager, Risk Strategy and Analytics, a large US financial institution",
    ask: "Who should be able to move money or draw credit, how much, and with what checks, across a product?",
    story:
      "Today I work on fraud and credit risk strategy across consumer and small business digital banking, balancing growth and customer experience against expected losses.",
    work: [
      "Design fraud and credit risk policies across money movement and lending products.",
      "Track portfolio performance through key risk indicators and loss forecasting.",
      "Build machine learning risk models and analytical frameworks to evaluate decision trade-offs."
    ],
    lessonLabel: "What it is teaching me",
    lesson:
      "Every control has two costs: the losses it lets through and the good customers it turns away. Across a product those trade-offs compound, and the econometrics from Georgia is how I measure them.",
    carryLabel: "Why the next step follows",
    carry:
      "Owning fraud and credit outcomes across products shows how losses build up in a book. Managing that risk across the whole institution, and governing the models behind it, is the next step.",
    relatedSkills: [
      "Fraud strategy",
      "Credit risk",
      "Loss forecasting",
      "XGBoost",
      "SQL",
      "BigQuery",
      "Python",
      "Power BI",
      "Experiment design",
      "Model monitoring"
    ]
  },
  {
    id: "s4",
    index: "05",
    horizon: "Medium term",
    horizonKey: "future",
    period: "3 to 5 years",
    status: "f",
    dotSize: 48,
    ringRadius: 126,
    scale: "An institution",
    scaleShort: "Institution",
    title: "Credit and portfolio risk",
    org: "Portfolio credit risk, with AI model risk and enterprise risk governance",
    ask: "How much credit risk can the institution carry, how should it be priced, and can we trust the models behind the calls?",
    story:
      "Next the question moves up to the institution as a whole, anchored in credit and portfolio risk while building the model governance needed as AI takes on more of the decision stack. I am preparing for it now through the FRM and deeper work in AI model risk.",
    work: [
      "Credit and portfolio risk: concentration, loss forecasting, stress testing, risk pricing and capital across the book.",
      "AI model risk: validate and govern the machine learning and AI models shaping credit and fraud decisions, from conceptual soundness to drift and fairness.",
      "Enterprise risk management: connect credit, fraud, operational and model risk to one risk appetite the board can act on."
    ],
    lessonLabel: "What changes",
    lesson:
      "I'd move from product-level strategies to the balance sheet, anchoring in portfolio credit risk while holding the models behind it to account.",
    carryLabel: "Why the next step follows",
    carry:
      "Pricing portfolio credit risk, governing the models behind lending decisions and setting risk appetite is the core work of a development finance institution.",
    relatedSkills: ["Credit risk", "Loss forecasting", "Model monitoring", "Causal inference"]
  },
  {
    id: "s5",
    index: "06",
    horizon: "Long term",
    horizonKey: "future",
    period: "5 years and beyond",
    status: "f",
    dotSize: 56,
    ringRadius: 150,
    scale: "An economy",
    scaleShort: "Economy",
    title: "Development finance in Africa",
    org: "Risk and credit for capital that builds economies",
    ask: "Where should development capital go in Africa, and how do we price its risk so more of it flows?",
    story:
      "In the long run I want to bring those skills back to where I started: helping development finance institutions price and manage credit risk so more capital reaches African businesses, agriculture and infrastructure.",
    lessonLabel: "Why it closes the loop",
    lesson:
      "I started out asking whether money reached farm households in Nigeria. Development finance asks the same question for a whole economy, and it needs people who can price risk well enough to lend more and lose less.",
    carryLabel: "",
    carry: "",
    relatedSkills: ["Credit risk", "Loss forecasting", "Econometrics", "Causal inference"]
  }
];

export const PROJECTS = [
  {
    title: "Card risk economics",
    repo: "card-risk-economics-portfolio",
    url: "https://github.com/dayoadediran/card-risk-economics-portfolio",
    category: "Decision economics",
    summary:
      "How approve, decline and step-up decisions trade fraud and credit losses against revenue and customer friction.",
    focus: "Loss vs. friction trade-off modeling",
    tags: ["Fraud strategy", "Credit risk", "Python"],
    visualType: "frontier"
  },
  {
    title: "Early default strategy",
    repo: "lending-club-early-default-strategy",
    url: "https://github.com/dayoadediran/lending-club-early-default-strategy",
    category: "Underwriting strategy",
    summary:
      "Using LendingClub loan data to spot loans likely to default early and turn that into an underwriting strategy.",
    focus: "Early delinquency detection & cutoff design",
    tags: ["Credit risk", "XGBoost", "Loss forecasting"],
    visualType: "hazard"
  },
  {
    title: "Fintech credit risk",
    repo: "fintech-credit-risk-portfolio",
    url: "https://github.com/dayoadediran/fintech-credit-risk-portfolio",
    category: "Credit modeling",
    summary:
      "A credit risk modeling and strategy portfolio for consumer lending in fintech.",
    focus: "End-to-end PD modeling & policy calibration",
    tags: ["Credit risk", "Python", "Model monitoring"],
    visualType: "calibration"
  }
];

export const SKILL_PILLARS = [
  {
    id: "strategy",
    name: "Risk Strategy & Portfolio Decisions",
    subtitle: "Setting thresholds, limits, velocity controls, and loss trajectories.",
    skills: ["Fraud strategy", "Credit risk", "Loss forecasting"],
    stops: ["s3", "s4", "s5"]
  },
  {
    id: "causal",
    name: "Econometrics & Causal Evaluation",
    subtitle: "Separating true treatment impact from noise across programs and policies.",
    skills: ["Econometrics", "Causal inference", "Experiment design"],
    stops: ["s0", "s2", "s3", "s4", "s5"]
  },
  {
    id: "modeling",
    name: "Machine Learning & Model Oversight",
    subtitle: "Building gradient-boosted risk models and monitoring drift and performance.",
    skills: ["XGBoost", "Model monitoring", "Python"],
    stops: ["s1", "s2", "s3", "s4"]
  },
  {
    id: "data",
    name: "Data Infrastructure & Reporting",
    subtitle: "Production SQL, cloud warehousing, KRIs, and executive decision reporting.",
    skills: ["SQL", "BigQuery", "Power BI"],
    stops: ["s1", "s3"]
  }
];

/**
 * Illustrative synthetic scenarios for the Decision Economics Sandbox.
 * Clearly presented as conceptual decision-economics models — not employer figures.
 */
export const DECISION_SCENARIOS = {
  transfers: {
    id: "transfers",
    label: "Account Funding & Transfers",
    tag: "Money Movement · Fraud Controls",
    description:
      "Models approval, step-up verification, and hard decline cutoffs for digital account transfers. Low base fraud rate paired with high loss severity per event.",
    baseBadRate: 0.018,
    goodMean: 24,
    goodStd: 14,
    badMean: 74,
    badStd: 15,
    goodRevenue: 48,
    badLoss: 1450,
    stepUpCost: 4.5,
    stepUpGoodDrop: 0.14,
    stepUpBadCatch: 0.72,
    defaultStepUp: 46,
    defaultDecline: 72
  },
  lending: {
    id: "lending",
    label: "Small Business Lending",
    tag: "Credit Underwriting · Policy Cutoffs",
    description:
      "Models credit approval, manual review, and decline cutoffs for small business lending. Higher base default rate paired with larger performing account margin.",
    baseBadRate: 0.065,
    goodMean: 30,
    goodStd: 16,
    badMean: 70,
    badStd: 15,
    goodRevenue: 620,
    badLoss: 4800,
    stepUpCost: 35,
    stepUpGoodDrop: 0.20,
    stepUpBadCatch: 0.58,
    defaultStepUp: 48,
    defaultDecline: 68
  },
  payments: {
    id: "payments",
    label: "High-Velocity Payments",
    tag: "Transactional Risk · Friction Trade-Offs",
    description:
      "Models straight-through approval, verification holds, and rejection rules for payment flows under shifting adversarial pressure.",
    baseBadRate: 0.028,
    goodMean: 26,
    goodStd: 15,
    badMean: 72,
    badStd: 16,
    goodRevenue: 32,
    badLoss: 920,
    stepUpCost: 3.0,
    stepUpGoodDrop: 0.11,
    stepUpBadCatch: 0.78,
    defaultStepUp: 44,
    defaultDecline: 74
  }
};
