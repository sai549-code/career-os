import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Compass,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Circle,
  UserPlus,
  LogIn,
  LogOut,
  Rocket,
  Map,
  Code2,
  Trophy,
  Bot,
  Send,
  Zap,
  Target,
  ChevronRight,
  ChevronDown,
  BookOpen,
  Calendar,
  Award,
  Layers,
  Terminal,
  ExternalLink,
  Sliders,
  ShieldCheck,
  Flame,
  Plus,
  X,
  RefreshCw,
  Briefcase,
  GraduationCap,
  Cpu,
  Palette,
  TrendingUp,
  Eye,
  EyeOff,
  Accessibility,
  Volume2,
  Square,
  Type,
  Contrast,
  Sparkle,
  Keyboard,
  RotateCcw,
  Check
} from 'lucide-react';

// ============================================================================
// ACCESSIBILITY DEFAULTS, PRESETS & STORAGE KEY
// ============================================================================

const A11Y_STORAGE_KEY = 'compass_os_a11y_v1';

const DEFAULT_A11Y_SETTINGS = {
  highContrast: false,
  colorBlindFilter: 'none', // 'none' | 'deuteranopia' | 'protanopia' | 'tritanopia'
  solidSurfaces: false,
  textScale: 100, // 90 | 100 | 115 | 130
  dyslexiaFriendly: false,
  highlightInteractive: false,
  reduceMotion: false,
  enhancedFocus: false,
  speechRate: 1.0 // 0.8 | 1.0 | 1.25
};

const A11Y_PRESETS = [
  {
    id: 'default',
    label: 'Default',
    desc: 'Standard Compass OS',
    settings: { ...DEFAULT_A11Y_SETTINGS }
  },
  {
    id: 'low_vision',
    label: 'Low Vision / High Contrast',
    desc: '115% text, solid cards, high contrast & bold focus',
    settings: {
      ...DEFAULT_A11Y_SETTINGS,
      highContrast: true,
      solidSurfaces: true,
      textScale: 115,
      enhancedFocus: true,
      highlightInteractive: true
    }
  },
  {
    id: 'dyslexia',
    label: 'Dyslexia & Reading Focus',
    desc: 'Wide letter/line spacing, solid backgrounds & 115% scale',
    settings: {
      ...DEFAULT_A11Y_SETTINGS,
      dyslexiaFriendly: true,
      solidSurfaces: true,
      textScale: 115
    }
  },
  {
    id: 'calm',
    label: 'Reduced Motion / Calm',
    desc: 'Freezes background stars & disables animations',
    settings: {
      ...DEFAULT_A11Y_SETTINGS,
      reduceMotion: true,
      solidSurfaces: true
    }
  }
];

// ============================================================================
// DATA & DOMAIN KNOWLEDGE (Indian & Global Student Context)
// ============================================================================

