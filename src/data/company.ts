import type { IconName } from "@/components/Icon";

export const about = {
  heading: "Technology That Moves Businesses Forward.",
  intro:
    "UJJAINDIA is a software development and technology solutions company focused on building intelligent, scalable and future-ready digital products.",
  blocks: [
    { title: "Who we are", body: "A team of engineers, designers and consultants who build software for businesses that want to work faster and serve customers better. We take ownership from the first workshop to long after launch." },
    { title: "Our mission", body: "To give every business, whatever its size, access to software engineering of international quality, delivered with honesty and care." },
    { title: "Our vision", body: "To be the technology partner businesses trust for the systems they run on every day." },
    { title: "Our approach", body: "Short discovery, clear scope, working software every two weeks. You see progress early, change direction cheaply and never pay for surprises." },
  ],
};

export const process = [
  { title: "Discover", body: "Workshops with your team to understand goals, users and constraints." },
  { title: "Strategy & Planning", body: "Scope, architecture, milestones and a fixed or phased estimate." },
  { title: "UI/UX Design", body: "Wireframes and clickable prototypes tested with real users." },
  { title: "Development", body: "Two-week sprints with a working demo at the end of each one." },
  { title: "Testing & QA", body: "Automated and manual testing across devices, load and security." },
  { title: "Deployment", body: "Zero-downtime releases, monitoring and team training." },
  { title: "Support & Maintenance", body: "Updates, improvements and response times agreed in writing." },
];

export const reasons: { title: string; body: string; icon: IconName }[] = [
  { title: "Customized solutions", body: "Built around your process, not a template.", icon: "puzzle" },
  { title: "Scalable architecture", body: "Designed to handle ten times today's load.", icon: "layers" },
  { title: "Modern technologies", body: "Proven, well-supported tools, chosen for fit.", icon: "cpu" },
  { title: "Secure development", body: "Security reviewed at every stage, not bolted on.", icon: "shield" },
  { title: "Experienced engineering", body: "Senior engineers on every project.", icon: "code" },
  { title: "On-time delivery", body: "Fortnightly demos keep timelines honest.", icon: "clock" },
  { title: "Dedicated support", body: "A named contact who knows your system.", icon: "headset" },
  { title: "Long-term partnership", body: "We stay after launch and grow with you.", icon: "handshake" },
];

/** Sample testimonials. Replace with genuine client feedback before relying on them. */
export const testimonials = [
  { name: "Sample client A", role: "Operations Director", company: "Manufacturing company (sample)", rating: 5,
    quote: "The new ERP replaced six spreadsheets and two legacy tools. Our month-end close went from a week to two days." },
  { name: "Sample client B", role: "Founder", company: "D2C brand (sample)", rating: 5,
    quote: "They rebuilt our store and connected it to our warehouse. Orders now ship the same day and stock is always right." },
  { name: "Sample client C", role: "Head of HR", company: "Services firm (sample)", rating: 5,
    quote: "Payroll used to take three people four days. Now it runs in an afternoon and employees check payslips on their phones." },
];
export const testimonialsAreSamples = true;
