import { webPosts } from "./blog/web";
import { appPosts } from "./blog/apps";
import { aiPosts } from "./blog/ai";
import { softwarePosts } from "./blog/software";
import { industryPosts1 } from "./blog/industries1";
import { industryPosts2 } from "./blog/industries2";

export const postCategories = ["Website Development", "Mobile App Development", "Artificial Intelligence", "Industry Guides", "Software Development", "Cloud Computing", "Business Automation", "Technology Trends", "Digital Transformation"] as const;
export type PostCategory = (typeof postCategories)[number];

export type Post = {
  slug: string;
  title: string;
  category: PostCategory;
  excerpt: string;
  date: string; // ISO
  readMinutes: number;
  /** Primary search phrase the article targets. */
  keyword?: string;
  tags?: string[];
  takeaways?: string[];
  faqs?: { q: string; a: string }[];
  /** Related service slugs for internal links. */
  services?: string[];
  /** Related industry slug for internal links. */
  industry?: string;
  body: { heading?: string; paragraphs: string[]; list?: string[] }[];
};

const basePosts: Post[] = [
  {
    slug: "where-ai-pays-off-for-mid-sized-businesses",
    title: "Where AI actually pays off for mid-sized businesses",
    category: "Artificial Intelligence",
    excerpt: "Skip the hype. These are the places AI reliably saves time and money today, and how to start small.",
    date: "2026-11-24",
    readMinutes: 5,
    body: [
      { paragraphs: ["Most businesses don't need a research lab to benefit from AI. They need a clear problem, clean data and a way to measure whether the tool helps. The best first projects are narrow, frequent and boring."] },
      { heading: "Start with repetitive reading", paragraphs: ["Invoices, purchase orders, claim forms and KYC documents all follow patterns. Modern models can extract fields from them with high accuracy, and a human reviewer only needs to check the uncertain cases."] },
      { heading: "Answer the same questions faster", paragraphs: ["Support teams answer many of the same questions every day. An assistant grounded in your own policies and product data can draft answers for agents, or respond directly for simple queries."] },
      { heading: "How to begin", paragraphs: ["Pick one process, measure how long it takes today, and run a four-week pilot."], list: ["Choose a process with high volume and clear rules", "Collect 100 real examples", "Measure accuracy and time saved", "Keep a human in the loop until the numbers are stable"] },
    ],
  },
  {
    slug: "build-vs-buy-business-software",
    title: "Build or buy: choosing business software without regret",
    category: "Software Development",
    excerpt: "A simple framework for deciding when custom software is worth it and when an off-the-shelf tool is enough.",
    date: "2026-11-10",
    readMinutes: 6,
    body: [
      { paragraphs: ["Off-the-shelf software is cheaper to start and faster to roll out. Custom software costs more upfront but fits exactly. The right choice depends on how central the process is to what makes your business different."] },
      { heading: "Buy when the process is standard", paragraphs: ["Payroll rules, email and basic accounting work much the same everywhere. Mature products do these well."] },
      { heading: "Build when the process is your advantage", paragraphs: ["If the way you price, schedule, manufacture or serve customers is what sets you apart, forcing it into a generic tool can erase that edge."] },
      { heading: "Often the answer is both", paragraphs: ["Many businesses buy standard tools and build a thin custom layer that connects them and handles the parts unique to them."], list: ["List your core processes", "Mark which ones are truly unique", "Buy for the rest, and integrate"] },
    ],
  },
  {
    slug: "cutting-cloud-costs-without-cutting-reliability",
    title: "Cutting cloud costs without cutting reliability",
    category: "Cloud Computing",
    excerpt: "Practical steps to reduce your monthly cloud bill while keeping your systems fast and available.",
    date: "2026-10-28",
    readMinutes: 5,
    body: [
      { paragraphs: ["Cloud bills grow quietly. Idle servers, oversized databases and forgotten test environments add up month after month."] },
      { heading: "Find the waste first", paragraphs: ["Tag every resource by project and environment, then look at utilisation. Servers running at low CPU all month are candidates for resizing."] },
      { heading: "Commit where usage is steady", paragraphs: ["Reserved capacity or savings plans can cut costs significantly for workloads that run all the time."] },
      { heading: "Automate the rest", paragraphs: ["Shut down non-production environments outside working hours and set budgets with alerts."], list: ["Tag everything", "Right-size continuously", "Schedule dev and test environments", "Review the bill monthly"] },
    ],
  },
  {
    slug: "five-processes-to-automate-first",
    title: "Five business processes to automate first",
    category: "Business Automation",
    excerpt: "These everyday workflows are quick to automate and free up hours every week.",
    date: "2026-10-14",
    readMinutes: 4,
    body: [
      { paragraphs: ["Automation works best on tasks that happen often, follow clear rules and currently involve copying information between systems."] },
      { heading: "The first five", paragraphs: ["Start with processes everyone already finds tedious."], list: ["Lead capture from website and ads into your CRM", "Invoice generation and payment reminders", "Leave and expense approvals", "Daily sales and stock reports", "Customer onboarding emails and document collection"] },
      { heading: "Measure the time saved", paragraphs: ["Record how long each task takes before automating. It makes the case for the next project much easier."] },
    ],
  },
  {
    slug: "technology-trends-for-2027",
    title: "Technology trends worth planning for in 2027",
    category: "Technology Trends",
    excerpt: "The shifts in AI, cloud and software development that will shape business technology next year.",
    date: "2026-12-01",
    readMinutes: 5,
    body: [
      { paragraphs: ["Every year brings new buzzwords. A few trends, though, are changing how businesses build and run software in ways worth planning for."] },
      { heading: "AI agents inside business workflows", paragraphs: ["AI is moving from chat windows into workflows: reading documents, updating records and handing off to people when unsure."] },
      { heading: "Platform engineering", paragraphs: ["Teams are standardising how they build and deploy, so developers spend less time on infrastructure and more on features."] },
      { heading: "Privacy by design", paragraphs: ["Data protection rules continue to tighten. Building consent, retention and access controls in from the start is cheaper than retrofitting them."] },
    ],
  },
  {
    slug: "digital-transformation-without-disruption",
    title: "Digital transformation without disrupting daily work",
    category: "Digital Transformation",
    excerpt: "How to modernise your systems step by step while the business keeps running.",
    date: "2026-09-30",
    readMinutes: 6,
    body: [
      { paragraphs: ["Large transformation programmes fail when they try to change everything at once. Successful ones move in small, visible steps."] },
      { heading: "Pick one painful process", paragraphs: ["Choose something people complain about every week. A visible early win builds trust for the bigger changes."] },
      { heading: "Run old and new side by side", paragraphs: ["Keep the old process available for a short overlap. It lowers the risk and gives teams time to learn."] },
      { heading: "Train, then measure", paragraphs: ["Software only helps if people use it. Plan training as carefully as development, and track adoption."], list: ["Start with a single process", "Overlap old and new briefly", "Train every user", "Measure adoption and results"] },
    ],
  },
];

export const posts: Post[] = [...basePosts, ...webPosts, ...appPosts, ...aiPosts, ...softwarePosts, ...industryPosts1, ...industryPosts2];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const postsForIndustry = (slug: string) => sortedPosts.filter((p) => p.industry === slug);
export const postsForService = (slug: string) => sortedPosts.filter((p) => p.services?.includes(slug));
