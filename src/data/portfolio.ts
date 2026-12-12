export const portfolioCategories = ["Web Development", "Mobile Applications", "Enterprise Software", "SaaS Platforms", "AI Solutions", "E-Commerce"] as const;
export type PortfolioCategory = (typeof portfolioCategories)[number];

export type Project = {
  slug: string;
  title: string;
  category: PortfolioCategory;
  industry: string;
  stack: string[];
  summary: string;
  challenge: string;
  approach: string[];
  result: string;
  /** Visual motif for the generated cover art */
  motif: "grid" | "phone" | "stack" | "rings" | "nodes" | "bag";
  demo: true;
};

/** Demo projects that illustrate the kind of work UJJAINDIA does. Replace with real case studies. */
export const projects: Project[] = [
  { slug: "clinic-network-portal", title: "Clinic network patient portal", category: "Web Development", industry: "Healthcare", stack: ["Next.js", "Node.js", "PostgreSQL"], motif: "grid", demo: true,
    summary: "A patient-facing portal for booking, reports and teleconsultation across a group of clinics.",
    challenge: "Patients called each clinic separately to book and collect reports, and staff spent hours on the phone.",
    approach: ["Unified appointment booking across branches", "Secure report download with OTP login", "Video consultation with doctor scheduling"],
    result: "Illustrative outcome: most bookings move online and front-desk calls drop sharply." },
  { slug: "field-sales-app", title: "Field sales ordering app", category: "Mobile Applications", industry: "FMCG", stack: ["Flutter", "Laravel", "MySQL"], motif: "phone", demo: true,
    summary: "An offline-first app for sales reps to take retailer orders and record visits.",
    challenge: "Orders were written on paper and typed in at the end of the day, causing errors and delays.",
    approach: ["Offline catalogue and order taking", "GPS-verified visit logging", "Live scheme and price updates"],
    result: "Illustrative outcome: orders reach the distributor the same day with far fewer errors." },
  { slug: "manufacturing-erp", title: "Manufacturing ERP rollout", category: "Enterprise Software", industry: "Manufacturing", stack: ["Laravel", "React", "PostgreSQL"], motif: "stack", demo: true,
    summary: "An ERP connecting purchase, production, inventory and dispatch for a multi-plant manufacturer.",
    challenge: "Each plant kept its own spreadsheets, so management never had a live view of stock or orders.",
    approach: ["Bill of materials and production planning", "Multi-plant inventory with barcode scanning", "Approval workflows and audit trail"],
    result: "Illustrative outcome: a single live view of stock and orders across every plant." },
  { slug: "academy-saas", title: "Coaching academy SaaS", category: "SaaS Platforms", industry: "Education", stack: ["Next.js", "Node.js", "Stripe", "AWS"], motif: "rings", demo: true,
    summary: "A multi-tenant platform that lets coaching institutes run admissions, classes and fees.",
    challenge: "Small institutes needed software but couldn't afford a custom build each.",
    approach: ["Tenant-isolated architecture", "Subscription billing with plan limits", "Mobile app for students and parents"],
    result: "Illustrative outcome: new institutes onboard themselves in under an hour." },
  { slug: "claims-document-ai", title: "Insurance claims document AI", category: "AI Solutions", industry: "Insurance", stack: ["Python", "LLM APIs", "PostgreSQL"], motif: "nodes", demo: true,
    summary: "An AI pipeline that reads claim documents, extracts key fields and flags missing items.",
    challenge: "Claims staff manually checked every bill and report, creating long backlogs.",
    approach: ["Document classification and field extraction", "Confidence scores with human review", "Integration with the claims system"],
    result: "Illustrative outcome: reviewers focus only on unclear cases, cutting processing time." },
  { slug: "jewellery-storefront", title: "Jewellery brand storefront", category: "E-Commerce", industry: "Jewelry & Gold", stack: ["Next.js", "Headless commerce", "Payment gateway"], motif: "bag", demo: true,
    summary: "An online store with live gold-rate pricing and in-store appointment booking.",
    challenge: "Prices change daily with gold rates, and customers wanted to try pieces before buying.",
    approach: ["Price engine tied to live metal rates", "360-degree product views", "Book-a-visit for in-store try-on"],
    result: "Illustrative outcome: online enquiries convert into store visits and sales." },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
