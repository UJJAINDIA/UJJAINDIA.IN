import type { IconName } from "@/components/Icon";

export type Solution = {
  slug: string;
  title: string;
  short: string;
  icon: IconName;
  summary: string;
  modules: string[];
  forWho: string;
};

export const solutions: Solution[] = [
  { slug: "erp", title: "Enterprise Resource Planning", short: "ERP", icon: "layers", summary: "One system for purchasing, inventory, production, sales and accounts.", modules: ["Procurement", "Inventory and warehouse", "Production planning", "Sales and dispatch", "Accounts and GST", "Approvals and audit trail"], forWho: "Manufacturers, distributors and multi-branch businesses" },
  { slug: "crm", title: "Customer Relationship Management", short: "CRM", icon: "users", summary: "Capture every lead, follow up on time and see your pipeline clearly.", modules: ["Lead capture", "Pipeline and deals", "Follow-up reminders", "WhatsApp and email", "Quotations", "Sales reports"], forWho: "Sales teams, real estate, education and services" },
  { slug: "hrm", title: "Human Resource Management", short: "HRM", icon: "badge", summary: "Attendance, leave, payroll and employee self-service in one place.", modules: ["Employee records", "Attendance and shifts", "Leave management", "Payroll", "Onboarding", "Performance reviews"], forWho: "Growing teams from 20 to 2,000 people" },
  { slug: "finance-management", title: "Finance Management", short: "Finance", icon: "wallet", summary: "Invoicing, receivables, expenses and financial reports without the spreadsheets.", modules: ["Invoicing", "Receivables and payables", "Expense claims", "Bank reconciliation", "Budgets", "Financial reports"], forWho: "Finance teams and business owners" },
  { slug: "inventory-management", title: "Inventory Management", short: "Inventory", icon: "package", summary: "Know exactly what stock you have, where it is and when to reorder.", modules: ["Multi-location stock", "Barcode scanning", "Batch and expiry", "Reorder alerts", "Stock transfers", "Valuation reports"], forWho: "Retailers, wholesalers and warehouses" },
  { slug: "pos-systems", title: "POS Systems", short: "POS", icon: "receipt", summary: "Fast billing at the counter that syncs with stock and accounts.", modules: ["Quick billing", "Offline mode", "Payments and UPI", "Loyalty", "Day-end reports", "Multi-store sync"], forWho: "Retail stores, restaurants and showrooms" },
  { slug: "e-commerce-platforms", title: "E-Commerce Platforms", short: "E-commerce", icon: "cart", summary: "Branded online stores and marketplaces connected to your operations.", modules: ["Storefront", "Catalogue", "Checkout and payments", "Shipping", "Order management", "Promotions"], forWho: "D2C brands, retailers and marketplaces" },
  { slug: "saas-platforms", title: "SaaS Platforms", short: "SaaS", icon: "boxes", summary: "Subscription software products with billing, tenants and admin built in.", modules: ["Multi-tenancy", "Subscription billing", "User roles", "Usage analytics", "Admin console", "Public API"], forWho: "Founders and companies launching software products" },
  { slug: "booking-management", title: "Booking Management", short: "Booking", icon: "calendar", summary: "Online booking for appointments, rooms, slots and services.", modules: ["Availability calendar", "Online payments", "Reminders", "Staff schedules", "Cancellations", "Booking reports"], forWho: "Clinics, salons, hotels, venues and consultants" },
  { slug: "learning-management-systems", title: "Learning Management Systems", short: "LMS", icon: "graduation", summary: "Courses, live classes, assessments and certificates for learners anywhere.", modules: ["Course builder", "Live classes", "Quizzes and exams", "Certificates", "Progress tracking", "Payments"], forWho: "Schools, coaching institutes and corporate training" },
  { slug: "business-intelligence", title: "Business Intelligence", short: "BI", icon: "chart", summary: "Dashboards that pull data from every system into one clear view.", modules: ["Data connectors", "Data warehouse", "Interactive dashboards", "Scheduled reports", "KPI alerts", "Role-based views"], forWho: "Leadership and operations teams" },
  { slug: "ai-automation-systems", title: "AI Automation Systems", short: "AI automation", icon: "bot", summary: "AI assistants and workflows that read documents, answer queries and act.", modules: ["AI chat assistants", "Document extraction", "Email and ticket triage", "Workflow actions", "Human review", "Usage monitoring"], forWho: "Support, operations and back-office teams" },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
