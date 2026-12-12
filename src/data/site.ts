const env = (v: string | undefined) => (v && v.trim().length > 0 ? v.trim() : undefined);

export const site = {
  name: "UJJAINDIA",
  brand: "UJJAINDIA Technology",
  legalName: "UJJAINDIA",
  descriptor: "Indian Software Development Company",
  tagline: "Engineering Tomorrow. Building Digital Excellence.",
  description:
    "UJJAINDIA is an Indian software development company in Pune building custom software, enterprise platforms, cloud infrastructure and AI-powered applications for businesses that want to innovate, automate and grow.",
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://ujjaindia.in").replace(/\/$/, ""),
  domain: "ujjaindia.in",
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "contact@ujjaindia.in",
  emails: ["contact@ujjaindia.in", "ujjaindiaexpert@gmail.com"],
  whatsapp: (env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ?? "917679252698").replace(/\D/g, ""),
  phone: env(process.env.NEXT_PUBLIC_PHONE) ?? "+91 76792 52698",
  phones: ["+91 76792 52698", "+91 87686 11666"],
  address: env(process.env.NEXT_PUBLIC_ADDRESS) ?? "3rd Floor, Sungrace, Survey No. 19, Rohit Nagar, Bavdhan, Pune, Maharashtra 411021, India",
  addressParts: { street: "3rd Floor, Sungrace, Survey No. 19, Rohit Nagar, Bavdhan", city: "Pune", region: "Maharashtra", postalCode: "411021", country: "IN" },
  mapEmbedUrl:
    env(process.env.NEXT_PUBLIC_MAP_EMBED_URL) ??
    "https://www.google.com/maps?q=" + encodeURIComponent("Sungrace, Rohit Nagar, Bavdhan, Pune, Maharashtra 411021") + "&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Sungrace, Rohit Nagar, Bavdhan, Pune 411021"),
  social: [
    { name: "LinkedIn", href: env(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
    { name: "X", href: env(process.env.NEXT_PUBLIC_X_URL) },
    { name: "Instagram", href: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL) },
    { name: "Facebook", href: env(process.env.NEXT_PUBLIC_FACEBOOK_URL) },
    { name: "YouTube", href: env(process.env.NEXT_PUBLIC_YOUTUBE_URL) },
  ].filter((s): s is { name: string; href: string } => Boolean(s.href)),
};

export const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;

export const whatsappLink = (text = "Hello UJJAINDIA, I'd like to discuss a project.") =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : undefined;

/**
 * Company statistics shown on the home page.
 * These are placeholder values from the brief. Replace them with verified numbers.
 */
export const stats = [
  { value: 50, suffix: "+", label: "Digital projects" },
  { value: 25, suffix: "+", label: "Technology solutions" },
  { value: 15, suffix: "+", label: "Industries served" },
  { value: 10, suffix: "+", label: "Core technologies" },
];
export const statsAreVerified = false;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", mega: "services" as const },
  { label: "Solutions", href: "/solutions", mega: "solutions" as const },
  { label: "Industries", href: "/industries", mega: "industries" as const },
  { label: "Technologies", href: "/technologies" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];
