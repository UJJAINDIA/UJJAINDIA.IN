import Link from "@/components/AppLink";
import type { Metadata } from "next";
import { site, tel } from "@/data/site";

export const metadata: Metadata = { title: "You are offline", robots: { index: false, follow: false } };

export default function OfflinePage() {
  return (
    <section className="section offline">
      <div className="container offline__inner">
        <span className="offline__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M2 8.8a15 15 0 0 1 4.2-2.6M10.7 5.1A15 15 0 0 1 22 8.8M5 12.9a10 10 0 0 1 5.2-2.7M15.6 10.6A10 10 0 0 1 19 12.9M8.5 16.4a5 5 0 0 1 7 0M12 20h.01M2 2l20 20" /></svg>
        </span>
        <h1>You are offline</h1>
        <p>This page has not been saved on your device yet. Check your connection and try again. Pages you opened earlier are still available.</p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn btn--red">Go to home page</Link>
          <a href={tel(site.phones[0])} className="btn btn--ghost">Call {site.phones[0]}</a>
        </div>
      </div>
    </section>
  );
}
