export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'AI / Multi-Agent' | 'Full Stack AI' | 'Systems / C++' | 'Open Source';
  year: string;
  description: string;
  longDescription: string;
  problem?: string;
  whatIBuilt?: string;
  evidence?: string[];
  statusNote?: string;
  architecture: {
    title: string;
    steps: { step: string; detail: string }[];
  };
  metrics: string[];
  challenges: string[];
  solutions: string[];
  features: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  type: string;
  period: string;
  description: string;
  bulletPoints: string[];
  metrics: string[];
  technologies: string[];
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: { name: string; level: string; tag: string }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  badgeColor: string;
  skillsCovered: string[];
  verifyUrl: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  score?: string;
  details: string[];
}

export interface ProofItem {
  id: string;
  category: string;
  icon: string;
  headline: string;
  metric: string;
  detail: string;
  verificationMethod: string;
  linkText?: string;
  linkUrl?: string;
}

export const PERSONAL_INFO = {
  name: "Srinath Doggala",
  roleTitle: "Software & AI Engineer | Full-Stack, Backend, GenAI & Agentic Systems",
  headline: "Software & AI Engineer building reliable backend APIs, full-stack products, and evaluated AI workflows.",
  subheadline:
    "B.E. CSE – AI & ML (expected May 2027) with 7+ months of founding startup experience and 3+ years of part-time freelance delivery via Fiverr (15+ deployed applications across 25+ paid engagements).",
  bio:
    "Software and AI engineer (B.E. CSE – AI & ML, expected May 2027) with 7+ months of founding startup experience and 3+ years of part-time freelance delivery via Fiverr (15+ deployed applications across 25+ paid engagements). Focused on Python, C++20, TypeScript, FastAPI, React, PostgreSQL, and agentic/RAG systems — building reliable backend APIs, full-stack products, and evaluated AI workflows. Available for full-time roles and internships starting January 2027.",
  currentRole: "Founding AI Full Stack Engineer Intern @ Sreeva AI",
  degreeInfo: "B.E. CSE – AI & ML, Chandigarh University (CGPA: 7.3/10 | Expected May 2027)",
  location: "Hyderabad, India",
  workMode: "Remote / Open to Relocation",
  phone: "+91-7569656550",
  email: "doggalasrinath@gmail.com",
  github: "https://github.com/srinathdoggala-tech",
  linkedin: "https://www.linkedin.com/in/srinath-doggala-081083286",
  portfolio: "https://portfolio-zwtf.vercel.app",
  resumeUrl: "/resume.pdf",
  availabilityStatus: "Available for full-time roles and internships starting January 2027",
  targetRoles: [
    "Software Engineer",
    "AI Engineer",
    "Applied AI Engineer",
    "Full-Stack Engineer",
    "Backend Engineer",
  ],
  targetStatement:
    "Building reliable backend APIs, full-stack products, and evaluated agentic/RAG workflows across Python, C++20, TypeScript, FastAPI, React, and PostgreSQL.",
};

