"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { site } from "@/content/site";

const weekdayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function nextService(now = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: site.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const parts = Object.fromEntries(fmt.formatToParts(now).map((part) => [part.type, part.value]));
  const weekday = weekdayMap[parts.weekday];
  const currentMinutes = Number(parts.hour) * 60 + Number(parts.minute) + Number(parts.second) / 60;

  return site.services
    .map((service) => {
      const serviceMinutes = service.hour * 60 + service.minute;
      let daysAhead = (service.day - weekday + 7) % 7;
      let minutesUntil = daysAhead * 1440 + serviceMinutes - currentMinutes;
      if (minutesUntil <= 0) {
        daysAhead += 7;
        minutesUntil += 7 * 1440;
      }
      return { service, minutesUntil };
    })
    .sort((a, b) => a.minutesUntil - b.minutesUntil)[0];
}

function humanCountdown(minutesFloat: number) {
  const totalMinutes = Math.max(0, Math.floor(minutesFloat));
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function NextServiceCard() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(id);
  }, []);
  const next = useMemo(() => nextService(now), [now]);
  const countdown = humanCountdown(next.minutesUntil);

  return (
    <div className="next-service-card" data-reveal>
      <div>
        <span className="micro-label">Next service</span>
        <strong>{next.service.label}</strong>
      </div>
      <div className="next-service-time">
        <b>{next.service.time}</b>
        <span>in {countdown}</span>
      </div>
      <div className="next-service-meta">
        <span>1755 E MacArthur Rd</span>
        <span>Spanish + French + Swahili translation</span>
      </div>
      <Link href="/visit" className="arrow-link">Plan your first visit <span aria-hidden="true">↗</span></Link>
    </div>
  );
}
