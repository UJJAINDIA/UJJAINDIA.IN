import Link from "@/components/AppLink";

/** Brand logo (UJJAINDIA Technology). `light` is the version for dark backgrounds. */
export function Logo({ onClick, light = false, height = 40 }: { onClick?: () => void; light?: boolean; height?: number }) {
  const width = Math.round((606 / 132) * height);
  return (
    <Link href="/" className="logo" aria-label="UJJAINDIA Technology home" onClick={onClick}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light ? "/brand/logo-light.webp" : "/brand/logo.webp"} alt="UJJAINDIA Technology" width={width} height={height} className="logo__img" decoding="async" />
    </Link>
  );
}

export function LogoMark({ size = 30 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/mark-192.png" alt="" width={size} height={size} aria-hidden="true" decoding="async" />;
}
