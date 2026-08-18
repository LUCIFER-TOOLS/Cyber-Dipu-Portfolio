import { Project, SkillCategory, Experience, Education, Certification, Testimonial, CorePhilosophy } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Alex Rivera',
  title: 'Senior Full-Stack Engineer & Creative Architect',
  shortBio: 'Architecting ultra-responsive distributed web systems, generative AI engines, and pixel-precise design systems with clean code and human-centered design.',
  roles: [
    'Senior Full-Stack Engineer',
    'AI Systems Architect',
    'UI/UX Creative Technologist',
    'Cloud & Distributed Systems Lead',
    'Open Source Maintainer'
  ],
  location: 'San Francisco, CA (PST / UTC-7)',
  timezone: 'America/Los_Angeles',
  email: 'alex.rivera.dev@gmail.com',
  github: 'https://github.com/alexrivera-dev',
  linkedin: 'https://linkedin.com/in/alexrivera-architect',
  twitter: 'https://twitter.com/alexrivera_dev',
  status: 'Open for Senior/Staff Engineering & Strategic Advisory',
  availability: 'Immediate / Q3 2026',
  yearsOfExperience: '8+',
  stats: [
    { label: 'Years Experience', value: '8+', sub: 'Full-Stack & Cloud' },
    { label: 'Production Systems', value: '45+', sub: 'Enterprise & Startups' },
    { label: 'GitHub Stars', value: '14.2k', sub: 'Across Open Source' },
    { label: 'System Uptime SLA', value: '99.99%', sub: 'High-Scale Services' }
  ]
};

