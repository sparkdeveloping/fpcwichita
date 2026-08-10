"use client";

import { useMemo, useState } from "react";

export function RemoteMedia({
  src,
  fallback = "/images/fpc-campus-social.jpg",
  alt,
  className = "",
  position = "50% 50%",
  eager = false,
}: {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
  position?: string;
  eager?: boolean;
}) {
  const candidates = useMemo(() => {
    const values = [src];
    if (src.includes("/maxresdefault.jpg")) values.push(src.replace("/maxresdefault.jpg", "/hqdefault.jpg"));
    values.push(fallback, "/images/fpc-campus-social.jpg");
    return [...new Set(values.filter(Boolean))];
  }, [src, fallback]);
  const [index, setIndex] = useState(0);
  const current = candidates[Math.min(index, candidates.length - 1)];

  return (
    <img
      src={current}
      alt={alt}
      className={className}
      style={{ objectPosition: position }}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={() => setIndex((value) => Math.min(value + 1, candidates.length - 1))}
    />
  );
}
