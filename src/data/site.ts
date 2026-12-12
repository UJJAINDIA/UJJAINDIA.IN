const env = (v: string | undefined) => (v && v.trim().length > 0 ? v.trim() : undefined);

export const site = {
  name: "UJJAINDIA",
  legalName: "UJJAINDIA Group",
  tagline: "Engineering Tomorrow. Building Digital Excellence.",
  description:
    "UJJAINDIA builds custom software, enterprise platforms, cloud infrastructure and AI-powered applications for businesses that want to innovate, automate and grow.",
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://ujjait.com").replace(/\/$/, ""),
  domain: "ujjait.com",
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.replace(/\D/g, ""),
  phone: env(process.env.NEXT_PUBLIC_PHONE),
  address: env(process.env.NEXT_PUBLIC_ADDRESS),
  mapEmbedUrl: env(process.env.NEXT_PUBLIC_MAP_EMBED_URL),
  social: [
    { name: "LinkedIn", href: env(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
    { name: "X", href: env(process.env.NEXT_PUBLIC_X_URL) },
    { name: "Instagram", href: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL) },
    { name: "Facebook", href: env(process.env.NEXT_PUBLIC_FACEBOOK_URL) },
    { name: "YouTube", href: env(process.env.NEXT_PUBLIC_YOUTUBE_URL) },
  ].filter((s): s is { name: string; href: string } => Boolean(s.href)),
};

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