const CAREER_TRACKS = {
  ai_ml: {
    id: 'ai_ml',
    title: 'AI & Machine Learning Engineer',
    category: 'Emerging Tech',
    streamTip: 'Class 11-12: PCM + CS | College: B.Tech CSE / Data Science',
    growth: '+42% YoY Demand',
    entrySalary: '₹8L – ₹18L / yr',
    matchScore: 94,
    tagline: 'Build intelligent systems, LLM agents, and predictive models that solve real-world problems.',
    color: 'from-cyan-500 to-blue-600',
    accent: 'text-cyan-400',
    borderAccent: 'border-cyan-500/30',
    bgAccent: 'bg-cyan-500/10',
    altPathways: ['Data Scientist', 'AI Product Manager', 'MLOps Specialist'],
    roadmap: [
      {
        phase: 'Phase 1: Analytical & Coding Foundation',
        duration: 'Weeks 1–4',
        status: 'in-progress',
        description: 'Master Python fundamentals, linear algebra intuition, and data manipulation.',
        milestones: [
          { id: 'm1', title: 'Complete Python & NumPy/Pandas Core Exercises', xp: 100, done: true },
          { id: 'm2', title: 'Understand Probability, Vectors & Matrix Basics', xp: 100, done: true },
          { id: 'm3', title: 'Set up Git, GitHub & Jupyter/Colab Workflow', xp: 80, done: false }
        ]
      },
      {
        phase: 'Phase 2: Core ML & Applied AI',
        duration: 'Weeks 5–10',
        status: 'upcoming',
        description: 'Build classical ML models and learn modern Generative AI & RAG pipelines.',
        milestones: [
          { id: 'm4', title: 'Train 3 Supervised Models with Scikit-Learn', xp: 150, done: false },
          { id: 'm5', title: 'Build an LLM Prompt + Vector Search Pipeline', xp: 180, done: false },
          { id: 'm6', title: 'Participate in 1 Kaggle Beginner Competition', xp: 150, done: false }
        ]
      },
      {
        phase: 'Phase 3: Proof of Work & Hackathons',
        duration: 'Weeks 11–16',
        status: 'upcoming',
        description: 'Ship deployed AI apps and compete in national buildathons.',
        milestones: [
          { id: 'm7', title: 'Deploy Full-Stack AI Study Companion App', xp: 250, done: false },
          { id: 'm8', title: 'Submit Prototype to Smart India Hackathon (SIH)', xp: 300, done: false }
        ]
      },
      {
        phase: 'Phase 4: Internship Launchpad',
        duration: 'Weeks 17–20',
        status: 'upcoming',
        description: 'Polish GitHub portfolio, write technical blogs, and apply to AI internships.',
        milestones: [
          { id: 'm9', title: 'Publish 2 Case Studies on LinkedIn / Hashnode', xp: 150, done: false },
          { id: 'm10', title: 'Apply to 15 Curated AI/ML Startup Internships', xp: 200, done: false }
        ]
      }
    ],
    projects: [
      {
        id: 'p_ai_1',
        title: 'NCERT / Syllabus Doubt Solver with Citations',
        difficulty: 'Beginner',
        duration: '1 Weekend',
        skills: ['Python', 'LLM API', 'Streamlit'],
        summary: 'An AI tutor that answers textbook questions strictly using uploaded PDF chapters with page citations.',
        architecture: [
          '1. Extract text chunks from chapter PDFs using PyPDF2.',
          '2. Generate embeddings and store them in a lightweight local FAISS index.',
          '3. Retrieve top-3 relevant paragraphs for any student query and pass to LLM with strict grounding instructions.',
          '4. Build a clean chat UI with clickable page citations.'
        ],
        readmeStarter: `# SyllabusGuard AI\n> Grounded textbook Q&A assistant with zero hallucinations.\n\n## Features\n- PDF Chapter Ingestion\n- Exact Page Citation Badges\n- Step-by-step Exam Mode`
      },
      {
        id: 'p_ai_2',
        title: 'Crop Disease & Mandi Price Predictor',
        difficulty: 'Intermediate',
        duration: '2 Weeks',
        skills: ['PyTorch / MobileNet', 'FastAPI', 'React'],
        summary: 'High-impact hackathon project helping farmers detect leaf blight from phone photos and check local prices.',
        architecture: [
          '1. Fine-tune MobileNetV3 on the PlantVillage open dataset.',
          '2. Wrap inference model in a fast REST endpoint using FastAPI.',
          '3. Integrate open Agmarknet mandi price APIs for regional crop rates.',
          '4. Package as a mobile-first PWA with bilingual support.'
        ],
        readmeStarter: `# KrishiLens AI\n> Offline-ready crop diagnostics & local market intelligence.\n\n## Tech Stack\n- Vision: MobileNetV3\n- Backend: FastAPI\n- Frontend: React + Tailwind`
      }
    ],
    opportunities: [
      {
        id: 'o_ai_1',
        title: 'Smart India Hackathon (SIH) - Internal Round Prep',
        type: 'National Hackathon',
        deadline: '12 Days Left',
        eligibility: '1st–4th Year College Students',
        readinessReq: 30,
        badge: 'High Impact'
      },
      {
        id: 'o_ai_2',
        title: 'Google Summer of Code (GSoC) - AI Org Warmup',
        type: 'Open Source Fellowship',
        deadline: '28 Days Left',
        eligibility: '18+ Students (All Streams)',
        readinessReq: 45,
        badge: 'Global Prestige'
      },
      {
        id: 'o_ai_3',
        title: 'GenAI Product Intern @ Bengaluru Early-Stage Startup',
        type: 'Paid Remote Internship',
        deadline: '9 Days Left',
        eligibility: 'Python + 1 Deployed Project',
        readinessReq: 40,
        badge: '₹15k/mo Stipend'
      }
    ]
  },
  fullstack: {
    id: 'fullstack',
    title: 'Full-Stack Product Engineer',
    category: 'Software & Startups',
    streamTip: 'Class 11-12: Any Stream + Maths/IP | College: B.Tech / BCA / B.Sc CS',
    growth: '+34% YoY Demand',
    entrySalary: '₹6L – ₹16L / yr',
    matchScore: 91,
    tagline: 'Turn raw ideas into live web and mobile products used by thousands of real people.',
    color: 'from-indigo-500 to-purple-600',
    accent: 'text-indigo-400',
    borderAccent: 'border-indigo-500/30',
    bgAccent: 'bg-indigo-500/10',
    altPathways: ['Frontend Architect', 'Indie SaaS Founder', 'Mobile App Developer'],
    roadmap: [
      {
        phase: 'Phase 1: Modern Web Foundations',
        duration: 'Weeks 1–4',
        status: 'in-progress',
        description: 'Build responsive interfaces with HTML, Tailwind CSS, and modern JavaScript.',
        milestones: [
          { id: 'f1', title: 'Master Semantic HTML, Flexbox/Grid & Tailwind CSS', xp: 100, done: true },
          { id: 'f2', title: 'Learn ES6+ JavaScript, Async/Await & Fetch APIs', xp: 120, done: false },
          { id: 'f3', title: 'Deploy First Personal Portfolio on Vercel/Netlify', xp: 100, done: false }
        ]
      },
      {
        phase: 'Phase 2: Interactive React & Backend APIs',
        duration: 'Weeks 5–10',
        status: 'upcoming',
        description: 'Build dynamic state-driven apps and connect databases.',
        milestones: [
          { id: 'f4', title: 'Build 2 React Apps using Hooks & Component Patterns', xp: 150, done: false },
          { id: 'f5', title: 'Create Node.js + Express REST API with PostgreSQL/MongoDB', xp: 180, done: false },
          { id: 'f6', title: 'Implement JWT Authentication & Protected Routes', xp: 150, done: false }
        ]
      },
      {
        phase: 'Phase 3: Ship Real Campus / Community Software',
        duration: 'Weeks 11–16',
        status: 'upcoming',
        description: 'Solve a real problem for your college or local community.',
        milestones: [
          { id: 'f7', title: 'Launch Campus Event & Lost-and-Found Portal', xp: 250, done: false },
          { id: 'f8', title: 'Win or Finalize in a 36-Hour Buildathon', xp: 280, done: false }
        ]
      },
      {
        phase: 'Phase 4: Internship & Open Source',
        duration: 'Weeks 17–20',
        status: 'upcoming',
        description: 'Contribute to open source and convert projects into internship offers.',
        milestones: [
          { id: 'f9', title: 'Merge 3 Pull Requests in Open-Source Repos', xp: 180, done: false },
          { id: 'f10', title: 'Cold-DM 20 Startup Founders with Live Project Demos', xp: 200, done: false }
        ]
      }
    ],
    projects: [
      {
        id: 'p_fs_1',
        title: 'Campus Splitwise & Mess Expense Tracker',
        difficulty: 'Beginner',
        duration: '1 Weekend',
        skills: ['React', 'Tailwind CSS', 'LocalStorage / Supabase'],
        summary: 'A clean mobile-first bill splitter tailored for hostel roommates and college fest teams.',
        architecture: [
          '1. Design group creation and roommate member tagging.',
          '2. Implement debt-simplification algorithm to minimize UPI transfers.',
          '3. Generate one-click UPI deep links for instant settlement.',
          '4. Export monthly expense summaries as clean PDF/CSV.'
        ],
        readmeStarter: `# HostelSplit\n> Zero-friction bill splitting with instant UPI settlement links.\n\n## Highlights\n- Smart Debt Simplification\n- Instant UPI QR / Deep Links`
      },
      {
        id: 'p_fs_2',
        title: 'Peer-to-Peer Skill Barter & Study Rooms',
        difficulty: 'Intermediate',
        duration: '2 Weeks',
        skills: ['Next.js / React', 'Node.js', 'WebSockets'],
        summary: 'Match students who want to trade skills (e.g., Video Editing for Python) with live Pomodoro rooms.',
        architecture: [
          '1. Build user skill-offer and skill-want profile tags.',
          '2. Create smart matchmaking feed based on complementary skills.',
          '3. Add synchronized Pomodoro timer and live study room chat.',
          '4. Track streak badges for completed peer sessions.'
        ],
        readmeStarter: `# SkillSwap Campus\n> Learn anything by teaching what you already know.\n\n## Architecture\n- Real-time Study Rooms\n- Complementary Skill Matcher`
      }
    ],
    opportunities: [
      {
        id: 'o_fs_1',
        title: 'ETHIndia / Web3 & Full-Stack Buildathon',
        type: 'Hackathon',
        deadline: '15 Days Left',
        eligibility: 'Students & First-Time Builders',
        readinessReq: 25,
        badge: 'Travel Grants'
      },
      {
        id: 'o_fs_2',
        title: 'Frontend Developer Intern @ EdTech Startup',
        type: 'Paid Internship',
        deadline: '7 Days Left',
        eligibility: 'React + Tailwind Portfolio',
        readinessReq: 35,
        badge: '₹12k/mo Stipend'
      }
    ]
  },
  product_design: {
    id: 'product_design',
    title: 'UI/UX & Product Designer',
    category: 'Design & Human-Tech',
    streamTip: 'Class 11-12: Humanities / Commerce / Science (UCEED Prep) | College: B.Des or Any Degree',
    growth: '+29% YoY Demand',
    entrySalary: '₹5.5L – ₹14L / yr',
    matchScore: 89,
    tagline: 'Craft intuitive, empathetic digital experiences that make complex technology feel effortless.',
    color: 'from-emerald-500 to-teal-600',
    accent: 'text-emerald-400',
    borderAccent: 'border-emerald-500/30',
    bgAccent: 'bg-emerald-500/10',
    altPathways: ['Design Systems Lead', 'User Researcher', 'Creative Technologist'],
    roadmap: [
      {
        phase: 'Phase 1: Visual Grammar & Figma Mastery',
        duration: 'Weeks 1–4',
        status: 'in-progress',
        description: 'Learn typography, spacing, color hierarchy, and auto-layout in Figma.',
        milestones: [
          { id: 'd1', title: 'Recreate 5 Screens of Top Indian Apps (Swiggy/CRED)', xp: 100, done: true },
          { id: 'd2', title: 'Master Figma Auto-Layout, Components & Variants', xp: 120, done: false },
          { id: 'd3', title: 'Learn Accessibility & Contrast Fundamentals', xp: 80, done: false }
        ]
      },
      {
        phase: 'Phase 2: UX Research & Problem Solving',
        duration: 'Weeks 5–10',
        status: 'upcoming',
        description: 'Interview real users, map journeys, and test interactive prototypes.',
        milestones: [
          { id: 'd4', title: 'Conduct 5 User Interviews for an Everyday App Pain Point', xp: 150, done: false },
          { id: 'd5', title: 'Create Wireframes & Interactive Prototype in Figma', xp: 160, done: false }
        ]
      },
      {
        phase: 'Phase 3: Portfolio Case Studies',
        duration: 'Weeks 11–16',
        status: 'upcoming',
        description: 'Publish 2 deep-dive UX case studies showing before/after impact.',
        milestones: [
          { id: 'd6', title: 'Redesign IRCTC or Local Metro App Experience', xp: 240, done: false },
          { id: 'd7', title: 'Team up with 2 Coders for a Hackathon as Lead Designer', xp: 250, done: false }
        ]
      }
    ],
    projects: [
      {
        id: 'p_ux_1',
        title: 'IRCTC Ticket Booking 3-Tap Redesign',
        difficulty: 'Beginner',
        duration: '1 Weekend',
        skills: ['Figma', 'User Flows', 'Usability Testing'],
        summary: 'Reimagine train ticket booking for first-time smartphone users with clear Tatkal timers and seat visuals.',
        architecture: [
          '1. Audit friction points in current mobile booking flow.',
          '2. Sketch low-fidelity wireframes reducing 9 screens down to 4.',
          '3. Build high-contrast interactive Figma prototype.',
          '4. Test with 3 family members and document task-completion speed.'
        ],
        readmeStarter: `# RailEase UX Case Study\n> Making train booking effortless for 100M+ daily travelers.\n\n## Key Metrics\n- Reduced steps by 45%\n- High-contrast elder-friendly mode`
      }
    ],
    opportunities: [
      {
        id: 'o_ux_1',
        title: 'Designathon 2026 - National UI/UX Sprint',
        type: 'Design Competition',
        deadline: '10 Days Left',
        eligibility: 'All Students (No Coding Needed)',
        readinessReq: 20,
        badge: 'Beginner Friendly'
      },
      {
        id: 'o_ux_2',
        title: 'Product Design Intern @ FinTech Startup',
        type: 'Paid Internship',
        deadline: '14 Days Left',
        eligibility: '2 Figma Case Studies',
        readinessReq: 35,
        badge: '₹14k/mo Stipend'
      }
    ]
  },
  quant_fintech: {
    id: 'quant_fintech',
    title: 'Data Analytics & FinTech Strategist',
    category: 'Business & Data',
    streamTip: 'Class 11-12: Commerce + Maths / Science | College: B.Com / BBA / B.Tech / Economics',
    growth: '+31% YoY Demand',
    entrySalary: '₹6.5L – ₹15L / yr',
    matchScore: 87,
    tagline: 'Decode market trends, financial systems, and business metrics to drive smart decisions.',
    color: 'from-amber-500 to-orange-600',
    accent: 'text-amber-400',
    borderAccent: 'border-amber-500/30',
    bgAccent: 'bg-amber-500/10',
    altPathways: ['Business Analyst', 'Product Analyst', 'FinTech Risk Specialist'],
    roadmap: [
      {
        phase: 'Phase 1: Excel, SQL & Business Sense',
        duration: 'Weeks 1–4',
        status: 'in-progress',
        description: 'Learn how companies store data and measure growth.',
        milestones: [
          { id: 'q1', title: 'Master Pivot Tables, XLOOKUP & Financial Ratios', xp: 100, done: true },
          { id: 'q2', title: 'Write 25 SQL Queries (Joins, Group By, Window Functions)', xp: 140, done: false },
          { id: 'q3', title: 'Analyze 1 Public Company Annual Report (Zomato/Paytm)', xp: 110, done: false }
        ]
      },
      {
        phase: 'Phase 2: Dashboards & Python Analytics',
        duration: 'Weeks 5–10',
        status: 'upcoming',
        description: 'Build interactive PowerBI/Tableau dashboards and automate insights.',
        milestones: [
          { id: 'q4', title: 'Build UPI Digital Payments Growth Dashboard', xp: 180, done: false },
          { id: 'q5', title: 'Learn Pandas & Matplotlib for Cohort Retention Analysis', xp: 170, done: false }
        ]
      },
      {
        phase: 'Phase 3: Case Competitions & Internships',
        duration: 'Weeks 11–16',
        status: 'upcoming',
        description: 'Compete in B-School / Undergraduate case challenges.',
        milestones: [
          { id: 'q6', title: 'Submit Deck to Unstop National Case Challenge', xp: 240, done: false },
          { id: 'q7', title: 'Apply to 10 Business & Data Analyst Internships', xp: 200, done: false }
        ]
      }
    ],
    projects: [
      {
        id: 'p_fn_1',
        title: 'UPI & Student Spending Behavior Dashboard',
        difficulty: 'Beginner',
        duration: '1 Weekend',
        skills: ['SQL', 'PowerBI / Tableau', 'Excel'],
        summary: 'Analyze anonymized student micro-transaction patterns and visualize peak spending categories.',
        architecture: [
          '1. Clean 10,000 rows of synthetic UPI transaction data using SQL.',
          '2. Segment spending by food, commute, subscriptions, and exam months.',
          '3. Design an executive 1-page KPI dashboard.',
          '4. Write 5 actionable insights for a student budgeting app.'
        ],
        readmeStarter: `# CampusSpend Analytics\n> Turning raw UPI transaction logs into clear budgeting insights.\n\n## Tools\n- SQL Data Cleaning\n- Interactive KPI Dashboard`
      }
    ],
    opportunities: [
      {
        id: 'o_fn_1',
        title: 'Unstop National Business & Analytics Case Sprint',
        type: 'Case Competition',
        deadline: '8 Days Left',
        eligibility: 'UG / PG Students (All Streams)',
        readinessReq: 20,
        badge: 'Pre-Placement Interview'
      },
      {
        id: 'o_fn_2',
        title: 'Data Analyst Intern @ Consumer FinTech',
        type: 'Paid Internship',
        deadline: '16 Days Left',
        eligibility: 'SQL + Excel + 1 Dashboard',
        readinessReq: 35,
        badge: '₹15k/mo Stipend'
      }
    ]
  }
};

