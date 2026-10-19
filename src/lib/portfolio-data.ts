/**
 * ข้อมูลทั้งหมดของ portfolio เก็บไว้ที่เดียวเพื่อให้แก้ไขง่าย
 * โดยไม่ต้องแตะโค้ด UI ของแต่ละ section
 */

export const profile = {
  name: "Backend & Cloud Developer",
  headline: ["Building scalable", "backends & cloud"],
  role: "Backend Developer — REST APIs, NestJS, TypeScript, PostgreSQL",
  summary:
    "Freelance backend developer focused on REST APIs and maintainable backend systems with NestJS, TypeScript, and PostgreSQL.",
  location: "Bangkok, Thailand",
  email: "honasas1101@gmail.com",
  phone: "091-824-1788",
  github: "https://github.com/wave03F",
  githubLabel: "github.com/wave03F",
} as const

export type Stat = { value: string; label: string }

export const stats: Stat[] = [
  { value: "130+", label: "REST APIs designed" },
  { value: "380+", label: "Automated tests written" },
  { value: "9", label: "Projects built" },
  { value: "5", label: "Certifications" },
]

export const about = {
  heading:
    "A Computer Engineer with a passion for cloud & backend systems",
  body: "Computer Engineering graduate with hands-on experience in backend development and AWS technical support. Experienced in developing REST APIs, working with databases, cloud technologies, and supporting AWS training environments. Strong analytical, problem-solving, and teamwork skills with a passion for cloud computing, AI, and business technology.",
  education: {
    school: "Udon Thani Rajabhat University",
    degree:
      "Bachelor of Engineering (Computer Engineering and Communication)",
    period: "2022 – 2026",
  },
  certifications: [
    "NVIDIA DLI – Introduction to Deploying RAG Pipelines for Production at Scale (Helm, NVIDIA NIM), 2026",
    "AWS Academy Graduate – AWS Academy Cloud Foundations",
    "(In Progress) AWS Certified Cloud Practitioner (CLF-C02)",
    "Mitsubishi Electric – Basic PLC (GX Works2), May 2025",
    "Woxa Academy – Co-Operative Internship Certificate, Mar 2026",
  ],
} as const

export type SkillGroup = { category: string; items: string[] }

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend",
    items: [
      "TypeScript",
      "Node.js",
      "NestJS",
      "Python",
      "FastAPI",
      "PHP",
      "Laravel",
      "Blade",
      "Filament",
      "RESTful API",
      "JWT / Passport",
      "Swagger / OpenAPI",
      "Unit & Integration Testing",
    ],
  },
  {
    category: "Frontend",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "React Query",
    ],
  },
  {
    category: "Database",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "MongoDB",
      "Prisma",
      "TypeORM",
      "pgAdmin",
      "DBeaver",
    ],
  },
  {
    category: "Cloud & Infrastructure",
    items: [
      "AWS EC2",
      "VPC",
      "S3",
      "RDS / Aurora",
      "EFS",
      "IAM",
      "CloudWatch",
      "ALB",
      "Auto Scaling",
      "CloudFormation",
      "Docker / Compose",
      "Nginx",
      "Redis",
      "MinIO",
    ],
  },
  {
    category: "DevOps / Tools",
    items: [
      "Git / GitHub",
      "Branching / PR",
      "Conflict Resolution",
      "GitHub Actions",
      "CI/CD",
      "Jest / Supertest / Pytest",
      "Postman",
      "VS Code",
      "Windsurf",
      "Cursor",
      "Kiro AI",
    ],
  },
  {
    category: "Other",
    items: [
      "Linux",
      "Windows",
      "TCP/IP",
      "DNS",
      "HTTP",
      "SSH",
      "WebSocket / Socket.IO",
      "OpenAI API",
      "AWS CLI",
    ],
  },
]

export const softSkills: string[] = [
  "Analytical Thinking",
  "Problem Solving",
  "Technical Troubleshooting",
  "Team Collaboration",
  "Communication",
  "Adaptability",
  "Documentation",
  "Time Management",
  "Customer / End-user Support",
  "Fast Learner",
]

export type Experience = {
  title: string
  company: string
  period: string
  bullets: string[]
}

