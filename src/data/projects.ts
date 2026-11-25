import type { Project } from "@/types";

/** A curated subset of the broader project history. */
export const projects: Project[] = [
  {
    id: "catepilla",
    name: "Catepilla Child Development Center",
    tagline: "Clinical operations & therapy platform",
    role: "Backend · Product · Cloud",
    description:
      "A healthcare platform connecting doctors, therapists, admins, parents, and children through one coordinated care workflow.",
    highlights: [
      "Built Golang authentication and role-based access for a multi-role clinical environment",
      "Delivered onboarding, assessments, therapy programs, appointments, sessions, progress tracking, and monthly reporting workflows",
      "Connected the React/TypeScript product to PostgreSQL-backed services and AWS infrastructure managed with Terraform and Docker",
    ],
    stack: ["Golang", "JWT / RBAC", "PostgreSQL", "React", "TypeScript", "AWS", "Terraform", "Docker", "CI/CD"],
    featured: true,
  },
  {
    id: "clenz-mobile",
    name: "Clenz Mobile",
    tagline: "AI-powered skincare mobile platform",
    role: "Systems · Applied AI · Cloud",
    description:
      "A mobile skincare product backed by services for routines, product discovery, community features, and real-time AI-assisted analysis.",
    highlights: [
      "Designed Go services for auth, product, routine, community, and ML-inference workflows",
      "Connected REST, gRPC, and SSE flows with PostgreSQL, MongoDB, Redis, and Solr",
      "Integrated scikit-learn, OpenCV, and OCR, then containerized and deployed the system on AWS with Terraform, GitHub Actions, and Prometheus",
    ],
    stack: ["Golang", "Gin", "REST / gRPC / SSE", "PostgreSQL", "MongoDB", "Redis", "Solr", "scikit-learn", "OpenCV", "AWS"],
    featured: true,
  },
  {
    id: "origine",
    name: "Origine Questionnaire",
    tagline: "Predictive health-tech platform",
    role: "Python · ML integration · Delivery",
    description:
      "A health questionnaire that turns submitted responses into real-time model inference and personalized product guidance.",
    highlights: [
      "Built the API and inference path with FastAPI, scikit-learn, and pandas",
      "Connected a TypeScript/Vite interface to PostgreSQL-backed workflows",
      "Deployed with Docker Compose, AWS EC2, S3, CloudFront, SES, and GitHub Actions",
    ],
    stack: ["Python", "FastAPI", "scikit-learn", "pandas", "TypeScript", "Vite", "PostgreSQL", "AWS", "Docker Compose"],
    link: "https://ai.originesecret.com",
    featured: true,
  },
  {
    id: "formtheta",
    name: "Formtheta",
    tagline: "SaaS survey & form builder",
    role: "Full stack · Multi-database design",
    description:
      "A form-building and analytics product demonstrating end-to-end ownership across APIs, product UI, persistence, and delivery.",
    highlights: [
      "Built Golang REST APIs and React/Redux-Saga product workflows",
      "Used PostgreSQL, MongoDB, and Redis for complementary data needs",
      "Containerized and delivered the platform on AWS through automated CI/CD",
    ],
    stack: ["Golang", "REST", "React", "Redux-Saga", "PostgreSQL", "MongoDB", "Redis", "AWS", "Docker", "CI/CD"],
    link: "https://formtheta.com",
  },
  {
    id: "ruleshift",
    name: "RuleShift",
    tagline: "Research prototype for LLM rule reliability",
    role: "Research · Evaluation · Observability",
    description:
      "Does a model keep following a rule when names, numbers, irrelevant details or policy boundaries change? RuleShift turns that question into controlled, inspectable experiments.",
    highlights: [
      "Authored original math and refund-policy templates with deterministic answer checks and paired baseline/variant analysis",
      "Retained prompts, responses, settings and failure records, with local reports and a self-hosted Grafana dashboard",
      "Inspired by GSM-Symbolic; a diagnostic research prototype with three task templates, with broader validation still ahead",
    ],
    stack: ["Python", "LLM evaluation", "SQLite", "PostgreSQL", "Grafana", "Docker"],
    references: [{ title: "Research inspiration: GSM-Symbolic", url: "https://arxiv.org/abs/2410.05229" }],
  },
  {
    id: "ai-auditor",
    name: "AI Auditor",
    tagline: "Hackathon project for explaining file changes",
    role: "Hackathon · Python · Monitoring",
    description:
      "A directory watcher that records file creations and modifications, explains edits in plain English and flags changes that violate configured policies.",
    highlights: [
      "Built as a hackathon project to make unexpected file edits easier to investigate",
      "Combined Python audit records with a self-hosted Grafana, Loki and Alloy activity dashboard and alert rules",
      "Policy flags describe path, time and content violations; the prototype does not identify the person or program responsible",
    ],
    stack: ["Python", "File monitoring", "Grafana", "Loki", "Alloy", "Docker"],
  },
  {
    id: "deepfake-detect",
    name: "Deepfake Detect / PulseGuard",
    tagline: "Research prototype for physiological video authentication",
    role: "Research · Computer vision · Signal processing",
    description:
      "Explores whether subtle pulse signals in facial video can support deepfake detection while accounting for unreliable lighting, skin-tone variation and capture quality.",
    highlights: [
      "Implemented POS/CHROM pulse extraction, illumination correction and quality-aware signal analysis in Python",
      "Explored cross-region coherence and multimodal fusion, with abstention when physiological evidence is weak",
      "Motivated by the IEEE Access rPPG survey; cross-dataset detection performance and demographic fairness remain research validation goals",
    ],
    stack: ["Python", "NumPy", "SciPy", "OpenCV", "rPPG", "Signal quality"],
    references: [{ title: "Research inspiration: IEEE Access rPPG deepfake survey", url: "https://doi.org/10.1109/ACCESS.2025.3624284" }],
  },
  {
    id: "tech-distiller",
    name: "Tech Distiller",
    tagline: "Agent-driven technical explainer production",
    role: "Agentic development · Content workflows",
    description:
      "A production workspace that turns a topic into researched scripts, storyboards, original visuals, animation, subtitles and locally reviewed video exports.",
    highlights: [
      "Defined specialist agent roles, bounded handoffs, episode manifests and reusable production skills",
      "Connected research and narrative work to animation, rendering and local QA, including portrait video delivery",
      "Integrated a separate local voice module through a compact handoff; channel publishing remains a separate step",
    ],
    stack: ["Python", "Agent workflows", "Animation", "FFmpeg", "SRT / VTT", "Local voice"],
  },
  {
    id: "local-voice-studio",
    name: "Local Voice Studio",
    tagline: "Local speech and timed video narration",
    role: "Python · Audio processing · Service APIs",
    description:
      "A speech-to-video pipeline that accepts narration or subtitles, fits speech to timing windows and returns finished video with verifiable output receipts.",
    highlights: [
      "Built Python and CLI interfaces plus HTTP uploads, job status and download endpoints",
      "Supported local Kokoro and compatible speech providers, with optional reference-voice support in an isolated runtime",
      "Used FFmpeg audio finishing and output hashes; timing overflow requests retiming instead of truncating words",
    ],
    stack: ["Python", "Kokoro", "FFmpeg", "HTTP API", "SRT / VTT", "Audio processing"],
  },
  {
    id: "mypageaudit",
    name: "MyPageAudit",
    tagline: "Evidence-based website SEO audits",
    role: "Go backend · Product · Infrastructure",
    description:
      "An SEO auditing platform that helps website owners inspect technical issues, review check evidence and compare later audits to see what changed.",
    highlights: [
      "Built Go/Gin APIs and a React interface around bounded crawling, metadata, headings, images, links and schema checks",
      "Added saved audit history, technical comparisons, PDF reports and requested email delivery with MongoDB and Redis",
      "Separated audit checks, safe public-web fetching, logging, mail and infrastructure into focused repositories; current offer is a Free beta",
    ],
    stack: ["Golang", "Gin", "React", "MongoDB", "Redis", "Docker", "SEO auditing"],
  },
  {
    id: "findnuse",
    name: "Findnuse",
    tagline: "Product discovery and maker submissions",
    role: "Full stack · Discovery · Payments",
    description:
      "A product discovery directory where visitors browse tools and makers submit product profiles through an account-based publication workflow.",
    highlights: [
      "Built Next.js product discovery, category filters, pagination, product profiles and maker submission flows",
      "Connected Supabase accounts, data, media and moderation with Dodo checkout and payment-confirmation workflows",
      "Added editorial media, SEO metadata and Featured placement flows with accessible feedback and reduced-motion support",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Dodo Payments", "Vercel"],
    link: "https://findnuse.com",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const additionalProjects = projects.filter((project) => !project.featured);

export const projectPortfolio = {
  totalProjects: 17,
  showcased: projects.length,
} as const;
