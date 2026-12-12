import type { Faq } from "../faqs";

export type SolutionDetail = { overview: string; moduleText: string[]; benefits: string[]; faqs: Faq[] };

const d = (overview: string, moduleText: string[], benefits: string[], faqs: [string, string][]): SolutionDetail => ({
  overview, moduleText, benefits, faqs: faqs.map(([q, a]) => ({ q, a })),
});

/** moduleText lines up one-to-one with each solution's `modules` list. */
export const solutionDetails: Record<string, SolutionDetail> = {
  erp: d(
    "Our ERP brings purchasing, stock, production, sales and accounts into one system so every department sees the same numbers. It is configured around your workflow and rolled out module by module.",
    ["Purchase requests, vendor quotes and purchase orders with approvals.", "Stock by location, bin and batch, with transfers and audits.", "Bills of materials, work orders and production schedules.", "Sales orders, delivery challans and dispatch planning.", "GST invoices, e-way bills, ledgers and tax reports.", "Configurable approvals and a full history of every change."],
    ["Month-end closing in days instead of weeks", "Fewer stock-outs and less excess inventory", "Real-time visibility for owners and managers"],
    [["Is the ERP cloud-based?", "Yes by default, though it can also be installed on your own servers."], ["Can we start with just inventory and billing?", "Yes. Most clients start with two or three modules and add more later."]],
  ),
  crm: d(
    "A CRM that captures every enquiry, from website forms to WhatsApp messages, and makes sure someone follows up. Pipelines, quotes and reports match how your team sells.",
    ["Leads from website, WhatsApp, calls, portals and ads in one inbox.", "Visual pipeline with stages, values and expected close dates.", "Automatic reminders so no follow-up is missed.", "Templated WhatsApp and email conversations logged against each lead.", "Branded quotations generated from deal details.", "Conversion, source and salesperson performance reports."],
    ["Faster response to new enquiries", "Higher conversion from existing lead volume", "Clear forecasts for management"],
    [["Can the CRM track calls?", "Yes, with call logging from a mobile app or cloud telephony integration."], ["Can we import our existing customer list?", "Yes. We import contacts and history from spreadsheets or your old CRM."]],
  ),
  hrm: d(
    "An HR system that handles employee records, attendance, leave and payroll in one place, with self-service for staff and compliance built in.",
    ["Digital employee files with documents and history.", "Biometric, mobile or geo-fenced attendance with shift rules.", "Leave balances, policies and approvals.", "Salary processing with PF, ESI, PT and TDS.", "Joining checklists, document collection and welcome kits.", "Goal setting, reviews and appraisal cycles."],
    ["Payroll processed in hours, not days", "Fewer attendance disputes", "Employees served without HR tickets"],
    [["Can employees apply for leave on their phones?", "Yes, through a mobile-friendly portal or app."], ["Does it generate statutory reports?", "Yes, including PF and ESI challans and Form 16 data."]],
  ),
  "finance-management": d(
    "Finance software that automates invoices, tracks who owes what, reconciles bank statements and produces reports leadership can trust.",
    ["GST invoices with payment links, sent by email or WhatsApp.", "Ageing of receivables and payables with automatic reminders.", "Employee expense claims with receipts and approvals.", "Bank statement import and matching.", "Department and project budgets with variance tracking.", "Profit and loss, balance sheet and cash-flow reports."],
    ["Faster collections and better cash flow", "Less manual reconciliation", "Accurate, timely management reports"],
    [["Does it work with Tally?", "Yes. Data can sync to Tally for statutory accounting."], ["Can it handle multiple currencies?", "Yes, with exchange rates applied to invoices and reports."]],
  ),
  "inventory-management": d(
    "Inventory software that tells you exactly what you have, where it is and when to reorder, across every store and warehouse.",
    ["Stock by warehouse, store or bin in real time.", "Barcode labels and mobile scanning for receipts and picking.", "Batch numbers and expiry dates tracked with FEFO rotation.", "Alerts when stock falls below reorder levels.", "Inter-location transfers with in-transit tracking.", "Stock valuation by FIFO or weighted average."],
    ["Fewer stock-outs and dead stock", "Faster, more accurate stock audits", "Lower working capital tied up in inventory"],
    [["Can we use mobile phones as scanners?", "Yes. Any modern smartphone camera can scan barcodes in our app."], ["Does it connect to our online store?", "Yes. Stock levels sync with e-commerce and marketplaces."]],
  ),
  "pos-systems": d(
    "A point-of-sale system for retail and restaurants that bills fast, keeps working offline and syncs every store to head office.",
    ["Barcode or touch billing designed for speed at the counter.", "Billing continues without internet and syncs later.", "UPI, cards, wallets and split payments.", "Points, rewards and customer purchase history.", "Shift closing, cash tally and sales summaries.", "Prices, stock and reports shared across all outlets."],
    ["Shorter queues at the counter", "Consistent pricing across outlets", "Daily sales visible to owners from anywhere"],
    [["Which hardware does it support?", "Common thermal printers, barcode scanners, cash drawers and Android or Windows terminals."], ["Can it handle restaurants?", "Yes, with table management and kitchen order tickets."]],
  ),
  "e-commerce-platforms": d(
    "An online store platform with fast product pages, smooth checkout and order management connected to your inventory and shipping partners.",
    ["Fast, mobile-first storefront with search and filters.", "Products, variants, pricing and media managed centrally.", "UPI, cards, wallets, COD and EMI at checkout.", "Shipping partner integration with tracking updates.", "Orders, returns and refunds handled from one dashboard.", "Coupons, bundles, flash sales and abandoned-cart recovery."],
    ["Higher conversion from faster pages", "Less manual order processing", "Repeat sales from targeted offers"],
    [["Can we sell B2B and B2C on one platform?", "Yes, with customer-group pricing and minimum order rules."], ["Do you provide a mobile app too?", "Yes, an app can share the same catalogue and backend."]],
  ),
  "saas-platforms": d(
    "A foundation for software-as-a-service products: tenants, subscriptions, roles, analytics and APIs ready from the first release.",
    ["Secure separation of each customer's data and settings.", "Plans, trials, upgrades, invoices and failed-payment handling.", "Roles and permissions within each customer account.", "Feature usage and retention analytics.", "Internal console for support and operations teams.", "Documented API for customers and partners."],
    ["Faster time to market", "Architecture ready to scale", "Recurring revenue managed automatically"],
    [["Can each customer use their own domain?", "Yes, custom domains and branding per tenant are supported."], ["Which payment providers do you support?", "Razorpay and Stripe most often, with others on request."]],
  ),
  "booking-management": d(
    "Online booking for clinics, salons, venues, rentals and services, with availability, payments and reminders handled automatically.",
    ["Real-time availability for staff, rooms or resources.", "Deposits or full payment collected at booking.", "SMS, email and WhatsApp reminders to reduce no-shows.", "Staff rosters and working hours.", "Self-service rescheduling with your cancellation policy.", "Utilisation, revenue and no-show reports."],
    ["Bookings around the clock without phone calls", "Fewer no-shows", "Better use of staff and space"],
    [["Can bookings be made from our website and Instagram?", "Yes, through an embeddable widget and shareable booking links."], ["Can we take deposits?", "Yes, with full or partial payment at booking."]],
  ),
  "learning-management-systems": d(
    "A learning platform for schools, coaching institutes and corporate training, with courses, live classes, assessments and certificates.",
    ["Courses with video, documents and SCORM content.", "Scheduled live sessions with automatic attendance.", "Question banks, timed exams and auto-grading.", "Branded certificates issued on completion.", "Learner progress and completion dashboards.", "Course sales with coupons and instalments."],
    ["Teach more learners without more staff", "Clear view of learner progress", "New revenue from online courses"],
    [["Can we sell courses online?", "Yes, with payments, coupons and instalment plans."], ["Does it work on mobile?", "Yes, through a responsive web app and optional native apps."]],
  ),
  "business-intelligence": d(
    "Business intelligence that pulls data from your ERP, CRM, store and spreadsheets into dashboards that answer everyday questions without waiting for a report.",
    ["Connections to databases, SaaS tools and spreadsheets.", "A central warehouse that cleans and joins your data.", "Drill-down dashboards for each team.", "Reports emailed or shared on WhatsApp on a schedule.", "Alerts when a key number moves outside its range.", "Each person sees only the data they should."],
    ["Decisions based on today's numbers", "Hours saved on manual reporting", "One agreed version of the truth"],
    [["Which BI tools do you use?", "Power BI, Metabase, Looker Studio or custom dashboards, depending on your needs."], ["Can dashboards update in real time?", "Yes, for sources that support it. Others refresh on a schedule."]],
  ),
  "ai-automation-systems": d(
    "AI-powered automation that answers questions, reads documents and handles routine requests, with human review where it matters.",
    ["Assistants that answer from your documents and data.", "Fields pulled from invoices, forms and IDs into your systems.", "Incoming messages sorted, tagged and routed automatically.", "Approved actions taken in your CRM, ERP or helpdesk.", "Uncertain cases sent to a person for a decision.", "Accuracy, volume and cost tracked on a dashboard."],
    ["Faster responses to customers", "Less manual data entry", "Staff focused on work that needs judgement"],
    [["Which AI models do you use?", "We choose from leading commercial and open models based on accuracy, cost and privacy needs."], ["Can the assistant speak Hindi or Marathi?", "Yes. Modern models handle major Indian languages well, and we test them on your content."]],
  ),
};