export const experiences: Experience[] = [
  {
    title: "Teaching Assistant (IT) / Technical Support",
    company: "COM7 Public Company Limited",
    period: "Jul 2026 – Present",
    bullets: [
      "Provide technical support for AWS Academy training environments, assisting students and instructors with cloud labs and troubleshooting.",
      "Support AWS services including EC2, VPC, S3, IAM, RDS/Aurora, EFS, ALB, Auto Scaling, CloudFormation, CloudWatch, and Systems Manager.",
      "Assist with AWS Management Console, AWS CLI, Linux environments, networking configuration, and cloud infrastructure troubleshooting.",
      "Troubleshoot Windows/Linux, hardware, software, networking, and system configuration issues.",
      "Support VPC networking including Subnets, Route Tables, Security Groups, Internet Gateway, and NAT Gateway.",
      "Assist with AWS infrastructure and Infrastructure as Code using CloudFormation (YAML).",
      "Create technical documentation and troubleshooting/setup guides for internal use.",
      "Support internal IT/software initiatives including requirement gathering, system planning, software testing, and issue verification.",
    ],
  },
  {
    title: "Additional Assignment — Studio7 iPhone 18 Launch Event",
    company: "COM7 Public Company Limited",
    period: "Sep 18, 2026",
    bullets: [
      "Trained on Sales Order registration and customer transaction workflows including Full Payment, Partial Payment, and Walk-in.",
      "Supported customer queue management and flow, directing customers to appropriate service points.",
      "Handled customer registration / reception and guided customers throughout the launch event.",
      "Assisted with 7Club Plus membership registration via LINE.",
      "Supported front-line operations during the iPhone 18 launch event.",
    ],
  },
  {
    title: "Backend Developer Intern",
    company: "Woxa Corporation Limited",
    period: "Nov 2025 – Mar 2026",
    bullets: [
      "Developed scalable backend services using NestJS within a Microservices architecture.",
      "Designed and implemented REST APIs using PostgreSQL, TypeORM, Redis, and JWT Authentication.",
      "Integrated Google OAuth 2.0 and OpenAI API into production systems.",
      "Implemented WebSocket communication using Socket.IO.",
      "Managed media processing with AWS S3 and FFmpeg.",
      "Collaborated using GitLab CI/CD, Docker, Scrum, and Agile methodologies.",
    ],
  },
  {
    title: "Laravel Developer Intern",
    company: "Faculty of Technology and Engineering",
    period: "Mar 2025 – Jun 2025",
    bullets: [
      "Built a high-school student admission system with Laravel (Blade, Eloquent ORM).",
      "Designed the database from a data dictionary and authored Laravel migrations for students, guardians, applications, documents, programs, and exam scores, with foreign-key relationships.",
      "Developed controllers, models, and Blade templates for the application form, document upload, and data views.",
      "Built document upload with validation and a payment tracking/verification dashboard.",
      "Implemented authentication for applicants and staff.",
      "Managed version control with Git/GitHub, fixed bugs from testing and user feedback, and joined requirement analysis and UI/UX refinement with mentors.",
    ],
  },
  {
    title: "Waiter (Part-time)",
    company: "How's Udonthani",
    period: "May 2026 – Jun 2026",
    bullets: [
      "Served customers and provided attentive table service, ensuring a positive dining experience.",
      "Set up and arranged the dining area, maintained cleanliness, replaced table linens, and recharged decorative lanterns.",
      "Engaged and entertained guests to create a welcoming atmosphere, demonstrating strong interpersonal and communication skills.",
    ],
  },
  {
    title: "Bartender (Part-time)",
    company: "Jong Jaroen Udon",
    period: "Apr 2024 – May 2024",
    bullets: [
      "Prepared a range of drinks to order — cocktails, beer, whisky, and other menu items.",
      "Welcomed and served customers, answered menu questions, and recommended drinks to suit their preferences.",
      "Kept the bar and work area clean, washing glassware, tools, and surfaces throughout service.",
      "Managed stock of spirits, drinks, and ingredients to keep the bar ready for service.",
      "Followed hygiene standards and alcohol-service regulations, and handled cash payments and receipts accurately.",
      "Created a lively atmosphere through mixing skills and attentive service, delivering a positive experience that encouraged repeat customers.",
    ],
  },
]

export type Project = {
  name: string
  tagline: string
  bullets: string[]
  tags: string[]
  demo?: string
  source?: string
}

