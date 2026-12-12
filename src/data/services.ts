import type { IconName } from "@/components/Icon";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  group: "Build" | "Intelligence & cloud" | "Business systems" | "Advisory";
  summary: string;
  intro: string;
  deliverables: string[];
  outcomes: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    icon: "code",
    group: "Build",
    summary: "Software shaped around how your business actually works, not the other way round.",
    intro:
      "When off-the-shelf tools force workarounds, we design and build software that fits your processes, scales with your team and stays maintainable for years.",
    deliverables: ["Requirement discovery and system design", "Web, desktop and backend applications", "Modular architecture with clean APIs", "Automated testing and CI/CD", "Documentation and handover"],
    outcomes: ["Fewer manual steps and spreadsheets", "One source of truth for your data", "A codebase you own outright"],
    stack: ["TypeScript", "Node.js", "Python", "Java", "PostgreSQL"],
  },
  {
    slug: "website-development",
    title: "Website Development",
    icon: "globe",
    group: "Build",
    summary: "Fast, accessible, search-ready websites that turn visitors into enquiries.",
    intro:
      "We build marketing sites and web portals that load quickly, rank well and are easy for your team to update without a developer.",
    deliverables: ["Information architecture and content structure", "Responsive design and development", "CMS integration", "Technical SEO and Core Web Vitals tuning", "Analytics and conversion tracking"],
    outcomes: ["Better search visibility", "Faster pages on every device", "Content your team can edit"],
    stack: ["Next.js", "React", "Laravel", "Headless CMS"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    icon: "smartphone",
    group: "Build",
    summary: "Native and cross-platform apps for Android and iOS, built for daily use.",
    intro:
      "From customer apps to field-team tools, we ship mobile products with offline support, push notifications and the polish people expect from apps they open every day.",
    deliverables: ["Android and iOS apps", "Cross-platform builds with Flutter or React Native", "Offline sync and push notifications", "App Store and Play Store release", "Crash reporting and analytics"],
    outcomes: ["One codebase for both platforms where it fits", "Reliable performance on mid-range phones", "Smooth store approvals"],
    stack: ["Flutter", "React Native", "Kotlin", "Swift"],
  },
  {
    slug: "ai-machine-learning",
    title: "AI & Machine Learning",
    icon: "brain",
    group: "Intelligence & cloud",
    summary: "Practical AI that answers questions, predicts demand and removes repetitive work.",
    intro:
      "We identify where AI genuinely pays off in your operations, then build and deploy models, assistants and document pipelines that work with your existing systems.",
    deliverables: ["AI opportunity assessment", "Generative AI assistants grounded in your data", "Forecasting and classification models", "Document extraction and processing", "Model monitoring and evaluation"],
    outcomes: ["Faster answers for customers and staff", "Less time on data entry", "Decisions backed by data"],
    stack: ["Python", "PyTorch", "TensorFlow", "LLM APIs", "Vector databases"],
  },
  {
    slug: "cloud-computing",
    title: "Cloud Computing",
    icon: "cloud",
    group: "Intelligence & cloud",
    summary: "Cloud architecture, migration and operations on AWS, Google Cloud and Azure.",
    intro:
      "We plan and run cloud infrastructure that is secure by default, scales with demand and keeps monthly bills predictable.",
    deliverables: ["Cloud readiness assessment", "Migration from on-premise or between clouds", "Infrastructure as code", "Monitoring, backups and disaster recovery", "Cost optimisation reviews"],
    outcomes: ["Higher uptime", "Lower infrastructure cost", "Environments you can rebuild in minutes"],
    stack: ["AWS", "Google Cloud", "Azure", "Terraform", "Kubernetes"],
  },
  {
    slug: "database-management",
    title: "Database Management",
    icon: "database",
    group: "Intelligence & cloud",
    summary: "Database design, tuning, migration and care for data you can't afford to lose.",
    intro:
      "We design schemas that hold up under growth, fix slow queries, and put backups and replication in place so your data stays safe and fast.",
    deliverables: ["Schema design and data modelling", "Performance tuning and indexing", "Migration and consolidation", "Backup, replication and recovery plans", "Ongoing administration"],
    outcomes: ["Faster queries", "Clean, consistent data", "Tested recovery procedures"],
    stack: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    slug: "erp-software-development",
    title: "ERP Software Development",
    icon: "layers",
    group: "Business systems",
    summary: "ERP systems that connect purchasing, inventory, production, sales and accounts.",
    intro:
      "We build and customise ERP platforms around your workflows so every department works from the same live data.",
    deliverables: ["Process mapping across departments", "Modules for procurement, inventory, sales and finance", "Role-based access and approvals", "Data migration from legacy systems", "Training and rollout support"],
    outcomes: ["Real-time visibility across the business", "Fewer reconciliation errors", "Faster month-end close"],
    stack: ["Laravel", "Node.js", "PostgreSQL", "React"],
  },
  {
    slug: "crm-development",
    title: "CRM Development",
    icon: "users",
    group: "Business systems",
    summary: "CRMs that track every lead, deal and customer conversation in one place.",
    intro:
      "We build CRMs that match your sales process, connect to your phone, email and WhatsApp channels, and give managers a clear view of the pipeline.",
    deliverables: ["Lead capture and assignment", "Pipeline and deal tracking", "Email, SMS and WhatsApp integration", "Customer support ticketing", "Sales dashboards and reports"],
    outcomes: ["No lost leads", "Shorter sales cycles", "Accurate forecasts"],
    stack: ["React", "Node.js", "PostgreSQL", "REST APIs"],
  },
  {
    slug: "hr-management-software",
    title: "HR Management Software",
    icon: "badge",
    group: "Business systems",
    summary: "HR software for attendance, leave, payroll, onboarding and performance.",
    intro:
      "We build HRMS platforms that take routine HR work off spreadsheets and give employees a self-service portal they actually use.",
    deliverables: ["Employee records and documents", "Attendance and leave management", "Payroll processing and payslips", "Onboarding and exit workflows", "Performance reviews"],
    outcomes: ["Accurate payroll every month", "Less HR admin", "Happier, better-informed employees"],
    stack: ["Laravel", "React", "MySQL", "Mobile apps"],
  },
  {
    slug: "finance-accounting-software",
    title: "Finance & Accounting Software",
    icon: "wallet",
    group: "Business systems",
    summary: "Invoicing, ledgers, GST-ready billing and financial reporting built to your rules.",
    intro:
      "We build finance tools that automate billing, reconcile payments and produce the reports your accountants and auditors need.",
    deliverables: ["Invoicing and billing", "Accounts payable and receivable", "Tax-compliant reports", "Bank and payment gateway reconciliation", "Management dashboards"],
    outcomes: ["Faster collections", "Fewer manual entries", "Audit-ready records"],
    stack: ["Node.js", "PostgreSQL", "Payment gateways", "React"],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    icon: "workflow",
    group: "Business systems",
    summary: "Automate approvals, notifications, reports and hand-offs between your tools.",
    intro:
      "We find the repetitive tasks that slow your team down and replace them with reliable automated workflows.",
    deliverables: ["Workflow audit", "Approval and notification flows", "Scheduled reports", "Integration between existing tools", "AI-assisted document handling"],
    outcomes: ["Hours saved every week", "Fewer human errors", "Processes that run on time"],
    stack: ["Node.js", "Python", "Webhooks", "AI APIs"],
  },
  {
    slug: "api-integration",
    title: "API Integration",
    icon: "plug",
    group: "Build",
    summary: "Connect payment gateways, logistics, ERPs and third-party platforms reliably.",
    intro:
      "We design and build APIs and integrations that keep your systems in sync, with proper error handling, retries and monitoring.",
    deliverables: ["REST and GraphQL API design", "Payment, SMS, email and logistics integrations", "ERP and CRM connectors", "Webhooks and event pipelines", "API documentation"],
    outcomes: ["Data flows without copy-paste", "Fewer failed transactions", "Partners can integrate with you easily"],
    stack: ["Node.js", "Python", "OpenAPI", "Message queues"],
  },
  {
    slug: "e-commerce-development",
    title: "E-Commerce Development",
    icon: "cart",
    group: "Build",
    summary: "Online stores and marketplaces with fast checkout and clean back-office tools.",
    intro:
      "We build e-commerce experiences that load fast, convert well and connect to inventory, payments and shipping from day one.",
    deliverables: ["Storefront design and development", "Catalogue, cart and checkout", "Payment and shipping integration", "Order and inventory management", "Marketing and analytics setup"],
    outcomes: ["Higher conversion rates", "Fewer abandoned carts", "Inventory that stays accurate"],
    stack: ["Next.js", "Shopify", "WooCommerce", "Custom backends"],
  },
  {
    slug: "saas-application-development",
    title: "SaaS Application Development",
    icon: "boxes",
    group: "Build",
    summary: "Multi-tenant SaaS products, from first version to paying customers.",
    intro:
      "We help founders and enterprises turn an idea into a subscription product, with billing, tenant isolation and the admin tools you need to run it.",
    deliverables: ["Product scoping and MVP plan", "Multi-tenant architecture", "Subscription billing", "Admin and analytics consoles", "Scaling and reliability work"],
    outcomes: ["Faster time to market", "A product ready to scale", "Clear metrics from launch"],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "AWS"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    icon: "pen",
    group: "Build",
    summary: "Research-led interface design that makes complex software easy to use.",
    intro:
      "We research how people use your product, then design interfaces and design systems that reduce training time and support requests.",
    deliverables: ["User research and journey mapping", "Wireframes and clickable prototypes", "Visual design and design systems", "Usability testing", "Accessibility review"],
    outcomes: ["Faster task completion", "Fewer support tickets", "A consistent product experience"],
    stack: ["Figma", "Design systems", "Prototyping"],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    icon: "compass",
    group: "Advisory",
    summary: "Independent advice on technology choices, architecture and vendor selection.",
    intro:
      "We review your current systems, identify risks and opportunities, and give you a clear, prioritised technology roadmap.",
    deliverables: ["Technology and architecture audit", "Build-versus-buy analysis", "Vendor and platform selection", "Technology roadmap", "Team and process recommendations"],
    outcomes: ["Confident technology decisions", "Lower long-term costs", "A plan everyone agrees on"],
    stack: ["Architecture reviews", "Cloud", "Security"],
  },
  {
    slug: "cybersecurity-solutions",
    title: "Cybersecurity Solutions",
    icon: "shield",
    group: "Intelligence & cloud",
    summary: "Security reviews, hardening and monitoring for applications and infrastructure.",
    intro:
      "We assess your applications and infrastructure for weaknesses, fix what matters most first, and put monitoring in place to catch problems early.",
    deliverables: ["Application security review", "Infrastructure hardening", "Access control and identity setup", "Backup and incident response planning", "Security monitoring"],
    outcomes: ["Reduced attack surface", "Clear incident procedures", "Stronger customer trust"],
    stack: ["OWASP practices", "Cloud security", "SSO and MFA"],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    icon: "sparkles",
    group: "Advisory",
    summary: "Move paper-based and legacy processes onto modern, connected digital systems.",
    intro:
      "We work with leadership and teams to modernise how the business operates, one measurable step at a time.",
    deliverables: ["Current-state assessment", "Transformation roadmap", "Legacy system modernisation", "Change management and training", "Success metrics and reporting"],
    outcomes: ["Faster operations", "Better customer experience", "Data-driven management"],
    stack: ["Cloud", "ERP", "Automation", "AI"],
  },
];

export const serviceGroups = ["Build", "Intelligence & cloud", "Business systems", "Advisory"] as const;
export const getService = (slug: string) => services.find((s) => s.slug === slug);
