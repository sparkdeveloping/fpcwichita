import Image from "next/image";
import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="page-hero-v2">
      <div className="page-hero-flame" aria-hidden="true"><Image src="/images/fpc-flame.png" alt="" fill sizes="40vw" /></div>
      <div className="page-wrap page-hero-inner">
        <p className="eyebrow" data-reveal>{eyebrow}</p>
        <h1 data-reveal>{title}</h1>
        {text && <p className="page-lede-v2" data-reveal>{text}</p>}
        {children}
      </div>
      <div className="page-hero-rule" aria-hidden="true" />
    </section>
  );
}
