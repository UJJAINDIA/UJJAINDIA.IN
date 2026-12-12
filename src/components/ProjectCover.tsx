import type { Project } from "@/data/portfolio";

/** Generated cover art for demo projects: an isometric motif in the brand palette. */
export function ProjectCover({ project }: { project: Project }) {
  const { motif } = project;
  return (
    <svg viewBox="0 0 400 260" className="cover" role="img" aria-label={`Illustration for ${project.title}`}>
      <rect width="400" height="260" fill="var(--mist)" />
      <g stroke="var(--line-strong)" strokeWidth="1" opacity=".7">
        {Array.from({ length: 11 }, (_, i) => <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="260" />)}
        {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} />)}
      </g>
      {motif === "grid" && (
        <g>
          <rect x="90" y="50" width="220" height="150" rx="10" fill="#fff" stroke="var(--ink)" strokeWidth="2" />
          <rect x="90" y="50" width="220" height="24" rx="10" fill="var(--ink)" />
          <rect x="108" y="92" width="80" height="90" rx="6" fill="var(--red)" />
          <rect x="200" y="92" width="92" height="40" rx="6" fill="var(--mist)" stroke="var(--ink)" />
          <rect x="200" y="142" width="92" height="40" rx="6" fill="var(--mist)" stroke="var(--ink)" />
        </g>
      )}
      {motif === "phone" && (
        <g>
          <rect x="150" y="30" width="100" height="200" rx="18" fill="var(--ink)" />
          <rect x="158" y="44" width="84" height="172" rx="10" fill="#fff" />
          <rect x="168" y="60" width="64" height="40" rx="6" fill="var(--red)" />
          {[112, 134, 156, 178].map((y) => <rect key={y} x="168" y={y} width="64" height="14" rx="4" fill="var(--mist)" stroke="var(--line-strong)" />)}
          <circle cx="290" cy="80" r="18" fill="none" stroke="var(--red)" strokeWidth="3" />
        </g>
      )}
      {motif === "stack" && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M200 ${60 + i * 34} l90 30 l-90 30 l-90 -30 z`} fill={i === 0 ? "var(--red)" : "#fff"} stroke="var(--ink)" strokeWidth="2" />
          ))}
        </g>
      )}
      {motif === "rings" && (
        <g fill="none" strokeWidth="3">
          <circle cx="200" cy="130" r="80" stroke="var(--ink)" />
          <ellipse cx="200" cy="130" rx="32" ry="80" stroke="var(--red)" />
          <ellipse cx="200" cy="130" rx="80" ry="26" stroke="var(--ink)" />
          {[[120, 130], [280, 130], [200, 50], [200, 210]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="9" fill="#fff" stroke="var(--ink)" />)}
        </g>
      )}
      {motif === "nodes" && (
        <g strokeWidth="2">
          {[[110, 70], [110, 130], [110, 190]].flatMap(([a, b]) => [[200, 90], [200, 170]].map(([c, d]) => <line key={`${a}${b}${c}${d}`} x1={a} y1={b} x2={c} y2={d} stroke="var(--ink)" />))}
          {[[200, 90], [200, 170]].map(([a, b]) => <line key={`l${b}`} x1={a} y1={b} x2={290} y2={130} stroke="var(--red)" />)}
          {[[110, 70], [110, 130], [110, 190], [200, 90], [200, 170]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="12" fill="#fff" stroke="var(--ink)" />)}
          <circle cx="290" cy="130" r="18" fill="var(--red)" />
        </g>
      )}
      {motif === "bag" && (
        <g>
          <path d="M150 90 h100 l14 120 h-128 z" fill="#fff" stroke="var(--ink)" strokeWidth="2" />
          <path d="M175 90 v-14 a25 25 0 0 1 50 0 v14" fill="none" stroke="var(--ink)" strokeWidth="2" />
          <path d="M200 130 l18 18 l-18 30 l-18 -30 z" fill="var(--red)" />
        </g>
      )}
      <g>
        <rect x="16" y="16" width="62" height="24" rx="12" fill="#fff" stroke="var(--line-strong)" />
        <text x="47" y="32" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--ink)">Demo</text>
      </g>
    </svg>
  );
}
