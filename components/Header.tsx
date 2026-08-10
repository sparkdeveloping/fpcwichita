"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { servicesText, site } from "@/content/site";

const nav = [
  ["Visit", "/visit"], ["Connect", "/connect"], ["Watch", "/watch"], ["Events", "/events"], ["About", "/about"], ["Give", "/give"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () => Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? []);
    focusables()[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); return; }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKey); menuButtonRef.current?.focus(); };
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="header-inner page-wrap">
        <Link className="wordmark" href="/" aria-label="FPC Wichita home">
          <span className="wordmark-mark" aria-hidden="true"><i /><i /><i /></span>
          <span><b>FPC</b><small>WICHITA</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link className="button button-small header-cta" href="/visit">Plan Your Visit</Link>
        <button ref={menuButtonRef} className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span><span/><span/>
        </button>
      </div>
      {open && (
        <div ref={dialogRef} className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="mobile-menu-inner page-wrap">
            <p className="eyebrow">This week</p>
            <p className="mobile-service-time">{servicesText()}</p>
            <nav aria-label="Mobile navigation">
              {nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}<span>↗</span></Link>)}
              <Link href="/prayer" onClick={() => setOpen(false)}>Request Prayer<span>↗</span></Link>
              <Link href="/bible-study" onClick={() => setOpen(false)}>Home Bible Study<span>↗</span></Link>
            </nav>
            <div className="mobile-menu-actions">
              <Link className="button" href="/visit" onClick={() => setOpen(false)}>Plan Your Visit</Link>
              <a href={`tel:${site.phone}`}>{site.phone}</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
