export type Experience = {
  role: string
  company: string
  location?: string
  dates: string
  achievements: string[]
}

export type Project = {
  slug: string
  name: string
  category: string
  domain: string
  role: string
  contribution: string
  description: string
  tech: string[]
  highlights?: string[]
  images?: { src: string; alt: string }[]
  link?: string
  linkLabel?: string
  note?: string
}

/** Prefixes an absolute site path with the deploy base path. */
export const withBase = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')

export const portfolio = {
  name: 'Syed Tahmeer Hussain Naqvi',
  shortName: 'Tahmeer Naqvi',
  title: 'Senior Software Engineer & Backend Systems Architect',
  location: 'Riyadh, Saudi Arabia',
  email: 'tahmeer.110@gmail.com',
  phone: '+966579736404',
  linkedin: 'https://www.linkedin.com/in/syed-tahmeer-hussain-naqvi-0986921a3',
  cvPath: '/Syed Tahmeer Hussain Naqvi - CV.pdf',
  hero:
    'Architecting scalable cloud-native microservices and backend systems for enterprise and consumer platforms across Saudi Arabia.',
  summary:
    'Strategic and results-oriented Senior Software Engineer with over 6 years of progressive experience architecting and delivering enterprise-grade cloud applications and microservices. I bring a proven track record in the Saudi Arabian market — designing scalable systems with NestJS, Node.js, and PHP/Laravel, while optimizing high-traffic infrastructure on Google Cloud Platform. My focus is on bridging technical execution with real market requirements, leading engineering teams, and systematically eliminating technical debt.',
}