export const QUICK_STATS = [
  {
    label: "Pytest Tests Passing",
    value: "300",
    subtext: "225 FounderReach · 48 Clinical · 27 VoxPilot",
    evidence: "Automated unit, integration, and reliability test suites across flagship projects",
  },
  {
    label: "Client Apps Deployed",
    value: "15+",
    subtext: "Across 25+ Paid Fiverr Engagements",
    evidence: "3+ years of part-time freelance delivery alongside B.E.",
  },
  {
    label: "Candidates Processed",
    value: "500+",
    subtext: "Live AI Hiring Workflow @ Sreeva AI",
    evidence: "Used daily by recruiters and reviewers on AWS Bedrock + LangGraph",
  },
  {
    label: "C++20 LOB Throughput",
    value: "2.25M+",
    subtext: "Inserts/sec (750k+ mixed ops/sec)",
    evidence: "Single-threaded, non-concurrent benchmark with O(1) average-case lookup",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sreeva-ai",
    company: "Sreeva AI",
    role: "Founding AI Full Stack Engineer Intern (7+ Months)",
    location: "Remote",
    type: "Internship",
    period: "May 2026 – Present",
    description:
      "Designed, built, and shipped a live full-stack AI hiring workflow and AWS/Kubernetes infrastructure with CI/CD monitoring.",
    bulletPoints: [
      "Designed, built, and shipped a live full-stack AI hiring workflow (React/TypeScript, FastAPI, PostgreSQL, LangGraph on AWS Bedrock) used daily by recruiters and reviewers across 500+ candidates, replacing manual triage and iterating directly with stakeholders.",
      "Provisioned AWS infrastructure with Terraform (EC2, ECS, IAM, networking) and managed Kubernetes/AKS workloads with GitHub Actions CI/CD rollout and rollback checks; monitored live services using CloudWatch and OpenTelemetry.",
    ],
    metrics: [
      "Used daily across 500+ candidates",
      "Terraform-provisioned AWS (EC2, ECS, IAM, networking)",
      "Kubernetes/AKS with CloudWatch & OpenTelemetry monitoring",
    ],
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "LangGraph",
      "AWS Bedrock",
      "Terraform",
      "Kubernetes/AKS",
      "GitHub Actions",
      "CloudWatch",
      "OpenTelemetry",
    ],
  },
  {
    id: "freelance-fiverr",
    company: "Independent Freelance Developer (via Fiverr)",
    role: "Part-Time Project-Based Delivery alongside B.E.",
    location: "Remote",
    type: "Freelance",
    period: "May 2023 – Present",
    description:
      "Delivered and maintained 15+ deployed client applications across 25+ paid engagements.",
    bulletPoints: [
      "Delivered and maintained 15+ deployed client applications across 25+ paid engagements, building AI agents, RAG Q&A assistants, LLM document pipelines, full-stack web apps, and backend APIs with monitoring (CloudWatch, Azure Monitor).",
      "Integrated third-party tools and webhooks (CRM, spreadsheets, email, Slack, payments) with idempotency, rate-limit-aware retries, auth validation, and structured error logging using Python/FastAPI, PostgreSQL, and Docker.",
    ],
    metrics: [
      "15+ deployed client applications",
      "25+ paid engagements over 3+ years",
      "Idempotent, rate-limit-aware webhook & API integrations",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "AI Agents",
      "RAG",
      "CloudWatch",
      "Azure Monitor",
      "Webhooks",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "clinical-knowledge-assistant",
    title: "Clinical Knowledge Assistant – Agentic RAG, Guardrails & Evaluation",
    tagline:
      "Containerized multi-service RAG prototype with correlation-ID tracing, 30s circuit breakers, and REVIEW_REQUIRED safety gates.",
    category: "AI / Multi-Agent",
    year: "2026",
    description:
      "Built a containerized multi-service RAG prototype using FastAPI, PostgreSQL/pgvector, Redis, and MinIO with correlation-ID tracing, 30-second circuit breakers, and REVIEW_REQUIRED safety gates.",
    longDescription:
      "Validated with 48 passing Pytest tests, Playwright E2E coverage, and a 30-case synthetic evaluation suite covering relevance, citation grounding, and unsafe-output checks.",
    architecture: {
      title: "Guarded Multi-Service Agentic RAG Pipeline",
      steps: [
        { step: "1. MinIO & pgvector Ingestion", detail: "Stores source artifacts in MinIO and dense vector embeddings in PostgreSQL/pgvector." },
        { step: "2. Redis Cache & Tracing", detail: "Propagates OpenTelemetry correlation-IDs across routes with Redis caching." },
        { step: "3. Circuit Breaker & Safety Gate", detail: "30-second circuit breakers and REVIEW_REQUIRED human-review safety gates." },
        { step: "4. Evaluation Suite", detail: "48 passing Pytest tests, Playwright E2E coverage, and a 30-case synthetic eval suite." },
      ],
    },
    metrics: [
      "48 passing Pytest tests",
      "30-case synthetic evaluation suite",
      "Playwright E2E coverage & 30s circuit breakers",
    ],
    challenges: ["Preventing ungrounded clinical outputs and cascading upstream service failures."],
    solutions: ["Added REVIEW_REQUIRED safety gates, correlation-ID tracing, and 30-second circuit breakers."],
    features: [
      "PostgreSQL/pgvector semantic retrieval",
      "MinIO object storage & Redis caching via Docker Compose",
      "OpenTelemetry correlation-ID tracing",
      "30-case relevance, citation grounding & unsafe-output evaluation",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL/pgvector",
      "Redis",
      "MinIO",
      "Docker Compose",
      "OpenTelemetry",
      "Pytest",
      "Playwright",
    ],
    githubUrl: "https://github.com/srinathdoggala-tech",
    liveUrl: "https://github.com/srinathdoggala-tech",
    featured: true,
  },
  {
    id: "founderreach-ai",
    title: "FounderReach AI – Full-Stack SaaS, Backend APIs & Reliability",
    tagline:
      "Full-stack outreach automation platform with idempotency guards, SHA-256 session tokens, and 225/225 passing Pytest tests.",
    category: "Full Stack AI",
    year: "2026",
    description:
      "Built a full-stack outreach automation platform using React 18/TypeScript and FastAPI with Pydantic API contracts, SHA-256 hashed session tokens, and foreign-key indexing across 5 Alembic schema migrations.",
    longDescription:
      "Prevented duplicate actions and hardened API behavior with idempotency_key guards and a CapabilityCatalog defect fix; verified with 225/225 passing Pytest tests.",
    architecture: {
      title: "Idempotent SaaS Outreach Engine",
      steps: [
        { step: "1. React 18 / TypeScript Client", detail: "Strict typed frontend consuming validated Pydantic API contracts." },
        { step: "2. FastAPI & Auth Layer", detail: "SHA-256 hashed session tokens and idempotency_key duplicate-action guards." },
        { step: "3. SQLAlchemy & Alembic", detail: "Foreign-key indexing across 5 managed Alembic schema migrations on SQLite." },
        { step: "4. Reliability Verification", detail: "225/225 passing Pytest tests covering CapabilityCatalog fix and API edge cases." },
      ],
    },
    metrics: [
      "225/225 passing Pytest tests",
      "5 Alembic schema migrations with FK indexing",
      "SHA-256 hashed session tokens & idempotency_key guards",
    ],
    challenges: ["Preventing duplicate outreach actions and tightening schema integrity."],
    solutions: ["Implemented idempotency_key guards, CapabilityCatalog fix, and comprehensive Pytest coverage."],
    features: [
      "Pydantic API contracts",
      "SHA-256 hashed session tokens",
      "idempotency_key duplicate-action prevention",
      "5 Alembic schema migrations",
    ],
    technologies: [
      "React 18",
      "TypeScript",
      "FastAPI",
      "Pydantic",
      "SQLAlchemy",
      "Alembic",
      "SQLite",
      "Pytest",
    ],
    githubUrl: "https://github.com/srinathdoggala-tech",
    liveUrl: "https://github.com/srinathdoggala-tech",
    featured: true,
  },
  {
    id: "voxpilot-ai",
    title: "VoxPilot AI – Real-Time Agent Orchestration & Fault Tolerance",
    tagline:
      "FastAPI WebSocket backend for real-time AI tool execution via MCP with session replay, telemetry, and circuit-breaker fallbacks.",
    category: "AI / Multi-Agent",
    year: "2026",
    description:
      "Built a FastAPI WebSocket backend for real-time AI tool execution through an MCP pipeline covering model selection, schema validation, authorization, and execution.",
    longDescription:
      "Implemented PostgreSQL session replay, latency/cost telemetry, timeouts, and circuit-breaker fallbacks; validated with 27 passing Pytest tests.",
    architecture: {
      title: "Real-Time MCP Execution Pipeline",
      steps: [
        { step: "1. WebSocket Transport", detail: "FastAPI WebSocket backend streaming real-time agent events." },
        { step: "2. MCP Pipeline", detail: "Model selection, schema validation, authorization, and tool execution." },
        { step: "3. Fault Tolerance", detail: "Timeouts and circuit-breaker fallbacks protecting upstream failures." },
        { step: "4. Replay & Telemetry", detail: "PostgreSQL session replay plus per-request latency and cost telemetry." },
      ],
    },
    metrics: [
      "27 passing Pytest tests",
      "PostgreSQL session replay",
      "Latency/cost telemetry & circuit-breaker fallbacks",
    ],
    challenges: ["Keeping real-time tool execution safe, observable, and resilient to provider failures."],
    solutions: ["Enforced schema validation and auth inside the MCP pipeline with timeouts and circuit breakers."],
    features: [
      "Real-time WebSocket agent backend",
      "MCP model selection, schema validation & authorization",
      "PostgreSQL session replay",
      "Latency/cost telemetry & circuit-breaker fallbacks",
    ],
    technologies: ["FastAPI", "WebSockets", "PostgreSQL", "MCP", "React", "Pytest"],
    githubUrl: "https://github.com/srinathdoggala-tech/voxpilot",
    liveUrl: "https://voxpilot-two.vercel.app/",
    featured: true,
  },
  {
    id: "cpp-limit-order-book",
    title: "High-Performance C++20 Limit Order Book – Systems & DSA",
    tagline:
      "Modular C++20 matching engine achieving 2.25M+ inserts/sec and 750k+ mixed ops/sec in single-threaded benchmarks.",
    category: "Systems / C++",
    year: "2026",
    description:
      "Designed a modular C++20 limit order matching engine using O(1) average-case lookup and cancellation data structures, achieving 2.25M+ inserts/sec and 750k+ mixed operations/sec in single-threaded, non-concurrent benchmarks.",
    longDescription:
      "Built alongside a standalone MPMC BoundedQueue component and an interactive visualizer for inspecting order matching and queue behavior.",
    architecture: {
      title: "O(1) Order Matching Engine",
      steps: [
        { step: "1. Price-Time Levels", detail: "Modular bid/ask structures optimized for predictable matching flow." },
        { step: "2. O(1) Lookup & Cancel", detail: "Average-case constant-time lookup and cancellation indexing." },
        { step: "3. Benchmark Harness", detail: "2.25M+ inserts/sec and 750k+ mixed ops/sec (single-threaded, non-concurrent)." },
        { step: "4. MPMC Queue & Visualizer", detail: "Standalone MPMC BoundedQueue component plus interactive visualizer." },
      ],
    },
    metrics: [
      "2.25M+ inserts/sec (single-threaded benchmark)",
      "750k+ mixed operations/sec",
      "O(1) average-case lookup & cancellation",
    ],
    challenges: ["Sustaining high insert/cancel throughput with clean modular C++20 design."],
    solutions: ["Used O(1) average-case lookup/cancel indexing and benchmarked workloads systematically."],
    features: [
      "C++20 modular matching engine",
      "O(1) average-case lookup and cancellation",
      "Standalone MPMC BoundedQueue",
      "Interactive visualizer",
    ],
    technologies: ["C++20", "OOP", "O(1) Data Structures", "MPMC BoundedQueue", "Benchmarking"],
    githubUrl: "https://github.com/srinathdoggala-tech",
    liveUrl: "https://github.com/srinathdoggala-tech",
    featured: true,
  },
  {
    id: "dont-be-michael-oss",
    title: "Don't Be Michael – Security Validation & Agent Evaluation (OSS)",
    tagline:
      "Pending open-source pull requests hardening path-boundary validation (PR #522) and adversarial eval suites (PR #528).",
    category: "Open Source",
    year: "2026",
    description:
      "Pending pull requests (not yet merged): hardened server-side path-boundary security validation (PR #522, Open) and built simulated evaluation suites for duplicate-action prevention and adversarial inputs (PR #528, Draft).",
    longDescription:
      "Open-source contributions focused on TypeScript/Node.js security boundaries and repeatable evaluation harnesses for agentic systems.",
    statusNote: "Pending pull requests (not yet merged): PR #522 (Open) | PR #528 (Draft).",
    architecture: {
      title: "Security Validation & Adversarial Evals",
      steps: [
        { step: "1. Path-Boundary Checks (PR #522)", detail: "Hardened server-side path-boundary validation to block escape attempts." },
        { step: "2. Duplicate-Action Guards (PR #528)", detail: "Simulated eval scenarios verifying idempotent action prevention." },
        { step: "3. Adversarial Input Suite", detail: "Structured test harnesses probing malformed and hostile inputs." },
      ],
    },
    metrics: [
      "PR #522 (Open) — Path-boundary security validation",
      "PR #528 (Draft) — Duplicate-action & adversarial evals",
      "Pending review (not yet merged)",
    ],
    challenges: ["Testing path traversal and duplicate-action safety deterministically."],
    solutions: ["Added strict boundary validation and simulated adversarial evaluation suites."],
    features: [
      "Server-side path-boundary validation",
      "Duplicate-action prevention evals",
      "Adversarial input simulation",
    ],
    technologies: ["TypeScript", "Node.js", "Security Validation", "Adversarial Testing", "Git/GitHub"],
    githubUrl: "https://github.com/srinathdoggala-tech",
    liveUrl: "https://github.com/srinathdoggala-tech",
    featured: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages & Core CS",
    iconName: "Code2",
    skills: [
      { name: "Python", level: "Core", tag: "FastAPI · Pytest · Pipelines" },
      { name: "C++20", level: "Systems", tag: "OOP · O(1) Structures · Benchmarking" },
      { name: "TypeScript & JavaScript", level: "Full-Stack", tag: "React 18 · Node.js · Security" },
      { name: "SQL", level: "Data", tag: "PostgreSQL · SQLite · Indexing" },
      { name: "DSA & OOP", level: "Foundations", tag: "Performance Benchmarking" },
    ],
  },
  {
    title: "AI, GenAI & Agentic Systems",
    iconName: "Cpu",
    skills: [
      { name: "LangGraph", level: "Orchestration", tag: "Stateful AI Workflows" },
      { name: "RAG Pipelines", level: "Retrieval", tag: "pgvector · Citation Grounding" },
      { name: "MCP Tool Orchestration", level: "Agents", tag: "Schema Validation · Auth" },
      { name: "Prompt Engineering & LLM Eval", level: "Quality", tag: "Synthetic Suites · Guardrails" },
      { name: "AWS Bedrock", level: "Cloud AI", tag: "Production Hiring Workflow" },
    ],
  },
  {
    title: "Backend, Frontend & Data",
    iconName: "Server",
    skills: [
      { name: "FastAPI & Django REST", level: "APIs", tag: "REST · WebSockets · Pydantic" },
      { name: "Node.js & React 18", level: "Full-Stack", tag: "TypeScript Clients" },
      { name: "SQLAlchemy & Alembic", level: "ORM", tag: "Migrations · FK Indexing" },
      { name: "PostgreSQL, Redis & SQLite", level: "Storage", tag: "pgvector · Caching · Replay" },
    ],
  },
  {
    title: "Infra, Reliability & Testing",
    iconName: "Cloud",
    skills: [
      { name: "Docker (Compose) & GitHub Actions", level: "CI/CD", tag: "Rollout & Rollback Checks" },
      { name: "Terraform & Kubernetes/AKS", level: "IaC", tag: "AWS EC2 · ECS · IAM" },
      { name: "CloudWatch & OpenTelemetry", level: "Observability", tag: "Correlation-ID Tracing" },
      { name: "Idempotency & Circuit Breakers", level: "Resilience", tag: "Pytest · Playwright E2E" },
    ],
  },
];

