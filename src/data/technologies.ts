export type Tech = { name: string; logo?: string };
export type TechGroup = { name: string; summary: string; items: Tech[] };

// `logo` is a simple-icons export name. Items without one render as a monogram.
export const techGroups: TechGroup[] = [
  { name: "Frontend", summary: "Interfaces that load fast and work on every screen.", items: [
    { name: "React", logo: "siReact" }, { name: "Next.js", logo: "siNextdotjs" }, { name: "Vue.js", logo: "siVuedotjs" },
    { name: "HTML", logo: "siHtml5" }, { name: "CSS", logo: "siCss" }, { name: "JavaScript", logo: "siJavascript" } ] },
  { name: "Backend", summary: "Reliable services and APIs that scale with you.", items: [
    { name: "PHP", logo: "siPhp" }, { name: "Laravel", logo: "siLaravel" }, { name: "Node.js", logo: "siNodedotjs" },
    { name: "Python", logo: "siPython" }, { name: "Java", logo: "siOpenjdk" } ] },
  { name: "Database", summary: "Data stores chosen for the job, tuned for speed.", items: [
    { name: "MySQL", logo: "siMysql" }, { name: "PostgreSQL", logo: "siPostgresql" }, { name: "MongoDB", logo: "siMongodb" }, { name: "Redis", logo: "siRedis" } ] },
  { name: "Cloud", summary: "Infrastructure on the platform that fits your needs.", items: [
    { name: "AWS" }, { name: "Google Cloud", logo: "siGooglecloud" }, { name: "Microsoft Azure" } ] },
  { name: "AI", summary: "Models and automation that do useful work.", items: [
    { name: "Artificial Intelligence" }, { name: "Machine Learning", logo: "siPytorch" }, { name: "Generative AI" }, { name: "Automation" } ] },
  { name: "Mobile", summary: "Apps for Android and iOS, native or cross-platform.", items: [
    { name: "Android", logo: "siAndroid" }, { name: "iOS", logo: "siApple" }, { name: "Flutter", logo: "siFlutter" }, { name: "React Native", logo: "siReact" } ] },
  { name: "DevOps", summary: "Automated builds, tests and deployments.", items: [
    { name: "Docker", logo: "siDocker" }, { name: "Kubernetes", logo: "siKubernetes" }, { name: "Git", logo: "siGit" }, { name: "CI/CD", logo: "siGithubactions" } ] },
];