const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'When you encounter a frustrating app or everyday problem, what is your natural instinct?',
    options: [
      { label: 'Wonder how an algorithm or smart model could automate it', track: 'ai_ml', icon: Cpu },
      { label: 'Imagine building a clean website/app to fix it right away', track: 'fullstack', icon: Code2 },
      { label: 'Notice why the layout confuses users and sketch a simpler screen', track: 'product_design', icon: Palette },
      { label: 'Look at the numbers, costs, and business model behind it', track: 'quant_fintech', icon: TrendingUp }
    ]
  },
  {
    id: 'q2',
    question: 'Which weekend activity sounds most energizing to you right now?',
    options: [
      { label: 'Training an AI model to recognize patterns or answer questions', track: 'ai_ml', icon: Sparkles },
      { label: 'Shipping a working web app with friends in a 24-hour hackathon', track: 'fullstack', icon: Rocket },
      { label: 'Redesigning a clunky mobile interface in Figma', track: 'product_design', icon: Layers },
      { label: 'Cracking a real-world company case study with data charts', track: 'quant_fintech', icon: Award }
    ]
  },
  {
    id: 'q3',
    question: 'What kind of impact do you want your first internship or project to have?',
    options: [
      { label: 'Intelligent automation that saves hours of human effort', track: 'ai_ml', icon: Bot },
      { label: 'A live product link anyone can open and use on their phone', track: 'fullstack', icon: Terminal },
      { label: 'An experience so intuitive even grandparents love using it', track: 'product_design', icon: Eye },
      { label: 'Data-backed insights that help a startup grow smarter', track: 'quant_fintech', icon: TrendingUp }
    ]
  }
];

// ============================================================================
// CINEMATIC COSMIC PARTICLE CANVAS (For Auth & Boot Sequence)
// ============================================================================

function CosmicCanvas({ intensity = 1, reduceMotion = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let mouse = { x: -9999, y: -9999 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
      if (reduceMotion) {
        drawFrame(true);
      }
    };

    const initParticles = () => {
      const count = Math.min(95, Math.floor((canvas.width * canvas.height) / 14000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45 * intensity,
        vy: (Math.random() - 0.5) * 0.45 * intensity,
        radius: Math.random() * 1.8 + 0.7,
        hue: Math.random() > 0.5 ? 195 : 245 // Cyan & Indigo
      }));
    };

    const handleMouseMove = (e) => {
      if (reduceMotion) return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const drawFrame = (isStatic = false) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle radial nebula glow
      const grad = ctx.createRadialGradient(
        canvas.width * 0.5,
        canvas.height * 0.4,
        40,
        canvas.width * 0.5,
        canvas.height * 0.5,
        Math.max(canvas.width, canvas.height) * 0.7
      );
      grad.addColorStop(0, 'rgba(14, 165, 233, 0.08)');
      grad.addColorStop(0.5, 'rgba(79, 70, 229, 0.04)');
      grad.addColorStop(1, 'rgba(7, 9, 14, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!isStatic) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        }

        // Draw star node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, 0.75)`;
        ctx.fill();

        // Connect nearby stars into constellations
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dist / 130) * 0.22})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Subtle interactive tether to cursor
        if (!isStatic) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < 160) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - mdist / 160) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (!isStatic) {
        animationFrameId = requestAnimationFrame(() => drawFrame(false));
      }
    };

    resize();
    if (!reduceMotion) {
      drawFrame(false);
    }
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [intensity, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}

// ============================================================================
// ACCESSIBILITY SETTINGS DRAWER COMPONENT
// ============================================================================

