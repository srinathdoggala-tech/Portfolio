export interface CaseStudy {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  year: string;
  statusLabel: string;
  img: string;
  alt: string;
  statValue: string;
  statLabel: string;
  statContext: string;
  summary: string;
  problem: string;
  users: string;
  challenge: string;
  contribution: string;
  outcome: string;
  architecture: string[];
  tradeoffs: string[];
  limitations: string[];
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  demoId?: "demo1" | "demo2" | "demo3";
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  owned: string[];
  challenge: string;
  impact: string;
  tags: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  score: string;
}

export interface CourseworkCredential {
  id: string;
  title: string;
  issuer: string;
  summary: string;
  img: string;
}

export const PERSONAL_INFO = {
  name: "Srinath Doggala",
  roleTitle: "Software Engineer — Backend & AI Systems",
  location: "Hyderabad, India",
  workMode: "Remote / Open to Relocation",
  phone: "+91-7569656550",
  email: "doggalasrinath@gmail.com",
  github: "https://github.com/srinathdoggala-tech",
  linkedin: "https://www.linkedin.com/in/srinath-doggala-081083286",
  portfolio: "https://portfolio-zwtf.vercel.app",
  resumeUrl: "/resume.pdf",
  availability: "Available for full-time roles and internships starting January 2027",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sreeva-ai",
    company: "Sreeva AI",
    role: "Founding AI Full Stack Engineer Intern (7+ Months)",
    location: "Remote",
    period: "May 2026 – Present",
    summary:
      "Owned end-to-end backend, AI workflow, and cloud infrastructure for a live internal hiring product used daily by recruiters and reviewers.",
    owned: [
      "Designed and shipped the full-stack hiring workflow (React/TypeScript, FastAPI, PostgreSQL, LangGraph on AWS Bedrock) from API schema to reviewer UI.",
      "Provisioned AWS infrastructure via Terraform (EC2, ECS, IAM, networking) and maintained Kubernetes/AKS deployments with GitHub Actions rollout and rollback checks.",
      "Instrumented live services with CloudWatch and OpenTelemetry so failures surface before recruiters hit broken reviews.",
    ],
    challenge:
      "Replacing manual candidate triage meant LLM outputs had to stay predictable inside a real daily review workflow — not fail silently when upstream latency spiked or outputs drifted.",
    impact:
      "Used daily by recruiters and reviewers across 500+ real candidates (internal production usage).",
    tags: ["FastAPI", "PostgreSQL", "LangGraph", "AWS Bedrock", "Terraform", "K8s/AKS"],
  },
  {
    id: "freelance-fiverr",
    company: "Independent Freelance Developer (via Fiverr)",
    role: "Part-Time Delivery alongside B.E. (3+ Years)",
    location: "Remote",
    period: "May 2023 – Present",
    summary:
      "Scoped, built, deployed, and maintained 15+ client applications across 25+ paid engagements (AI agents, RAG Q&A, LLM document pipelines, and backend APIs).",
    owned: [
      "Representative engagement: connecting CRM, spreadsheet, email, Slack, and payment webhooks into a single FastAPI/PostgreSQL pipeline with duplicate-safe writes, rate-limit-aware retries, and auth validation.",
      "Deployed containerized services with Docker and added CloudWatch / Azure Monitor logging so non-technical clients could report issues with actionable traces.",
    ],
    challenge:
      "Third-party webhooks retry unpredictably and rate-limit aggressively — a single unguarded retry can double-charge, spam emails, or corrupt client records.",
    impact:
      "15+ deployed applications across 25+ paid engagements (per current resume; May 2023 – Present).",
    tags: ["Python", "FastAPI", "PostgreSQL", "Docker", "Webhooks", "CloudWatch"],
  },
];