export const projects: Project[] = [
  {
    name: "DevFlow",
    tagline:
      "Personal project exploring backend architecture and service separation: an Nx monorepo of 6 NestJS microservices behind one API Gateway, communicating over Kafka with a database per service — built to practice clean module boundaries and event-driven design.",
    bullets: [
      "Architected an Nx monorepo of 9 projects — 6 microservices (gateway, auth, project, pipeline, ai, notification) + 3 shared libraries (@devflow/common, kafka, database).",
      "Built an event-driven backbone with Kafka using an envelope pattern and database-per-service, wiring producers and consumers across 6+ topics.",
      "Delivered end-to-end flows: Git webhook → gateway → pr.opened → AI auto code review; pipeline build.started/finished → AI anomaly detection + notification alerts.",
      "Integrated OpenAI for code review and summarization, and Nodemailer for email — both with graceful fallback so dev/CI runs with no API keys or SMTP.",
    ],
    tags: [
      "NestJS",
      "TypeScript",
      "Nx",
      "Kafka",
      "TypeORM",
      "PostgreSQL",
      "OpenAI",
      "Docker",
    ],
  },
  {
    name: "ORBIT Delivery",
    tagline:
      "Personal project: a shipment-tracking platform for three roles (Customer / Courier / Admin) plus a public tracking page. I focused on the NestJS REST API — a modular monolith with Prisma over PostgreSQL, real-time location updates via Socket.IO, and JWT auth with refresh-token rotation.",
    bullets: [
      "Built a NestJS 10 modular monolith of 20 modules (auth, shipments, events, assignments, locations, realtime, notifications, audit, admin, analytics, QR, public tracking, AI, and more) with Prisma over PostgreSQL.",
      "Implemented live tracking with Socket.IO: couriers stream geolocation → persisted → room-based broadcast with a post-commit dispatcher, so customers see shipments move on a Leaflet map.",
      "Modeled a shipment lifecycle state machine (CREATED → … → DELIVERED/RETURNED) with optimistic locking (version) and transactional, audited state transitions.",
      "Secured auth with JWT (access in-memory, refresh in HTTP-only cookie), token rotation + reuse detection via a self-referencing token chain, login-failure limiting, and ordered global guards (auth → roles → rate-limit).",
    ],
    tags: [
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Socket.IO",
      "Next.js 16",
      "React 19",
      "Three.js",
      "Ollama",
    ],
    demo: "https://orbit-tan-two.vercel.app/",
    source: "#",
  },
  {
    name: "Condo Finder",
    tagline:
      "Personal project: a condo/real-estate search platform with a deliberately deterministic design (no AI/LLM). I built the NestJS + Prisma backend and the database design, including spatial search on PostgreSQL + PostGIS (radius and nearest-transit queries) and a transparent, auditable value score.",
    bullets: [
      "Built a NestJS 10 + Prisma backend (49 REST endpoints under /api) with a Next.js 14 frontend proxied same-origin via rewrites (no browser CORS).",
      "Implemented spatial search on PostgreSQL 16 + PostGIS using raw parameterized SQL: radius search (ST_DWithin) and nearest-transit distance (geography 4326).",
      "Secured auth with Argon2 hashing, JWT access/refresh with per-family rotation + reuse detection (revokes the whole family), account lockout, and Google OAuth with account linking.",
      "Modeled a listing moderation state machine (DRAFT → PENDING_REVIEW → APPROVED/REJECTED → ARCHIVED) with RBAC (USER/AGENT/ADMIN) and operational logging.",
    ],
    tags: [
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "PostGIS",
      "Next.js 14",
      "Socket.IO",
      "AWS S3 / R2",
      "Docker",
    ],
    demo: "https://condofinder.vercel.app/",
    source: "#",
  },
  {
    name: "HR Management System",
    tagline:
      "Full-stack internal HR platform covering authentication to deployment, designed for a mid-to-large organization (baseline: 10,000 employees, 100 concurrent users).",
    bullets: [
      "Built 12 modules: Auth, RBAC, Employees, Leave, Attendance, Adjustments, Files, Dashboard, Reports, Notifications, Audit, and Health.",
      "Designed a 22+ table normalized PostgreSQL schema with Prisma, including hierarchical departments, leave balances, and attendance periods.",
      "Implemented RBAC with Data Scope (SELF/TEAM/DEPARTMENT/ORGANIZATION) enforced on every endpoint.",
      "Secured auth with JWT refresh-token rotation and token-family revocation on reuse.",
    ],
    tags: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "JWT / Passport",
      "Swagger",
      "Helmet",
      "Docker",
    ],
  },
  {
    name: "KiraDesk AI",
    tagline:
      "AI-powered IT support & knowledge management platform combining a conversational assistant, RAG knowledge base, automated ticketing, realtime updates, and analytics.",
    bullets: [
      "Built a context-aware AI chat assistant using retrieval-augmented generation (RAG) over an internal knowledge base, returning answers with cited sources.",
      "Implemented vector-indexed semantic search with PostgreSQL + pgvector for accurate, sourced answers.",
      "Developed AI-assisted ticket creation and auto-classification (category, priority, summary, suggestion) with ticket history and audit logging.",
      "Engineered load-balanced auto-assignment that routes tickets to the least-busy agent, plus one-click escalation from an AI chat conversation into a fully-formed ticket.",
    ],
    tags: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "pgvector",
      "Prisma",
      "Redis",
      "MinIO",
      "Socket.IO",
      "React Query",
      "RAG",
      "Docker",
    ],
  },
  {
    name: "Sales CRM Platform",
    tagline:
      "End-to-end full-stack Sales CRM covering the full sales cycle: customers, contacts, leads, deals, pipelines, quotations, and reporting.",
    bullets: [
      "Built 60+ RESTful endpoints across 20+ NestJS modules, documented with Swagger/OpenAPI.",
      "Designed a PostgreSQL schema of 24 TypeORM entities (customers, leads, deals, quotations, and more).",
      "Implemented RBAC with 4 roles (Admin, Sales Manager, Sales, Viewer) and 35 permissions enforced via guards.",
      "Developed core domain logic: lead scoring engine, deal pipeline with stage history, quotation workflow (draft → sent → accepted/rejected), and event-driven notifications.",
    ],
    tags: [
      "NestJS",
      "TypeScript",
      "Next.js 15",
      "PostgreSQL",
      "TypeORM",
      "Redis",
      "MinIO",
      "Docker",
    ],
  },
  {
    name: "Skillr Learning Platform",
    tagline:
      "NestJS monorepo e-learning platform split into three independently deployed microservices: Auth, Course, and Reward.",
    bullets: [
      "Architected a NestJS monorepo (pnpm) with 3 microservices — Auth (3001), Course (3002), Reward (3003) — each with its own database, Dockerfile, and migrations.",
      "Designed 4 shared libraries (@auth, @common, @config, @shared) for JWT guards, decorators, enums, config, and typed interfaces (PaginatedResult, ApiResponse).",
      "Built the Course service as the core domain: courses, chapters, lessons, articles, quizzes, media, progress tracking, notifications, and a streak system, with separate admin vs. student controllers.",
      "Implemented JWT + Google OAuth (Passport) with Argon2/bcrypt hashing, Redis caching, WebSocket (Socket.IO), scheduled jobs, and rate limiting.",
    ],
    tags: [
      "NestJS",
      "TypeScript",
      "TypeORM",
      "PostgreSQL",
      "Redis",
      "AWS S3",
      "OpenAI",
      "Docker",
    ],
  },
  {
    name: "Landed Cost Engine",
    tagline:
      "Full-stack platform for calculating import landed costs from China to the US, supporting a 7-layer tariff stack plus FTA and de minimis rules, with OAuth login and a fully responsive UI.",
    bullets: [
      "Built a FastAPI backend with 24 REST endpoints and async SQLAlchemy 2.0 over PostgreSQL 16.",
      "Engineered a tariff rule engine covering MFN, Section 301/232, IEEPA, AD/CVD, MPF, and HMF, with stacking, mutual exclusion, temporal (effective-date) rules, and USMCA/de-minimis exemptions.",
      "Seeded a domain dataset of 221 tariff rules and 82 HTS codes across 8 chapters and 9 MFN countries.",
      "Implemented OAuth (Google + GitHub) with JWT access/refresh tokens, roles, and per-user HTS bookmarks.",
    ],
    tags: [
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "PostgreSQL",
      "Next.js 14",
      "TypeScript",
      "Docker",
    ],
    demo: "https://landed-cost-engine-seven.vercel.app/",
    source: "#",
  },
  {
    name: "Kiro Use Case Showcase",
    tagline:
      "A sales/showcase website presenting Kiro use cases, real system examples, hands-on labs, and pricing — a dependency-free static site with a kiro.dev-inspired dark/purple design blending the Kiro × AWS × Com7 brands.",
    bullets: [
      "Built a zero-build static site (vanilla HTML/CSS/JS, no framework) with a 15-section landing page and a single-page lab router (catalog + detail via query params).",
      "Authored a data-driven content layer: 10 Kiro use cases (with EARS specs), 33 real-system use cases, and 7 hands-on labs rendered from plain JS data modules.",
      "Designed a minimal kiro.dev-style theme (pure-black + Kiro purple, Poppins / IBM Plex Sans Thai / JetBrains Mono) with a custom SVG icon set and ghost-logo favicon.",
      "Added interaction and motion: reveal-on-scroll, count-up stats, a 3D IDE mockup animation, copy-to-clipboard CLI/prompt snippets, and a working embedded Pomodoro demo.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "SVG", "Vercel"],
    demo: "https://kiro-use-case.vercel.app/",
    source: "#",
  },
]

