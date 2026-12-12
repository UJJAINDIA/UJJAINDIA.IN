import Link from "@/components/AppLink";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="big-num">404</p>
        <h1 className="page-hero__title">This page doesn&apos;t exist</h1>
        <p className="page-hero__lede">The link may be out of date or mistyped. Try one of these instead.</p>
        <div className="btn-row">
          <Link href="/" className="btn btn--red">Go to the home page</Link>
          <Link href="/services" className="btn btn--ghost">Browse services</Link>
          <Link href="/contact" className="btn btn--ghost">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
