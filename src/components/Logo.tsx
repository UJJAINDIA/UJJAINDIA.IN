import Link from "next/link";

export function LogoMark({ size = 30 }: { size?: number }) {
  // Meridian mark: a sphere cut by a red meridian, a nod to Ujjain's historic prime meridian.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="16" cy="16" rx="6" ry="14" fill="none" stroke="var(--red)" strokeWidth="2.4" />
      <path d="M2 16h28" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="logo" aria-label="UJJAINDIA home" onClick={onClick}>
      <LogoMark />
      <span className="logo__word">UJJAINDIA</span>
    </Link>
  );
}