export const ENGINEERING_PROOF: ProofItem[] = [
  {
    id: "tests-founderreach",
    category: "Automated Testing",
    icon: "CheckCircle2",
    headline: "225/225 Passing Tests in FounderReach AI",
    metric: "225/225",
    detail: "Verified idempotency_key guards, CapabilityCatalog fix, SHA-256 session tokens, and 5 Alembic schema migrations.",
    verificationMethod: "Pytest suite across API contracts, auth, and migration edge cases.",
    linkText: "Browse GitHub",
    linkUrl: "https://github.com/srinathdoggala-tech",
  },
  {
    id: "tests-clinical",
    category: "RAG Evaluation",
    icon: "ShieldCheck",
    headline: "48 Pytest + 30-Case Eval Suite",
    metric: "48 + 30 Evals",
    detail: "Clinical Knowledge Assistant verified with Playwright E2E, relevance, citation grounding, and unsafe-output checks.",
    verificationMethod: "Automated Pytest, Playwright E2E, and synthetic evaluation harness.",
    linkText: "Browse GitHub",
    linkUrl: "https://github.com/srinathdoggala-tech",
  },
  {
    id: "tests-voxpilot",
    category: "Voice & MCP Reliability",
    icon: "Zap",
    headline: "27 Passing Tests in VoxPilot AI",
    metric: "27/27",
    detail: "Covers MCP model selection, schema validation, auth, timeouts, session replay, and circuit-breaker fallbacks.",
    verificationMethod: "Pytest automated suite.",
    linkText: "View VoxPilot on GitHub",
    linkUrl: "https://github.com/srinathdoggala-tech/voxpilot",
  },
  {
    id: "lob-bench",
    category: "Performance Benchmarking",
    icon: "Layers",
    headline: "2.25M+ inserts/sec in C++20 LOB",
    metric: "2.25M+/s",
    detail: "750k+ mixed operations/sec in single-threaded, non-concurrent benchmarks using O(1) lookup/cancellation.",
    verificationMethod: "Single-threaded benchmark harness.",
    linkText: "Browse GitHub",
    linkUrl: "https://github.com/srinathdoggala-tech",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "google-cloud-ai",
    title: "Innovating with Google Cloud AI",
    issuer: "Google Cloud",
    badgeColor: "from-blue-500 to-red-500",
    skillsCovered: ["Vertex AI", "Google Cloud ML", "Generative AI Solutions"],
    verifyUrl: "https://cloud.google.com/training",
  },
  {
    id: "ibm-gen-ai",
    title: "Generative AI: Introduction and Applications",
    issuer: "IBM",
    badgeColor: "from-blue-600 to-indigo-700",
    skillsCovered: ["Foundation Models", "LLM Prompting", "Enterprise GenAI"],
    verifyUrl: "https://coursera.org/verify/ibm-genai",
  },
  {
    id: "duke-ml",
    title: "Introduction to Machine Learning",
    issuer: "Duke University",
    badgeColor: "from-blue-700 to-sky-600",
    skillsCovered: ["Supervised Learning", "Regression & Classification", "Neural Nets"],
    verifyUrl: "https://coursera.org/verify/duke-ml",
  },
  {
    id: "ucb-sql",
    title: "The Structured Query Language (SQL)",
    issuer: "University of Colorado Boulder",
    badgeColor: "from-amber-500 to-yellow-600",
    skillsCovered: ["Complex Joins", "Subqueries", "Database Schema Optimization"],
    verifyUrl: "https://coursera.org/verify/ucb-sql",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "chandigarh-university",
    institution: "Chandigarh University",
    degree: "B.E. Computer Science Engineering – AI & ML",
    period: "2023 – 2027",
    location: "Punjab, India",
    score: "CGPA: 7.3/10 | Expected May 2027",
    details: [
      "CGPA: 7.3/10 | Expected May 2027.",
      "Specializing in AI & ML, distributed systems, data structures, and backend engineering.",
    ],
  },
  {
    id: "sr-junior-college",
    institution: "SR Junior College",
    degree: "Intermediate (97.5%)",
    period: "2021 – 2023",
    location: "Hanmakonda, India",
    score: "97.5%",
    details: ["Senior Secondary Intermediate — 97.5%."],
  },
];
