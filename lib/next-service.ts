import { site, type Service } from "@/content/site";

function chicagoParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: site.timezone,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  return Object.fromEntries(parts.map((p) => [p.type, p.value]));
}

const weekdayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export function getNextService(now = new Date()): Service & { when: string } {
  const p = chicagoParts(now);
  const currentDay = weekdayMap[p.weekday];
  const currentMinutes = Number(p.hour) * 60 + Number(p.minute);

  const ranked = site.services
    .map((service) => {
      let daysAhead = (service.day - currentDay + 7) % 7;
      const serviceMinutes = service.hour * 60 + service.minute;
      if (daysAhead === 0 && serviceMinutes <= currentMinutes) daysAhead = 7;
      return { service, daysAhead, serviceMinutes };
    })
    .sort((a, b) => a.daysAhead - b.daysAhead || a.serviceMinutes - b.serviceMinutes);

  const next = ranked[0].service;
  return { ...next, when: ranked[0].daysAhead === 0 ? "Today" : next.label };
}