export const FEATURED_PROJECTS: CaseStudy[] = [
  {
    id: "cpp-limit-order-book",
    title: "High-Performance C++20 Limit Order Book",
    shortTitle: "C++20 Limit Order Book",
    category: "Systems Engineering",
    year: "2026",
    statusLabel: "Synthetic Benchmark · Single-Threaded",
    img: "/projects/lob-cpp.webp",
    alt: "Bid and ask depth ladder beneath an MPMC ring queue arc representing the C++20 Limit Order Book",
    statValue: "2.25M+",
    statLabel: "inserts/sec (single-threaded)",
    statContext: "Non-concurrent synthetic benchmark · 750k+ mixed ops/sec",
    summary:
      "A modular C++20 matching engine built to keep order lookup and cancellation constant-time under heavy book churn, paired with an MPMC queue and visualizer.",
    problem:
      "Naive order books degrade to linear scans when cancelling or modifying orders deep inside a price level.",
    users:
      "Systems interviewers and engineers exploring predictable low-latency matching data structures.",
    challenge:
      "Keeping both price-level matching order and arbitrary order-ID cancellation fast without sacrificing code modularity.",
    contribution:
      "Designed the C++20 matching engine, O(1) average-case lookup/cancel indexing, benchmark harness, standalone MPMC BoundedQueue, and interactive visualizer.",
    outcome:
      "2.25M+ inserts/sec and 750k+ mixed operations/sec measured in single-threaded, non-concurrent benchmarks.",
    architecture: [
      "Price-time bid/ask levels maintain deterministic FIFO matching order.",
      "Hash-indexed order table enables O(1) average-case lookup and cancellation.",
      "Standalone MPMC BoundedQueue demonstrates producer-consumer buffering separately from the single-threaded core.",
      "Visualizer displays book depth and queue state transitions step by step.",
    ],
    tradeoffs: [
      "Single-threaded matching avoids lock contention on the hot path, trading away multi-core parallelism inside one book.",
      "Hash indexing accelerates cancellation at the cost of extra memory footprint per active order.",
    ],
    limitations: [
      "Benchmark is single-threaded and non-concurrent — not a measurement of networked exchange latency or kernel-bypass throughput.",
      "Next improvement: add lock-free SPSC ingress benchmarks, cache-line profiling, and a public repo link directly on the card.",
    ],
    tags: ["C++20", "O(1) Indexing", "MPMC Queue"],
    githubUrl: "https://github.com/srinathdoggala-tech",
    featured: true,
  },
  {
    id: "voxpilot-ai",
    title: "VoxPilot AI — Real-Time Agent Execution",
    shortTitle: "VoxPilot AI",
    category: "Backend & AI Systems",
    year: "2026",
    statusLabel: "Live Frontend · Simulated Fault Lab Below",
    img: "/projects/voxpilot.webp",
    alt: "Real-time audio waveform passing through a glass router core with failover branches for VoxPilot AI",
    statValue: "27",
    statLabel: "passing Pytest tests",
    statContext: "Covers MCP validation, auth, timeouts, replay & fallbacks",
    summary:
      "A real-time FastAPI WebSocket backend that stops AI tool calls from failing unpredictably by validating inputs, enforcing auth, and falling back when providers time out.",
    problem:
      "Live voice/agent sessions break easily when an upstream model stalls or a model attempts an unvalidated tool call.",
    users:
      "Developers testing and operating real-time tool-calling voice or agent workflows.",
    challenge:
      "Enforcing schema checks, permissions, and timeout fallbacks inside a live streaming loop without losing session visibility.",
    contribution:
      "Built the FastAPI WebSocket backend, MCP pipeline (model selection, schema validation, authorization, execution), PostgreSQL session replay, latency/cost telemetry, and 27 Pytest tests.",
    outcome:
      "27/27 automated Pytest tests pass; full session replay and latency/cost records let every run be inspected after the fact.",
    architecture: [
      "FastAPI WebSocket layer streams real-time session events to the React client.",
      "MCP execution gate validates schemas and checks authorization before any tool executes.",
      "Timeouts and circuit-breaker fallbacks isolate slow or failing upstream providers.",
      "PostgreSQL records session replay logs along with per-request latency and cost telemetry.",
    ],
    tradeoffs: [
      "Explicit schema/auth gates add minor per-call overhead in exchange for deterministic safety.",
      "Circuit breakers favor availability and graceful fallback over waiting indefinitely on a degraded provider.",
    ],
    limitations: [
      "Live Vercel frontend requires cloud API keys or a local Docker runner for full backend execution.",
      "Next improvement: publish recorded live latency histograms (p50/p95/p99) and a short recorded walkthrough video.",
    ],
    tags: ["FastAPI", "WebSockets", "MCP"],
    githubUrl: "https://github.com/srinathdoggala-tech/voxpilot",
    liveUrl: "https://voxpilot-two.vercel.app/",
    demoId: "demo1",
    featured: true,
  },
  {
    id: "clinical-knowledge-assistant",
    title: "Clinical Knowledge Assistant",
    shortTitle: "Clinical RAG Assistant",
    category: "Evaluated RAG",
    year: "2026",
    statusLabel: "Containerized Prototype · 30-Case Synthetic Eval",
    img: "/projects/clinical-rag.webp",
    alt: "Medical shield and ECG pulse line inside a pgvector retrieval constellation for Clinical Knowledge Assistant",
    statValue: "48+30",
    statLabel: "Pytest tests & eval cases",
    statContext: "48 automated tests + Playwright E2E + 30 synthetic evals",
    summary:
      "A multi-service RAG prototype designed for high-stakes clinical questions: grounded retrieval, request tracing, 30-second breakers, and a human-review gate when confidence drops.",
    problem:
      "Unchecked RAG answers can sound authoritative while citing weak sources or failing silently when vector/object storage slows down.",
    users:
      "Reviewers evaluating safe retrieval and escalation workflows over clinical documents.",
    challenge:
      "Connecting four containerized services while ensuring uncertain or unsafe answers escalate instead of hallucinating.",
    contribution:
      "Built the Docker Compose stack (FastAPI, PostgreSQL/pgvector, Redis, MinIO), OpenTelemetry correlation-ID tracing, 30s circuit breakers, REVIEW_REQUIRED safety gates, Playwright E2E suite, and 30-case synthetic eval harness.",
    outcome:
      "48 passing Pytest tests, Playwright E2E coverage, and a repeatable 30-case synthetic evaluation suite checking relevance, citation grounding, and unsafe outputs.",
    architecture: [
      "Documents live in MinIO; embeddings are indexed and queried via PostgreSQL/pgvector.",
      "Redis caches hot lookups while OpenTelemetry propagates correlation IDs across requests.",
      "30-second circuit breakers guard downstream dependencies from cascading stalls.",
      "Low-confidence or sensitive queries route to a REVIEW_REQUIRED gate rather than auto-answering.",
    ],
    tradeoffs: [
      "Routing questionable answers to REVIEW_REQUIRED reduces automation rate but prioritizes safety and grounding.",
      "Running MinIO + pgvector + Redis adds operational complexity compared to a single-file demo, mirroring real deployment boundaries.",
    ],
    limitations: [
      "Prototype validated on a 30-case synthetic dataset — not clinically certified and not deployed for patient use.",
      "Next improvement: expand evaluation to expert-reviewed clinical benchmarks and attach real CI test reports.",
    ],
    tags: ["pgvector", "OpenTelemetry", "Safety Gates"],
    githubUrl: "https://github.com/srinathdoggala-tech",
    demoId: "demo3",
    featured: true,
  },
  {
    id: "founderreach-ai",
    title: "FounderReach AI",
    shortTitle: "FounderReach AI",
    category: "Full-Stack SaaS Backend",
    year: "2026",
    statusLabel: "Local Full-Stack App · 225/225 Tests",
    img: "/projects/founderreach.webp",
    alt: "Stacked Alembic migration layers dispatching outreach arcs from an idempotent central hub",
    statValue: "225",
    statLabel: "passing Pytest tests",
    statContext: "225/225 unit & API tests across auth, writes & migrations",
    summary:
      "An outreach automation SaaS built around safe backend fundamentals: typed contracts, hashed session tokens, indexed migrations, and duplicate-safe writes.",
    problem:
      "Outreach tools lose user trust immediately when network retries trigger duplicate messages or broken schema changes silently corrupt state.",
    users:
      "Founders and operators automating structured outreach sequences.",
    challenge:
      "Hardening write paths and fixing a real CapabilityCatalog defect while keeping React 18 and FastAPI strictly in sync.",
    contribution:
      "Built the React 18/TypeScript frontend and FastAPI backend with Pydantic contracts, SHA-256 hashed session tokens, foreign-key indexing across 5 Alembic migrations, idempotency_key guards, and 225 Pytest tests.",
    outcome:
      "Duplicate actions blocked on retried requests, CapabilityCatalog defect resolved, and verified by 225/225 passing Pytest tests.",
    architecture: [
      "React 18 / TypeScript client communicates exclusively through Pydantic-validated API contracts.",
      "Auth layer stores SHA-256 hashed session tokens rather than raw tokens.",
      "idempotency_key guards reject duplicate execution on retried write requests.",
      "SQLAlchemy + 5 Alembic migrations maintain foreign-key indexes on SQLite.",
    ],
    tradeoffs: [
      "SQLite simplified rapid local iteration and test isolation; production multi-user concurrency would migrate to PostgreSQL.",
      "Strict idempotency checks add key-management complexity in exchange for duplicate-safe writes.",
    ],
    limitations: [
      "Currently uses SQLite locally rather than a hosted multi-tenant PostgreSQL deployment.",
      "Next improvement: add live product screenshots, migrate to PostgreSQL, and publish the direct repository link.",
    ],
    tags: ["React 18", "FastAPI", "Idempotency"],
    githubUrl: "https://github.com/srinathdoggala-tech",
    featured: true,
  },
];

