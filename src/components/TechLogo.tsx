import {
  siReact, siNextdotjs, siVuedotjs, siHtml5, siCss, siJavascript, siPhp, siLaravel, siNodedotjs,
  siPython, siOpenjdk, siMysql, siPostgresql, siMongodb, siRedis, siGooglecloud, siPytorch,
  siAndroid, siApple, siFlutter, siDocker, siKubernetes, siGit, siGithubactions,
} from "simple-icons";
import type { Tech } from "@/data/technologies";

const logos: Record<string, { path: string }> = {
  siReact, siNextdotjs, siVuedotjs, siHtml5, siCss, siJavascript, siPhp, siLaravel, siNodedotjs,
  siPython, siOpenjdk, siMysql, siPostgresql, siMongodb, siRedis, siGooglecloud, siPytorch,
  siAndroid, siApple, siFlutter, siDocker, siKubernetes, siGit, siGithubactions,
};

export function TechLogo({ tech, size = 28 }: { tech: Tech; size?: number }) {
  const icon = tech.logo ? logos[tech.logo] : undefined;
  if (!icon) {
    const initials = tech.name.split(/[\s.]+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 3);
    return (
      <span className="tech-mono" style={{ width: size, height: size, fontSize: size * 0.38 }} aria-hidden="true">
        {initials}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor">
      <path d={icon.path} />
    </svg>
  );
}