function AccessibilityDrawer({
  isOpen,
  onClose,
  settings,
  onUpdateSetting,
  onApplyPreset,
  onReset,
  isSpeaking,
  onStopSpeech,
  onTestSpeech
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="a11y-drawer-title"
    >
      <div className="w-full max-w-lg bg-[#0B0F1A] border-l border-white/15 h-full flex flex-col shadow-2xl text-slate-100">
        {/* Drawer Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-cyan-500/10 to-indigo-500/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-lg">
              <Accessibility className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 id="a11y-drawer-title" className="text-base sm:text-lg font-bold text-white">
                Accessibility Studio
              </h2>
              <p className="text-xs text-slate-400">
                Tailor contrast, typography, motion & voice guidance (Alt + A)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 flex items-center gap-1.5 transition-colors"
              title="Reset all accessibility settings to default"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Accessibility Settings"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Quick Presets */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              One-Click Student Presets
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {A11Y_PRESETS.map((preset) => {
                const isActive =
                  JSON.stringify(preset.settings) === JSON.stringify(settings);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onApplyPreset(preset)}
                    className={`text-left p-3 rounded-2xl border transition-all ${
                      isActive
                        ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-md'
                        : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold">{preset.label}</span>
                      {isActive && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                      {preset.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Visual & Contrast */}
          <section className="space-y-3 pt-2 border-t border-white/10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <Contrast className="w-3.5 h-3.5" />
              <span>Visual & Contrast</span>
            </h3>

            {/* High Contrast Toggle */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 cursor-pointer hover:bg-white/[0.05]">
              <div>
                <div className="text-sm font-semibold text-white">High Contrast Mode</div>
                <div className="text-xs text-slate-400">
                  Boosts text luminosity, border clarity & button contrast
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.highContrast}
                onChange={(e) => onUpdateSetting('highContrast', e.target.checked)}
                className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
              />
            </label>

            {/* Reduce Transparency Toggle */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 cursor-pointer hover:bg-white/[0.05]">
              <div>
                <div className="text-sm font-semibold text-white">
                  Reduce Transparency (Solid Surfaces)
                </div>
                <div className="text-xs text-slate-400">
                  Replaces translucent glass blur with solid high-legibility panels
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.solidSurfaces}
                onChange={(e) => onUpdateSetting('solidSurfaces', e.target.checked)}
                className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
              />
            </label>

            {/* Color Vision Deficiency Filter */}
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className="text-sm font-semibold text-white">
                Color Vision Deficiency Filter
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'none', label: 'Standard' },
                  { id: 'deuteranopia', label: 'Deuteranopia' },
                  { id: 'protanopia', label: 'Protanopia' },
                  { id: 'tritanopia', label: 'Tritanopia' }
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => onUpdateSetting('colorBlindFilter', mode.id)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all ${
                      settings.colorBlindFilter === mode.id
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-black/30 text-slate-300 border-white/10 hover:border-white/25'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Typography & Readability */}
          <section className="space-y-3 pt-2 border-t border-white/10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5" />
              <span>Typography & Readability</span>
            </h3>

            {/* Text Scale Selector */}
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Interface Text Scale</span>
                <span className="text-xs font-bold text-cyan-300 px-2 py-0.5 rounded-full bg-cyan-500/15">
                  {settings.textScale}%
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[90, 100, 115, 130].map((scale) => (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => onUpdateSetting('textScale', scale)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      settings.textScale === scale
                        ? 'bg-indigo-500 text-white border-indigo-400'
                        : 'bg-black/30 text-slate-300 border-white/10 hover:border-white/25'
                    }`}
                  >
                    {scale}%
                  </button>
                ))}
              </div>
            </div>

            {/* Dyslexia-Friendly Spacing */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 cursor-pointer hover:bg-white/[0.05]">
              <div>
                <div className="text-sm font-semibold text-white">
                  Dyslexia-Friendly Reading Spacing
                </div>
                <div className="text-xs text-slate-400">
                  Increases letter spacing, word spacing & line height (1.75x)
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.dyslexiaFriendly}
                onChange={(e) => onUpdateSetting('dyslexiaFriendly', e.target.checked)}
                className="w-5 h-5 accent-indigo-400 rounded cursor-pointer"
              />
            </label>

            {/* Highlight Links & Interactive Controls */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 cursor-pointer hover:bg-white/[0.05]">
              <div>
                <div className="text-sm font-semibold text-white">
                  Highlight Clickable Controls & Links
                </div>
                <div className="text-xs text-slate-400">
                  Adds distinct underlines and clear target outlines to buttons
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.highlightInteractive}
                onChange={(e) => onUpdateSetting('highlightInteractive', e.target.checked)}
                className="w-5 h-5 accent-indigo-400 rounded cursor-pointer"
              />
            </label>
          </section>

          {/* Motion, Focus & Audio Mentor */}
          <section className="space-y-3 pt-2 border-t border-white/10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <Sparkle className="w-3.5 h-3.5" />
              <span>Motion, Focus & Read-Aloud Mentor</span>
            </h3>

            {/* Reduce Motion */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 cursor-pointer hover:bg-white/[0.05]">
              <div>
                <div className="text-sm font-semibold text-white">
                  Reduce Motion / Calm Mode
                </div>
                <div className="text-xs text-slate-400">
                  Pauses starfield motion, pulsing badges & bouncy transitions
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.reduceMotion}
                onChange={(e) => onUpdateSetting('reduceMotion', e.target.checked)}
                className="w-5 h-5 accent-emerald-400 rounded cursor-pointer"
              />
            </label>

            {/* Enhanced Focus Ring */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 cursor-pointer hover:bg-white/[0.05]">
              <div>
                <div className="text-sm font-semibold text-white">
                  Enhanced Keyboard Focus Rings
                </div>
                <div className="text-xs text-slate-400">
                  Thick high-visibility cyan focus borders when navigating with Tab
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.enhancedFocus}
                onChange={(e) => onUpdateSetting('enhancedFocus', e.target.checked)}
                className="w-5 h-5 accent-emerald-400 rounded cursor-pointer"
              />
            </label>

            {/* Text-to-Speech Rate & Test */}
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-white flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                    <span>Read-Aloud Voice Speed</span>
                  </div>
                  <div className="text-xs text-slate-400">
                    Listen to AI briefings, weekly tasks & roadmaps
                  </div>
                </div>
                {isSpeaking ? (
                  <button
                    type="button"
                    onClick={onStopSpeech}
                    className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs font-bold flex items-center gap-1"
                  >
                    <Square className="w-3 h-3 fill-current" />
                    <span>Stop</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onTestSpeech}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs font-bold flex items-center gap-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Test Voice</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { rate: 0.8, label: '0.8x Calm' },
                  { rate: 1.0, label: '1.0x Normal' },
                  { rate: 1.25, label: '1.25x Fast' }
                ].map((opt) => (
                  <button
                    key={opt.rate}
                    type="button"
                    onClick={() => onUpdateSetting('speechRate', opt.rate)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      settings.speechRate === opt.rate
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                        : 'bg-black/30 text-slate-300 border-white/10 hover:border-white/25'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Keyboard Shortcuts Reference */}
          <section className="space-y-2.5 pt-2 border-t border-white/10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5" />
              <span>Keyboard Shortcuts</span>
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-black/30 border border-white/10 flex items-center justify-between">
                <span className="text-slate-300">Accessibility Studio</span>
                <kbd className="px-2 py-0.5 rounded bg-white/10 text-cyan-300 font-mono text-[11px]">
                  Alt + A
                </kbd>
              </div>
              <div className="p-2.5 rounded-xl bg-black/30 border border-white/10 flex items-center justify-between">
                <span className="text-slate-300">AI Mentor Drawer</span>
                <kbd className="px-2 py-0.5 rounded bg-white/10 text-cyan-300 font-mono text-[11px]">
                  Alt + M
                </kbd>
              </div>
              <div className="p-2.5 rounded-xl bg-black/30 border border-white/10 flex items-center justify-between col-span-2">
                <span className="text-slate-300">Switch Career OS Tabs (when not typing)</span>
                <kbd className="px-2 py-0.5 rounded bg-white/10 text-cyan-300 font-mono text-[11px]">
                  Keys 1 – 5
                </kbd>
              </div>
            </div>
          </section>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-white/10 bg-black/30 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            Settings auto-save across sessions
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-bold shadow-lg"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Accessibility State (persisted in localStorage)
  const [a11ySettings, setA11ySettings] = useState(() => {
    try {
      const saved = localStorage.getItem(A11Y_STORAGE_KEY);
      return saved ? { ...DEFAULT_A11Y_SETTINGS, ...JSON.parse(saved) } : DEFAULT_A11Y_SETTINGS;
    } catch {
      return DEFAULT_A11Y_SETTINGS;
    }
  });
  const [isA11yOpen, setIsA11yOpen] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Auth & Flow States: 'signup' -> 'signin' -> 'booting' -> 'dashboard'
  const [authStage, setAuthStage] = useState('signup');
  const [toast, setToast] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  // Registered Account State
  const [registeredUser, setRegisteredUser] = useState(null);

  // Sign Up Form State
  const [signupForm, setSignupForm] = useState({
    name: '',
    email: '',
    stage: 'College Student (1st / 2nd Year)',
    curiosity: 'ai_ml',
    password: ''
  });

  // Sign In Form State
  const [signinForm, setSigninForm] = useState({
    email: '',
    password: ''
  });
  const [authError, setAuthError] = useState('');

  // Boot sequence progress
  const [bootProgress, setBootProgress] = useState(0);
  const [bootStepText, setBootStepText] = useState('Calibrating your Student Profile...');

  // Dashboard Navigation & Interactive State
  const [activeTab, setActiveTab] = useState('command'); // 'command' | 'discover' | 'roadmap' | 'projects' | 'opportunities'
  const [selectedTrackId, setSelectedTrackId] = useState('ai_ml');
  const [completedMilestones, setCompletedMilestones] = useState(['m1', 'm2', 'f1', 'd1', 'q1']);
  const [expandedPhases, setExpandedPhases] = useState({ 0: true, 1: true });
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);

  // Block 1: Mini Assessment State
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResultTrack, setQuizResultTrack] = useState(null);

  // Block 8: Personal AI Career Agent State
  const [weeklyTasks, setWeeklyTasks] = useState([
    {
      id: 'wt1',
      text: 'Complete 45 mins of foundational practice (no tutorial hell)',
      why: 'Builds daily momentum without overwhelming your college/school schedule.',
      xp: 60,
      done: true
    },
    {
      id: 'wt2',
      text: 'Set up your GitHub profile README & push 1 starter folder',
      why: 'Recruiters and hackathon judges verify real code consistency first.',
      xp: 80,
      done: false
    },
    {
      id: 'wt3',
      text: 'Pick 1 weekend starter project blueprint in Project Studio',
      why: 'Shipping one small working prototype beats watching 20 hours of lectures.',
      xp: 100,
      done: false
    }
  ]);

  const [agentMessages, setAgentMessages] = useState([
    {
      sender: 'agent',
      text: "Hey! I'm Compass, your personal AI Career Agent. You don't have to figure out the next 4 years today—just this week. Want me to simplify your plan, switch your career North Star, or suggest a weekend project?"
    }
  ]);
  const [agentInput, setAgentInput] = useState('');
  const [isAgentDrawerOpen, setIsAgentDrawerOpen] = useState(false);
  const chatEndRef = useRef(null);

  // Persist & apply Accessibility settings to document root
  useEffect(() => {
    try {
      localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(a11ySettings));
    } catch {
      // Ignore storage quota errors
    }

    const root = document.documentElement;
    root.style.fontSize = `${a11ySettings.textScale}%`;
    root.classList.toggle('a11y-high-contrast', a11ySettings.highContrast);
    root.classList.toggle('a11y-solid-surfaces', a11ySettings.solidSurfaces);
    root.classList.toggle('a11y-dyslexia', a11ySettings.dyslexiaFriendly);
    root.classList.toggle('a11y-highlight-links', a11ySettings.highlightInteractive);
    root.classList.toggle('a11y-reduce-motion', a11ySettings.reduceMotion);
    root.classList.toggle('a11y-enhanced-focus', a11ySettings.enhancedFocus);
  }, [a11ySettings]);

  const announce = (msg) => {
    setLiveAnnouncement('');
    setTimeout(() => setLiveAnnouncement(msg), 40);
  };

  const updateA11ySetting = (key, value) => {
    setA11ySettings((prev) => ({ ...prev, [key]: value }));
    announce(`Updated accessibility setting ${key} to ${value}`);
  };

  const applyA11yPreset = (preset) => {
    setA11ySettings(preset.settings);
    announce(`Applied ${preset.label} accessibility preset`);
    triggerToast(`Applied "${preset.label}" preset`);
  };

  const resetA11ySettings = () => {
    setA11ySettings(DEFAULT_A11Y_SETTINGS);
    announce('Accessibility settings reset to defaults');
    triggerToast('Accessibility settings reset to defaults');
  };

  // Text-to-Speech Read Aloud Helper
  const speakText = (text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      triggerToast('Text-to-speech is not supported in this browser.', 'info');
      return;
    }
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/\*\*/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = a11ySettings.speechRate;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  // Global Keyboard Shortcuts (Alt + A, Alt + M, 1-5 tab switching)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsA11yOpen((prev) => !prev);
        return;
      }
      if (e.altKey && e.key.toLowerCase() === 'm' && authStage === 'dashboard') {
        e.preventDefault();
        setIsAgentDrawerOpen((prev) => !prev);
        return;
      }

      const tag = document.activeElement?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (!isTyping && !e.altKey && !e.ctrlKey && !e.metaKey && authStage === 'dashboard') {
        const tabMap = {
          '1': 'command',
          '2': 'discover',
          '3': 'roadmap',
          '4': 'projects',
          '5': 'opportunities'
        };
        if (tabMap[e.key]) {
          setActiveTab(tabMap[e.key]);
          announce(`Switched to ${tabMap[e.key]} tab`);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [authStage]);

  // Trigger transient toast notifications
  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    announce(message);
    setTimeout(() => setToast(null), 4200);
  };

  // Auto-scroll agent chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: a11ySettings.reduceMotion ? 'auto' : 'smooth'
    });
  }, [agentMessages, isAgentDrawerOpen, a11ySettings.reduceMotion]);

  // Cinematic Boot Sequence Timer
  useEffect(() => {
    if (authStage !== 'booting') return;

    const steps = [
      { pct: 24, text: 'Mapping your academic stage & strengths...' },
      { pct: 55, text: 'Synthesizing personalized skill roadmap...' },
      { pct: 82, text: 'Scanning active hackathons & beginner internships...' },
      { pct: 100, text: 'Compass OS Ready. Welcome aboard!' }
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setBootProgress(steps[stepIndex].pct);
        setBootStepText(steps[stepIndex].text);
        stepIndex++;
      } else {
        clearInterval(interval);
        const userName = registeredUser?.name || 'Student';
        const userStage = registeredUser?.stage || 'College Student';
        setAgentMessages([
          {
            sender: 'agent',
            text: `Welcome to Compass OS, ${userName}! Based on your stage (${userStage}) and interest in ${CAREER_TRACKS[selectedTrackId].title}, I've built your starter roadmap and 3 bite-sized tasks for this week. Where would you like to begin?`
          }
        ]);
        setAuthStage('dashboard');
      }
    }, 520);

    return () => clearInterval(interval);
  }, [authStage, registeredUser, selectedTrackId]);

  // Derived Career Track & Readiness Metrics
  const currentTrack = CAREER_TRACKS[selectedTrackId] || CAREER_TRACKS.ai_ml;

  const readinessMetrics = useMemo(() => {
    const allTrackMilestones = currentTrack.roadmap.flatMap((phase) => phase.milestones);
    const doneTrackCount = allTrackMilestones.filter((m) =>
      completedMilestones.includes(m.id)
    ).length;
    const totalTrackCount = allTrackMilestones.length;

    const milestoneXP = allTrackMilestones
      .filter((m) => completedMilestones.includes(m.id))
      .reduce((acc, m) => acc + m.xp, 0);

    const weeklyXP = weeklyTasks
      .filter((t) => t.done)
      .reduce((acc, t) => acc + t.xp, 0);

    const percent = Math.min(
      100,
      Math.round((doneTrackCount / Math.max(1, totalTrackCount)) * 75 + (weeklyXP > 0 ? 15 : 0))
    );

    return {
      doneTrackCount,
      totalTrackCount,
      xp: milestoneXP + weeklyXP,
      percent
    };
  }, [currentTrack, completedMilestones, weeklyTasks]);

  // ============================================================================
  // AUTH HANDLERS (STEP 1: CREATE ACCOUNT -> STEP 2: SIGN IN)
  // ============================================================================

  const handleCreateAccount = (e) => {
    e.preventDefault();
    setAuthError('');

    if (!signupForm.name.trim() || !signupForm.email.trim() || !signupForm.password.trim()) {
      setAuthError('Please fill in your name, student email, and password to create your account.');
      return;
    }

    const newUser = {
      name: signupForm.name.trim(),
      email: signupForm.email.trim().toLowerCase(),
      stage: signupForm.stage,
      curiosity: signupForm.curiosity,
      password: signupForm.password
    };

    setRegisteredUser(newUser);
    setSelectedTrackId(newUser.curiosity);
    setSigninForm({ email: newUser.email, password: '' });
    setAuthStage('signin');
    triggerToast(`Account created for ${newUser.name}! Now sign in to launch Compass OS.`);
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    setAuthError('');

    if (!signinForm.email.trim() || !signinForm.password.trim()) {
      setAuthError('Please enter both your email and password.');
      return;
    }

    if (registeredUser) {
      if (
        signinForm.email.trim().toLowerCase() !== registeredUser.email ||
        signinForm.password !== registeredUser.password
      ) {
        setAuthError('Email or password does not match the account you just created.');
        return;
      }
    } else {
      // Allow direct demo sign-in if user skipped account creation
      const derivedName = signinForm.email.split('@')[0] || 'Explorer';
      setRegisteredUser({
        name: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
        email: signinForm.email.trim().toLowerCase(),
        stage: 'College Student (1st / 2nd Year)',
        curiosity: selectedTrackId
      });
    }

    setBootProgress(10);
    setAuthStage('booting');
  };

  // ============================================================================
  // INTERACTIVE CAREER OS ACTIONS
  // ============================================================================

  const handleSetNorthStar = (trackId) => {
    setSelectedTrackId(trackId);
    const track = CAREER_TRACKS[trackId];
    setWeeklyTasks([
      {
        id: `wt_${Date.now()}_1`,
        text: `Complete Phase 1 kickoff milestone for ${track.title}`,
        why: 'Establishes core fundamentals before jumping into complex tools.',
        xp: 75,
        done: false
      },
      {
        id: `wt_${Date.now()}_2`,
        text: `Review "${track.projects[0]?.title}" blueprint in Project Studio`,
        why: 'Gives you a concrete weekend build goal to showcase on GitHub/LinkedIn.',
        xp: 90,
        done: false
      },
      {
        id: `wt_${Date.now()}_3`,
        text: `Bookmark 1 upcoming hackathon or challenge in Opportunity Radar`,
        why: 'Deadlines turn passive learning into real portfolio proof.',
        xp: 85,
        done: false
      }
    ]);
    setAgentMessages((prev) => [
      ...prev,
      {
        sender: 'agent',
        text: `North Star updated to **${track.title}**! I've recalibrated your Roadmap, Project Studio blueprints, Opportunity Radar, and this week's 3-step action plan.`
      }
    ]);
    triggerToast(`North Star Goal set to ${track.title}!`);
  };

  const toggleMilestone = (milestoneId) => {
    setCompletedMilestones((prev) => {
      const exists = prev.includes(milestoneId);
      announce(exists ? 'Milestone marked incomplete' : 'Milestone completed');
      return exists ? prev.filter((id) => id !== milestoneId) : [...prev, milestoneId];
    });
  };

  const toggleWeeklyTask = (taskId) => {
    setWeeklyTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const nextDone = !t.done;
          announce(nextDone ? `Completed task: ${t.text}` : `Reopened task: ${t.text}`);
          return { ...t, done: nextDone };
        }
        return t;
      })
    );
  };

  const addOpportunityToWeeklyPlan = (opp) => {
    const exists = weeklyTasks.some((t) => t.text.includes(opp.title));
    if (exists) {
      triggerToast('Already in your Weekly Action Plan!', 'info');
      return;
    }
    setWeeklyTasks((prev) => [
      ...prev,
      {
        id: `opp_${opp.id}_${Date.now()}`,
        text: `Prepare & register for: ${opp.title} (${opp.deadline})`,
        why: `Matched to your ${currentTrack.title} path (${opp.badge}).`,
        xp: 120,
        done: false
      }
    ]);
    setAgentMessages((prev) => [
      ...prev,
      {
        sender: 'agent',
        text: `Added **${opp.title}** to your Weekly Action Plan! Focus on finishing your starter project first so you have a strong submission.`
      }
    ]);
    triggerToast(`Added "${opp.title}" to Weekly Plan!`);
  };

  const handleQuizSelect = (qId, track) => {
    const updated = { ...quizAnswers, [qId]: track };
    setQuizAnswers(updated);

    if (Object.keys(updated).length === QUIZ_QUESTIONS.length) {
      // Tally votes
      const counts = {};
      Object.values(updated).forEach((t) => {
        counts[t] = (counts[t] || 0) + 1;
      });
      const bestTrack = Object.keys(counts).reduce((a, b) => (counts[a] >= counts[b] ? a : b));
      setQuizResultTrack(bestTrack);
    }
  };

  // Block 8: Personal AI Career Agent Conversational Engine
  const sendAgentMessage = (customPrompt) => {
    const query = (customPrompt ?? agentInput).trim();
    if (!query) return;

    const userMsg = { sender: 'user', text: query };
    setAgentMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setAgentInput('');

    const lower = query.toLowerCase();
    let reply = '';

    if (lower.includes('overwhelmed') || lower.includes('simplify') || lower.includes('confused')) {
      setWeeklyTasks([
        {
          id: `calm_${Date.now()}_1`,
          text: 'Spend just 25 minutes today exploring Phase 1 basics (no pressure)',
          why: 'Consistency beats intensity. One tiny win breaks analysis paralysis.',
          xp: 50,
          done: false
        },
        {
          id: `calm_${Date.now()}_2`,
          text: `Read the 4-step architecture of "${currentTrack.projects[0]?.title}"`,
          why: 'Seeing how a real project is built makes the roadmap feel concrete.',
          xp: 60,
          done: false
        }
      ]);
      reply =
        "Take a deep breath—feeling overwhelmed is completely normal when everything is thrown at you at once. I've trimmed your Weekly Plan down to just **2 calm, 25-minute micro-steps**. Ignore everything else until these two feel easy.";
    } else if (lower.includes('project') || lower.includes('build')) {
      const topProj = currentTrack.projects[0];
      reply = `For **${currentTrack.title}**, your highest-leverage weekend build right now is **${topProj.title}** (${topProj.skills.join(', ')}). Open the **Project Studio** tab to inspect the step-by-step architecture and copy the GitHub README template!`;
    } else if (lower.includes('class 10') || lower.includes('stream') || lower.includes('12')) {
      reply = `Great question! For **${currentTrack.title}**, the ideal academic stream path is: **${currentTrack.streamTip}**. Remember: your stream gives you structure, but your projects and curiosity define your career.`;
    } else if (lower.includes('internship') || lower.includes('hackathon') || lower.includes('job')) {
      const topOpp = currentTrack.opportunities[0];
      reply = `Your current Career Readiness is **${readinessMetrics.percent}%**. Right now, you're a strong fit to start prepping for **${topOpp.title}** (${topOpp.deadline}). Check **Opportunity Radar** and add it to your weekly plan!`;
    } else {
      reply = `Got it! Staying locked on **${currentTrack.title}** (${readinessMetrics.percent}% readiness). Your next highest-impact move is completing the next unchecked milestone in Phase 1 of your Roadmap, then shipping "${currentTrack.projects[0]?.title}". Want me to open your Roadmap or simplify your tasks?`;
    }

    setTimeout(() => {
      setAgentMessages((prev) => [...prev, { sender: 'agent', text: reply }]);
    }, 320);
  };

  // ============================================================================
  // SHARED ACCESSIBILITY STYLE INJECTION & SVG COLOR VISION FILTERS
  // ============================================================================

  const colorFilterStyle =
    a11ySettings.colorBlindFilter !== 'none'
      ? { filter: `url(#a11y-${a11ySettings.colorBlindFilter})` }
      : undefined;

  const a11yGlobalStyles = (
    <>
      {/* SVG Color Blindness Matrices */}
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter id="a11y-deuteranopia">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="a11y-protanopia">
            <feColorMatrix
              type="matrix"
              values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="a11y-tritanopia">
            <feColorMatrix
              type="matrix"
              values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>

      {/* Live Screen Reader Announcer */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Dynamic Accessibility CSS Overrides */}
      <style>{`
        html.a11y-dyslexia body {
          letter-spacing: 0.045em !important;
          word-spacing: 0.14em !important;
          line-height: 1.75 !important;
        }
        html.a11y-high-contrast body {
          background-color: #000000 !important;
          color: #ffffff !important;
        }
        html.a11y-high-contrast [class*="border-white/"] {
          border-color: rgba(255, 255, 255, 0.55) !important;
        }
        html.a11y-high-contrast [class*="text-slate-400"],
        html.a11y-high-contrast [class*="text-slate-300"] {
          color: #f1f5f9 !important;
        }
        html.a11y-solid-surfaces [class*="backdrop-blur"] {
          backdrop-filter: none !important;
          background-color: #0f172a !important;
        }
        html.a11y-highlight-links button,
        html.a11y-highlight-links a,
        html.a11y-highlight-links select {
          text-decoration: underline !important;
          text-underline-offset: 3px !important;
        }
        html.a11y-enhanced-focus *:focus-visible {
          outline: 3px solid #22d3ee !important;
          outline-offset: 3px !important;
          box-shadow: 0 0 0 6px rgba(34, 211, 238, 0.25) !important;
        }
        html.a11y-reduce-motion *,
        html.a11y-reduce-motion *::before,
        html.a11y-reduce-motion *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
          scroll-behavior: auto !important;
        }
      `}</style>
    </>
  );

  // ============================================================================
  // RENDER: CINEMATIC AUTH EXPERIENCE (STEP 1: SIGN UP -> STEP 2: SIGN IN)
  // ============================================================================

  if (authStage === 'signup' || authStage === 'signin') {
    return (
      <div
        style={colorFilterStyle}
        className="min-h-screen bg-[#07090E] text-slate-100 relative overflow-hidden flex flex-col justify-between selection:bg-cyan-500/30"
      >
        {a11yGlobalStyles}
        <CosmicCanvas intensity={1} reduceMotion={a11ySettings.reduceMotion} />

        {/* Ambient Cosmic Spotlights */}
        <div className="fixed -top-40 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-[130px] pointer-events-none" />
        <div className="fixed -bottom-40 -right-40 w-[30rem] h-[30rem] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />

        {/* Toast Banner */}
        {toast && (
          <div className="fixed top-5 right-5 z-50 max-w-md bg-slate-900/95 border border-emerald-500/40 text-emerald-200 px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-3 animate-bounce">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        )}

        {/* Cinematic Header */}
        <header className="relative z-10 max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-cyan-100 to-indigo-200 bg-clip-text text-transparent">
                Compass OS
              </span>
              <span className="block text-[11px] uppercase tracking-widest text-cyan-400/80 font-medium">
                Student Career Operating System
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 bg-white/[0.03] border border-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>From Zero Clarity to First Internship</span>
            </div>

            <button
              type="button"
              onClick={() => setIsA11yOpen(true)}
              aria-label="Open Accessibility Settings"
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-200 text-xs font-semibold transition-all shadow-md"
            >
              <Accessibility className="w-4 h-4 text-cyan-300" />
              <span>Accessibility</span>
            </button>
          </div>
        </header>

        {/* Main Cinematic Split Stage */}
        <main className="relative z-10 max-w-6xl w-full mx-auto px-6 py-6 grid lg:grid-cols-12 gap-10 items-center my-auto">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-medium">
              <Bot className="w-4 h-4" />
              <span>Personal AI Career Companion • Not Another Job Portal</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Stop guessing your future.{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                Navigate it step by step.
              </span>
            </h1>

            <p className="text-slate-300/90 text-base sm:text-lg leading-relaxed max-w-xl">
              After Class 10 it&apos;s <em className="text-white">&ldquo;which stream?&rdquo;</em> In college it&apos;s{' '}
              <em className="text-white">&ldquo;which skills, projects, or hackathons?&rdquo;</em> Compass OS connects your
              curiosity to a live weekly action plan—guided by an AI agent that adapts as you grow.
            </p>

            {/* Step Indicator Pill */}
            <div className="grid grid-cols-2 gap-3 max-w-md pt-2">
              <div
                onClick={() => {
                  setAuthError('');
                  setAuthStage('signup');
                }}
                className={`cursor-pointer p-3.5 rounded-2xl border transition-all ${
                  authStage === 'signup'
                    ? 'bg-cyan-500/15 border-cyan-400/50 shadow-lg shadow-cyan-500/10'
                    : 'bg-white/[0.02] border-white/10 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                    Step 01
                  </span>
                  {registeredUser && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className="font-semibold text-sm text-white">Create Student Account</div>
                <div className="text-xs text-slate-400 mt-0.5">Set your stage & curiosity</div>
              </div>

              <div
                onClick={() => {
                  setAuthError('');
                  setAuthStage('signin');
                }}
                className={`cursor-pointer p-3.5 rounded-2xl border transition-all ${
                  authStage === 'signin'
                    ? 'bg-indigo-500/15 border-indigo-400/50 shadow-lg shadow-indigo-500/10'
                    : 'bg-white/[0.02] border-white/10 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                    Step 02
                  </span>
                  <LogIn className="w-3.5 h-3.5 text-indigo-300" />
                </div>
                <div className="font-semibold text-sm text-white">Sign In to Launch OS</div>
                <div className="text-xs text-slate-400 mt-0.5">Enter your command center</div>
              </div>
            </div>
          </div>

          {/* Right Glassmorphic Auth Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl bg-[#0E1320]/85 border border-white/15 p-7 sm:p-9 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
              {/* Top Mode Switcher Tabs */}
              <div className="flex p-1 rounded-xl bg-black/40 border border-white/10 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setAuthError('');
                    setAuthStage('signup');
                  }}
                  className={`flex-1 py-2.5 text-xs sm:text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
                    authStage === 'signup'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>1. Create Account</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthError('');
                    setAuthStage('signin');
                  }}
                  className={`flex-1 py-2.5 text-xs sm:text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
                    authStage === 'signin'
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>2. Sign In</span>
                </button>
              </div>

              {authError && (
                <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs font-medium">
                  {authError}
                </div>
              )}

              {/* STEP 1: CREATE ACCOUNT FORM */}
              {authStage === 'signup' ? (
                <form onSubmit={handleCreateAccount} className="space-y-4">
                  <div>
                    <h2 className="text-xl font-bold text-white">Create Your Student Identity</h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Tell Compass OS where you are right now so we can tailor your career map.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Aarav Sharma"
                        value={signupForm.name}
                        onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Student Email
                      </label>
                      <input
                        type="email"
                        placeholder="aarav@student.edu"
                        value={signupForm.email}
                        onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Current Academic Stage
                    </label>
                    <select
                      value={signupForm.stage}
                      onChange={(e) => setSignupForm({ ...signupForm, stage: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#131929] border border-white/10 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                    >
                      <option value="Class 10 (Choosing Stream)">Class 10 (Choosing Stream)</option>
                      <option value="Class 11–12 / Intermediate">Class 11–12 / Intermediate</option>
                      <option value="College Student (1st / 2nd Year)">
                        College Student (1st / 2nd Year)
                      </option>
                      <option value="Pre-Final / Final Year (Internship & Placement)">
                        Pre-Final / Final Year (Internship & Placement)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Starting Curiosity (You can change this anytime)
                    </label>
                    <select
                      value={signupForm.curiosity}
                      onChange={(e) => setSignupForm({ ...signupForm, curiosity: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#131929] border border-white/10 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                    >
                      <option value="ai_ml">AI, Machine Learning & Smart Agents</option>
                      <option value="fullstack">Full-Stack Web & App Development</option>
                      <option value="product_design">UI/UX & Product Design</option>
                      <option value="quant_fintech">Data Analytics, Business & FinTech</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Create Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create a secure password"
                        value={signupForm.password}
                        onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                  >
                    <span>Create Account & Continue to Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-center text-xs text-slate-400 pt-1">
                    Already created an account?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthStage('signin')}
                      className="text-cyan-400 hover:underline font-medium"
                    >
                      Sign in here
                    </button>
                  </p>
                </form>
              ) : (
                /* STEP 2: SIGN IN FORM */
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{registeredUser ? 'Account Ready — Please Sign In' : 'Student Portal Sign In'}</span>
                    </div>
                    <h2 className="text-xl font-bold text-white">
                      {registeredUser
                        ? `Welcome back, ${registeredUser.name}`
                        : 'Sign In to Compass OS'}
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Enter your password to initialize your personal AI Career Agent.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Student Email
                    </label>
                    <input
                      type="email"
                      placeholder="your.email@student.edu"
                      value={signinForm.email}
                      onChange={(e) => setSigninForm({ ...signinForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={signinForm.password}
                        onChange={(e) => setSigninForm({ ...signinForm, password: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 transition-colors pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-600 to-cyan-500 hover:opacity-95 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                  >
                    <Rocket className="w-4 h-4" />
                    <span>Sign In & Launch Career OS</span>
                  </button>

                  <p className="text-center text-xs text-slate-400 pt-1">
                    Need to create a new student profile first?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthStage('signup')}
                      className="text-indigo-400 hover:underline font-medium"
                    >
                      Create an account
                    </button>
                  </p>
                </form>
              )}
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 max-w-7xl w-full mx-auto px-6 py-4 text-center sm:text-left text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>Compass OS • Built to guide confused students step by step</span>
          <span>Connected Blocks: Discovery • Roadmap • Projects • Opportunities • AI Agent</span>
        </footer>

        <AccessibilityDrawer
          isOpen={isA11yOpen}
          onClose={() => setIsA11yOpen(false)}
          settings={a11ySettings}
          onUpdateSetting={updateA11ySetting}
          onApplyPreset={applyA11yPreset}
          onReset={resetA11ySettings}
          isSpeaking={isSpeaking}
          onStopSpeech={stopSpeech}
          onTestSpeech={() =>
            speakText(
              'Welcome to Compass OS Accessibility Studio. Text-to-speech is active and ready to guide your career journey.'
            )
          }
        />
      </div>
    );
  }

  // ============================================================================
  // RENDER: CINEMATIC OS INITIALIZATION SEQUENCE
  // ============================================================================

  if (authStage === 'booting') {
    return (
      <div
        style={colorFilterStyle}
        className="min-h-screen bg-[#07090E] text-white flex flex-col items-center justify-center relative overflow-hidden px-6"
      >
        {a11yGlobalStyles}
        <CosmicCanvas intensity={2.4} reduceMotion={a11ySettings.reduceMotion} />

        <div className="relative z-10 max-w-md w-full text-center space-y-6 bg-[#0E1320]/80 border border-white/15 p-8 rounded-3xl backdrop-blur-2xl shadow-2xl">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 animate-pulse">
            <Compass className="w-9 h-9 text-white" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">
              Initializing Compass OS
            </h2>
            <p className="text-sm text-cyan-300 font-medium">{bootStepText}</p>
          </div>

          <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 transition-all duration-500 rounded-full"
              style={{ width: `${bootProgress}%` }}
            />
          </div>

          <div className="flex justify-between text-xs text-slate-400">
            <span>Student: {registeredUser?.name || 'Explorer'}</span>
            <span>{bootProgress}%</span>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER: MAIN STUDENT CAREER OS DASHBOARD
  // ============================================================================

  return (
    <div
      style={colorFilterStyle}
      className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col selection:bg-cyan-500/30"
    >
      {a11yGlobalStyles}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-slate-900/95 border border-cyan-500/40 text-cyan-100 px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-3">
          <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="text-xs sm:text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* TOP PERSISTENT COMMAND BAR */}
      <header className="sticky top-0 z-30 bg-[#0A0E18]/90 border-b border-white/10 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand + Student Context */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-md shadow-cyan-500/20">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm sm:text-base text-white">Compass OS</span>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/5 text-slate-300 border border-white/10">
                  {registeredUser?.stage || 'Student'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Welcome back, <span className="text-cyan-300 font-medium">{registeredUser?.name}</span>
              </p>
            </div>
          </div>

          {/* North Star Goal Pill + Readiness Score */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setActiveTab('discover')}
              className={`hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${currentTrack.bgAccent} ${currentTrack.borderAccent} ${currentTrack.accent}`}
              title="Click to switch your North Star Career"
            >
              <Target className="w-3.5 h-3.5" />
              <span>North Star: {currentTrack.title}</span>
            </button>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-slate-300 hidden sm:inline">Readiness:</span>
              <span className="font-bold text-white">{readinessMetrics.percent}%</span>
              <span className="text-[11px] text-cyan-400 font-semibold">
                ({readinessMetrics.xp} XP)
              </span>
            </div>

            {/* Persistent Accessibility Settings Trigger */}
            <button
              type="button"
              onClick={() => setIsA11yOpen(true)}
              aria-label="Open Accessibility Settings (Alt + A)"
              title="Accessibility Settings (Alt + A)"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-200 text-xs font-semibold transition-all"
            >
              <Accessibility className="w-4 h-4 text-cyan-300" />
              <span className="hidden md:inline">Accessibility</span>
            </button>

            <button
              onClick={() => setIsAgentDrawerOpen(!isAgentDrawerOpen)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold shadow-md"
            >
              <Bot className="w-4 h-4" />
              <span>AI Agent</span>
            </button>

            <button
              onClick={() => {
                setAuthStage('signin');
                triggerToast('Signed out safely. You can sign back in anytime.');
              }}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-colors"
              title="Switch Account / Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* NAVIGATION TABS (Connected Building Blocks) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto no-scrollbar border-t border-white/5 py-1.5">
          {[
            { id: 'command', label: 'Command Center (Block 8)', icon: Bot },
            { id: 'discover', label: '1. Discover Career', icon: Compass },
            { id: 'roadmap', label: '2. Career Roadmap', icon: Map },
            { id: 'projects', label: '4. Project Studio', icon: Code2 },
            { id: 'opportunities', label: '5. Opportunity Radar', icon: Trophy }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-white border border-cyan-400/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-cyan-400' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* MAIN WORKSPACE GRID (Left/Center Modules + Persistent Right Block 8 AI Companion) */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1 grid lg:grid-cols-12 gap-6">
        {/* PRIMARY CONTENT AREA (8 cols on desktop) */}
        <div className="lg:col-span-8 space-y-6">
          {/* PROACTIVE AI AGENT BRIEFING BANNER (Always visible at top of workspace) */}
          <div className="rounded-3xl bg-gradient-to-r from-[#10182B] via-[#121931] to-[#171633] border border-cyan-500/25 p-5 sm:p-6 shadow-xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400">
                  <Sparkles className="w-4 h-4" />
                  <span>Compass AI Daily Briefing • Connected Guidance</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  Your current North Star: <span className={currentTrack.accent}>{currentTrack.title}</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                  {currentTrack.streamTip} •{' '}
                  <span className="text-emerald-400 font-medium">{currentTrack.growth}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    isSpeaking
                      ? stopSpeech()
                      : speakText(
                          `Your current North Star career is ${currentTrack.title}. ${currentTrack.tagline}. Recommended academic path: ${currentTrack.streamTip}. Your readiness score is ${readinessMetrics.percent} percent.`
                        )
                  }
                  aria-label={isSpeaking ? 'Stop reading briefing aloud' : 'Listen to daily briefing'}
                  className="px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-200 text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  {isSpeaking ? <Square className="w-3.5 h-3.5 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
                </button>
                <button
                  onClick={() => setActiveTab('discover')}
                  className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-colors"
                >
                  Not sure? Take 30s Pulse
                </button>
                <button
                  onClick={() => setActiveTab('roadmap')}
                  className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors flex items-center gap-1"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* ====================================================================
              TAB 0: COMMAND CENTER (Unified Overview of Weekly Plan + Next Actions)
             ==================================================================== */}
          {activeTab === 'command' && (
            <div className="space-y-6">
              {/* Weekly Career Action Plan Card */}
              <div className="rounded-3xl bg-[#0E1320] border border-white/10 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span>This Week&apos;s Personalized Action Plan</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Generated by your AI Career Agent so you always know what to do next—without feeling overwhelmed.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() =>
                        isSpeaking
                          ? stopSpeech()
                          : speakText(
                              `This week's personalized action plan has ${weeklyTasks.length} tasks. ` +
                                weeklyTasks
                                  .map((t, i) => `Task ${i + 1}: ${t.text}. Why this matters: ${t.why}`)
                                  .join(' ')
                            )
                      }
                      className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Read Plan</span>
                    </button>
                    <button
                      onClick={() => sendAgentMessage('I feel overwhelmed, simplify this week')}
                      className="px-3 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/30 text-indigo-300 text-xs font-medium transition-colors"
                    >
                      Feeling overwhelmed? Simplify
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {weeklyTasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => toggleWeeklyTask(task.id)}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                        task.done
                          ? 'bg-emerald-500/[0.06] border-emerald-500/25'
                          : 'bg-white/[0.02] hover:bg-white/[0.04] border-white/10'
                      }`}
                    >
                      <button type="button" className="mt-0.5 shrink-0">
                        {task.done ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-500" />
                        )}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-sm font-semibold ${
                              task.done ? 'line-through text-slate-400' : 'text-white'
                            }`}
                          >
                            {task.text}
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 shrink-0">
                            +{task.xp} XP
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          <span className="text-cyan-400/90 font-medium">Why this matters:</span> {task.why}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connected Building Blocks Snapshot Grid */}
              <div className="grid sm:grid-cols-3 gap-4">
                {/* Block 2 Snapshot */}
                <div
                  onClick={() => setActiveTab('roadmap')}
                  className="cursor-pointer group rounded-2xl bg-[#0E1320] hover:bg-[#131A2C] border border-white/10 hover:border-cyan-500/30 p-5 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                      <Map className="w-5 h-5" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Block 2 • Roadmap</div>
                    <div className="text-base font-bold text-white mt-0.5">
                      {readinessMetrics.doneTrackCount} / {readinessMetrics.totalTrackCount} Milestones
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 rounded-full"
                      style={{
                        width: `${Math.round(
                          (readinessMetrics.doneTrackCount /
                            Math.max(1, readinessMetrics.totalTrackCount)) *
                            100
                        )}%`
                      }}
                    />
                  </div>
                </div>

                {/* Block 4 Snapshot */}
                <div
                  onClick={() => setActiveTab('projects')}
                  className="cursor-pointer group rounded-2xl bg-[#0E1320] hover:bg-[#131A2C] border border-white/10 hover:border-indigo-500/30 p-5 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Block 4 • Build & Showcase</div>
                    <div className="text-base font-bold text-white mt-0.5 truncate">
                      {currentTrack.projects[0]?.title}
                    </div>
                  </div>
                  <div className="text-xs text-indigo-300 font-medium">
                    Weekend Blueprint Ready →
                  </div>
                </div>

                {/* Block 5 Snapshot */}
                <div
                  onClick={() => setActiveTab('opportunities')}
                  className="cursor-pointer group rounded-2xl bg-[#0E1320] hover:bg-[#131A2C] border border-white/10 hover:border-emerald-500/30 p-5 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Block 5 • Opportunities</div>
                    <div className="text-base font-bold text-white mt-0.5">
                      {currentTrack.opportunities.length} Matched Events
                    </div>
                  </div>
                  <div className="text-xs text-emerald-300 font-medium">
                    Next: {currentTrack.opportunities[0]?.deadline} →
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ====================================================================
              TAB 1: BLOCK 1 - DISCOVER YOUR CAREER (Aptitude Pulse + Stream/Paths)
             ==================================================================== */}
          {activeTab === 'discover' && (
            <div className="space-y-6">
              {/* 30-Second Career Clarity Pulse */}
              <div className="rounded-3xl bg-[#0E1320] border border-white/10 p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                      Block 1 • Career Discovery
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                      30-Second Career Clarity Pulse
                    </h3>
                    <p className="text-xs text-slate-400">
                      Answer 3 quick instinct questions—no boring 50-question tests.
                    </p>
                  </div>
                  {Object.keys(quizAnswers).length > 0 && (
                    <button
                      onClick={() => {
                        setQuizAnswers({});
                        setQuizResultTrack(null);
                      }}
                      className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                <div className="space-y-5">
                  {QUIZ_QUESTIONS.map((q, idx) => (
                    <div key={q.id} className="space-y-2.5">
                      <p className="text-sm font-semibold text-slate-200">
                        {idx + 1}. {q.question}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt) => {
                          const Icon = opt.icon;
                          const selected = quizAnswers[q.id] === opt.track;
                          return (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => handleQuizSelect(q.id, opt.track)}
                              className={`text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                                selected
                                  ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-md'
                                  : 'bg-white/[0.02] hover:bg-white/[0.05] border-white/10 text-slate-300'
                              }`}
                            >
                              <Icon
                                className={`w-4 h-4 mt-0.5 shrink-0 ${
                                  selected ? 'text-cyan-400' : 'text-slate-400'
                                }`}
                              />
                              <span className="text-xs leading-relaxed">{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {quizResultTrack && (
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 border border-cyan-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                        AI Clarity Match Found
                      </div>
                      <div className="text-lg font-bold text-white mt-0.5">
                        {CAREER_TRACKS[quizResultTrack].title}
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        {CAREER_TRACKS[quizResultTrack].tagline}
                      </p>
                    </div>
                    <button
                      onClick={() => handleSetNorthStar(quizResultTrack)}
                      className="px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs shrink-0 transition-colors"
                    >
                      Set as North Star Goal
                    </button>
                  </div>
                )}
              </div>

              {/* Explore All Emerging Career Paths & Stream Guidance */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-white px-1">
                  Explore Emerging Career Paths & Stream Fit
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {Object.values(CAREER_TRACKS).map((track) => {
                    const isCurrent = track.id === selectedTrackId;
                    return (
                      <div
                        key={track.id}
                        className={`rounded-3xl p-5 border transition-all flex flex-col justify-between space-y-4 ${
                          isCurrent
                            ? 'bg-[#121A2F] border-cyan-400/50 shadow-lg shadow-cyan-500/10'
                            : 'bg-[#0E1320] border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${track.bgAccent} ${track.accent}`}
                            >
                              {track.category}
                            </span>
                            <span className="text-xs font-semibold text-emerald-400">
                              {track.entrySalary}
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-white">{track.title}</h4>
                          <p className="text-xs text-slate-300 leading-relaxed">{track.tagline}</p>
                          <div className="p-2.5 rounded-xl bg-black/30 border border-white/5 text-[11px] text-slate-300">
                            <span className="text-cyan-400 font-semibold">Stream / Degree: </span>
                            {track.streamTip}
                          </div>
                        </div>

                        <button
                          onClick={() => handleSetNorthStar(track.id)}
                          className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                            isCurrent
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-white/10 hover:bg-white/15 text-white'
                          }`}
                        >
                          {isCurrent ? '✓ Active North Star Goal' : 'Choose This Career Path'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ====================================================================
              TAB 2: BLOCK 2 - BUILD YOUR CAREER ROADMAP (Interactive Milestones)
             ==================================================================== */}
          {activeTab === 'roadmap' && (
            <div className="rounded-3xl bg-[#0E1320] border border-white/10 p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Block 2 • Step-by-Step Roadmap
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    {currentTrack.title} Roadmap
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Check off milestones as you complete them. Your AI Agent updates your Readiness Score live.
                  </p>
                </div>

                {/* Alternative Pathways Badges */}
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400 block">Alternative Pathways:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentTrack.altPathways.map((alt) => (
                      <span
                        key={alt}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300"
                      >
                        {alt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Phases Accordion */}
              <div className="space-y-4">
                {currentTrack.roadmap.map((phase, pIdx) => {
                  const isOpen = !!expandedPhases[pIdx];
                  const phaseDoneCount = phase.milestones.filter((m) =>
                    completedMilestones.includes(m.id)
                  ).length;

                  return (
                    <div
                      key={phase.phase}
                      className="rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPhases((prev) => ({ ...prev, [pIdx]: !prev[pIdx] }))
                        }
                        className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300">
                              {phase.duration}
                            </span>
                            <span className="text-xs text-slate-400">
                              {phaseDoneCount}/{phase.milestones.length} completed
                            </span>
                          </div>
                          <h4 className="text-base font-bold text-white">{phase.phase}</h4>
                          <p className="text-xs text-slate-400">{phase.description}</p>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-5 pt-1 space-y-2.5 border-t border-white/5">
                          {phase.milestones.map((ms) => {
                            const checked = completedMilestones.includes(ms.id);
                            return (
                              <div
                                key={ms.id}
                                onClick={() => toggleMilestone(ms.id)}
                                className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                                  checked
                                    ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-300'
                                    : 'bg-[#090D16] hover:border-cyan-500/30 border-white/10 text-white'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  {checked ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                                  ) : (
                                    <Circle className="w-5 h-5 text-slate-500 shrink-0" />
                                  )}
                                  <span
                                    className={`text-xs sm:text-sm font-medium ${
                                      checked ? 'line-through text-slate-400' : ''
                                    }`}
                                  >
                                    {ms.title}
                                  </span>
                                </div>
                                <span className="text-[11px] font-bold text-cyan-400 shrink-0">
                                  +{ms.xp} XP
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ====================================================================
              TAB 3: BLOCK 4 - BUILD & SHOWCASE (Project Studio + AI Blueprint)
             ==================================================================== */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              <div className="rounded-3xl bg-[#0E1320] border border-white/10 p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                  Block 4 • Build & Showcase
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  AI-Curated Project Studio for {currentTrack.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Don&apos;t just collect certificates. Build real proof-of-work projects tailored to your current skill level.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mt-5">
                  {currentTrack.projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-2xl bg-[#090D16] border border-white/10 p-5 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300">
                            {proj.difficulty} • {proj.duration}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-white">{proj.title}</h4>
                        <p className="text-xs text-slate-300 leading-relaxed">{proj.summary}</p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {proj.skills.map((s) => (
                            <span
                              key={s}
                              className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => setSelectedProjectModal(proj)}
                        className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all"
                      >
                        <Terminal className="w-4 h-4" />
                        <span>Open AI Architecture & GitHub Starter</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ====================================================================
              TAB 4: BLOCK 5 - DISCOVER OPPORTUNITIES (Hackathons & Internships)
             ==================================================================== */}
          {activeTab === 'opportunities' && (
            <div className="rounded-3xl bg-[#0E1320] border border-white/10 p-6 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Block 5 • Opportunity Radar
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  Matched Hackathons, Fellowships & Beginner Internships
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Filtered specifically for <span className="text-white font-medium">{currentTrack.title}</span> so you never waste time scrolling irrelevant portals.
                </p>
              </div>

              <div className="space-y-3.5">
                {currentTrack.opportunities.map((opp) => {
                  const isReady = readinessMetrics.percent >= opp.readinessReq;
                  return (
                    <div
                      key={opp.id}
                      className="rounded-2xl bg-[#090D16] border border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">
                            {opp.type}
                          </span>
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300">
                            ⏳ {opp.deadline}
                          </span>
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300">
                            {opp.badge}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-white">{opp.title}</h4>
                        <p className="text-xs text-slate-400">
                          Eligibility: <span className="text-slate-200">{opp.eligibility}</span> •{' '}
                          <span className={isReady ? 'text-emerald-400' : 'text-amber-300'}>
                            {isReady
                              ? `✓ You meet the ${opp.readinessReq}% readiness target!`
                              : `Target Readiness: ${opp.readinessReq}% (You are at ${readinessMetrics.percent}%)`}
                          </span>
                        </p>
                      </div>

                      <button
                        onClick={() => addOpportunityToWeeklyPlan(opp)}
                        className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-cyan-500 hover:text-slate-950 text-white text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add to Weekly Plan</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ======================================================================
            BLOCK 8: PERSONAL AI CAREER AGENT (Persistent Right Companion Panel)
           ====================================================================== */}
        <aside
          className={`${
            isAgentDrawerOpen
              ? 'fixed inset-0 z-40 bg-[#07090E]/95 p-4 flex flex-col'
              : 'hidden lg:flex lg:col-span-4 flex-col'
          }`}
        >
          <div className="rounded-3xl bg-[#0E1320] border border-cyan-500/25 shadow-2xl flex flex-col h-[calc(100vh-7.5rem)] lg:sticky lg:top-28 overflow-hidden">
            {/* Agent Header */}
            <div className="p-4 border-b border-white/10 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-md">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-1.5">
                    <span>Compass AI Agent</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <span className="text-[11px] text-slate-400">Block 8 • Brain of Your Career OS</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const lastAgentMsg = [...agentMessages]
                      .reverse()
                      .find((m) => m.sender === 'agent');
                    if (isSpeaking) stopSpeech();
                    else if (lastAgentMsg) speakText(lastAgentMsg.text);
                  }}
                  aria-label="Read latest AI Agent message aloud"
                  title="Listen to latest AI message"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-cyan-300 transition-colors"
                >
                  {isSpeaking ? <Square className="w-4 h-4 fill-current" /> : <Volume2 className="w-4 h-4" />}
                </button>

                {isAgentDrawerOpen && (
                  <button
                    onClick={() => setIsAgentDrawerOpen(false)}
                    className="p-2 rounded-xl bg-white/5 text-slate-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Chat Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {agentMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium'
                        : 'bg-white/[0.05] border border-white/10 text-slate-200'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Recalibration Prompts */}
            <div className="px-3.5 py-2 border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar">
              {[
                'I feel overwhelmed, simplify',
                'What should I build next?',
                'Class 10/12 stream advice?',
                'Am I ready for internships?'
              ].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendAgentMessage(prompt)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-slate-300 hover:text-cyan-200 whitespace-nowrap transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Agent Input Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendAgentMessage();
              }}
              className="p-3 border-t border-white/10 bg-black/20 flex items-center gap-2"
            >
              <input
                type="text"
                value={agentInput}
                onChange={(e) => setAgentInput(e.target.value)}
                placeholder="Ask Compass anything about your path..."
                className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </aside>
      </div>

      {/* ========================================================================
          PROJECT BLUEPRINT MODAL (Block 4 Deep Dive)
         ======================================================================== */}
      {selectedProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-xl w-full rounded-3xl bg-[#0E1320] border border-white/15 p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                  AI Project Blueprint • {selectedProjectModal.duration}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  {selectedProjectModal.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProjectModal(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-300">{selectedProjectModal.summary}</p>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Step-by-Step Build Architecture
              </h4>
              <div className="space-y-2">
                {selectedProjectModal.architecture.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-200"
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                GitHub README.md Starter
              </h4>
              <pre className="p-3.5 rounded-xl bg-black/50 border border-white/10 text-xs text-emerald-200 font-mono overflow-x-auto">
                {selectedProjectModal.readmeStarter}
              </pre>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  setWeeklyTasks((prev) => [
                    ...prev,
                    {
                      id: `proj_${Date.now()}`,
                      text: `Build MVP of "${selectedProjectModal.title}"`,
                      why: 'Turns your skills into a live portfolio link.',
                      xp: 150,
                      done: false
                    }
                  ]);
                  setSelectedProjectModal(null);
                  triggerToast('Project added to your Weekly Action Plan!');
                }}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-bold"
              >
                Add Project to Weekly Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ACCESSIBILITY STUDIO DRAWER */}
      <AccessibilityDrawer
        isOpen={isA11yOpen}
        onClose={() => setIsA11yOpen(false)}
        settings={a11ySettings}
        onUpdateSetting={updateA11ySetting}
        onApplyPreset={applyA11yPreset}
        onReset={resetA11ySettings}
        isSpeaking={isSpeaking}
        onStopSpeech={stopSpeech}
        onTestSpeech={() =>
          speakText(
            `Hello ${registeredUser?.name || 'Student'}. Text-to-speech is active at ${a11ySettings.speechRate}x speed.`
          )
        }
      />
    </div>
  );
}