import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export default function NotFound() {
  return (
    <section className="page-hero-v2 not-found-v2">
      <div className="page-hero-flame" aria-hidden="true"><BrandLogo variant="flame" /></div>
      <div className="page-wrap page-hero-inner">
        <p className="eyebrow">404</p>
        <h1>That page<br />isn’t here.</h1>
        <p className="page-lede-v2">The church is. Start with Sunday, watch a recent service, or ask a question.</p>
        <div className="page-hero-actions">
          <Link className="button button-fire" href="/visit">Plan my visit</Link>
          <Link className="button button-quiet-light" href="/">Return home</Link>
        </div>
      </div>
      <div className="page-hero-rule" aria-hidden="true" />
    </section>
  );
}
