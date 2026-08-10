import Link from "next/link";
import { ministries } from "@/content/ministry";

export function MinistryGrid() {
  return (
    <div className="ministry-grid-v2">
      {ministries.map((ministry, index) => {
        const inner = <>
          <span className="ministry-number">0{index + 1}</span>
          <span className="micro-label">{ministry.eyebrow}</span>
          <h3>{ministry.name}</h3>
          <p>{ministry.description}</p>
          {ministry.schedule && <strong>{ministry.schedule}{ministry.location ? ` · ${ministry.location}` : ""}</strong>}
          <span className="ministry-go" aria-hidden="true">↗</span>
        </>;
        if (!ministry.href) return <article key={ministry.slug} data-reveal>{inner}</article>;
        if (ministry.href.startsWith("/")) return <Link href={ministry.href} key={ministry.slug} data-reveal>{inner}</Link>;
        return <a href={ministry.href} key={ministry.slug} data-reveal>{inner}</a>;
      })}
    </div>
  );
}