export const navItems = [
  { label: "Services", href: "#services" },
  { label: "Why me", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
]

/* ======================================================================
   CLIENT-FACING / SALES CONTENT — BILINGUAL (EN / TH)
   เนื้อหาสำหรับ "เว็บเสนอขายงานฟรีแลนซ์" พูดกับลูกค้าโดยตรง สองภาษา
   แก้ข้อความ/ราคาได้ที่นี่ที่เดียว โดยไม่ต้องแตะโค้ด UI
   ปุ่มสลับภาษาอยู่บน navbar — ทุก section อ่านภาษาปัจจุบันผ่าน useLang()
   ====================================================================== */

export type Lang = "en" | "th"

/** ข้อความสองภาษา: เขียน [en, th] แล้วเลือกตอน render */
export type I18n = { en: string; th: string }
const t = (en: string, th: string): I18n => ({ en, th })

/** ป้ายต่าง ๆ บน UI (ปุ่ม, nav) สองภาษา */
export const ui = {
  hireMe: t("Hire me", "จ้างผมเลย"),
  interested: t("I'm interested", "สนใจงานนี้"),
  getQuote: t("Get a quote", "ขอใบเสนอราคา"),
  viewDemo: t("View demo", "ดูตัวอย่าง"),
  sourceCode: t("Source", "ซอร์สโค้ด"),
  backToTop: t("Top", "ขึ้นบน"),
  availableForHire: t("Available for hire", "พร้อมรับงานฟรีแลนซ์"),
  remoteOrOnsite: t("Remote or on-site", "รับงานทั้งรีโมทและนอกสถานที่"),
} as const

/** nav สองภาษา (href ตรงกับ id ของ section) */
export const navItemsI18n: { label: I18n; href: string }[] = [
  { label: t("Services", "บริการ"), href: "#services" },
  { label: t("Why me", "ทำไมต้องผม"), href: "#why" },
  { label: t("Process", "ขั้นตอน"), href: "#process" },
  { label: t("Work", "ผลงาน"), href: "#work" },
  { label: t("Contact", "ติดต่อ"), href: "#contact" },
]

/** ประโยคเปิด/ปิดการขาย */
export const pitch = {
  servicesIntro: t(
    "Backend development that works in practice — fixing API issues, building custom REST APIs, and setting up maintainable backend foundations with NestJS, TypeScript, and PostgreSQL. Starting prices apply to small, well-defined tasks; the final quote depends on scope and complexity.",
    "ระบบหลังบ้านที่ใช้งานได้จริง — แก้ปัญหา API, พัฒนา REST API ตามความต้องการ และวางรากฐานหลังบ้านที่ดูแลต่อได้ ด้วย NestJS, TypeScript และ PostgreSQL ราคาเริ่มต้นใช้กับงานเล็กที่กำหนดขอบเขตชัด ราคาจริงขึ้นกับขอบเขตและความซับซ้อน"
  ),
  valueIntro: t(
    "Clear scope and pricing before we start, maintainable code with appropriate documentation, and a clean handover you can build on.",
    "ตกลงขอบเขตและราคาชัดเจนก่อนเริ่ม เขียนโค้ดให้ดูแลต่อได้พร้อมเอกสารตามสมควร และส่งมอบให้คุณต่อยอดเองได้"
  ),
  contactIntro: t(
    "Describe your backend problem or the API you need, and I'll reply with a scope and a quote. The final price depends on requirements, complexity, integrations, and deliverables.",
    "เล่าปัญหาหลังบ้านหรือ API ที่อยากได้มา เดี๋ยวผมตอบกลับพร้อมขอบเขตงานและใบเสนอราคา ราคาจริงขึ้นกับความต้องการ ความซับซ้อน การเชื่อมต่อ และสิ่งที่ต้องส่งมอบ"
  ),
} as const

export type Service = {
  title: string // ชื่อบริการ คงอังกฤษทั้งสองภาษา
  description: I18n
  includes: I18n[]
  /** ราคา: ใส่เป็น string สองภาษา เพื่อเขียน "เริ่มต้น" / "from" ได้
   *  👉 แก้ตัวเลขให้เป็นเรตจริงของคุณได้เลย (ตอนนี้ตั้งแนวราคาเข้าถึงง่าย ฿100–10,000) */
  price: I18n
  badge?: I18n
}

export const services: Service[] = [
  {
    title: "API & Backend Fixes",
    description: t(
      "Troubleshoot and fix existing APIs and backend issues, including CRUD operations, validation, error handling, and database connectivity.",
      "ตรวจและแก้ปัญหา API และระบบหลังบ้านที่มีอยู่ ครอบคลุม CRUD, การตรวจสอบข้อมูล, การจัดการ error และการเชื่อมต่อฐานข้อมูล"
    ),
    includes: [
      t("Fixes for agreed bugs or backend issues", "แก้บั๊ก/ปัญหาหลังบ้านตามที่ตกลงไว้"),
      t("Code changes within the agreed scope", "แก้โค้ดภายในขอบเขตที่ตกลงกัน"),
      t("Basic verification and testing", "ตรวจสอบและทดสอบเบื้องต้น"),
      t("A short explanation of the changes", "สรุปสั้น ๆ ว่าแก้อะไรไปบ้าง"),
    ],
    price: t("from ฿500", "เริ่มต้น ฿500"),
    badge: t("Small tasks only", "เฉพาะงานเล็ก"),
  },
  {
    title: "Custom REST API Development",
    description: t(
      "Build custom REST APIs for web applications using NestJS, TypeScript, and PostgreSQL, with maintainable code and clear documentation.",
      "พัฒนา REST API ตามความต้องการสำหรับเว็บแอป ด้วย NestJS, TypeScript และ PostgreSQL เขียนให้ดูแลต่อได้ พร้อมเอกสารชัดเจน"
    ),
    includes: [
      t("API endpoints and business logic", "API endpoints และ business logic"),
      t("Database entities and integration", "โครงสร้างฐานข้อมูลและการเชื่อมต่อ"),
      t("JWT auth & RBAC, when in scope", "JWT auth และสิทธิ์ผู้ใช้ (RBAC) เมื่ออยู่ในขอบเขต"),
      t("Swagger/OpenAPI docs, tests & setup notes", "เอกสาร Swagger/OpenAPI, เทสต์ และวิธีติดตั้ง"),
    ],
    price: t("from ฿3,000", "เริ่มต้น ฿3,000"),
    badge: t("Popular", "ยอดนิยม"),
  },
  {
    title: "Backend Architecture & Starter Kit",
    description: t(
      "Establish a structured backend foundation with clear module boundaries, database configuration, environment management, and maintainable practices.",
      "วางรากฐานระบบหลังบ้านให้เป็นระเบียบ แบ่งโมดูลชัดเจน ตั้งค่าฐานข้อมูลและ environment พร้อมแนวทางที่ดูแลต่อได้"
    ),
    includes: [
      t("Backend project structure", "โครงสร้างโปรเจกต์หลังบ้าน"),
      t("Module and service organization", "การจัดระเบียบโมดูลและ service"),
      t("Database and environment configuration", "ตั้งค่าฐานข้อมูลและ environment"),
      t("Error-handling conventions & docs", "แนวทางจัดการ error และเอกสารตั้งค่า"),
    ],
    price: t("from ฿5,000", "เริ่มต้น ฿5,000"),
  },
  {
    title: "Full-stack, Cloud & AI (secondary)",
    description: t(
      "Secondary capabilities when a project needs them: full-stack web apps (Next.js/React), AWS deployment and Docker, or OpenAI/LLM integration. Quoted per scope.",
      "ความสามารถเสริมเมื่องานต้องใช้: เว็บแอปฟูลสแตก (Next.js/React), ดีพลอยบน AWS และ Docker หรือเชื่อม OpenAI/LLM เสนอราคาตามขอบเขตงาน"
    ),
    includes: [
      t("Full-stack web apps (Next.js / React)", "เว็บแอปฟูลสแตก (Next.js / React)"),
      t("AWS deployment, Docker, CI/CD", "ดีพลอย AWS, Docker, CI/CD"),
      t("OpenAI / LLM integration", "เชื่อม OpenAI / LLM"),
      t("Scoped and quoted per request", "ประเมินและเสนอราคาตามงาน"),
    ],
    price: t("Quote on request", "ขอใบเสนอราคา"),
  },
]

export type ValuePoint = { title: I18n; body: I18n }

/** จุดขาย — "ทำไมต้องจ้างผม" เน้นสิ่งที่ลูกค้าได้ */
export const valuePoints: ValuePoint[] = [
  {
    title: t("Scope agreed upfront", "ตกลงขอบเขตก่อนเริ่ม"),
    body: t(
      "Clear scope, pricing, and deliverables agreed in writing before any development starts.",
      "ตกลงขอบเขต ราคา และสิ่งที่ต้องส่งมอบเป็นลายลักษณ์อักษร ก่อนเริ่มพัฒนา"
    ),
  },
  {
    title: t("Maintainable code", "โค้ดที่ดูแลต่อได้"),
    body: t(
      "Readable, structured code with documentation appropriate to the scope, so it stays easy to maintain.",
      "โค้ดอ่านง่าย มีโครงสร้าง พร้อมเอกสารตามขอบเขตงาน ให้ดูแลต่อได้สะดวก"
    ),
  },
  {
    title: t("Tested & transparent", "ทดสอบ & โปร่งใส"),
    body: t(
      "Testing appropriate to the agreed scope, with transparent progress updates as the work moves.",
      "ทดสอบตามขอบเขตที่ตกลงกัน พร้อมอัปเดตความคืบหน้าอย่างโปร่งใสระหว่างทำงาน"
    ),
  },
  {
    title: t("Clear handover", "ส่งมอบชัดเจน"),
    body: t(
      "Source code and relevant documentation handed over with clear setup and usage instructions.",
      "ส่งมอบซอร์สโค้ดและเอกสารที่เกี่ยวข้อง พร้อมวิธีติดตั้งและใช้งานที่ชัดเจน"
    ),
  },
]

export type ProcessStep = { step: string; title: I18n; body: I18n }

/** ขั้นตอนการทำงาน */
export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: t("Discuss", "คุยโจทย์"),
    body: t(
      "We discuss your requirements and the technical problem you need solved.",
      "คุยความต้องการและปัญหาทางเทคนิคที่คุณอยากแก้"
    ),
  },
  {
    step: "02",
    title: t("Confirm scope", "ยืนยันขอบเขต"),
    body: t(
      "Confirm scope, pricing, deliverables, and acceptance criteria in writing.",
      "ยืนยันขอบเขต ราคา สิ่งที่ต้องส่งมอบ และเกณฑ์ตรวจรับ เป็นลายลักษณ์อักษร"
    ),
  },
  {
    step: "03",
    title: t("Develop & verify", "พัฒนา & ตรวจสอบ"),
    body: t(
      "Develop and verify the agreed solution, with progress updates as we go.",
      "พัฒนาและตรวจสอบงานตามที่ตกลง พร้อมอัปเดตความคืบหน้าระหว่างทาง"
    ),
  },
  {
    step: "04",
    title: t("Deliver & hand over", "ส่งมอบ & แฮนด์โอเวอร์"),
    body: t(
      "Deliver source code and relevant documentation, then complete the agreed handover.",
      "ส่งมอบซอร์สโค้ดและเอกสารที่เกี่ยวข้อง แล้วทำแฮนด์โอเวอร์ตามที่ตกลง"
    ),
  },
]

/** หัวข้อใหญ่ของแต่ละ section: title คงอังกฤษให้ดูโหด, kicker สองภาษา */
export const saleHeadings = {
  services: { kicker: t("Backend services", "บริการด้าน Backend"), title: "Services" },
  value: { kicker: t("How I work", "วิธีการทำงาน"), title: "Why me" },
  process: { kicker: t("How it works", "ขั้นตอนการทำงาน"), title: "Process" },
  work: { kicker: t("Personal projects", "โปรเจกต์ส่วนตัว"), title: "Work" },
  contact: { kicker: t("Get a quote", "ขอใบเสนอราคา"), title: "Let's work" },
} as const
