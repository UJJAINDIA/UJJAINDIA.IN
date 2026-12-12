import type { Faq } from "../faqs";

export type Feature = { title: string; text: string };
export type ServiceDetail = { overview: string[]; features: Feature[]; faqs: Faq[] };

export const serviceDetails: Record<string, ServiceDetail> = {
  "custom-software-development": {
    overview: [
      "Most growing businesses reach a point where spreadsheets, email threads and a patchwork of subscriptions stop keeping up. Custom software replaces those workarounds with a single system that follows your own approval chains, pricing rules and reporting needs.",
      "We start by mapping how work actually moves through your teams, then design a modular application that can begin small and grow. Every project ships with automated tests, deployment pipelines and documentation, so the system stays maintainable long after launch.",
    ],
    features: [
      { title: "Process-first discovery", text: "Workshops with the people who do the work, turned into user journeys, data models and a phased release plan." },
      { title: "Modular architecture", text: "Clear service boundaries and versioned APIs, so new modules can be added without rewriting what already works." },
      { title: "Role-based access", text: "Permissions that mirror your organisation, with audit logs for every sensitive change." },
      { title: "Integrations included", text: "Connections to accounting, payment, messaging and legacy systems planned from day one, not bolted on later." },
    ],
    faqs: [
      { q: "When is custom software better than an off-the-shelf product?", a: "When your process is a competitive advantage, when licence costs grow with every user, or when you are stitching three or more tools together to get one job done." },
      { q: "Can you take over an existing application?", a: "Yes. We begin with a code and infrastructure audit, fix the riskiest issues first and then continue feature work." },
      { q: "How do you keep the budget under control?", a: "We release in two-week increments against a prioritised backlog, so you decide what gets built next and can stop at any useful point." },
    ],
  },
  "website-development": {
    overview: [
      "Your website is often the first conversation a customer has with your business. It needs to load in under two seconds on a mid-range phone, explain what you do in plain words and make it easy to get in touch.",
      "We plan the content structure before design, build on modern frameworks with server rendering for search visibility, and connect a content management system so your marketing team can publish without waiting on developers.",
    ],
    features: [
      { title: "Core Web Vitals tuned", text: "Optimised images, fonts and scripts so pages pass Google's speed and stability checks." },
      { title: "SEO foundations", text: "Clean URLs, structured data, sitemaps, metadata and internal linking set up properly from launch." },
      { title: "Editable content", text: "A headless or traditional CMS configured with the fields your team needs and nothing they don't." },
      { title: "Conversion tracking", text: "Enquiry forms, WhatsApp clicks and calls measured in analytics so you know what brings leads." },
    ],
    faqs: [
      { q: "Will I be able to update the website myself?", a: "Yes. We set up a CMS and give your team a short training session and written guide." },
      { q: "Do you redesign existing websites?", a: "Yes. We keep the URLs and content that already rank, set up redirects for anything that moves and improve the rest." },
      { q: "Is hosting included?", a: "We can host and maintain the site for you, or deploy it to your own cloud account. Either way you keep full ownership." },
    ],
  },
  "mobile-app-development": {
    overview: [
      "A good mobile app earns a place on the home screen by doing one job faster than anything else. We design around that job, whether it is booking, ordering, tracking a delivery or checking stock on the shop floor.",
      "Depending on your needs we build cross-platform apps with Flutter or React Native, or fully native apps for Android and iOS. We handle store listings, review guidelines, push notifications, analytics and crash reporting through to launch.",
    ],
    features: [
      { title: "Android and iOS from one team", text: "Shared design system and business logic, with platform-specific polish where it matters." },
      { title: "Offline-ready", text: "Local storage and background sync for field teams and areas with patchy connectivity." },
      { title: "Push and in-app messaging", text: "Segmented notifications that bring users back without overwhelming them." },
      { title: "Store launch support", text: "Listings, screenshots, privacy declarations and review submissions handled for both stores." },
    ],
    faqs: [
      { q: "Should we build native or cross-platform?", a: "Cross-platform suits most business apps and saves time. Native makes sense for heavy graphics, advanced camera work or deep hardware access." },
      { q: "Do you publish the app under our account?", a: "Yes. The app is published under your developer accounts so you own the listing, reviews and users." },
      { q: "Can the app share a backend with our website?", a: "Yes. We usually build one API that serves the website, the app and any admin dashboards." },
    ],
  },
  "ai-machine-learning": {
    overview: [
      "AI is most useful when it removes a specific, repetitive task: reading invoices, answering the same customer questions, sorting tickets or forecasting next month's demand. We start with that task and a measurable target, not with a model.",
      "Our team builds assistants on large language models, trains prediction models on your historical data and wires both into the tools your staff already use. Human review steps, usage limits and monitoring are part of every deployment.",
    ],
    features: [
      { title: "AI assistants", text: "Chat and voice assistants that answer from your own documents and data, with sources shown." },
      { title: "Document understanding", text: "Extraction of fields from invoices, forms, IDs and contracts into structured records." },
      { title: "Forecasting models", text: "Demand, churn and cash-flow predictions trained and validated on your history." },
      { title: "Responsible rollout", text: "Evaluation sets, human approval for risky actions, cost tracking and data privacy controls." },
    ],
    faqs: [
      { q: "Is our data used to train public models?", a: "No. We use providers and settings that keep your data private, and we can deploy open models in your own cloud when required." },
      { q: "How do we know the AI is accurate enough?", a: "Before launch we test against a set of real examples and agree a pass mark with you. Accuracy is tracked after launch too." },
      { q: "What does a first AI project look like?", a: "Usually a four to six week pilot on one workflow, measured against the current manual process." },
    ],
  },
  "cloud-computing": {
    overview: [
      "Cloud infrastructure should make releases routine and outages rare. We design, migrate and run environments on AWS, Azure and Google Cloud that scale with traffic and keep monthly bills predictable.",
      "Infrastructure is written as code, every change goes through a pipeline, and monitoring alerts the right person before customers notice a problem. We also review existing setups to cut waste and close security gaps.",
    ],
    features: [
      { title: "Migration planning", text: "Application-by-application assessment, with a cut-over plan that keeps downtime to minutes." },
      { title: "Infrastructure as code", text: "Terraform or native templates so environments are reproducible and reviewable." },
      { title: "CI/CD pipelines", text: "Automated build, test and deploy with one-click rollback." },
      { title: "Cost optimisation", text: "Right-sizing, reserved capacity and storage tiering to reduce monthly spend." },
    ],
    faqs: [
      { q: "Which cloud provider should we choose?", a: "It depends on your existing tools, team skills and compliance needs. We compare options against your workload before recommending one." },
      { q: "Can you reduce our current cloud bill?", a: "Often, yes. A cost review typically finds idle resources, oversized servers and storage that can move to cheaper tiers." },
      { q: "Do you provide 24/7 monitoring?", a: "We offer managed support plans with alerting and agreed response times." },
    ],
  },
  "database-management": {
    overview: [
      "Slow reports, timeouts at month-end and duplicate customer records usually trace back to the database. We design schemas that match how your data is used, and tune existing databases so queries stay fast as volume grows.",
      "We also set up backups you have actually tested, replication for high availability, and access controls that keep sensitive data visible only to the people who need it.",
    ],
    features: [
      { title: "Schema design", text: "Normalised models with the right indexes, constraints and naming for long-term clarity." },
      { title: "Performance tuning", text: "Query analysis, indexing and caching that turn minutes into milliseconds." },
      { title: "Backup and recovery", text: "Automated backups with regular restore drills and documented recovery times." },
      { title: "Data migration", text: "Safe moves between versions, engines or clouds with validation at every step." },
    ],
    faqs: [
      { q: "Which databases do you work with?", a: "PostgreSQL, MySQL, SQL Server, MongoDB and Redis most often, plus managed cloud services." },
      { q: "Can you clean up duplicate or messy data?", a: "Yes. We write repeatable cleansing scripts and add rules so the same problems don't return." },
      { q: "Will migration cause downtime?", a: "We plan migrations with replication and staged cut-overs to keep downtime minimal, usually outside business hours." },
    ],
  },
  "erp-software-development": {
    overview: [
      "An ERP connects purchasing, inventory, production, sales and accounts so every department works from the same numbers. Generic ERPs often need heavy customisation; a tailored ERP fits your workflow from the start.",
      "We build ERPs in phases, beginning with the module that causes the most pain, and integrate GST invoicing, e-way bills, barcode scanning and your existing accounting software where needed.",
    ],
    features: [
      { title: "Phased rollout", text: "Start with one or two modules, prove value, then extend to the rest of the business." },
      { title: "Indian compliance", text: "GST-ready invoicing, e-invoicing and e-way bill integration built in." },
      { title: "Approval workflows", text: "Configurable multi-level approvals for purchase orders, discounts and payments." },
      { title: "Live dashboards", text: "Stock, orders, receivables and production status visible in real time." },
    ],
    faqs: [
      { q: "How long does an ERP project take?", a: "A first module typically goes live in 8 to 12 weeks. A full ERP rolls out over several phases." },
      { q: "Can you migrate data from Tally or spreadsheets?", a: "Yes. We import masters and opening balances and can keep Tally in sync if your accountants prefer it." },
      { q: "Will the ERP work on mobile?", a: "Yes. Key screens such as approvals, stock checks and sales orders are designed for phones and tablets." },
    ],
  },
  "crm-development": {
    overview: [
      "Leads arrive from your website, WhatsApp, phone calls, marketplaces and walk-ins. A CRM built for your sales process captures every one, assigns it to the right person and reminds them to follow up.",
      "We design pipelines that match your sales stages, connect messaging channels, generate quotations in your format and give managers a clear view of conversion and revenue forecasts.",
    ],
    features: [
      { title: "Lead capture everywhere", text: "Website forms, WhatsApp, IndiaMART, Facebook and call logs flow into one inbox." },
      { title: "Automatic assignment", text: "Round-robin or rule-based routing so no lead waits for an owner." },
      { title: "Follow-up discipline", text: "Reminders, task lists and overdue alerts for every open deal." },
      { title: "Quotations in a click", text: "Branded quotes and proformas generated from the deal, shared on WhatsApp or email." },
    ],
    faqs: [
      { q: "Why not just use a popular CRM?", a: "Many teams do, and we can integrate one. A custom CRM makes sense when your process, pricing or integrations don't fit standard tools." },
      { q: "Can the CRM send WhatsApp messages?", a: "Yes, through the official WhatsApp Business API with approved templates." },
      { q: "Can sales staff use it on the move?", a: "Yes. We provide a mobile-friendly interface or a dedicated app with call logging." },
    ],
  },
  "hr-management-software": {
    overview: [
      "HR teams lose days each month to attendance sheets, leave registers and payroll spreadsheets. HR software brings those records together, applies your policies automatically and gives employees self-service access.",
      "We support shift rosters, geo-fenced or biometric attendance, statutory deductions such as PF, ESI and professional tax, and onboarding checklists that make a new joiner's first week smoother.",
    ],
    features: [
      { title: "Attendance and shifts", text: "Biometric, mobile or geo-fenced check-ins with shift and overtime rules." },
      { title: "Leave policies", text: "Accruals, carry-forward and approval chains configured to your policy." },
      { title: "Payroll and compliance", text: "Salary structures, PF, ESI, TDS and payslips generated each cycle." },
      { title: "Employee self-service", text: "Staff view payslips, apply for leave and update details from their phone." },
    ],
    faqs: [
      { q: "Can it connect to our biometric machines?", a: "Most common devices can be integrated. We confirm compatibility during discovery." },
      { q: "Does it handle multiple branches?", a: "Yes. Policies, holidays and approvers can differ by branch or department." },
      { q: "Is employee data secure?", a: "Access is role-based, sensitive fields are encrypted, and every change is logged." },
    ],
  },
  "finance-accounting-software": {
    overview: [
      "Finance teams need accurate numbers fast, without chasing departments for invoices and receipts. We build finance tools that automate invoicing, track receivables, reconcile bank statements and produce reports leadership can trust.",
      "Our systems integrate with your ERP, payment gateways and banks, and follow Indian tax requirements for GST and TDS while supporting multiple currencies for export businesses.",
    ],
    features: [
      { title: "Automated invoicing", text: "Recurring and milestone invoices generated and sent with payment links." },
      { title: "Receivables tracking", text: "Ageing reports and automatic payment reminders by email and WhatsApp." },
      { title: "Bank reconciliation", text: "Statement imports matched against entries, with exceptions flagged for review." },
      { title: "Management reports", text: "Profit and loss, cash flow and budget variance at the click of a button." },
    ],
    faqs: [
      { q: "Will this replace our accounting package?", a: "Not necessarily. Many clients keep Tally or Zoho Books for statutory books and use our tools for operations and reporting." },
      { q: "Can it handle multiple companies?", a: "Yes. Group companies, branches and consolidated reports are supported." },
      { q: "How do you protect financial data?", a: "Encryption, role-based access, approval workflows and full audit trails are standard." },
    ],
  },
  "business-automation": {
    overview: [
      "Copying data between systems, sending the same reminder emails and compiling weekly reports by hand are perfect jobs for automation. We find those repetitive steps and replace them with reliable workflows.",
      "Automations run on schedules or events, log every action and alert a person when something needs judgement. The result is fewer errors and hours returned to your team each week.",
    ],
    features: [
      { title: "Workflow audit", text: "We measure where time goes and rank automation opportunities by hours saved." },
      { title: "Event-driven flows", text: "Actions triggered by form submissions, payments, status changes or schedules." },
      { title: "Human in the loop", text: "Approval steps and exception queues for anything that needs a decision." },
      { title: "Monitoring and logs", text: "Every run recorded, with alerts when a step fails." },
    ],
    faqs: [
      { q: "Do we need to replace our existing tools?", a: "No. Automation usually connects the tools you already use through their APIs." },
      { q: "What should we automate first?", a: "High-volume, rule-based tasks with clear inputs, such as order entry, reminders and report generation." },
      { q: "Can AI be part of the automation?", a: "Yes, for steps such as reading documents or classifying messages, with human review where needed." },
    ],
  },
  "api-integration": {
    overview: [
      "Modern businesses run on many systems that rarely talk to each other. We design and build APIs and integrations that move data reliably between your website, apps, ERP, payment gateways, logistics partners and government portals.",
      "Integrations are built with retries, idempotency and monitoring, so a temporary outage at one provider does not leave your records out of sync.",
    ],
    features: [
      { title: "API design", text: "Well-documented REST or GraphQL APIs with versioning and authentication." },
      { title: "Payment gateways", text: "Razorpay, PayU, Stripe, UPI and bank integrations with webhook handling." },
      { title: "Logistics and messaging", text: "Shiprocket, Delhivery, WhatsApp, SMS and email providers connected." },
      { title: "Resilient syncing", text: "Queues, retries and reconciliation jobs that keep systems consistent." },
    ],
    faqs: [
      { q: "Can you integrate with government portals?", a: "Yes, where public APIs exist, such as GST e-invoicing and e-way bills." },
      { q: "Do you provide API documentation?", a: "Yes. Every API ships with interactive documentation and example requests." },
      { q: "What happens if a third-party service goes down?", a: "Requests are queued and retried, and you are alerted if a backlog builds up." },
    ],
  },
  "e-commerce-development": {
    overview: [
      "Selling online means more than a product catalogue. Customers expect fast pages, accurate stock, smooth UPI and card checkout and clear delivery updates. We build stores that handle all of it and scale through sale seasons.",
      "Whether you need a Shopify setup, a headless storefront or a fully custom marketplace, we connect inventory, payments, shipping and marketing tools so orders flow without manual re-entry.",
    ],
    features: [
      { title: "Fast storefronts", text: "Server-rendered product pages optimised for speed and search." },
      { title: "Checkout that converts", text: "UPI, cards, wallets, COD and EMI with minimal steps." },
      { title: "Inventory sync", text: "Stock levels shared across your store, marketplaces and physical outlets." },
      { title: "Growth tools", text: "Coupons, abandoned-cart reminders, reviews and loyalty points." },
    ],
    faqs: [
      { q: "Shopify or custom build?", a: "Shopify is quick and reliable for standard retail. Custom or headless builds suit complex catalogues, B2B pricing or marketplace models." },
      { q: "Can you connect Amazon and Flipkart listings?", a: "Yes, through channel management integrations that keep stock and orders in sync." },
      { q: "Do you handle payment gateway setup?", a: "Yes. We integrate the gateway and test refunds, failures and webhooks before launch." },
    ],
  },
  "saas-application-development": {
    overview: [
      "Turning a product idea into a SaaS business requires solid multi-tenant architecture, subscription billing, onboarding and analytics from the first release. We build that foundation so you can focus on customers.",
      "We help founders shape a lean first version, launch it to early users and iterate based on usage data, while keeping the codebase ready for scale.",
    ],
    features: [
      { title: "Multi-tenant core", text: "Tenant isolation, custom domains and per-tenant configuration." },
      { title: "Subscription billing", text: "Plans, trials, upgrades, invoices and dunning with Razorpay or Stripe." },
      { title: "Onboarding flows", text: "Guided setup and in-app help that shorten time to first value." },
      { title: "Product analytics", text: "Feature usage, retention and revenue metrics built in from day one." },
    ],
    faqs: [
      { q: "How quickly can we launch a first version?", a: "A focused first version often launches in 10 to 14 weeks, depending on scope." },
      { q: "Do we own the product code?", a: "Yes, completely. We can also help you hire and hand over to an in-house team later." },
      { q: "Can you help with pricing and plans?", a: "We share what we see working in similar products and build the billing system to make experimenting easy." },
    ],
  },
  "ui-ux-design": {
    overview: [
      "Good design makes software feel obvious. We research how your users think, design flows that remove friction and build a visual language that reflects your brand across web and mobile.",
      "Deliverables include clickable prototypes tested with real users and a component-based design system that keeps future screens consistent and speeds up development.",
    ],
    features: [
      { title: "User research", text: "Interviews, analytics review and usability tests that reveal real pain points." },
      { title: "Wireframes and prototypes", text: "Clickable flows validated before a line of code is written." },
      { title: "Design systems", text: "Reusable components, tokens and guidelines in Figma and code." },
      { title: "Accessibility", text: "Colour contrast, keyboard access and screen-reader support built in." },
    ],
    faqs: [
      { q: "Do you redesign existing products?", a: "Yes. We audit the current experience, prioritise fixes and redesign in stages to avoid disrupting users." },
      { q: "What tools do you use?", a: "Figma for design and prototyping, plus analytics and testing tools for research." },
      { q: "Can your designers work with our developers?", a: "Yes. We hand over annotated designs and stay available during development." },
    ],
  },
  "it-consulting": {
    overview: [
      "Technology decisions are expensive to reverse. Our consultants help you choose the right platforms, plan architecture, estimate budgets and avoid common pitfalls before you commit.",
      "Engagements range from a one-week technology audit to an ongoing fractional CTO arrangement for companies building their first in-house team.",
    ],
    features: [
      { title: "Technology audits", text: "Independent review of code, infrastructure, security and team practices." },
      { title: "Architecture planning", text: "Target architecture and roadmap aligned to business goals and budget." },
      { title: "Vendor selection", text: "Requirements, shortlists and evaluations for software and service providers." },
      { title: "Fractional CTO", text: "Senior technical leadership a few days a month, without a full-time hire." },
    ],
    faqs: [
      { q: "Will you recommend your own services?", a: "Only when they are the best fit. Our audits list options, including off-the-shelf tools and other vendors." },
      { q: "What do we receive at the end of an audit?", a: "A written report with findings ranked by risk and a practical action plan." },
      { q: "Can you help us hire developers?", a: "Yes. We can define roles, run technical interviews and help onboard new hires." },
    ],
  },
  "cybersecurity-solutions": {
    overview: [
      "A single breach can cost customer trust that took years to build. We help businesses find and fix weaknesses in applications, cloud setups and internal processes before attackers do.",
      "Our work covers vulnerability assessments, secure development practices, access management and incident readiness, in line with expectations from customers, auditors and India's data protection law.",
    ],
    features: [
      { title: "Vulnerability assessment", text: "Testing of web apps, APIs and cloud configurations against common attack patterns." },
      { title: "Secure development", text: "Code reviews, dependency scanning and security checks in your pipelines." },
      { title: "Access control", text: "Single sign-on, multi-factor authentication and least-privilege roles." },
      { title: "Incident readiness", text: "Logging, alerting, backup drills and a written response plan." },
    ],
    faqs: [
      { q: "How often should we test our applications?", a: "At least yearly, and after major releases or infrastructure changes." },
      { q: "Do you help with compliance?", a: "We help you put the technical controls in place for frameworks such as ISO 27001 and India's DPDP Act." },
      { q: "Will testing disrupt our live systems?", a: "We agree scope and timing in advance and test on staging where possible." },
    ],
  },
  "digital-transformation": {
    overview: [
      "Digital transformation is not a single project. It is a series of practical changes that move a business from paper, phone calls and spreadsheets to connected systems and data-driven decisions.",
      "We help leadership pick the changes with the biggest payoff, deliver them in manageable phases and bring staff along with training and support so new tools actually get used.",
    ],
    features: [
      { title: "Current-state assessment", text: "A clear picture of processes, systems and skills across the business." },
      { title: "Prioritised roadmap", text: "Initiatives ranked by impact, cost and risk, with quick wins first." },
      { title: "Change management", text: "Training, champions and feedback loops that drive adoption." },
      { title: "Measurable outcomes", text: "Agreed metrics tracked before and after each phase." },
    ],
    faqs: [
      { q: "Where should a traditional business start?", a: "Usually with the process that touches customers or cash most often, such as order taking, billing or collections." },
      { q: "How do you get staff to adopt new systems?", a: "We involve them early, keep interfaces simple, train in local languages where needed and offer on-site support at launch." },
      { q: "How long does transformation take?", a: "The first improvements usually land within three months, with broader change over one to two years." },
    ],
  },
};
