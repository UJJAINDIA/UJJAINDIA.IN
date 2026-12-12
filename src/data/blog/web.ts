import { post } from "./make";

export const webPosts = [
  post({
    slug: "website-development-cost-in-india",
    title: "Website development cost in India: what you actually pay for",
    category: "Website Development",
    date: "2026-12-08",
    keyword: "website development cost in India",
    tags: ["Website cost", "Budgeting", "India"],
    excerpt: "A plain breakdown of what drives website development cost in India, from design and pages to integrations, hosting and upkeep.",
    services: ["website-development", "ui-ux-design", "e-commerce-development"],
    intro: `"How much does a website cost?" is the first question most business owners ask, and the honest answer is that it depends on what the website needs to do. A five-page brochure site and a portal with logins, payments and a CRM connection are both called websites, but they are very different projects.

This guide explains the parts that make up website development cost in India, so you can compare quotes fairly and spend where it matters.`,
    secs: [
      ["The five things that set the price", `Almost every quote is built from the same building blocks. Once you know them, you can see why two agencies quote very different numbers for what sounds like the same site.`, [
        "Design: a template adapted to your brand costs far less than a custom design created from scratch",
        "Number and type of pages: a standard page is quick, a page with calculators, filters or forms takes longer",
        "Content: who writes the copy, takes the photos and prepares product data",
        "Integrations: payment gateways, CRM, WhatsApp, ERP or shipping APIs each add work",
        "Admin features: letting your team edit pages, blogs and products without a developer",
      ]],
      ["Typical project types", `A simple business website with five to ten pages, a contact form and basic SEO setup is the smallest project. A corporate website with custom design, a blog, careers and multiple service pages sits in the middle. E-commerce stores, booking systems and customer portals sit at the top because they carry business logic, security and payments.

Ask every agency to quote the same written scope. Without it, you are comparing a template with a custom build and the numbers mean little.`],
      ["Costs people forget", `The build is only part of the total. Plan for the running costs from day one so the site does not stall after launch.`, [
        "Domain name renewal every year",
        "Hosting or cloud server, which grows with traffic",
        "SSL certificate (often free, but must be renewed automatically)",
        "Maintenance: updates, backups and security fixes",
        "Ongoing content and SEO work if you want to rank on Google",
      ]],
      ["How to keep the budget under control", `Start with the pages and features that bring enquiries, and plan a second phase for the rest. A smaller site that launches in six weeks and starts generating leads is worth more than a large one stuck in review for six months.

Insist on owning the domain, hosting account and source code. It costs nothing extra and protects you if you ever change vendors.`],
      ["Cheap versus value", `Very low quotes often skip things you only notice later: mobile testing, page speed, accessibility, backups and proper SEO markup. A website is a sales tool that works every day, so judge it by the enquiries it brings, not only by the invoice.`],
    ],
    takeaways: ["Cost depends on design, pages, content, integrations and admin features", "Compare quotes against the same written scope", "Budget for hosting, maintenance and SEO after launch"],
    faqs: [
      ["How long does it take to build a business website?", "A simple business site usually takes three to six weeks once content is ready. Custom designs and integrations add time, and e-commerce or portal projects typically take two to four months."],
      ["Is WordPress cheaper than a custom-coded website?", "WordPress can be cheaper to start for content sites. Custom code is often better for speed, security and unique features. The right choice depends on how much the site needs to do and who will maintain it."],
      ["Do I need to pay every year for my website?", "Yes, at least for the domain and hosting. Most businesses also budget for maintenance so the site stays secure, fast and up to date."],
    ],
  }),
  post({
    slug: "business-website-features-that-bring-leads",
    title: "12 business website features that actually bring in leads",
    category: "Website Development",
    date: "2026-11-27",
    keyword: "business website features",
    tags: ["Lead generation", "Conversion", "UX"],
    excerpt: "The website features that turn visitors into enquiries, from clear calls to action and fast pages to WhatsApp buttons and trust signals.",
    services: ["website-development", "ui-ux-design"],
    intro: `A good-looking website is not automatically a good business website. What matters is whether visitors understand what you do, trust you and take the next step. That comes from a handful of features done well.

Here are twelve features we include on almost every business website, because they consistently increase enquiries.`,
    secs: [
      ["Make the offer obvious", `Visitors decide in a few seconds whether they are in the right place. Your first screen should say what you do, who it is for and what to do next.`, [
        "A headline that names your service and customer, not a slogan",
        "One primary call to action, such as Get a quote or Book a call",
        "A short line of proof: years in business, clients served or a certification",
      ]],
      ["Make contact effortless", `Every extra step loses people. Offer the contact methods your customers already use, especially on mobile.`, [
        "Click-to-call and WhatsApp buttons that stay visible",
        "Short enquiry forms with only the fields you truly need",
        "A thank-you message that says when you will reply",
        "Your address, map link and working hours for local customers",
      ]],
      ["Build trust before the call", `People buy from businesses they trust. Show real work and real people wherever you can.`, [
        "Case studies with the problem, what you did and the result",
        "Client logos and testimonials with names and roles",
        "Team photos and an About page that explains your story",
        "Clear privacy policy and secure HTTPS on every page",
      ]],
      ["Speed and mobile are features too", `More than half of visits come from phones. A page that takes five seconds to load on a mobile network will lose many of those visitors before they see your offer. Compress images, avoid heavy sliders and test on real devices.`],
      ["Measure what works", `Install analytics and set up goals for form submissions, calls and WhatsApp clicks. When you know which pages bring enquiries, you can improve the ones that do not.`],
    ],
    takeaways: ["Say what you do and for whom on the first screen", "Offer call, WhatsApp and short forms on every page", "Track enquiries so you can improve what does not work"],
    faqs: [
      ["Which is the most important feature on a business website?", "A clear call to action. If visitors do not know what to do next, the rest of the site cannot convert them."],
      ["Should I add a WhatsApp button to my website?", "For most Indian businesses, yes. Many customers prefer messaging over forms or calls, and a WhatsApp button often becomes the top enquiry source."],
      ["How many fields should a contact form have?", "As few as possible. Name, phone or email and a short message are enough for a first enquiry. Ask for more details on the follow-up call."],
    ],
  }),
  post({
    slug: "website-speed-optimization-guide",
    title: "Website speed optimisation: a practical guide for business owners",
    category: "Website Development",
    date: "2026-11-15",
    keyword: "website speed optimization",
    tags: ["Performance", "Core Web Vitals", "SEO"],
    excerpt: "Why page speed affects sales and Google rankings, and the practical fixes that make a slow website fast.",
    services: ["website-development", "cloud-computing"],
    intro: `Slow websites cost money. Visitors leave before the page loads, and Google uses page experience signals, including Core Web Vitals, as part of how it ranks pages. The good news is that most speed problems come from a short list of causes.

This guide explains what to measure and which fixes give the biggest improvement for the effort.`,
    secs: [
      ["Measure before you fix", `Use Google PageSpeed Insights or Lighthouse to test your most important pages, especially the home page and top landing pages. Look at three numbers: how quickly the main content appears (LCP), how quickly the page responds to a tap (INP) and how much the layout jumps while loading (CLS).

Test on mobile settings. Desktop scores often look fine while phone users struggle.`],
      ["The usual suspects", `In our audits, the same issues appear again and again.`, [
        "Huge images uploaded straight from a camera or stock site",
        "Too many plugins, tracking scripts and chat widgets",
        "Auto-playing sliders and background videos above the fold",
        "Cheap shared hosting with slow server response",
        "Web fonts loaded from several sources",
      ]],
      ["Quick wins", `These fixes are usually cheap and safe.`, [
        "Resize and convert images to modern formats such as WebP or AVIF",
        "Lazy-load images and videos below the first screen",
        "Remove plugins and scripts nobody uses",
        "Turn on caching and a CDN",
        "Reserve space for images and banners so the layout does not jump",
      ]],
      ["Bigger improvements", `If quick wins are not enough, look at the platform itself. Moving to better hosting, using a modern framework that pre-renders pages or rebuilding a bloated theme can turn a slow site into a fast one. This is more work, but it pays back in both rankings and conversions.`],
      ["Keep it fast", `Speed drifts as new content and scripts are added. Check your key pages every month and agree a simple rule with your team: every new script or widget must justify its weight.`],
    ],
    takeaways: ["Test mobile performance with PageSpeed Insights", "Images and third-party scripts cause most slowdowns", "Re-check speed monthly as the site grows"],
    faqs: [
      ["What is a good page load time?", "Aim for the main content to appear within about 2.5 seconds on a mobile connection, which is Google's threshold for a good LCP score."],
      ["Does website speed affect SEO?", "Yes. Page experience, including Core Web Vitals, is one of the signals Google uses. Faster pages also keep visitors longer, which helps conversions."],
      ["Will a CDN make my website faster?", "Usually, yes. A CDN serves files from servers closer to your visitors, which reduces load time, especially for images and scripts."],
    ],
  }),
  post({
    slug: "seo-friendly-website-checklist",
    title: "SEO-friendly website checklist: 20 things to get right at launch",
    category: "Website Development",
    date: "2026-11-02",
    keyword: "SEO friendly website checklist",
    tags: ["SEO", "Launch", "Checklist"],
    excerpt: "A launch checklist covering the technical and on-page SEO basics every new business website should have from day one.",
    services: ["website-development", "digital-transformation"],
    intro: `SEO is far easier to build in than to bolt on later. A website that launches with clean structure, fast pages and clear content gives Google everything it needs to understand and rank it.

Use this checklist before you launch, or to audit the site you have today.`,
    secs: [
      ["Technical foundations", `These items help search engines crawl and index your site correctly.`, [
        "HTTPS on every page with automatic redirects from HTTP",
        "An XML sitemap submitted in Google Search Console",
        "A robots.txt file that does not block important pages",
        "Clean, readable URLs such as /services/website-development",
        "Canonical tags to avoid duplicate pages",
        "Mobile-friendly layout and fast loading",
        "Proper 404 page and redirects for any old URLs",
      ]],
      ["On-page basics", `Every important page should be clearly about one topic.`, [
        "A unique title tag of about 50 to 60 characters with the main keyword",
        "A unique meta description that invites the click",
        "One H1 heading, followed by logical H2 and H3 headings",
        "Descriptive alt text on meaningful images",
        "Internal links between related pages and articles",
        "Enough useful text to answer the visitor's question",
      ]],
      ["Structured data", `Schema markup helps search engines understand your business and can make your listings richer. Add Organization or LocalBusiness markup on the home page, BreadcrumbList on inner pages, Article on blog posts and FAQPage where you answer common questions.`],
      ["Local SEO", `If you serve customers in a city or region, make it easy for Google to connect your website with your location.`, [
        "Name, address and phone shown the same way everywhere",
        "A complete Google Business Profile linked to your site",
        "Location pages or content where it genuinely helps customers",
      ]],
      ["After launch", `Verify the site in Google Search Console, watch the coverage report for errors, and publish helpful content regularly. Rankings build over months, and consistent, useful articles are one of the most reliable ways to grow them.`],
    ],
    takeaways: ["Build SEO in at launch rather than retrofitting it", "Give every page a unique title, description and H1", "Add schema markup and verify the site in Search Console"],
    faqs: [
      ["How long does it take for a new website to rank on Google?", "It varies by competition, but most new sites start to see meaningful organic traffic after three to six months of consistent content and good technical health."],
      ["Do I need to submit my website to Google?", "Google can find sites on its own, but submitting a sitemap in Search Console speeds up discovery and shows you indexing problems."],
      ["What is schema markup?", "Schema markup is structured data added to your pages that tells search engines what the content is, such as an organisation, article or FAQ."],
    ],
  }),
  post({
    slug: "wordpress-vs-custom-website",
    title: "WordPress vs custom website: which is right for your business?",
    category: "Website Development",
    date: "2026-10-20",
    keyword: "WordPress vs custom website",
    tags: ["WordPress", "Custom development", "Comparison"],
    excerpt: "An honest comparison of WordPress and custom-built websites on cost, speed, security, flexibility and long-term upkeep.",
    services: ["website-development", "custom-software-development"],
    intro: `WordPress powers a large share of the web, and for good reason. It is flexible, familiar and cheap to start. Custom websites, built with modern frameworks, offer speed, security and complete freedom. Neither is always better.

Here is how to decide based on what your website needs to do.`,
    secs: [
      ["When WordPress is a good fit", `WordPress shines for content-led websites where the main job is publishing pages and articles.`, [
        "Blogs, news sites and marketing websites",
        "Teams that want to edit content themselves from day one",
        "Projects with a tight budget and standard features",
        "Sites that can use well-maintained plugins instead of custom code",
      ]],
      ["When custom development wins", `A custom build makes sense when your website is part of how the business operates, not just a brochure.`, [
        "Customer portals, dashboards and booking systems",
        "Complex calculators, configurators or pricing logic",
        "Integrations with ERP, CRM or internal databases",
        "Very high traffic or strict performance targets",
        "Strict security or compliance requirements",
      ]],
      ["Speed and security", `A lean WordPress site can be fast, but many become slow as themes and plugins pile up. Every plugin is also code you did not write that needs updating. Custom sites ship only the code they need, which usually makes them faster and gives attackers less to target. Either way, regular updates and backups are essential.`],
      ["Total cost over three years", `WordPress usually costs less upfront. Over time, premium plugins, theme updates and fixes after updates add up. Custom sites cost more to build but can be cheaper to run if they are well designed. Compare the three-year cost, not just the launch price.`],
      ["A middle path", `Many businesses now use a headless approach: a content management system for editing, with a fast custom front end. It combines easy editing with the speed and freedom of custom development.`],
    ],
    takeaways: ["WordPress suits content-led sites with standard features", "Custom builds suit portals, integrations and complex logic", "Compare total cost over three years, not just launch price"],
    faqs: [
      ["Is WordPress secure enough for a business website?", "Yes, if it is kept updated, uses trusted plugins, has strong passwords and regular backups. Most WordPress hacks come from outdated plugins."],
      ["Can I edit a custom website myself?", "Yes. A custom site can include an admin panel so your team can update pages, blogs and images without a developer."],
      ["Can I move from WordPress to a custom website later?", "Yes. Content can be migrated and old URLs redirected so you keep your search rankings."],
    ],
  }),
  post({
    slug: "ecommerce-website-development-guide",
    title: "E-commerce website development: a step-by-step guide for Indian brands",
    category: "Website Development",
    date: "2026-10-06",
    keyword: "ecommerce website development",
    tags: ["E-commerce", "Online store", "Payments"],
    excerpt: "Everything you need to plan an online store in India: platform choice, payments, shipping, GST invoices and launch marketing.",
    services: ["e-commerce-development", "website-development", "api-integration"],
    industry: "retail-ecommerce",
    intro: `Selling online lets you reach customers far beyond your city, but a successful store is more than a product catalogue with a payment button. Payments, shipping, returns, taxes and marketing all need to work together.

This guide walks through the decisions involved in e-commerce website development for brands selling in India.`,
    secs: [
      ["Choose the right platform", `Hosted platforms are quick to launch and handle hosting and security for you. Open-source and custom platforms give more control over design, features and fees. If you have complex pricing, B2B ordering or deep ERP integration, a custom or headless build is often worth it.`],
      ["Payments and checkout", `Checkout is where most stores lose sales. Keep it short and offer the payment methods your customers expect.`, [
        "UPI, cards, net banking and wallets through a reliable gateway",
        "Cash on delivery with rules to reduce fake orders",
        "Guest checkout without forced account creation",
        "Clear delivery charges and dates before payment",
      ]],
      ["Shipping, returns and GST", `Integrate with a shipping aggregator so labels, tracking and status updates are automatic. Publish a clear returns policy. Generate GST-compliant invoices automatically and keep your product tax rates up to date.`],
      ["Product pages that sell", `Each product page should answer every question a shopper would ask in a store.`, [
        "Multiple high-quality photos and, where useful, a short video",
        "Clear price, offers and stock status",
        "Size guides, specifications and care instructions",
        "Reviews from real customers",
      ]],
      ["Launch and grow", `Before launch, test every flow on mobile: search, cart, checkout, payment failure and returns. After launch, connect analytics and set up abandoned cart reminders by email or WhatsApp. These recover sales that would otherwise be lost.`],
    ],
    takeaways: ["Pick a platform based on how complex your catalogue and pricing are", "Offer UPI and keep checkout short", "Automate shipping, tracking and GST invoices"],
    faqs: [
      ["Which payment methods should an Indian online store offer?", "At a minimum, UPI, debit and credit cards and net banking. Many stores also offer wallets and cash on delivery."],
      ["Do I need a GST number to sell online?", "In most cases, yes. Most marketplaces require GST registration, and many own-website sellers need it too. Check the current rules with your accountant."],
      ["How do I reduce cart abandonment?", "Show total costs early, allow guest checkout, offer popular payment methods and send reminders to shoppers who leave items in their cart."],
    ],
  }),
  post({
    slug: "website-redesign-without-losing-seo",
    title: "How to redesign your website without losing Google rankings",
    category: "Website Development",
    date: "2026-09-18",
    keyword: "website redesign SEO",
    tags: ["Redesign", "SEO migration", "Redirects"],
    excerpt: "A safe process for redesigning or migrating a website while keeping the traffic and rankings you have already earned.",
    services: ["website-development", "ui-ux-design"],
    intro: `A redesign is a chance to modernise your brand and improve conversions. It is also the moment many businesses accidentally lose years of search traffic, because URLs change, content disappears and redirects are forgotten.

Follow this process to redesign with confidence.`,
    secs: [
      ["Audit what already works", `Before touching the design, export your current rankings and traffic from Google Search Console and analytics. List the pages that bring the most visits, links and enquiries. These pages must survive the redesign, ideally with the same URL.`],
      ["Map every URL", `Create a spreadsheet with every old URL and its new destination. Where a URL changes, plan a permanent 301 redirect to the most relevant new page, not just the home page.`],
      ["Protect your content", `Rankings are earned by content. Keep the text, headings and internal links that made important pages rank, and improve them rather than replacing them with thinner copy.`, [
        "Keep or improve title tags and meta descriptions",
        "Keep heading structure and key phrases",
        "Carry over image alt text and structured data",
      ]],
      ["Test before launch", `Build the new site on a staging server that search engines cannot index. Crawl it with an SEO tool to check redirects, broken links, missing titles and page speed.`],
      ["Launch and monitor", `After launch, submit the new sitemap, remove any staging noindex tags and watch Search Console daily for two weeks. A small dip is normal while Google re-crawls. A large drop usually points to missing redirects, which you can fix quickly if you are watching.`],
    ],
    takeaways: ["Export current rankings and top pages first", "Redirect every changed URL to its closest new page", "Monitor Search Console closely after launch"],
    faqs: [
      ["Will a website redesign hurt my SEO?", "It does not have to. With careful URL mapping, redirects and content preservation, most redesigns keep or improve their rankings."],
      ["What is a 301 redirect?", "A 301 redirect permanently sends visitors and search engines from an old URL to a new one, passing on most of the old page's ranking value."],
      ["How long does it take to recover rankings after a redesign?", "With redirects in place, small fluctuations usually settle within a few weeks as Google re-crawls the site."],
    ],
  }),
  post({
    slug: "landing-page-design-that-converts",
    title: "Landing page design that converts: a framework for higher enquiries",
    category: "Website Development",
    date: "2026-08-28",
    keyword: "landing page design",
    tags: ["Landing pages", "Ads", "Conversion"],
    excerpt: "A simple framework for landing pages that turn ad clicks into leads: one goal, clear message, proof and a frictionless form.",
    services: ["website-development", "ui-ux-design"],
    intro: `If you run Google or Meta ads, the landing page decides whether that spend turns into enquiries. Sending ad traffic to your home page usually wastes money, because visitors land on a page with many choices and no single next step.

Here is a framework for landing pages that convert.`,
    secs: [
      ["One page, one goal", `A landing page should have exactly one job: a form, a call or a booking. Remove the main menu and any link that distracts from that job.`],
      ["Match the ad", `The headline should repeat the promise of the ad the visitor clicked. If the ad says "ERP for manufacturers in Pune", the page should say the same thing. Consistency reassures people they are in the right place.`],
      ["Structure that works", `Most high-converting landing pages follow a similar order.`, [
        "Headline and sub-headline with the core benefit",
        "A short form or call button on the first screen",
        "Three to five benefits written in plain language",
        "Proof: logos, testimonials, numbers or a short case study",
        "Answers to common objections and a final call to action",
      ]],
      ["Reduce friction", `Ask only for what you need to follow up. A phone number and name may be enough. Add a line under the button explaining what happens next, such as "We will call you within one working day."`],
      ["Test and improve", `Change one element at a time: headline, offer, form length or button text. Track conversions per variation and keep the winner. Small improvements on a page that receives paid traffic add up quickly.`],
    ],
    takeaways: ["Give every landing page a single goal", "Match the headline to the ad", "Keep forms short and test one change at a time"],
    faqs: [
      ["What is a good landing page conversion rate?", "It varies by industry and offer. Rather than chasing a benchmark, track your own rate and aim to improve it with steady testing."],
      ["Should a landing page have a navigation menu?", "Usually no. Removing the menu keeps visitors focused on the single action you want them to take."],
      ["How long should a landing page be?", "Long enough to answer the visitor's key questions. Simple offers can be short; high-value services often need more proof and detail."],
    ],
  }),
  post({
    slug: "website-maintenance-checklist",
    title: "Website maintenance checklist: monthly, quarterly and yearly tasks",
    category: "Website Development",
    date: "2026-08-12",
    keyword: "website maintenance checklist",
    tags: ["Maintenance", "Security", "Backups"],
    excerpt: "A practical website maintenance checklist to keep your business site secure, fast and bringing in leads.",
    services: ["website-development", "cybersecurity-solutions"],
    intro: `A website is not finished at launch. Software needs updates, content goes out of date and forms can quietly stop working. Regular maintenance prevents small issues from becoming lost leads or a hacked site.

Use this checklist as a routine for your team or your agency.`,
    secs: [
      ["Every month", `These quick checks catch most problems early.`, [
        "Apply security updates to the CMS, plugins and server",
        "Confirm automatic backups ran and can be restored",
        "Submit a test enquiry through every form",
        "Check uptime reports and page speed for key pages",
        "Review Search Console for errors",
      ]],
      ["Every quarter", `Look a little deeper at content and performance.`, [
        "Update prices, team details, offers and contact information",
        "Fix broken links and outdated pages",
        "Review analytics: top pages, bounce rates and conversions",
        "Remove unused plugins, scripts and user accounts",
      ]],
      ["Every year", `Plan bigger improvements and renewals.`, [
        "Renew the domain, hosting and any licences",
        "Run a full security and accessibility review",
        "Refresh important pages with new proof and case studies",
        "Decide whether the design or platform needs an upgrade",
      ]],
      ["Who should own it", `Assign one person to own the website, even if an agency does the work. They make sure tasks happen, approve changes and keep logins safe.`],
    ],
    takeaways: ["Update software and test backups and forms monthly", "Refresh content and remove clutter quarterly", "Renew services and review security yearly"],
    faqs: [
      ["How often should a website be updated?", "Security updates should be applied as soon as they are released, and content should be reviewed at least every quarter."],
      ["What happens if I don't maintain my website?", "Unpatched software becomes a security risk, pages slow down, forms may break and content goes stale, all of which cost enquiries."],
      ["Do I need a maintenance plan from my agency?", "If your team does not have technical staff, a maintenance plan is the simplest way to keep updates, backups and monitoring on schedule."],
    ],
  }),
];
