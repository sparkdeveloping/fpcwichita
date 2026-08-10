"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { servicesText, site } from "@/content/site";

const nav = [
  ["Visit", "/visit"],
  ["Connect", "/connect"],
  ["Watch", "/watch"],
  ["Events", "/events"],
  ["About", "/about"],
  ["Give", "/give"],
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () => Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])') ?? []);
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
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      menuButtonRef.current?.focus();
    };
  }, [open]);

  return (
    <header className={`site-header-v2 ${scrolled || open ? "is-scrolled" : ""}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="header-inner-v2 page-wrap">
        <Link className="brand-link" href="/" aria-label="FPC Wichita home">
          <Image src="/images/fpc-lockup.png" alt="FPC Wichita" width={2048} height={409} priority />
        </Link>
        <nav className="desktop-nav-v2" aria-label="Primary navigation">
          {nav.map(([label, href]) => { const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)); return <Link className={active ? "is-active" : ""} aria-current={active ? "page" : undefined} key={href} href={href}>{label}</Link>; })}
        </nav>
        <Link className="header-plan" href="/visit"><span>Plan your visit</span><b aria-hidden="true">↗</b></Link>
        <button
          ref={menuButtonRef}
          className={`menu-button-v2 ${open ? "is-open" : ""}`}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <i /><i />
        </button>
      </div>
      {open && (
        <div ref={dialogRef} className="mobile-menu-v2" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="mobile-menu-mark" aria-hidden="true"><Image src="/images/fpc-flame.png" alt="" fill sizes="50vw" /></div>
          <div className="page-wrap mobile-menu-content">
            <div className="mobile-menu-top">
              <span className="micro-label">This week</span>
              <p>{servicesText()}<br />{site.address.street}</p>
            </div>
            <nav aria-label="Mobile navigation">
              {nav.map(([label, href], index) => (
                <Link aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined} key={href} href={href} onClick={() => setOpen(false)}><small>0{index + 1}</small><span>{label}</span><b aria-hidden="true">↗</b></Link>
              ))}
            </nav>
            <div className="mobile-menu-bottom">
              <Link className="button button-fire" href="/visit" onClick={() => setOpen(false)}>Plan my first visit</Link>
              <div><Link href="/prayer" onClick={() => setOpen(false)}>Request prayer</Link><Link href="/bible-study" onClick={() => setOpen(false)}>Home Bible Study</Link></div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
