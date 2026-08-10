import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: ReactNode }) {
  return <section className="page-hero"><div className="page-wrap"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{text && <p className="page-lede">{text}</p>}{children}</div><div className="ray-field" aria-hidden="true" /></section>;
}
