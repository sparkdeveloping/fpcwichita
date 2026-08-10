"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reduced) {
      document.documentElement.classList.add("reduce-motion");
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.remove("reduce-motion");
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-visible");
            reveal.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    revealEls.forEach((el) => reveal.observe(el));

    const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const updateParallax = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of parallaxEls) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) continue;
        const center = rect.top + rect.height / 2;
        const normalized = Math.max(-1, Math.min(1, (center - vh / 2) / vh));
        const speed = Number(el.dataset.parallax || "1");
        el.style.setProperty("--parallax-y", `${normalized * speed * -24}px`);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateParallax);
    };
    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      reveal.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
