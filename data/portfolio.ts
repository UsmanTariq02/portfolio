import type { PortfolioData } from "@/lib/types";

export const portfolioData: PortfolioData = {
  profile: {
    name: "Muhammad Usman Tariq",
    title: "Full-Stack Developer",
    summary:
      "Full-stack engineer with 6+ years of experience building real-time SaaS, CMS, ecommerce, finance, and social platforms with performance-first UX, production-grade architecture, and published npm packages.",
    location: "Lahore, PK",
    email: "muhammad.usman.tariq02@gmail.com",
    socials: [
      { label: "GitHub", href: "https://github.com/UsmanTariq02" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-usman-9a3b60121/" },
      { label: "Email", href: "mailto:muhammad.usman.tariq02@gmail.com" }
    ]
  },
  stats: [
    { label: "Years Experience", value: "6+" },
    { label: "Realtime Projects", value: "30+" },
    { label: "Products Shipped", value: "48" },
    { label: "Systems Designed", value: "70+" },
    { label: "Published npm Packages", value: "3" }
  ],
  services: [
    {
      title: "Product Engineering",
      description: "End-to-end development for web products from requirements to production rollout.",
      icon: "Code2"
    },
    {
      title: "Realtime Platform Development",
      description: "Low-latency websockets, event pipelines, and scalable state sync for high-traffic apps.",
      icon: "Layers3"
    },
    {
      title: "Backend APIs",
      description: "Secure and maintainable API architecture for REST, GraphQL, and event-driven systems.",
      icon: "ServerCog"
    },
    {
      title: "Performance & SEO",
      description: "Core Web Vitals optimization, rendering strategy, and indexability improvements.",
      icon: "Gauge"
    },
    {
      title: "Cloud Delivery",
      description: "CI/CD pipelines, infra automation, monitoring, and stable production operations.",
      icon: "CloudCog"
    },
    {
      title: "LLM Features & AI Ops",
      description: "RAG workflows, prompt orchestration, evaluation loops, and practical AI product integration.",
      icon: "Sparkles"
    }
  ],
  projects: [
    {
      title: "@usmantariqdev/gpt-cleaner",
      description: "NPM package for cleaning, normalizing, and preparing AI-generated output for production usage.",
      tech: ["TypeScript", "Node.js", "NPM"],
      category: "Open Source",
      role: "Author & Maintainer",
      metrics: "Published on npm for reusable AI output processing workflows.",
      highlights: [
        "Designed utility-first API for simple text cleanup pipelines.",
        "Built for direct integration in server and CLI workflows.",
        "Package: https://www.npmjs.com/package/@usmantariqdev/gpt-cleaner"
      ],
      image: "/projects/repo-coach.svg"
    },
    {
      title: "@usmantariqdev/relaxql",
      description: "NPM package focused on query handling ergonomics and simplified data querying workflows.",
      tech: ["TypeScript", "Node.js", "NPM"],
      category: "Open Source",
      role: "Author & Maintainer",
      metrics: "Published as a reusable package for query-focused backend use cases.",
      highlights: [
        "Built developer-friendly abstractions for query composition.",
        "Improved readability and maintainability of complex query logic.",
        "Package: https://www.npmjs.com/package/@usmantariqdev/relaxql"
      ],
      image: "/projects/telemetry-console.svg"
    },
    {
      title: "@usmantariqdev/super-rate-limiter",
      description: "NPM package for implementing robust application-level rate limiting in APIs and services.",
      tech: ["TypeScript", "Node.js", "NPM", "Redis"],
      category: "Open Source",
      role: "Author & Maintainer",
      metrics: "Published as a production-ready utility for request throttling and abuse prevention.",
      highlights: [
        "Provides configurable strategies for throttling and burst control.",
        "Suitable for Express/NestJS style middleware integration.",
        "Package: https://www.npmjs.com/package/@usmantariqdev/super-rate-limiter"
      ],
      image: "/projects/billing-core.svg"
    },
    {
      title: "Realtime Headless CMS Core",
      description: "Multi-tenant headless CMS with collaborative editing, schema builder, and publish pipelines.",
      tech: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis"],
      category: "CMS",
      role: "Lead Full-Stack Engineer",
      metrics: "Handled 60K content updates/day with 99.95% publish reliability.",
      highlights: [
        "Built draft/publish workflow with version history.",
        "Implemented role-based workflows for editors and reviewers.",
        "Added realtime preview sync across teams."
      ],
      image: "/projects/repo-coach.svg"
    },
    {
      title: "Laravel Newsroom CMS",
      description: "Editorial CMS for digital publishers with scheduled releases and SEO metadata automation.",
      tech: ["PHP", "Laravel", "MySQL", "Redis", "Vue"],
      category: "CMS",
      role: "Backend Lead",
      metrics: "Reduced article publish turnaround by 41%.",
      highlights: [
        "Designed API-first content services.",
        "Added bulk media processing pipeline.",
        "Implemented SEO audits for article quality."
      ],
      image: "/projects/commerce-studio.svg"
    },
    {
      title: "Enterprise Knowledge CMS",
      description: "Internal knowledge platform with permission hierarchies and smart search indexing.",
      tech: ["React", "Node.js", "MongoDB", "GraphQL", "Elastic"],
      category: "CMS",
      role: "Full-Stack Engineer",
      metrics: "Improved findability scores by 52%.",
      highlights: [
        "Implemented GraphQL federation for domain docs.",
        "Created audit trails for policy updates.",
        "Enabled team-level taxonomies and templates."
      ],
      image: "/projects/telemetry-console.svg"
    },
    {
      title: "Commerce Studio Pro",
      description: "Realtime ecommerce storefront with flash-sale controls and conversion-focused checkout.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe"],
      category: "E-commerce",
      role: "Frontend Lead",
      metrics: "Increased checkout conversion by 24%.",
      highlights: [
        "Built server-rendered product pages with edge caching.",
        "Added stock-aware realtime cart updates.",
        "Shipped A/B testing hooks for merchandising."
      ],
      image: "/projects/commerce-studio.svg"
    },
    {
      title: "Laravel Marketplace Engine",
      description: "Vendor marketplace platform with settlements, commissions, and dispute workflows.",
      tech: ["PHP", "Laravel", "MySQL", "Vue", "RabbitMQ"],
      category: "E-commerce",
      role: "Platform Engineer",
      metrics: "Processed 1.3M+ monthly orders.",
      highlights: [
        "Built vendor onboarding and KYC flow.",
        "Implemented payout and commission ledgering.",
        "Introduced asynchronous order-event processing."
      ],
      image: "/projects/billing-core.svg"
    },
    {
      title: "Realtime Grocery Commerce",
      description: "Hyperlocal grocery platform with live inventory and dispatch assignment.",
      tech: ["React", "Node.js", "Firebase", "Cloud Functions", "Maps API"],
      category: "E-commerce",
      role: "Full-Stack Engineer",
      metrics: "Cut order cancellation rate by 32%.",
      highlights: [
        "Integrated realtime inventory streams.",
        "Implemented route-based dispatch optimization.",
        "Added delivery ETA confidence scoring."
      ],
      image: "/projects/defi-alpha.svg"
    },
    {
      title: "FinPulse Trading Dashboard",
      description: "Live market dashboard for equities and crypto with risk and PnL analytics.",
      tech: ["Next.js", "TypeScript", "WebSockets", "PostgreSQL", "GraphQL"],
      category: "Finance",
      role: "Frontend Architect",
      metrics: "Sustained 120K realtime ticks/minute.",
      highlights: [
        "Built low-latency chart rendering components.",
        "Added per-account risk limits and alerts.",
        "Optimized websocket backpressure handling."
      ],
      image: "/projects/defi-alpha.svg"
    },
    {
      title: "Digital Wallet Platform",
      description: "Wallet backend with transfers, limits, settlements, and reconciliation jobs.",
      tech: ["NestJS", "PostgreSQL", "Prisma", "Redis", "Kafka"],
      category: "Finance",
      role: "Backend Lead",
      metrics: "Supported 9M+ monthly transactions.",
      highlights: [
        "Implemented idempotent transfer APIs.",
        "Built reconciliation and ledger balancing jobs.",
        "Added fraud signal hooks for suspicious activity."
      ],
      image: "/projects/billing-core.svg"
    },
    {
      title: "Loan Origination Suite",
      description: "Finance workflow platform for onboarding, underwriting, and repayment scheduling.",
      tech: ["Angular", "Java", "MySQL", "GraphQL", "Docker"],
      category: "Finance",
      role: "Full-Stack Engineer",
      metrics: "Reduced loan processing cycle by 29%.",
      highlights: [
        "Automated underwriting decision steps.",
        "Built repayment reminder and delinquency modules.",
        "Integrated credit scoring providers."
      ],
      image: "/projects/telemetry-console.svg"
    },
    {
      title: "SocialStream Realtime Feed",
      description: "Realtime social media feed with ranking, reactions, and moderation queue.",
      tech: ["React", "Node.js", "MongoDB", "Redis", "Socket.IO"],
      category: "Social Media",
      role: "Lead Engineer",
      metrics: "Served 2.8M daily active users.",
      highlights: [
        "Built feed ranking service with freshness scoring.",
        "Added rate-limited reaction and comment streams.",
        "Implemented moderation triage dashboard."
      ],
      image: "/projects/mock-interviews.svg"
    },
    {
      title: "Creator Video Community",
      description: "Short-video platform with realtime engagement analytics and content safety checks.",
      tech: ["Next.js", "Go", "PostgreSQL", "S3", "CloudFront"],
      category: "Social Media",
      role: "Platform Engineer",
      metrics: "Improved creator retention by 34%.",
      highlights: [
        "Implemented adaptive upload pipeline.",
        "Built creator analytics with cohort filters.",
        "Shipped policy-based content review tools."
      ],
      image: "/projects/mock-interviews.svg"
    },
    {
      title: "Community Chat Platform",
      description: "Group chat and channels app with websocket fanout and presence tracking.",
      tech: ["Vue", "Node.js", "Firebase", "Cloud Messaging", "Firestore"],
      category: "Social Media",
      role: "Full-Stack Engineer",
      metrics: "Reduced message delivery latency to under 180ms.",
      highlights: [
        "Built channel permission model.",
        "Implemented realtime presence and typing indicators.",
        "Added push delivery and notification controls."
      ],
      image: "/projects/mock-interviews.svg"
    },
    {
      title: "SaaS Billing Core 2.0",
      description: "Metered subscription platform with usage pipelines and invoice automation.",
      tech: ["React", "Go", "PostgreSQL", "Stripe", "Redis"],
      category: "SaaS",
      role: "Backend-Focused Full-Stack",
      metrics: "Lowered failed billing events by 21%.",
      highlights: [
        "Implemented usage event aggregation.",
        "Built retry, dunning, and recovery flows.",
        "Added tenant-level tax and invoice rules."
      ],
      image: "/projects/billing-core.svg"
    },
    {
      title: "B2B CRM Suite",
      description: "Sales CRM with pipeline automation, forecasting, and team collaboration.",
      tech: ["Next.js", "NestJS", "MySQL", "Prisma", "Redis"],
      category: "SaaS",
      role: "Senior Full-Stack Engineer",
      metrics: "Improved sales workflow completion by 33%.",
      highlights: [
        "Built dynamic workflow automation engine.",
        "Implemented activity timeline and reminders.",
        "Added pipeline analytics and win-rate reports."
      ],
      image: "/projects/repo-coach.svg"
    },
    {
      title: "Customer Support Desk",
      description: "Omnichannel support desk with SLA tracking and AI-assisted responses.",
      tech: ["React", "Node.js", "MongoDB", "GraphQL", "OpenAI"],
      category: "SaaS",
      role: "Product Engineer",
      metrics: "Reduced first-response time by 46%.",
      highlights: [
        "Built ticket routing and priority engine.",
        "Added macro and response suggestion workflows.",
        "Integrated SLA monitoring and breach alerts."
      ],
      image: "/projects/telemetry-console.svg"
    },
    {
      title: "Learning Management Platform",
      description: "Realtime LMS with live classrooms, assignments, and progress analytics.",
      tech: ["Next.js", "Firebase", "Cloud Functions", "Firestore", "Tailwind"],
      category: "EdTech",
      role: "Frontend Lead",
      metrics: "Increased learner completion rates by 27%.",
      highlights: [
        "Built realtime classroom attendance and interactions.",
        "Implemented adaptive assignment delivery.",
        "Added cohort-level performance dashboards."
      ],
      image: "/projects/mock-interviews.svg"
    },
    {
      title: "Mock Interview Arena",
      description: "AI mock interview product with scoring rubrics and session analytics.",
      tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "OpenAI"],
      category: "EdTech",
      role: "Lead Engineer",
      metrics: "Improved repeat session rate by 39%.",
      highlights: [
        "Designed rubric-based evaluation service.",
        "Built interview state machine and timers.",
        "Implemented personalized feedback reports."
      ],
      image: "/projects/mock-interviews.svg"
    },
    {
      title: "School ERP Cloud",
      description: "School operations platform with attendance, grading, and parent communication.",
      tech: ["Laravel", "PHP", "MySQL", "Vue", "Pusher"],
      category: "EdTech",
      role: "Full-Stack Engineer",
      metrics: "Onboarded 120+ institutions.",
      highlights: [
        "Implemented academic session management.",
        "Built gradebook and report card workflows.",
        "Added realtime parent notification system."
      ],
      image: "/projects/commerce-studio.svg"
    },
    {
      title: "Health Teleconsult Platform",
      description: "Telemedicine portal with scheduling, notes, prescriptions, and secure chat.",
      tech: ["React", "Node.js", "PostgreSQL", "Prisma", "WebRTC"],
      category: "HealthTech",
      role: "Senior Engineer",
      metrics: "Enabled 40K+ monthly consultations.",
      highlights: [
        "Built provider schedule and booking engine.",
        "Implemented encrypted patient communication.",
        "Added compliance-ready audit logs."
      ],
      image: "/projects/telemetry-console.svg"
    },
    {
      title: "Pharmacy Commerce Network",
      description: "Medicine ecommerce with prescription checks and compliant order workflows.",
      tech: ["Next.js", "NestJS", "MongoDB", "Redis", "Stripe"],
      category: "HealthTech",
      role: "Full-Stack Engineer",
      metrics: "Cut cart abandonment by 18%.",
      highlights: [
        "Implemented Rx validation flow.",
        "Built inventory sync and supplier rules.",
        "Added delivery scheduling and notifications."
      ],
      image: "/projects/commerce-studio.svg"
    },
    {
      title: "Travel Booking Engine",
      description: "Realtime trip booking platform with dynamic pricing and itinerary management.",
      tech: ["Vue", "Nuxt", "Node.js", "PostgreSQL", "GraphQL"],
      category: "Travel",
      role: "Platform Engineer",
      metrics: "Handled 500K search requests/day.",
      highlights: [
        "Built dynamic availability search layer.",
        "Implemented fare caching and invalidation.",
        "Added multi-leg itinerary builder."
      ],
      image: "/projects/defi-alpha.svg"
    },
    {
      title: "Hotel Ops Management",
      description: "Operations dashboard for hotels with housekeeping, occupancy, and service queues.",
      tech: ["React", "Laravel", "MySQL", "Redis", "Socket.IO"],
      category: "Travel",
      role: "Full-Stack Engineer",
      metrics: "Reduced room turnover delays by 26%.",
      highlights: [
        "Built realtime housekeeping assignment board.",
        "Added occupancy and resource utilization analytics.",
        "Implemented service request prioritization."
      ],
      image: "/projects/repo-coach.svg"
    },
    {
      title: "Media Streaming CMS",
      description: "Video content backend with catalog workflows and regional release controls.",
      tech: ["Node.js", "MongoDB", "GraphQL", "Redis", "AWS"],
      category: "Media",
      role: "Backend Engineer",
      metrics: "Managed 1.8M media assets.",
      highlights: [
        "Built ingestion and transcoding orchestration.",
        "Implemented geofenced release policies.",
        "Added metadata quality validation rules."
      ],
      image: "/projects/telemetry-console.svg"
    },
    {
      title: "Ad Campaign Manager",
      description: "Campaign delivery platform with realtime pacing and budget controls.",
      tech: ["React", "Go", "PostgreSQL", "Kafka", "ClickHouse"],
      category: "AdTech",
      role: "Senior Engineer",
      metrics: "Improved pacing accuracy to 98.7%.",
      highlights: [
        "Built campaign scheduling and flight controls.",
        "Implemented budget pacing algorithms.",
        "Added near-realtime reporting dashboards."
      ],
      image: "/projects/defi-alpha.svg"
    },
    {
      title: "Programmatic Exchange UI",
      description: "Realtime exchange monitoring and bid analytics interface.",
      tech: ["Next.js", "TypeScript", "GraphQL", "DynamoDB", "AWS Lambda"],
      category: "AdTech",
      role: "Frontend Engineer",
      metrics: "Reduced anomaly investigation time by 43%.",
      highlights: [
        "Built live metrics dashboards with alerts.",
        "Added drill-down path for auction analysis.",
        "Implemented SLO and error-budget widgets."
      ],
      image: "/projects/telemetry-console.svg"
    },
    {
      title: "Realtime Logistics Control Tower",
      description: "Shipment tracking system with route updates and disruption alerts.",
      tech: ["React", "Node.js", "PostgreSQL", "Prisma", "Kafka"],
      category: "Logistics",
      role: "Lead Engineer",
      metrics: "Improved ETA prediction accuracy by 31%.",
      highlights: [
        "Built fleet and parcel event pipelines.",
        "Implemented alerting for route exceptions.",
        "Added control tower map and status board."
      ],
      image: "/projects/repo-coach.svg"
    },
    {
      title: "Warehouse OMS",
      description: "Order management and picking workflow for high-volume warehouses.",
      tech: ["Laravel", "PHP", "MySQL", "Redis", "Vue"],
      category: "Logistics",
      role: "Backend Engineer",
      metrics: "Increased picking efficiency by 22%.",
      highlights: [
        "Implemented wave picking orchestration.",
        "Built barcode and inventory validation logic.",
        "Added SLA-aware dispatch queueing."
      ],
      image: "/projects/billing-core.svg"
    },
    {
      title: "InsurTech Claims Platform",
      description: "Claims intake, assessment, and settlement platform for policy operations.",
      tech: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "S3"],
      category: "Insurance",
      role: "Full-Stack Engineer",
      metrics: "Reduced claim settlement cycle by 36%.",
      highlights: [
        "Built guided claim submission flow.",
        "Added adjuster task assignment workflows.",
        "Implemented claim status timeline with notifications."
      ],
      image: "/projects/mock-interviews.svg"
    },
    {
      title: "Policy Pricing Workbench",
      description: "Pricing tools for actuaries with model simulation and rule tuning.",
      tech: ["React", "Python", "PostgreSQL", "GraphQL", "Docker"],
      category: "Insurance",
      role: "Frontend Engineer",
      metrics: "Cut model iteration time by 33%.",
      highlights: [
        "Built scenario simulation dashboards.",
        "Implemented rule-diff and approval flow.",
        "Added pricing version history and rollback."
      ],
      image: "/projects/defi-alpha.svg"
    },
    {
      title: "DevOps Observability Console",
      description: "Unified logs, metrics, traces, and incident tracking dashboard.",
      tech: ["Next.js", "TypeScript", "OpenTelemetry", "DynamoDB", "GraphQL"],
      category: "DevTools",
      role: "Platform Engineer",
      metrics: "Reduced MTTR by 47% across services.",
      highlights: [
        "Built cross-service trace correlation.",
        "Implemented SLO scorecards and burn-rate alerts.",
        "Added saved queries and team workspaces."
      ],
      image: "/projects/telemetry-console.svg"
    },
    {
      title: "Repo Intelligence Platform",
      description: "Developer platform for repository indexing and AI-assisted code understanding.",
      tech: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "OpenAI"],
      category: "DevTools",
      role: "Lead Full-Stack Engineer",
      metrics: "Reduced onboarding time by 42%.",
      highlights: [
        "Implemented semantic repository search.",
        "Built background ingestion and re-indexing.",
        "Added org-wide sharing and permissions."
      ],
      image: "/projects/repo-coach.svg"
    },
    {
      title: "LLM Evaluation Studio",
      description: "Internal platform for prompt evaluation, response grading, and dataset-driven testing.",
      tech: ["React", "Python", "PostgreSQL", "MongoDB", "OpenAI"],
      category: "AI",
      role: "AI Product Engineer",
      metrics: "Improved prompt quality score by 28%.",
      highlights: [
        "Built experiment tracking and versioning.",
        "Implemented side-by-side response grading tools.",
        "Added automated regression checks for prompts."
      ],
      image: "/projects/repo-coach.svg"
    }
  ],
  experience: [
    {
      company: "Turing",
      role: "Senior Full-Stack Developer",
      start: "2023",
      end: "Present",
      bullets: [
        "Built production SaaS systems with scalable architecture and premium frontend experiences.",
        "Contributed to training and evaluation workflows for LLM-based products, including prompt quality analysis and response benchmarking.",
        "Created reusable engineering patterns for API performance, observability, and release safety."
      ]
    },
    {
      company: "Freelance / Consulting",
      role: "Product Engineer",
      start: "2021",
      end: "2023",
      bullets: [
        "Delivered realtime products across CMS, ecommerce, finance, and social media verticals.",
        "Led full lifecycle execution from architecture to CI/CD and cloud deployment.",
        "Improved conversion, retention, and reliability through iterative product improvements."
      ]
    },
    {
      company: "Systems Ltd.",
      role: "Software Engineer",
      start: "2019",
      end: "2021",
      bullets: [
        "Developed enterprise applications with high security and compliance requirements.",
        "Collaborated across product, QA, and operations to accelerate release cycles.",
        "Built modular component systems used across multiple internal products."
      ]
    }
  ],
  skills: [
    {
      title: "Frontend",
      items: [
        { name: "React", level: 95 },
        { name: "Next.js", level: 93 },
        { name: "TypeScript", level: 94 },
        { name: "Vue", level: 85 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Framer Motion", level: 86 }
      ]
    },
    {
      title: "Backend",
      items: [
        { name: "Node.js", level: 92 },
        { name: "NestJS", level: 89 },
        { name: "PHP", level: 88 },
        { name: "Laravel", level: 87 },
        { name: "GraphQL", level: 86 },
        { name: "Prisma", level: 90 }
      ]
    },
    {
      title: "Databases",
      items: [
        { name: "Firebase", level: 84 },
        { name: "MongoDB", level: 88 },
        { name: "MySQL", level: 89 },
        { name: "DynamoDB", level: 78 },
        { name: "PostgreSQL", level: 91 },
        { name: "GraphQL APIs", level: 86 }
      ]
    },
    {
      title: "Tools & Cloud",
      items: [
        { name: "Docker", level: 86 },
        { name: "GitHub Actions", level: 85 },
        { name: "Vercel", level: 88 },
        { name: "AWS", level: 82 },
        { name: "OpenTelemetry", level: 79 },
        { name: "Kafka", level: 76 }
      ]
    }
  ],
  testimonials: [
    {
      name: "Ayesha Khan",
      role: "Product Manager, Fintech Startup",
      quote:
        "Usman translated complex requirements into a premium product and consistently delivered measurable business outcomes."
    },
    {
      name: "Daniel Park",
      role: "CTO, B2B SaaS",
      quote:
        "Strong architecture, excellent frontend instincts, and dependable execution under tight timelines."
    },
    {
      name: "Sarah Ahmed",
      role: "Engineering Manager",
      quote:
        "From systems design to polished UI, his work is scalable, maintainable, and user-centered."
    }
  ]
};

export const sectionIds = [
  "home",
  "about",
  "services",
  "projects",
  "experience",
  "skills",
  "testimonials",
  "contact"
] as const;