export const ARCHIVE_PROJECTS: CaseStudy[] = [
  {
    id: "dont-be-michael-oss",
    title: "Don't Be Michael (Open Source)",
    shortTitle: "Don't Be Michael (OSS)",
    category: "Open Source",
    year: "2026",
    statusLabel: "Pending PRs · Not Yet Merged",
    img: "/projects/oss-security.webp",
    alt: "Sandbox boundary walls blocking adversarial vectors around a protected folder",
    statValue: "2 PRs",
    statLabel: "pending review",
    statContext: "PR #522 (Open) · PR #528 (Draft) — not merged",
    summary:
      "Security validation and adversarial evaluation pull requests: hardened server-side path-boundary checks (PR #522) and simulated duplicate-action/adversarial suites (PR #528).",
    problem:
      "Agentic tools touching local files or actions can escape intended directories or repeat unsafe calls on adversarial prompts.",
    users: "Open-source maintainers and developers running file-aware agents.",
    challenge: "Reproducing path-traversal and duplicate-action edge cases reliably inside automated checks.",
    contribution: "Authored PR #522 (Open) for path-boundary validation and PR #528 (Draft) for simulated adversarial eval suites.",
    outcome: "Two pending pull requests submitted for maintainer review (not yet merged).",
    architecture: [
      "Server-side path canonicalization rejects relative traversal and absolute paths outside the sandbox root.",
      "Simulated evaluation harnesses test duplicate-action prevention and hostile input shapes.",
    ],
    tradeoffs: ["Strict allow-list resolution blocks edge-case symlinks to avoid bypass risks."],
    limitations: ["Both PRs are still pending review (not merged)."],
    tags: ["TypeScript", "Security", "Pending PRs"],
    githubUrl: "https://github.com/srinathdoggala-tech",
    demoId: "demo2",
    featured: false,
  },
  {
    id: "review-gpt",
    title: "ReviewGPT — Code Review Platform",
    shortTitle: "ReviewGPT",
    category: "Earlier Build",
    year: "2026",
    statusLabel: "Live App · Vercel",
    img: "/projects/reviewgpt.webp",
    alt: "Dark-glass terminal slab scanned by a crimson beam across an AST syntax tree",
    statValue: "5",
    statLabel: "audit vectors",
    statContext: "Bugs, Security, Performance, Complexity, Quality",
    summary:
      "Scans public GitHub repositories using Python AST static checks (SQLi, XSS, secrets, complexity) paired with Gemini 2.5 Flash remediation hints.",
    problem: "Small teams push avoidable security flaws and overly complex functions without automated pre-review checks.",
    users: "Developers checking public GitHub repositories quickly.",
    challenge: "Combining deterministic static rules with LLM explanations within serverless timeouts.",
    contribution: "Built the React/Vite UI and FastAPI serverless analyzer deployed on Vercel.",
    outcome: "Live repository scanner covering 5 code health vectors.",
    architecture: [
      "GitHub REST API fetches repository tree and branch source files.",
      "Python AST analyzer flags complexity hotspots and common vulnerability patterns.",
      "Gemini 2.5 Flash drafts contextual refactoring suggestions.",
    ],
    tradeoffs: ["Serverless execution caps deep scans on very large repositories."],
    limitations: ["Public repositories only; heuristic AST checks can miss multi-file dataflow bugs."],
    tags: ["FastAPI", "Python AST", "Gemini 2.5"],
    githubUrl: "https://github.com/srinathdoggala-tech/AI-Code-Review-Platform",
    liveUrl: "https://ai-code-review-platform-tbdp.vercel.app",
    featured: false,
  },
  {
    id: "research-gpt",
    title: "ResearchGPT — Multi-Agent Research",
    shortTitle: "ResearchGPT",
    category: "Earlier Build",
    year: "2025",
    statusLabel: "Source on GitHub · Earlier Build",
    img: "/projects/researchgpt.webp",
    alt: "Four orbiting glass prism agents connected to a central knowledge sphere",
    statValue: "4",
    statLabel: "agent roles",
    statContext: "Planner, Researcher, Verifier, Writer",
    summary:
      "Multi-agent research assistant using FastAPI, React, PostgreSQL, and LangChain to retrieve web sources via Tavily, verify claims, and export cited briefs.",
    problem: "Single-prompt LLM summaries hallucinate citations and rely on stale training data.",
    users: "Students and researchers compiling quick cited topic briefs.",
    challenge: "Preventing hallucinated claims from propagating across multi-step agent calls.",
    contribution: "Built the 4-stage pipeline, JSON schema checks, and PostgreSQL audit log.",
    outcome: "Produces source-linked Markdown/PDF research summaries.",
    architecture: [
      "Planner breaks a prompt into targeted sub-queries.",
      "Researcher fetches web content via Tavily concurrently.",
      "Verifier checks claims against source text before Writer formats citations.",
    ],
    tradeoffs: ["Multi-step verification increases latency and token cost relative to a single LLM call."],
    limitations: ["Earlier 2025 build — superseded in engineering rigor by Clinical Knowledge Assistant."],
    tags: ["LangChain", "FastAPI", "PostgreSQL"],
    githubUrl: "https://github.com/srinathdoggala/ResearchGPT",
    featured: false,
  },
  {
    id: "talentlens-ai",
    title: "TalentLens AI — Resume & ATS Tool",
    shortTitle: "TalentLens AI",
    category: "Earlier Build",
    year: "2025",
    statusLabel: "Source on GitHub · Earlier Build",
    img: "/projects/talentlens.webp",
    alt: "Layered dark-glass resume sheets illuminated by a crimson vector scanning lens",
    statValue: "500+",
    statLabel: "resumes tested",
    statContext: "Local batch parsing stress tests (PDF/DOCX)",
    summary:
      "Next.js and FastAPI platform parsing PDF/DOCX resumes against job descriptions using vector matching and structured gap feedback.",
    problem: "Candidates get opaque rejections without concrete feedback on resume structure or missing JD criteria.",
    users: "Job seekers reviewing resume-to-JD alignment.",
    challenge: "Normalizing inconsistent multi-column PDF layouts into structured text.",
    contribution: "Built the parsing pipeline, vector match scoring, and Next.js dashboard.",
    outcome: "Stress-tested across 500+ varied resume layouts in batch parsing runs.",
    architecture: [
      "Async PDF/DOCX extractor segments sections into structured chunks.",
      "Embedding match compares resume content against job description requirements.",
      "Schema-validated LLM feedback generates concrete edits and interview prompts.",
    ],
    tradeoffs: ["LLM calibration improves score stability but remains sensitive to non-standard formatting."],
    limitations: ["500+ figure reflects batch parsing tests, not live external traffic."],
    tags: ["Next.js", "Vector Search", "Redis"],
    githubUrl: "https://github.com/srinathdoggala/TalentLens-AI",
    featured: false,
  },
  {
    id: "fruit-veg-recognition",
    title: "Produce AI — Vision Classifier",
    shortTitle: "Produce AI",
    category: "Earlier Build",
    year: "2025",
    statusLabel: "Source on GitHub · Earlier Build",
    img: "/projects/produce-ai.webp",
    alt: "Stacked neural feature-map layers framed by computer-vision brackets",
    statValue: "<200ms",
    statLabel: "inference time",
    statContext: "Measured on local web endpoint · 30 classes",
    summary:
      "MobileNetV2 transfer-learning image classifier across 30 produce classes integrated with Django REST and CalorieNinjas nutrition lookups.",
    problem: "Heavy vision models are slow on standard CPU web endpoints.",
    users: "Learners exploring lightweight image classification paired with external REST APIs.",
    challenge: "Keeping model inference responsive across varied lighting and angles.",
    contribution: "Trained MobileNetV2 with data augmentation and wired Django REST + CalorieNinjas + React UI.",
    outcome: "Sub-200ms endpoint inference across 30 produce categories.",
    architecture: [
      "MobileNetV2 transfer-learning model handles classification.",
      "Django REST serves inference and queries CalorieNinjas for nutrition facts.",
    ],
    tradeoffs: ["MobileNetV2 prioritizes speed and small footprint over peak accuracy on cluttered backgrounds."],
    limitations: ["Earlier 2025 academic project; single-item photos perform best."],
    tags: ["TensorFlow", "MobileNetV2", "Django"],
    githubUrl: "https://github.com/srinathdoggala/Fruit-Veg-AI-Classifier",
    featured: false,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "chandigarh-university",
    institution: "Chandigarh University",
    degree: "B.E. Computer Science Engineering – AI & ML (Expected May 2027)",
    period: "2023 – 2027",
    location: "Punjab, India",
    score: "7.3 CGPA",
  },
  {
    id: "sr-junior-college",
    institution: "SR Junior College",
    degree: "Intermediate (MPC)",
    period: "2021 – 2023",
    location: "Hanmakonda, India",
    score: "97.5%",
  },
];

export const COURSEWORK_CREDENTIALS: CourseworkCredential[] = [
  {
    id: "google-cloud-ai",
    title: "Innovating with Google Cloud AI",
    issuer: "Google Cloud",
    summary: "Listed coursework covering Vertex AI, Google Cloud ML, and generative AI concepts.",
    img: "/certificates/google-cloud-ai.webp",
  },
  {
    id: "ibm-gen-ai",
    title: "Generative AI: Introduction and Applications",
    issuer: "IBM",
    summary: "Listed coursework covering foundation models and prompting patterns.",
    img: "/certificates/ibm-genai.webp",
  },
  {
    id: "duke-ml",
    title: "Introduction to Machine Learning",
    issuer: "Duke University",
    summary: "Listed coursework covering supervised learning and neural networks.",
    img: "/certificates/duke-ml.webp",
  },
  {
    id: "ucb-sql",
    title: "The Structured Query Language (SQL)",
    issuer: "University of Colorado Boulder",
    summary: "Listed coursework covering joins, subqueries, and relational schema design.",
    img: "/certificates/ucb-sql.webp",
  },
];