export const navItems = [
  { label: 'Overview', href: '/#overview' },
  { label: 'Skills & Services', href: '/#skills' },
  { label: 'Impact Highlights', href: '/#impact' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact', href: '/contact' },
]

export const impacts = [
  {
    icon: 'Network',
    title: 'Enterprise Microservices',
    text: 'Architected scalable NestJS/Node.js microservices using Domain-Driven Design for high-traffic platforms.',
    tag: 'Darent.com',
  },
  {
    icon: 'CloudCog',
    title: 'Cloud Infrastructure',
    text: 'Owned Google Cloud Platform architecture, optimizing performance against cost.',
    tag: 'GCP-first',
  },
  {
    icon: 'Gauge',
    title: 'Performance Optimization',
    text: 'Cut the Darent.com search API from 2–3 minutes to under 2 seconds, and tuned MySQL and Redis for enterprise Laravel systems.',
    tag: 'Darent, EY, GFS',
  },
  {
    icon: 'ShieldCheck',
    title: 'Payments & Real-Time Systems',
    text: 'Integrated PCI-DSS compliant payments and real-time infrastructure across enterprise products.',
    tag: 'Secure & Compliant',
  },
]

export const stats = [
  '6+ Years Experience',
  'Enterprise & Fortune 500 Clients',
  'GCP Cloud Architecture',
  'KSA Market Specialist',
]

export const skills = [
  {
    icon: 'Blocks',
    title: 'Architecture & System Design',
    description: 'Designing reliable systems that stay adaptable as products and teams scale.',
    items: [
      'Microservices Architecture',
      'System Design',
      'Cloud Architecture (GCP)',
      'RESTful APIs',
      'GraphQL',
      'OOP',
      'SOLID Principles',
    ],
  },
  {
    icon: 'ServerCog',
    title: 'Backend & Web Development',
    description: 'Building production-grade services and web platforms with modern frameworks.',
    items: [
      'NestJS',
      'Node.js',
      'PHP',
      'Laravel',
      'C# / .NET',
      'Python',
      'JavaScript',
      'TypeScript',
      'Next.js',
      'React',
      'Vue.js',
      'Angular',
      'Tailwind CSS',
      'WordPress',
      'Shopify',
    ],
  },
  {
    icon: 'Database',
    title: 'Databases & Caching',
    description: 'Making data layers fast, resilient, and ready for high-volume workloads.',
    items: ['MySQL', 'MongoDB', 'Redis', 'Firebase', 'PostgreSQL'],
  },
  {
    icon: 'Sparkles',
    title: 'AI & LLM Engineering',
    description: 'Building AI agents and retrieval systems that are grounded, guarded, and production-minded.',
    items: [
      'AI Agents',
      'RAG Pipelines',
      'LangChain',
      'LangGraph',
      'LlamaIndex',
      'ChromaDB',
      'OpenAI, Claude & Gemini APIs',
      'Ollama',
      'Guardrails',
    ],
  },
  {
    icon: 'Workflow',
    title: 'Specialized Engineering',
    description: 'Connecting security, delivery, payments, and real-time product experiences.',
    items: [
      'WebSockets',
      'Pusher',
      'Stripe & KSA Gateways',
      'OAuth2',
      'Sanctum',
      'Passport',
      'CI/CD Pipelines',
      'Agile/Scrum',
    ],
  },
]

export const experiences: Experience[] = [
  {
    role: 'Senior Software Engineer',
    company: 'DARENT',
    location: 'Riyadh, KSA',
    dates: 'Jan 2026 – Present',
    achievements: [
      'Lead a backend engineering team of 8 on-site in Riyadh for Darent.com, a Saudi real estate rental platform.',
      'Architect and build scalable microservices using NestJS and Node.js, applying Domain-Driven Design.',
      'Optimized the search API, cutting response time from 2–3 minutes to under 2 seconds.',
      'Integrated 3 OTA platform APIs (OYO, Almosafer, Kayak) to sync listings, availability and bookings across channels.',
      'Designed and deployed an internal AI agent for task automation on the OpenAI and Claude APIs with a RAG pipeline.',
    ],
  },
  {
    role: 'Associate Team Lead & Senior Software Engineer',
    company: 'MEEZOTECH',
    dates: 'Mar 2025 – Jan 2026',
    achievements: [
      'Managed and mentored an agile development team, enforcing code quality standards and reviews.',
      'Architected GCP cloud infrastructure, optimizing resource utilization against cloud expenditure.',
      'Designed automated CI/CD pipelines, reducing deployment cycle times and production downtime.',
      'Built Spiders (spiders.sa), a Saudi e-scooter and e-bike rental platform, from scratch in .NET and Angular and took it live.',
    ],
  },
  {
    role: 'Backend Software Engineer (Concurrent Engagement)',
    company: 'TM TECH',
    location: 'Riyadh, KSA (Remote)',
    dates: 'Jun 2025 – Nov 2025',
    achievements: [
      'Designed and optimized secure, high-throughput RESTful APIs for najednation.com and its mobile app.',
      'Conducted query refactoring and bottleneck analysis to scale database response times under heavy load.',
    ],
  },
  {
    role: 'Senior PHP & Laravel Developer',
    company: 'MEEZOTECH',
    dates: 'Jun 2023 – Feb 2025',
    achievements: [
      'Engineered enterprise microservices for high-traffic scenarios through Laravel, MySQL optimization, and Redis caching.',
      'Built low-latency real-time frameworks using Laravel WebSockets, Firebase, and Pusher.',
      'Integrated PCI-DSS compliant financial flows with Stripe, PayPal, and regional Saudi payment methods.',
      'Delivered custom systems for Fortune 500 clients, including EY corporate billing and GFS inventory.',
    ],
  },
  {
    role: 'PHP & Laravel Developer',
    company: 'MEEZOTECH',
    dates: 'Jul 2021 – May 2023',
    achievements: [
      'Accelerated development of core Darent.com features with comprehensive unit testing.',
      'Modernized legacy PHP codebases, reducing technical debt and improving query performance.',
    ],
  },
  {
    role: 'PHP & Laravel Developer',
    company: 'DIGITAL EXPRESS',
    location: 'Karachi, Pakistan',
    dates: 'Apr 2020 – Jun 2021',
    achievements: [
      'Architected a real estate Property Management System with multi-attribute filtering.',
      'Built a secure custom billing application compliant with financial regulatory standards.',
      'Implemented an inventory dashboard with real-time stock tracking.',
    ],
  },
]

export const projects: Project[] = [
  {
    slug: 'darent',
    name: 'Darent.com',
    category: 'Real Estate & Rental Platform',
    domain: 'PropTech / Rentals',
    role: 'Senior Software Engineer',
    contribution:
      'Built scalable microservices architecture using NestJS and DDD to support growing Saudi market traffic.',
    description:
      'A major Saudi rental marketplace connecting travelers with distinctive stays. The engagement spans platform architecture, backend delivery, engineering standards, and close alignment with product stakeholders.',
    tech: ['NestJS', 'Node.js', 'Laravel', 'Next.js', 'React', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Redis', 'GCP', 'DDD'],
    highlights: [
      'Optimized the search API, cutting response time from 2–3 minutes to under 2 seconds.',
      'Lead the backend engineering team of 8 and build microservices in NestJS and Node.js using Domain-Driven Design.',
      'Work across the stack: Laravel backend, Vue.js interfaces, and the bilingual (Arabic and English) Next.js and React web frontend.',
      'Integrated 3 OTA platform APIs (OYO, Almosafer, Kayak) to sync listings, availability and bookings across channels.',
      'Designed and deployed an internal AI agent for task automation on the OpenAI and Claude APIs with a RAG pipeline.',
    ],
    link: 'https://darent.com',
  },
  {
    slug: 'spiders',
    name: 'Spiders.sa',
    category: 'E-Scooter & E-Bike Rental Platform',
    domain: 'Micromobility / Rentals',
    role: 'Associate Team Lead & Senior Software Engineer',
    contribution:
      'Built the platform from scratch in .NET and Angular and took it live for the Saudi market.',
    description:
      'A Saudi e-scooter and e-bike rental platform, built from the first line of code to production launch on a .NET backend with an Angular frontend and SQL Server.',
    tech: ['C#', '.NET', 'Angular', 'SQL Server', 'REST APIs'],
    highlights: [
      'Built the platform from scratch and delivered it to production.',
      'Backend in C# and .NET on SQL Server, including stored procedures and query performance tuning.',
      'Frontend built in Angular.',
    ],
    link: 'https://spiders.sa',
  },
  {
    slug: 'ai-agents-rag',
    name: 'AI Agents & RAG Systems',
    category: 'Generative AI Engineering',
    domain: 'Generative AI / Automation',
    role: 'AI Engineer',
    contribution:
      'Built a multi-agent customer support system and a RAG pipeline with guardrails against prompt injection and hallucination.',
    description:
      'A set of generative AI builds: a multi-agent customer support system, a retrieval-augmented generation pipeline built from scratch and then rebuilt on LlamaIndex and LangChain, and a comparison of hosted and local LLMs.',
    tech: ['Python', 'LangChain', 'LangGraph', 'LlamaIndex', 'ChromaDB', 'Claude API', 'Gemini API', 'Ollama', 'Streamlit'],
    highlights: [
      'Live demo: a chat agent on the Gemini API that answers questions about a rental platform and finds properties by city and budget, choosing its own tools (RAG search, live property search, calculator) and showing each tool call.',
      'Multi-agent customer support system (LangChain, LangGraph): 1 supervisor agent routes requests to 2 specialist agents (Ticket, Email), with automated ticket creation and Gmail SMTP notifications.',
      'RAG pipeline built from scratch (custom embeddings, ChromaDB), then rebuilt with LlamaIndex for retrieval and LangChain for orchestration.',
      '2 guardrails: prompt-injection detection on input and an LLM-as-a-judge grounding check on output to reduce hallucinations.',
      'Compared 2 hosted LLM APIs (Claude, Gemini) with local open-source models on Ollama for cost and performance.',
    ],
    link: 'https://darent-llm-agent.streamlit.app/',
    linkLabel: 'Open live demo',
    note: 'Personal R&D Project',
  },
  {
    slug: 'retail-pos',
    name: 'Retail Inventory & POS',
    category: 'Inventory & Point of Sale',
    domain: 'Retail',
    role: 'Creator & Full-Stack Developer',
    contribution:
      'Designed and built a complete inventory and point-of-sale system for general stores as my own product, from the database design to the sales screen.',
    description:
      'A web-based inventory and point-of-sale system for a retail store: stock and pricing, a fast sales screen with receipts, restock tracking, and profit analytics in one place.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Alpine.js', 'Chart.js', 'Vite'],
    highlights: [
      'Inventory with purchase and selling prices, units (kg, gram, litre, piece), profit margin per item and low-stock alerts.',
      'Sales screen with multiple items per sale, a stock check on every line and numbered receipts.',
      'Each sale is saved in a single database transaction with row locking, so stock and totals stay correct.',
      'Restocking with a full log of quantities and costs.',
      'Dashboard with today\'s sales and profit, a 7-day trend and items running low.',
      'Analytics by date range: revenue, cost, profit, margin, top 5 items by profit and a daily trend.',
      'Item search that supports Urdu names.',
    ],
    images: [
      { src: '/projects/retail-pos-dashboard.jpg', alt: 'Dashboard with today\'s sales, profit, 7-day trend and low-stock list' },
      { src: '/projects/retail-pos-analytics.jpg', alt: 'Profit and analytics page with top items and daily trend' },
      { src: '/projects/retail-pos-inventory.jpg', alt: 'Inventory list with prices, stock, margin and status' },
    ],
    note: 'Personal Project',
  },
  {
    slug: 'catering-management',
    name: 'Catering Management System',
    category: 'Events & Catering Operations',
    domain: 'Catering / Events',
    role: 'Creator & Full-Stack Developer',
    contribution:
      'Designed and built a complete management system for a catering business as my own product: bookings, quotations, invoices, payments and reports.',
    description:
      'A web-based system that runs a catering business end to end: customers and event bookings, a menu with rates, quotations that convert to invoices, payment tracking, an event calendar and reports.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Blade', 'JavaScript', 'FullCalendar'],
    highlights: [
      'Event bookings by type (wedding, mehndi, barat, walima, corporate and more) with a status flow from inquiry to quoted, confirmed and completed.',
      'Quotations built from the menu and its rates, with discount and tax, a printable layout and one-click conversion to an invoice.',
      'Invoices with payments by cash, bank transfer, JazzCash, Easypaisa or cheque, and automatic unpaid, partial and paid status.',
      'Calendar with month, week and list views of all events.',
      'Dashboard with today\'s jobs, upcoming events, monthly sales and outstanding invoices.',
      'Reports by date range: billed, collected and outstanding amounts, events by type and payments received.',
      'Settings for company details, document numbering, tax, terms and bank details, behind a secure login.',
    ],
    images: [
      { src: '/projects/catering-dashboard.jpg', alt: 'Dashboard with upcoming events, monthly sales and outstanding invoices' },
      { src: '/projects/catering-quotation.jpg', alt: 'Quotation with menu items, discount and total' },
      { src: '/projects/catering-calendar.jpg', alt: 'Monthly calendar of catering events' },
      { src: '/projects/catering-reports.jpg', alt: 'Reports with billed, collected and outstanding amounts' },
    ],
    note: 'Personal Project',
  },
  {
    slug: 'ey-billing',
    name: 'EY Corporate Billing System',
    category: 'Enterprise Finance',
    domain: 'Corporate Finance',
    role: 'Senior Laravel Developer',
    contribution: 'Delivered a PCI-DSS compliant billing system for a Fortune 500 client.',
    description:
      'A secure corporate billing solution designed around enterprise financial controls, reliable transaction handling, and operational clarity.',
    tech: ['Laravel', 'MySQL', 'Stripe', 'PCI-DSS'],
    note: 'Enterprise / Confidential Project',
  },
  {
    slug: 'najed-nation',
    name: 'Najed Nation',
    category: 'Fashion E-commerce Platform',
    domain: 'E-commerce / Retail',
    role: 'Backend Software Engineer',
    contribution: 'Designed high-throughput RESTful APIs for web and native mobile applications.',
    description:
      'A premium Saudi fashion commerce platform supported by secure, performance-focused APIs and an optimized data layer built for traffic growth.',
    tech: ['REST APIs', 'MySQL', 'Performance Optimization'],
    link: 'https://najednation.com',
  },
  {
    slug: 'gfs-inventory',
    name: 'GFS Inventory System',
    category: 'Inventory Management',
    domain: 'Enterprise Operations',
    role: 'Senior Laravel Developer',
    contribution: 'Built an inventory system for enterprise-scale stock operations.',
    description:
      'An enterprise inventory platform focused on reliable stock visibility, operational workflows, and efficient high-volume data access.',
    tech: ['Laravel', 'MySQL', 'Redis'],
    note: 'Enterprise / Confidential Project',
  },
  {
    slug: 'ecp-property',
    name: 'ECP Property Management System',
    category: 'Real Estate Tech',
    domain: 'PropTech',
    role: 'PHP & Laravel Developer',
    contribution: 'Built multi-attribute property filtering and a full management dashboard.',
    description:
      'A custom real estate operations platform featuring flexible property discovery, management workflows, and streamlined administration.',
    tech: ['PHP', 'Laravel', 'MySQL'],
  },
]

export const philosophy = [
  'Build for scale from day one, but ship pragmatically.',
  'Reduce technical debt continuously, not reactively.',
  'Use API-first thinking for long-term platform flexibility.',
  'Treat reliability and performance as features, not afterthoughts.',
  'Invest in mentorship and code quality—they compound over time.',
]

export const education = {
  degree: 'B.S. Computer Science',
  school: 'Dawood University of Engineering & Technology',
  year: 'Graduated 2023',
}

export const languages = [
  'English — Professional Working Proficiency',
  'Urdu — Native Proficiency',
]
