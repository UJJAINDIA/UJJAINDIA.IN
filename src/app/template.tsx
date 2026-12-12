/** Re-mounts on every navigation, giving each page a short entrance transition (CSS, reduced-motion aware). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