export const CORE_PHILOSOPHIES: CorePhilosophy[] = [
  {
    icon: 'Cpu',
    title: 'High-Performance Architecture',
    description: 'Relentless focus on sub-millisecond latency, zero-waste rendering cycles, and optimal memory management at scale.'
  },
  {
    icon: 'Sparkles',
    title: 'Pixel Craft & Ergonomics',
    description: 'Bridging design and engineering with mathematical typography, fluid micro-interactions, and accessible spatial design.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Zero-Trust & Reliability',
    description: 'Building resilient failover mechanisms, end-to-end type safety, and battle-tested distributed workflows.'
  },
  {
    icon: 'Bot',
    title: 'Intelligent AI Augmentation',
    description: 'Grounding LLMs and agentic pipelines in deterministic APIs, structured tool calling, and high-throughput vector indexes.'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description: 'Modern component architectures, reactive state engines, WebGL, and accessible interfaces.',
    icon: 'Layout',
    skills: [
      { name: 'TypeScript & JavaScript (ESNext)', level: 98, experience: '8 yrs', highlight: true },
      { name: 'React 19 / Next.js (App Router)', level: 96, experience: '7 yrs', highlight: true },
      { name: 'Tailwind CSS & Design Systems', level: 95, experience: '6 yrs', highlight: true },
      { name: 'Motion / Framer Motion / WebGL', level: 92, experience: '5 yrs', highlight: true },
      { name: 'State Management (Zustand/Redux/Jotai)', level: 94, experience: '6 yrs' },
      { name: 'Web Performance & Core Web Vitals', level: 95, experience: '7 yrs' },
      { name: 'WebSockets & Realtime WebRTC', level: 88, experience: '4 yrs' },
      { name: 'Micro-Frontends & Module Federation', level: 86, experience: '3 yrs' }
    ]
  },
  {
    id: 'backend',
    title: 'Backend & Distributed Systems',
    description: 'High-throughput microservices, event-driven pipelines, relational and document datastores.',
    icon: 'Server',
    skills: [
      { name: 'Node.js, Express & Fastify', level: 96, experience: '8 yrs', highlight: true },
      { name: 'Go (Golang) Microservices', level: 89, experience: '4 yrs', highlight: true },
      { name: 'PostgreSQL, Drizzle & Prisma ORM', level: 94, experience: '7 yrs', highlight: true },
      { name: 'Redis Caching & Pub/Sub Queues', level: 92, experience: '6 yrs' },
      { name: 'GraphQL & gRPC Protocols', level: 90, experience: '5 yrs' },
      { name: 'Kafka & Event-Driven Architecture', level: 86, experience: '3 yrs' },
      { name: 'Distributed Consensus & Raft', level: 82, experience: '3 yrs' }
    ]
  },
  {
    id: 'ai-ml',
    title: 'AI, LLMs & Vector Systems',
    description: 'Generative AI integrations, retrieval-augmented generation (RAG), and agentic workflows.',
    icon: 'Bot',
    skills: [
      { name: 'Gemini 2.5/3 Flash & Pro SDKs', level: 96, experience: '3 yrs', highlight: true },
      { name: 'Function Calling & Structured Outputs', level: 95, experience: '3 yrs', highlight: true },
      { name: 'Vector Databases (Pinecone/pgvector/Qdrant)', level: 91, experience: '3 yrs' },
      { name: 'Autonomous Multi-Agent Orchestration', level: 90, experience: '2 yrs', highlight: true },
      { name: 'LangChain, LlamaIndex & DSPy', level: 88, experience: '2 yrs' },
      { name: 'Context Optimization & Token Economy', level: 94, experience: '3 yrs' }
    ]
  },
  {
    id: 'cloud-devops',
    title: 'Cloud, Infrastructure & DevOps',
    description: 'Containerized deployment, cloud-native telemetry, edge compute, and CI/CD automation.',
    icon: 'Cloud',
    skills: [
      { name: 'Docker & Kubernetes (K8s)', level: 90, experience: '6 yrs', highlight: true },
      { name: 'Google Cloud Platform (GCP) & Cloud Run', level: 93, experience: '5 yrs', highlight: true },
      { name: 'AWS (ECS, Lambda, CloudFront, S3)', level: 91, experience: '6 yrs' },
      { name: 'Terraform & Infrastructure-as-Code', level: 86, experience: '4 yrs' },
      { name: 'CI/CD Pipelines (GitHub Actions/ArgoCD)', level: 94, experience: '6 yrs' },
      { name: 'OpenTelemetry & Prometheus/Grafana', level: 88, experience: '4 yrs' }
    ]
  },
  {
    id: 'ui-ux',
    title: 'UI/UX & Product Design',
    description: 'Design systems, high-fidelity interactive prototypes, user ergonomics, and accessibility.',
    icon: 'Palette',
    skills: [
      { name: 'Figma Component Libraries & Tokens', level: 95, experience: '6 yrs', highlight: true },
      { name: 'WCAG 2.2 AA/AAA Accessibility', level: 96, experience: '7 yrs', highlight: true },
      { name: 'Interaction Design & Micro-animations', level: 94, experience: '5 yrs' },
      { name: 'User Research & Rapid Usability Testing', level: 88, experience: '5 yrs' },
      { name: 'Design Systems Governance', level: 92, experience: '5 yrs' }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'aether-pulse',
    title: 'AetherPulse AI',
    tagline: 'Autonomous multi-agent research and reasoning engine',
    description: 'A realtime agentic orchestration platform coordinating recursive web synthesis, multi-model consensus verification, and streaming thought graph visualizers.',
    category: 'ai-systems',
    featured: true,
    stars: 3840,
    bannerGradient: 'from-violet-600 via-indigo-600 to-cyan-500',
    accentColor: '#6366f1',
    tags: ['React 19', 'TypeScript', 'Gemini API', 'Node.js', 'Vector DB', 'Tailwind CSS', 'WebSockets'],
    metrics: [
      { label: 'Latency Reduction', value: '62%' },
      { label: 'Active Researchers', value: '45k+' },
      { label: 'Tokens Processed / Day', value: '1.2B' }
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    githubUrl: 'https://github.com/alexrivera-dev/aetherpulse-ai',
    liveUrl: 'https://aetherpulse.ai.preview',
    caseStudy: {
      overview: 'AetherPulse was created to solve hallucinations and blind spots in single-prompt LLM tasks by introducing hierarchical agent debate with deterministic tool verification.',
      challenge: 'Rendering multi-agent streaming execution graphs with zero UI frame drops while handling 100+ concurrent asynchronous tool execution callbacks.',
      architecture: [
        'Client-side Canvas & SVG state-graph powered by custom WebGL shader pipeline',
        'Distributed Node/Fastify broker coordinating agent task workers via Redis Pub/Sub',
        'Hybrid semantic caching layer reducing redundant LLM inference by 34%',
        'Strict schema validation using Zod and type-safe RPC streaming interfaces'
      ],
      solution: 'Developed an event-driven streaming parser that constructs live reactive DAG nodes on the fly with instantaneous pause/resume checkpoints.',
      impactMetrics: [
        { label: 'Verification Accuracy', value: '98.4%', detail: 'Validated across 10,000 deep research benchmark runs' },
        { label: 'Compute Cost Savings', value: '$180k/yr', detail: 'Achieved through intelligent prompt compression and caching' },
        { label: 'Lighthouse Score', value: '100/100', detail: 'Perfect Performance, Accessibility, and Best Practices' }
      ]
    }
  },
  {
    id: 'luminary-ui',
    title: 'Luminary Design System',
    tagline: 'Accessible enterprise design system & headless tokens',
    description: 'An open-source, mathematically scaled design system featuring 60+ accessible components, dark/light theme switching, and seamless Figma-to-Code synchronization.',
    category: 'ui-ux',
    featured: true,
    stars: 5210,
    bannerGradient: 'from-amber-500 via-rose-500 to-purple-600',
    accentColor: '#f43f5e',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Storybook', 'Figma API', 'NPM'],
    metrics: [
      { label: 'Weekly NPM Downloads', value: '120k+' },
      { label: 'Components', value: '64+' },
      { label: 'Accessibility', value: 'WCAG AAA' }
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    githubUrl: 'https://github.com/alexrivera-dev/luminary-design-system',
    liveUrl: 'https://luminary-ui.dev.preview',
    caseStudy: {
      overview: 'Engineered a unified UI kit and headless token engine adopted across 14 enterprise micro-frontends to eliminate visual drift and improve development velocity.',
      challenge: 'Ensuring zero runtime CSS overhead, full keyboard navigation support, and zero-flicker server-side rendering theme hydration.',
      architecture: [
        'CSS Variable design token pipeline generated automatically from Figma REST API Webhooks',
        'Zero-dependency headless primitives with ARIA attributes compliance',
        'Automated visual regression testing suite running 400+ screenshot snapshots per PR'
      ],
      solution: 'Crafted a compiler that outputs ultra-optimized Tailwind utility classes and polymorphic React wrappers with built-in telemetry.',
      impactMetrics: [
        { label: 'Engineering Velocity', value: '+45%', detail: 'Feature delivery accelerated across 5 engineering squads' },
        { label: 'Bundle Size Reduction', value: '58%', detail: 'Lightweight tree-shaking footprint compared to legacy library' },
        { label: 'Accessibility Violations', value: '0', detail: 'Passed rigorous third-party digital accessibility audits' }
      ]
    }
  },
  {
    id: 'hyperion-cloud',
    title: 'Hyperion Edge Observability',
    tagline: 'Sub-millisecond distributed telemetry & trace visualizer',
    description: 'A cloud-native observability platform capable of ingesting 500,000 metric events per second with live flamegraphs, topological cluster maps, and automated anomaly alerts.',
    category: 'cloud-infra',
    featured: true,
    stars: 2490,
    bannerGradient: 'from-emerald-500 via-teal-600 to-blue-700',
    accentColor: '#10b981',
    tags: ['Go / Golang', 'TypeScript', 'Next.js', 'PostgreSQL', 'ClickHouse', 'Docker', 'D3.js'],
    metrics: [
      { label: 'Ingestion Rate', value: '500k eps' },
      { label: 'Query P99 Latency', value: '14ms' },
      { label: 'Nodes Monitored', value: '8,500+' }
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    githubUrl: 'https://github.com/alexrivera-dev/hyperion-observability',
    liveUrl: 'https://hyperion.cloud.preview',
    caseStudy: {
      overview: 'Hyperion replaces fragmented log viewers with a cohesive real-time distributed tracing engine that automatically detects bottleneck spans across microservices.',
      challenge: 'Rendering dense flamegraphs with 50,000+ spans in the browser at a steady 60 FPS without memory leaks.',
      architecture: [
        'High-speed ingestion pipeline written in Go with Ring Buffer batching',
        'Columnar ClickHouse storage engine configured for tiered SSD compression',
        'D3-powered WebGL canvas trace visualizer with virtualized viewport culling'
      ],
      solution: 'Designed an asynchronous streaming worker thread model that decompresses trace payloads off the main browser thread.',
      impactMetrics: [
        { label: 'Mean Time to Resolution (MTTR)', value: '-70%', detail: 'Cut production incident triage times from 45 min to under 12 min' },
        { label: 'Infrastructure Savings', value: '3.4x', detail: 'Reduced APM vendor subscription overhead significantly' },
        { label: 'Data Retention', value: '365 Days', detail: 'Retained full granularity without aggressive downsampling' }
      ]
    }
  },
  {
    id: 'apex-finance',
    title: 'Apex Institutional Terminal',
    tagline: 'High-frequency algorithmic portfolio & order routing cockpit',
    description: 'An institutional trading terminal with order book depth charts, millisecond price feeds, customizable multi-window workspace layouts, and automated risk parameters.',
    category: 'full-stack',
    featured: true,
    stars: 1850,
    bannerGradient: 'from-blue-600 via-sky-500 to-emerald-400',
    accentColor: '#0284c7',
    tags: ['React 19', 'TypeScript', 'WebSockets', 'Tailwind CSS', 'Fastify', 'Redis', 'Chart.js'],
    metrics: [
      { label: 'Daily Trading Volume', value: '$45M+' },
      { label: 'Render Latency', value: '< 4ms' },
      { label: 'Crash Rate', value: '0.00%' }
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=80',
    githubUrl: 'https://github.com/alexrivera-dev/apex-terminal',
    liveUrl: 'https://apex-terminal.finance.preview',
    caseStudy: {
      overview: 'Built for quantitative traders requiring instantaneous execution confirmation and customizable workspace docking.',
      challenge: 'Synchronizing 20+ real-time tick streams simultaneously without causing browser UI thread lockups.',
      architecture: [
        'Binary WebSocket multiplexer converting JSON payloads to ArrayBuffers',
        'Custom lightweight spatial window manager supporting drag, dock, and split layouts',
        'Optimistic client-side state reconciler with cryptographic order signature validation'
      ],
      solution: 'Implemented delta-update state batches throttled to requestAnimationFrame intervals to guarantee fluid 120Hz monitor support.',
      impactMetrics: [
        { label: 'Order Execution Speed', value: '8ms', detail: 'End-to-end latency from UI click to exchange gateway acknowledge' },
        { label: 'Customer Retention', value: '96%', detail: 'Consistently ranked highest among active proprietary trading desks' },
        { label: 'Zero Memory Growth', value: '24h Run', detail: 'Passed stress tests with 86,400 consecutive seconds of live tick ingestion' }
      ]
    }
  },
  {
    id: 'chronos-spatial',
    title: 'Chronos Spatial Mindmap',
    tagline: 'Infinite collaborative canvas for system architecture & logic',
    description: 'A multi-user infinite whiteboard with real-time cursor synchronizations, live markdown code blocks, automated graph layout algorithms, and instant AI flow generation.',
    category: 'full-stack',
    featured: false,
    stars: 1270,
    bannerGradient: 'from-purple-600 via-pink-600 to-amber-500',
    accentColor: '#a855f7',
    tags: ['React', 'TypeScript', 'Canvas API', 'WebSockets', 'Node.js', 'PostgreSQL', 'Tailwind'],
    metrics: [
      { label: 'Concurrent Users / Room', value: '250+' },
      { label: 'Render Frame Rate', value: '60 FPS' },
      { label: 'Nodes Rendered', value: '10,000+' }
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80',
    githubUrl: 'https://github.com/alexrivera-dev/chronos-spatial',
    liveUrl: 'https://chronos-spatial.dev.preview',
    caseStudy: {
      overview: 'A visual programming and architecture canvas that turns natural language system descriptions into executable diagrams.',
      challenge: 'Handling multi-cursor conflict resolution and spatial tree layouts with thousands of active nodes.',
      architecture: [
        'Custom 2D camera viewport with matrix transformations and spatial indexing',
        'CRDT (Conflict-free Replicated Data Type) synchronization protocol over WebSockets',
        'Local SQLite-in-Wasm cache for instant offline editing and peer mesh fallback'
      ],
      solution: 'Created an intelligent quadtree spatial culling engine that only calculates layout physics for nodes in the active viewport.',
      impactMetrics: [
        { label: 'Sync Latency', value: '18ms', detail: 'Global cursor coordinate broadcast round-trip time' },
        { label: 'Architecture Diagrams Made', value: '85k+', detail: 'Generated by teams at Fortune 500 tech companies' },
        { label: 'Offline Resiliency', value: '100%', detail: 'Seamless offline-to-online reconciliation without data loss' }
      ]
    }
  },
  {
    id: 'pulseflow-telemetry',
    title: 'PulseFlow API Gateway & Rate Engine',
    tagline: 'Distributed rate limiting and token bucket router at edge',
    description: 'A high-throughput edge proxy middleware implementing leaky bucket algorithms, cryptographic JWT auth validation, and dynamic routing based on geographical health checks.',
    category: 'cloud-infra',
    featured: false,
    stars: 940,
    bannerGradient: 'from-cyan-600 via-blue-600 to-indigo-800',
    accentColor: '#06b6d4',
    tags: ['Go', 'Redis', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'TypeScript'],
    metrics: [
      { label: 'Throughput', value: '1.8M req/sec' },
      { label: 'Overhead Added', value: '0.4ms' },
      { label: 'Uptime', value: '100.0%' }
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    githubUrl: 'https://github.com/alexrivera-dev/pulseflow-gateway',
    liveUrl: 'https://pulseflow.io.preview',
    caseStudy: {
      overview: 'An ultra-lightweight distributed API gateway built in Go to replace bulky legacy reverse proxies.',
      challenge: 'Ensuring global synchronization of rate-limit buckets across 12 distributed edge nodes without blocking connection threads.',
      architecture: [
        'Non-blocking async event loop with Go goroutine worker pools',
        'Local Redis cluster integration with atomic Lua scripts for token refills',
        'Custom Prometheus metrics exporter and live web management dashboard'
      ],
      solution: 'Engineered a decentralized gossip protocol for node health checks and adaptive rate shedding during DDoS spikes.',
      impactMetrics: [
        { label: 'DDoS Attacks Mitigated', value: '3,200+', detail: 'Zero false-positive traffic drops during malicious spikes' },
        { label: 'Memory Footprint', value: '18MB', detail: 'Minimal server resource consumption per gateway pod' },
        { label: 'Cold-Start Boot Time', value: '45ms', detail: 'Instant container spin-up in autoscaling environments' }
      ]
    }
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    role: 'Lead Full-Stack Architect & Staff Engineer',
    company: 'Vanguard Systems Labs',
    companyUrl: 'https://vanguard-systems.example.com',
    location: 'San Francisco, CA (Hybrid)',
    period: '2023 — Present',
    type: 'Full-Time / Leadership',
    badge: 'Current Role',
    description: 'Leading a core team of 14 senior engineers building mission-critical distributed web systems, AI reasoning copilot platforms, and cross-platform design architectures.',
    achievements: [
      'Architected the flagship AI Copilot platform serving 120,000+ active enterprise developers, achieving 99.995% uptime SLA.',
      'Spearheaded the migration from a monolithic backend to modular Go and Node.js microservices, cutting P99 API latency by 54%.',
      'Designed and instituted the internal design system and TypeScript style guide adopted across 8 distinct business units.',
      'Mentored 6 engineers to Senior and Staff promotions and led the tech interview committee.'
    ],
    technologies: ['React 19', 'Next.js', 'TypeScript', 'Node.js', 'Go', 'Gemini API', 'PostgreSQL', 'Docker', 'Kubernetes', 'GCP']
  },
  {
    id: 'exp-2',
    role: 'Senior Full-Stack Engineer & Frontend Tech Lead',
    company: 'Chronicle Data Technologies',
    companyUrl: 'https://chronicle-data.example.com',
    location: 'San Francisco, CA',
    period: '2021 — 2023',
    type: 'Full-Time',
    description: 'Owned the core data analytics dashboard, real-time collaboration engines, and edge routing layers handling millions of daily events.',
    achievements: [
      'Engineered an in-browser WebGL and Canvas data visualizer capable of rendering 100k data points at sustained 60 FPS.',
      'Implemented real-time collaborative state sync using CRDTs and WebSockets, reducing merge conflicts by 92%.',
      'Optimized client bundle sizes from 4.8MB to 420KB via code-splitting, tree-shaking, and lazy font-subset loading.',
      'Established automated visual regression testing with 99.4% test coverage across core checkout and analytics flows.'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'WebGL', 'WebSockets', 'Redis', 'Fastify', 'AWS ECS', 'Jest']
  },
  {
    id: 'exp-3',
    role: 'Full-Stack Software Engineer',
    company: 'Nexus Creative Labs',
    companyUrl: 'https://nexus-creative.example.com',
    location: 'New York, NY (Remote)',
    period: '2019 — 2021',
    type: 'Full-Time',
    description: 'Delivered bespoke web applications, interactive digital experiences, and headless e-commerce architectures for high-growth tech brands.',
    achievements: [
      'Built 18 custom full-stack web applications from conceptual wireframes to production deployment on Google Cloud & AWS.',
      'Authored reusable animation and layout libraries powered by Framer Motion, boosting client site conversion rates by an average of 28%.',
      'Integrated Stripe Billing, GraphQL APIs, and custom headless CMS solutions with zero-downtime deployments.'
    ],
    technologies: ['React', 'Node.js', 'GraphQL', 'Tailwind CSS', 'PostgreSQL', 'Stripe API', 'Framer Motion', 'Figma']
  },
  {
    id: 'exp-4',
    role: 'Frontend Engineer & UI Designer',
    company: 'Aperture Interactive',
    companyUrl: 'https://aperture-interactive.example.com',
    location: 'Austin, TX',
    period: '2018 — 2019',
    type: 'Full-Time',
    description: 'Designed responsive user interfaces and developed interactive web portals with rigorous attention to accessibility and micro-interactions.',
    achievements: [
      'Redesigned the primary SaaS client portal, increasing user task completion rates by 35%.',
      'Implemented full WCAG 2.1 AA accessibility compliance across all public-facing customer web properties.',
      'Collaborated directly with product managers and stakeholders to establish user testing feedback loops.'
    ],
    technologies: ['JavaScript (ES6+)', 'React', 'CSS3 / SASS', 'HTML5', 'Figma', 'Storybook', 'Git']
  }
];

export const EDUCATIONS: Education[] = [
  {
    id: 'edu-1',
    degree: 'Master of Science (M.S.)',
    field: 'Computer Science & Human-Computer Interaction',
    institution: 'University of California, Berkeley',
    location: 'Berkeley, CA',
    period: '2016 — 2018',
    honors: 'Summa Cum Laude / Departmental Honors',
    gpa: '3.94 / 4.00',
    details: [
      'Specialized in Distributed Computing, Reactive UI Architectures, and Visual Computing.',
      'Published research paper on "Sub-second State Synchronization in Collaborative Web Environments".',
      'Graduate Teaching Assistant for CS160: User Interface Design and Development.'
    ]
  },
  {
    id: 'edu-2',
    degree: 'Bachelor of Science (B.S.)',
    field: 'Computer Science & Software Engineering',
    institution: 'University of Washington',
    location: 'Seattle, WA',
    period: '2012 — 2016',
    honors: 'Dean’s List (All Quarters)',
    gpa: '3.88 / 4.00',
    details: [
      'President of the Open Source Developers Club; organized 4 annual university hackathons with 800+ participants.',
      'Capstone Project: Real-time Distributed File System with zero-knowledge encryption.'
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-1',
    title: 'AWS Certified Solutions Architect – Professional',
    issuer: 'Amazon Web Services',
    year: '2024',
    credentialId: 'AWS-PSA-982341-AR',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
  },
  {
    id: 'cert-2',
    title: 'Google Cloud Professional Cloud Architect',
    issuer: 'Google Cloud',
    year: '2024',
    credentialId: 'GCP-PCA-774129-AR',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30'
  },
  {
    id: 'cert-3',
    title: 'Certified Kubernetes Application Developer (CKAD)',
    issuer: 'Linux Foundation / CNCF',
    year: '2023',
    credentialId: 'CKAD-551980-AR',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
  },
  {
    id: 'cert-4',
    title: 'Design Systems & Accessibility Masterclass',
    issuer: 'Interaction Design Foundation (IxDF)',
    year: '2023',
    credentialId: 'IXDF-DS-44102',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Elena Rostova',
    role: 'VP of Engineering',
    company: 'Vanguard Systems Labs',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    projectRef: 'AetherPulse AI & Copilot Suite',
    relationship: 'Managed Alex directly at Vanguard Systems',
    content: 'Alex is in the top 1% of full-stack architects I have worked with in my 18-year career. He effortlessly switches between deep low-level distributed systems performance tuning and crafting breathtaking, ultra-accessible user interfaces. Any team would be extraordinarily lucky to have him.'
  },
  {
    id: 'test-2',
    author: 'Marcus Vance',
    role: 'Co-Founder & Chief Product Officer',
    company: 'Chronicle Data Tech',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    projectRef: 'Hyperion Edge Observability',
    relationship: 'Collaborated on product architecture at Chronicle',
    content: 'Alex has that rare, invaluable superpower: he understands design typography, user ergonomics, and animation as deeply as he understands distributed databases and WebSocket state machines. He elevated our entire company’s engineering bar.'
  },
  {
    id: 'test-3',
    author: 'Sophia Zhang',
    role: 'Head of Product Design',
    company: 'Luminary Systems',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    projectRef: 'Luminary Design System',
    relationship: 'Design System Partner & Colleague',
    content: 'Working with Alex as a designer is pure joy. He never says “that animation is impossible” — instead, he prototypes it mathematically in WebGL or Motion and makes it run at 120 FPS. He bridges the gap between Figma and production better than anyone.'
  },
  {
    id: 'test-4',
    author: 'David Kelling',
    role: 'Director of Cloud Infrastructure',
    company: 'Apex Institutional Financials',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    projectRef: 'Apex Institutional Terminal',
    relationship: 'Client & Enterprise Partner',
    content: 'The institutional terminal Alex engineered handled our multi-million dollar daily trading bursts with zero hiccups and sub-4ms UI response times. His rigor in code quality, type safety, and automated testing gave our executive leadership total confidence.'
  }
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' }
];
