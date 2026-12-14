export type ProjectCategory =
  | 'All'
  | 'Applied AI & ML'
  | 'Systems & Quant'
  | 'Full-Stack & Product'
  | 'Geospatial & Edge';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  status: string;
  badge?: string;
  summary: string;
  problem: string;
  architecture: string;
  impact: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: 'Research' | 'Engineering' | 'AI Evaluation';
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface AchievementItem {
  title: string;
  event: string;
  scale: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Anuj Sharma',
  handle: 'anuj-sharma7',
  headline: 'Systems, Full-Stack & Applied AI Engineer',
  subheadline:
    'B.Tech Computer Science at BIT Mesra (2028) · Research Intern at DA-IICT · Smart India Hackathon 2025 National Runner-Up.',
  bio: 'I design and ship production systems where machine learning, optimization, and backend engineering operate under real-world constraints—low latency, limited energy, noisy satellite/weather observations, and scale.',
  location: 'India · BIT Mesra / Gandhinagar',
  email: 'anujsharma3622@gmail.com',
  phone: '+91-9549387062',
  github: 'https://github.com/anuj-sharma7',
  linkedin: 'https://www.linkedin.com/in/anuj-sharma-705687350/',
  availability: 'Open to SWE, Quant Systems & Applied AI Internships / Collaborations',
  metrics: [
    { label: 'SIH 2025 National Runner-Up', value: '826K+', detail: 'Students competing nationwide' },
    { label: 'Cardano Hackathon Asia', value: '100K+', detail: 'Grand Finalist, IBW 2025' },
    { label: 'Workflow Automation', value: '+40%', detail: 'Operational efficiency gain' },
    { label: 'Exam Generation Engine', value: '<2s', detail: '10,000+ question bank' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'mercor',
    role: 'AI Task Author (Odin Writer)',
    organization: 'Mercor',
    period: 'Present',
    location: 'Remote',
    type: 'AI Evaluation',
    summary:
      'Designing rigorous multi-step engineering and reasoning benchmarks to evaluate frontier AI models.',
    highlights: [
      'Author multi-step technical tasks with verified reference solutions to audit model correctness and reproducibility.',
      'Stress-test frontier LLMs on edge cases, algorithmic reasoning, and deterministic verification.',
    ],
    tags: ['AI Evaluation', 'Reference Engineering', 'Reasoning Benchmarks'],
  },
  {
    id: 'daiict',
    role: 'Research Intern (UAV Networks & Edge AI)',
    organization: 'DA-IICT Gandhinagar',
    period: 'May 2026 – July 2026',
    location: 'Onsite, Gandhinagar',
    type: 'Research',
    summary:
      'Supervised by Prof. Manish Kumar on UAV-assisted Mobile Edge Computing, trajectory optimization, and low-latency task offloading.',
    highlights: [
      'Analyzed research gaps in UAV-assisted MEC: dynamic task generation, queue-aware scheduling, energy-efficient allocation, and multi-UAV coordination.',
      'Proposed an adaptive Deep Reinforcement Learning framework for joint trajectory optimization and low-latency task offloading.',
      'Modeled UAV propulsion/communication energy consumption and combined DBSCAN clustering with TSP-style routing for IoT data collection.',
    ],
    tags: ['Deep RL', 'Mobile Edge Computing', 'DBSCAN', 'TSP Routing', 'Python'],
  },
  {
    id: 'priya-techno',
    role: 'Software & Web Development Intern',
    organization: 'Priya Techno Industries',
    period: 'June 2025 – August 2025',
    location: 'Remote, Ludhiana',
    type: 'Engineering',
    summary:
      'Built full-stack automation modules that streamlined manufacturing operations and reporting.',
    highlights: [
      'Architected React.js front-end interfaces and scalable Python back-end modules to automate manual manufacturing workflows.',
      'Delivered a 40% improvement in operational efficiency across internal tracking pipelines.',
    ],
    tags: ['React.js', 'Python', 'Workflow Automation', 'REST APIs'],
  },
  {
    id: 'bluestock',
    role: 'Software Development Intern',
    organization: 'Bluestock Fintech',
    period: 'April 2025 – May 2025',
    location: 'Remote, Jaipur',
    type: 'Engineering',
    summary:
      'Engineered responsive fintech UI architecture for real-time stock and IPO analytics.',
    highlights: [
      'Built responsive React.js and Tailwind CSS components for a stock & IPO intelligence dashboard.',
      'Implemented asynchronous data fetching and client-side caching, increasing user engagement by 30%.',
    ],
    tags: ['React.js', 'Tailwind CSS', 'Async Caching', 'Fintech UI'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'atmosguard',
    title: 'AtmosGuard — AI Forecast Bust Detection',
    subtitle: 'Early-Warning System for Indian Weather Observatories (SIH 2026)',
    category: 'Applied AI & ML',
    featured: true,
    status: 'Live Production Demo',
    badge: 'SIH 2026',
    summary:
      'Detects medium-range weather forecast busts across IMD, ECMWF & NCMRWF pipelines using an explainable ML ensemble.',
    problem:
      'Medium-range weather forecasts occasionally fail severely (forecast busts), leaving forecasters and disaster teams without an early reliability signal.',
    architecture:
      'Multi-source ingestion pipeline over IMD GFS/GEFS forecasts, ERA5 reanalysis, MODIS imagery, and historical observations. Trains an XGBoost + Random Forest + LSTM ensemble with SHAP feature attribution, served via a Dockerized FastAPI + PostgreSQL backend and a React + Leaflet geospatial dashboard.',
    impact: [
      'Combines physical reanalysis (ERA5) and satellite observations (MODIS) into calibrated bust-risk scores.',
      'Provides per-prediction SHAP explanations so meteorologists see which atmospheric drivers trigger risk.',
    ],
    stack: ['Python', 'XGBoost', 'Random Forest', 'LSTM', 'SHAP', 'FastAPI', 'PostgreSQL', 'Docker', 'React', 'Leaflet'],
    githubUrl: 'https://github.com/anuj-sharma7/AtmosGuard-Forecast-Bust-Detection',
    liveUrl: 'https://atmosguard.onrender.com/',
  },
  {
    id: 'helios',
    title: 'HELIOS — Alpha-Driven Quantitative Trading System',
    subtitle: 'Low-Latency Limit Order Book & Matching Engine',
    category: 'Systems & Quant',
    featured: true,
    status: 'Active Engineering',
    badge: 'Quant Systems',
    summary:
      'Fault-tolerant, low-latency quantitative trading infrastructure built with formal systems engineering specifications.',
    problem:
      'Quantitative alpha strategies require deterministic order matching, strict state consistency, and sub-millisecond execution simulation.',
    architecture:
      'Authored the complete Software Requirements Specification (SRS) and Software Design Specification (SDS). Implemented the Limit Order Book (LOB) and paper trading engine; currently engineering the fault-tolerant, low-latency matching engine.',
    impact: [
      'Complete SRS & SDS architecture documentation governing concurrency, order lifecycle, and failure recovery.',
      'Functional Limit Order Book (LOB) and paper-trading execution simulator.',
    ],
    stack: ['C++', 'Python', 'Limit Order Book', 'Matching Engine', 'Systems Design', 'SRS / SDS'],
  },
  {
    id: 'yield-predictor',
    title: 'Viridian AI / Farm-Level Yield Estimation',
    subtitle: 'Satellite-Driven Crop & Sustainability Intelligence (SIH 2025)',
    category: 'Geospatial & Edge',
    featured: true,
    status: 'Live on Vercel',
    badge: 'SIH 2025 Runner-Up',
    summary:
      'National Runner-Up system (among 826K+ students) for farm-level crop yield estimation and 7–14 day sustainability crisis forecasting.',
    problem:
      'Insurance assessment under PMFBY and regional agricultural planning lack accurate, real-time, farm-level yield estimation.',
    architecture:
      'Fuses high-resolution satellite imagery, MODIS/NDVI vegetation indices, and QGIS spatial processing with Python ML models, delivered through a GPS-enabled Next.js + Google Maps + Gemini/Genkit + Firebase platform.',
    impact: [
      'National Runner-Up at Smart India Hackathon 2025 (Ministry of Agriculture & Farmers Welfare) out of 826,000+ students.',
      'Forecasts sustainability crises 7–14 days ahead with real-time GPS field reporting.',
    ],
    stack: ['Next.js', 'TypeScript', 'Python', 'MODIS / NDVI', 'QGIS', 'Gemini', 'Genkit', 'Firebase'],
    githubUrl: 'https://github.com/anuj-sharma7/Yield-Pridector',
    liveUrl: 'https://viridian-ai.vercel.app',
  },
  {
    id: 'edumentor',
    title: 'EduMentor AI — Adaptive Learning Platform',
    subtitle: 'Streaming AI Doubt Resolution & Sub-2s Exam Engine',
    category: 'Full-Stack & Product',
    featured: true,
    status: 'Open Source',
    badge: 'LLM Product',
    summary:
      'Full-stack AI learning platform covering 40+ chapters and a 10,000+ question bank with real-time streaming tutoring.',
    problem:
      'Students juggle fragmented tools for revision, DPPs, mock tests, and doubt resolution without adaptive feedback.',
    architecture:
      'Built on Next.js 15, TypeScript, Tailwind CSS, and SQL/Firestore with server-side streaming via Genkit + Gemini 2.5 Flash for real-time doubt resolution and a Firebase-backed session store for adaptive mock exams.',
    impact: [
      'Generates full adaptive mock exams in under 2 seconds across a 10,000+ question bank.',
      'Unifies learning, revision, practice DPPs, and timed mock testing in one low-latency workspace.',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Genkit', 'Gemini 2.5 Flash', 'Firebase', 'Firestore', 'SQL'],
    githubUrl: 'https://github.com/anuj-sharma7/EduMentor-Ai',
  },
  {
    id: 'uav-drl',
    title: 'UAV-Assisted Edge Computing with Deep RL',
    subtitle: 'DA-IICT Research · Trajectory & Offloading Optimization',
    category: 'Geospatial & Edge',
    featured: true,
    status: 'Research Work',
    badge: 'DA-IICT Research',
    summary:
      'Adaptive Deep Reinforcement Learning framework for joint UAV trajectory planning and low-latency MEC task offloading.',
    problem:
      'UAV-assisted mobile edge computing must balance dynamic task arrivals, queue backlogs, tight onboard energy budgets, and multi-UAV coordination.',
    architecture:
      'Formulated UAV energy and latency models; integrated DBSCAN IoT node clustering with TSP-style route planning and a Deep RL policy for adaptive trajectory and offloading decisions.',
    impact: [
      'Addresses dynamic task generation, queue-aware scheduling, and energy-latency Pareto trade-offs.',
      'Evaluated against heuristic baselines across varying IoT node distributions.',
    ],
    stack: ['Python', 'Deep Reinforcement Learning', 'DBSCAN', 'TSP Routing', 'Mobile Edge Computing'],
  },
  {
    id: 'datalake',
    title: 'Datalake 3.0 — Offline Face Recognition & Liveness',
    subtitle: 'Privacy-Preserving Edge Computer Vision (NHAI Hackathon 7.0)',
    category: 'Geospatial & Edge',
    featured: false,
    status: 'Hackathon Build',
    badge: 'Edge AI',
    summary:
      'Offline-first biometric verification pipeline with passive liveness detection and AES-256 encrypted local storage.',
    problem:
      'Field verification in highway/infrastructure zones must operate reliably with zero connectivity while protecting biometric records.',
    architecture:
      'On-device inference via TensorFlow Lite (MobileFaceNet for embeddings + MediaPipe Face Mesh for passive liveness), backed by AES-256 encrypted SQLite storage and opportunistic AWS cloud sync.',
    impact: [
      'Zero-connectivity biometric verification with anti-spoofing liveness checks.',
      'End-to-end local encryption at rest with seamless deferred AWS synchronization.',
    ],
    stack: ['TensorFlow Lite', 'MobileFaceNet', 'MediaPipe', 'SQLite (AES-256)', 'AWS'],
  },
  {
    id: 'pathpilot',
    title: 'PathPilot AI — Opportunity Intelligence Agent',
    subtitle: 'Evidence-Driven Student Opportunity Discovery',
    category: 'Applied AI & ML',
    featured: false,
    status: 'Open Source',
    summary:
      'Traceable, grounded opportunity intelligence agent built to surface verified scholarships, fellowships, and roles without hallucinated noise.',
    problem:
      'Generic aggregators optimize for raw volume, flooding students with expired, irrelevant, or unverified listings.',
    architecture:
      'TypeScript-based agentic pipeline emphasizing grounded evidence extraction, structured eligibility matching, and verifiable source attribution.',
    impact: [
      'Prioritizes traceable, source-grounded recommendations over unverified scraping.',
    ],
    stack: ['TypeScript', 'AI Agents', 'Structured Extraction', 'Grounded Retrieval'],
    githubUrl: 'https://github.com/anuj-sharma7/PATHPILOT-AI',
  },
  {
    id: 'samvaad',
    title: 'SAMVAAD — AI Coaching Copilot',
    subtitle: 'Actionable Follow-Up Engine for School Visits',
    category: 'Full-Stack & Product',
    featured: false,
    status: 'Live on Render',
    summary:
      'AI coaching copilot that converts unstructured school visit observations into a concrete, tracked coaching step.',
    problem:
      'Field instructional coaches capture rich observations during school visits that rarely translate into consistent follow-up actions.',
    architecture:
      'Full-stack TypeScript web application synthesizing visit notes into focused, trackable coaching interventions.',
    impact: [
      'Turns multi-page observation notes into single, high-leverage coaching action items.',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'AI Copilot'],
    githubUrl: 'https://github.com/anuj-sharma7/SAMVAAD',
    liveUrl: 'https://samvaad-fl55.onrender.com/',
  },
  {
    id: 'recoveryai',
    title: 'RecoveryAI — DCA Management Platform',
    subtitle: 'Intelligent Debt Collection Agency Operations',
    category: 'Full-Stack & Product',
    featured: false,
    status: 'Live on Vercel',
    summary:
      'Modern TypeScript operations platform for managing debt collection agency workflows, case allocation, and recovery analytics.',
    problem:
      'Legacy DCA workflows lack real-time visibility into case aging, agent performance, and prioritized recovery queues.',
    architecture:
      'Modular TypeScript + React frontend deployed on Vercel with structured workflow tracking and analytics views.',
    impact: [
      'Centralizes case lifecycle tracking and operational prioritization.',
    ],
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/anuj-sharma7/RecoveryAI-DCA-Management-Platform',
    liveUrl: 'https://recoveryai-dca-management.vercel.app',
  },
  {
    id: 'dpr-sakshya',
    title: 'DPR Sakshya',
    subtitle: 'Automated Detailed Project Report Analysis',
    category: 'Applied AI & ML',
    featured: false,
    status: 'Live on Vercel',
    summary:
      'Python-backed intelligence platform with a deployed web interface for structured Detailed Project Report (DPR) evaluation.',
    problem:
      'Manual auditing of large infrastructure and government DPR documents is slow and prone to missed compliance gaps.',
    architecture:
      'Python analytical backend paired with a responsive Vercel-hosted frontend.',
    impact: [
      'Accelerates technical and compliance review of complex project reports.',
    ],
    stack: ['Python', 'Web Frontend', 'Document Intelligence', 'Vercel'],
    githubUrl: 'https://github.com/anuj-sharma7/DPR-Sakshya',
    liveUrl: 'https://frontend-zeta-ten-ar10o5cyaq.vercel.app',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'National Runner-Up',
    event: 'Smart India Hackathon 2025',
    scale: '826,000+ students',
    detail: 'Ministry of Agriculture & Farmers Welfare — Farm-level satellite crop yield estimation.',
  },
  {
    title: 'Grand Finalist',
    event: 'Cardano Hackathon Asia',
    scale: '100,000+ participants',
    detail: 'India Blockchain Week 2025.',
  },
  {
    title: 'National Finalist',
    event: 'AMD Hackathon',
    scale: 'National Stage',
    detail: 'Selected among top engineering teams nationwide.',
  },
  {
    title: 'National Semifinalist',
    event: 'WorldQuant BRAIN Challenge',
    scale: 'Quantitative Finance',
    detail: 'Alpha research and quantitative modeling.',
  },
  {
    title: 'Semi-Finalist',
    event: 'AI for Bharat 2026 (Amazon AWS)',
    scale: '304,421 students',
    detail: 'Cloud-native applied AI engineering.',
  },
  {
    title: 'Top 25 Finalist',
    event: 'Road Safety Hackathon 2024',
    scale: '42,000 teams',
    detail: 'National Semifinalist.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages & Core CS',
    items: ['C++', 'C', 'Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'DSA', 'OS', 'DBMS'],
  },
  {
    category: 'Backend, Systems & Cloud',
    items: ['FastAPI', 'Node.js', 'PostgreSQL', 'Firebase / Firestore', 'SQLite', 'Docker', 'Linux', 'AWS', 'REST APIs'],
  },
  {
    category: 'AI, ML & Quantitative',
    items: ['Deep RL', 'XGBoost', 'Random Forest', 'LSTM', 'SHAP', 'TensorFlow Lite', 'MediaPipe', 'Gemini / Genkit'],
  },
  {
    category: 'Geospatial & Frontend',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'Leaflet', 'ERA5', 'GFS / GEFS', 'MODIS / NDVI', 'QGIS'],
  },
];
