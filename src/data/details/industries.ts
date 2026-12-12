import type { Faq } from "../faqs";
import type { Feature } from "./services";

export type IndustryDetail = { overview: string; useCases: Feature[]; faqs: Faq[] };

const d = (overview: string, useCases: [string, string][], faqs: [string, string][]): IndustryDetail => ({
  overview,
  useCases: useCases.map(([title, text]) => ({ title, text })),
  faqs: faqs.map(([q, a]) => ({ q, a })),
});

export const industryDetails: Record<string, IndustryDetail> = {
  healthcare: d(
    "Clinics, diagnostic labs and hospitals juggle appointments, patient histories, billing and reports across departments. Connected software shortens queues, reduces paperwork and gives doctors the full picture at the point of care.",
    [["Patient registration and EMR", "One record per patient with visits, prescriptions, lab results and documents."], ["Online appointments", "Slot booking, reminders by SMS and WhatsApp, and teleconsultation links."], ["Lab and pharmacy", "Sample tracking, report delivery and pharmacy stock with expiry alerts."]],
    [["Can patients get reports online?", "Yes. Reports can be shared securely by link, WhatsApp or a patient app."], ["Is patient data kept private?", "Access is role-based, data is encrypted and every view of a record is logged."]],
  ),
  education: d(
    "Schools, colleges and coaching institutes need to manage admissions, fees, timetables, exams and parent communication while increasingly teaching online. A unified platform saves staff time and keeps families informed.",
    [["Admissions and fees", "Online applications, fee schedules, payment links and receipts."], ["Online learning", "Recorded lessons, live classes, assignments and quizzes in one LMS."], ["Parent communication", "Attendance alerts, report cards and circulars delivered to a parent app."]],
    [["Can the system handle multiple campuses?", "Yes. Each campus can have its own classes, staff and fee rules with group-level reports."], ["Do you support live classes?", "Yes, through integrated video platforms with attendance captured automatically."]],
  ),
  "banking-finance": d(
    "NBFCs, co-operative banks, fintech startups and advisory firms need secure systems for onboarding, loan servicing, collections and reporting that satisfy both customers and regulators.",
    [["Digital onboarding", "e-KYC, document upload and verification with audit trails."], ["Loan management", "Origination, EMI schedules, collections and overdue tracking."], ["Customer portals", "Statements, payment links and service requests online."]],
    [["Do you integrate with KYC providers?", "Yes, with common e-KYC, PAN and bank verification APIs."], ["How do you handle security?", "Encryption, multi-factor login, role-based access and regular vulnerability testing are standard."]],
  ),
  "retail-ecommerce": d(
    "Retailers now sell in stores, on their own website and on marketplaces at the same time. Shared stock, unified orders and customer data across channels prevent overselling and power repeat sales.",
    [["Omnichannel inventory", "One stock pool across outlets, website and marketplaces."], ["Online store", "Fast storefronts with UPI, card and COD checkout."], ["Loyalty and offers", "Points, coupons and personalised offers based on purchase history."]],
    [["Can store billing and online orders share stock?", "Yes. POS and e-commerce update the same inventory in real time."], ["Do you integrate with Amazon and Flipkart?", "Yes, through channel integrations for listings, stock and orders."]],
  ),
  "real-estate": d(
    "Developers, brokers and property managers handle leads from many portals, site visits, bookings and payment schedules. Purpose-built software keeps every enquiry and unit status in view.",
    [["Lead management", "Portal, ad and walk-in leads captured and assigned automatically."], ["Inventory and bookings", "Live unit availability, cost sheets and booking forms."], ["Customer portal", "Payment schedules, demand letters and construction updates for buyers."]],
    [["Can we pull leads from 99acres and MagicBricks?", "Yes, where the portal provides an integration or email feed."], ["Can buyers track construction progress?", "Yes, through a portal or app with photo and milestone updates."]],
  ),
  manufacturing: d(
    "Manufacturers need tight control over raw materials, production schedules, quality checks and dispatch. Integrated systems reduce stock-outs, idle machines and delayed shipments.",
    [["Production planning", "Bills of materials, work orders and capacity scheduling."], ["Inventory and procurement", "Reorder levels, vendor management and goods receipt."], ["Quality and traceability", "Batch tracking and inspection records from raw material to dispatch."]],
    [["Can you connect to machines on the shop floor?", "Yes, through IoT gateways or PLC integrations where machines support it."], ["Do you support job-work and subcontracting?", "Yes. Material issued to and received from job workers is tracked with GST compliance."]],
  ),
  "logistics-transportation": d(
    "Transport operators and logistics companies depend on accurate trip planning, live vehicle tracking and fast proof of delivery. Digital tools improve fleet use and keep customers informed.",
    [["Fleet and trip management", "Vehicle assignment, route planning and trip expenses."], ["Live tracking", "GPS tracking with customer-facing shipment status pages."], ["Proof of delivery", "Driver app with photo, signature and OTP confirmation."]],
    [["Can you integrate our existing GPS devices?", "Most GPS providers offer APIs that we can connect."], ["Do drivers need smartphones?", "A basic Android phone is enough for the driver app, which works offline."]],
  ),
  "travel-tourism": d(
    "Travel agencies and tour operators manage packages, bookings, suppliers and customer itineraries across many channels. Automation reduces manual quotes and booking errors.",
    [["Package builder", "Itineraries with hotels, transport and activities priced automatically."], ["Online booking", "Website booking with payments and instant confirmations."], ["Supplier management", "Hotel and vendor contracts, availability and payouts."]],
    [["Can you connect to hotel and flight APIs?", "Yes, through GDS and aggregator APIs, subject to their commercial terms."], ["Can customers get itineraries on WhatsApp?", "Yes. Itineraries and vouchers can be sent automatically."]],
  ),
  hospitality: d(
    "Hotels, resorts and serviced apartments need smooth reservations, front desk operations, housekeeping and guest communication. Connected systems lift occupancy and guest reviews.",
    [["Reservations and channel sync", "Room inventory synced with OTAs and the direct booking engine."], ["Front desk and housekeeping", "Check-in, room status and task assignment for staff."], ["Guest experience", "Digital check-in, requests and feedback from the guest's phone."]],
    [["Can you integrate with Booking.com and MakeMyTrip?", "Yes, through channel managers that connect to major OTAs."], ["Do you support restaurant billing inside the hotel?", "Yes. Restaurant and room service charges can post to the guest folio."]],
  ),
  "food-restaurant": d(
    "Restaurants, cloud kitchens and food chains need fast billing, kitchen coordination, online ordering and tight control over ingredient costs.",
    [["POS and KOT", "Quick billing with kitchen order tickets and table management."], ["Online ordering", "Own-brand ordering website and app alongside aggregator orders."], ["Recipe costing", "Ingredient-level stock and wastage tracking per dish."]],
    [["Can Swiggy and Zomato orders come into our POS?", "Yes, through aggregator integrations where available."], ["Does billing work without internet?", "Yes. The POS keeps working offline and syncs when the connection returns."]],
  ),
  agriculture: d(
    "Agri businesses, FPOs and agri-input companies work across farms, warehouses and markets. Digital tools improve traceability, farmer engagement and supply planning.",
    [["Farmer management", "Farmer profiles, land records and crop plans in one place."], ["Procurement and warehousing", "Collection centres, grading, weighing and stock."], ["Advisory apps", "Crop advice, weather alerts and market prices in local languages."]],
    [["Do your apps support regional languages?", "Yes. Interfaces can be offered in Marathi, Hindi and other languages."], ["Can the app work in low-network areas?", "Yes. Field apps store data offline and sync later."]],
  ),
  automotive: d(
    "Dealers, service centres and spare-part distributors need to manage leads, test drives, service bookings and parts inventory while keeping customers informed.",
    [["Dealer management", "Leads, test drives, bookings and deliveries tracked end to end."], ["Service workshop", "Job cards, estimates, technician assignment and service reminders."], ["Parts inventory", "Part numbers, compatibility and multi-location stock."]],
    [["Can customers book service online?", "Yes, through the website or app with reminders before the visit."], ["Can you send service due reminders?", "Yes, automatically based on date or odometer readings."]],
  ),
  insurance: d(
    "Insurance brokers, agencies and insurtech firms need efficient policy administration, renewals, claims support and customer servicing across many insurers.",
    [["Policy management", "Policies, endorsements and documents across insurers."], ["Renewal automation", "Reminders and renewal quotes sent before expiry."], ["Claims tracking", "Claim intake, documents and status updates for customers."]],
    [["Can agents use it on mobile?", "Yes. Agents get a mobile app for leads, quotes and customer records."], ["Do you integrate with insurer systems?", "Where insurers provide APIs, quotes and policy issuance can be automated."]],
  ),
  construction: d(
    "Construction firms and contractors need visibility over projects, labour, materials and costs across sites. Digital site reporting replaces calls and paper registers.",
    [["Project tracking", "Schedules, milestones and progress photos by site."], ["Material management", "Indents, purchase orders and site stock."], ["Labour and contractors", "Attendance, measurements and running bills."]],
    [["Can site engineers report from the field?", "Yes, with a mobile app that captures photos, quantities and issues."], ["Does it track budget versus actual cost?", "Yes. Costs roll up by project and activity against the approved budget."]],
  ),
  pharmaceutical: d(
    "Pharma manufacturers and distributors operate under strict quality and traceability rules while managing field sales teams and complex distribution networks.",
    [["Batch and expiry control", "FEFO stock rotation with batch-level traceability."], ["Field force automation", "Doctor visits, samples and orders recorded by medical reps."], ["Distributor management", "Secondary sales, schemes and stockist claims."]],
    [["Do you support batch-wise traceability?", "Yes, from raw material receipt through to distributor dispatch."], ["Can medical reps work offline?", "Yes. The field app works offline and syncs when connected."]],
  ),
  "jewelry-gold": d(
    "Jewellers need precise tracking of gold, silver and stones by weight, purity and design, along with daily rate changes, karigar job work and customer schemes.",
    [["Weight-based inventory", "Tag-wise stock with gross weight, net weight, purity and stones."], ["Billing with live rates", "Daily metal rates, making charges and GST applied automatically."], ["Schemes and orders", "Gold savings schemes, custom orders and karigar tracking."]],
    [["Can it print barcode or RFID tags?", "Yes. Tags can be printed and scanned at billing and stock audits."], ["Does it support old gold exchange?", "Yes, with purity testing values recorded on the bill."]],
  ),
  fmcg: d(
    "FMCG brands and distributors depend on fast-moving stock, wide retail coverage and accurate scheme management. Digital sales and distribution tools improve reach and visibility.",
    [["Sales force automation", "Beat plans, retailer orders and photo audits from the field."], ["Distributor management", "Primary and secondary sales, claims and stock at each distributor."], ["Trade schemes", "Discounts and promotions applied and tracked automatically."]],
    [["Can retailers place orders themselves?", "Yes, through a B2B ordering app or WhatsApp ordering."], ["Can managers track salespeople's visits?", "Yes, with geo-tagged check-ins and daily activity reports."]],
  ),
  "beauty-cosmetics": d(
    "Salons, spas and beauty brands need appointment booking, staff scheduling, product sales and loyalty programmes that bring clients back.",
    [["Appointment booking", "Online booking with stylist selection and reminders."], ["Memberships and packages", "Prepaid packages, memberships and loyalty rewards."], ["Product retail", "Product sales and stock alongside services."]],
    [["Can clients book through Instagram?", "Yes. Booking links can be shared on Instagram, WhatsApp and Google Business."], ["Can we track staff commission?", "Yes, by service, product and staff member."]],
  ),
  "media-entertainment": d(
    "Publishers, production houses and content platforms need to manage content, rights, audiences and monetisation across digital channels.",
    [["Content management", "Editorial workflows, scheduling and multi-channel publishing."], ["Streaming and subscriptions", "Video or audio platforms with paywalls and subscriptions."], ["Audience analytics", "Engagement, retention and revenue dashboards."]],
    [["Can you build an OTT platform?", "Yes, with streaming infrastructure, subscriptions and apps for web, mobile and TV."], ["Do you support ad monetisation?", "Yes, through ad server and network integrations."]],
  ),
  telecommunications: d(
    "Telecom operators, ISPs and network service providers need systems for customer onboarding, billing, network operations and field service.",
    [["Subscriber management", "Plans, activations and customer self-service portals."], ["Billing and collections", "Usage-based or recurring billing with online payments."], ["Field service", "Installation and repair tickets assigned to technicians."]],
    [["Can customers recharge or pay online?", "Yes, with UPI, cards and auto-pay options."], ["Do you integrate with network equipment?", "Where equipment provides management APIs, provisioning can be automated."]],
  ),
  government: d(
    "Government departments and public bodies need citizen-friendly services, transparent processes and secure records, often in multiple languages.",
    [["Citizen portals", "Online applications, payments and status tracking."], ["Workflow and file tracking", "Digital approvals replacing physical file movement."], ["Dashboards", "Scheme performance and service delivery metrics for officials."]],
    [["Do you follow accessibility standards?", "Yes. We design to GIGW and WCAG accessibility guidelines."], ["Can the system support regional languages?", "Yes. Interfaces and notifications can be multilingual."]],
  ),
  "ngo-non-profit": d(
    "NGOs and non-profits must manage donors, volunteers, programmes and impact reporting with limited budgets and staff.",
    [["Donor management", "Online donations, 80G receipts and donor communication."], ["Programme tracking", "Beneficiary records and field data collection."], ["Impact reporting", "Dashboards and reports for donors and CSR partners."]],
    [["Can donors receive 80G receipts automatically?", "Yes. Receipts are generated and emailed after each donation."], ["Do you offer pricing for non-profits?", "We discuss scope and budget openly and suggest phased approaches to fit."]],
  ),
  energy: d(
    "Solar installers, power distributors and energy service companies need to manage projects, assets, meter data and maintenance across many locations.",
    [["Project and installation tracking", "Site surveys, installation milestones and commissioning."], ["Asset monitoring", "Generation and consumption data from inverters and meters."], ["Maintenance management", "Scheduled and breakdown maintenance with technician apps."]],
    [["Can you read data from solar inverters?", "Many inverters offer cloud APIs that we can integrate."], ["Can customers view their generation?", "Yes, through a customer app or portal."]],
  ),
  "sports-fitness": d(
    "Gyms, sports academies and fitness studios need memberships, class schedules, trainer management and engaging member apps.",
    [["Membership management", "Plans, renewals, freezes and payments."], ["Class and slot booking", "Group classes, personal training and court bookings."], ["Member app", "Workouts, progress tracking and announcements."]],
    [["Can members check in with QR codes?", "Yes, through the app or a front-desk scanner."], ["Do you support multiple branches?", "Yes, with shared or branch-specific memberships."]],
  ),
  "professional-services": d(
    "Consultancies, law firms, CA practices and agencies sell expertise by the hour or project. Software that tracks time, matters and billing protects margins and client relationships.",
    [["Client and matter management", "Client records, engagements and documents organised."], ["Time and billing", "Timesheets, rates and invoices generated from tracked work."], ["Client portal", "Secure document exchange and status updates."]],
    [["Can staff log time from mobile?", "Yes, with timers and quick entries from any device."], ["Does it handle retainer billing?", "Yes. Retainers, milestones and hourly billing are all supported."]],
  ),
};
