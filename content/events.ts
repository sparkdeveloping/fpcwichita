export type ChurchEvent = {
  id: string;
  slug: string;
  title: string;
  description: string;
  image?: string;
  ministry?: string;
  startAt: string;
  endAt?: string;
  timezone: "America/Chicago";
  location?: string;
  registrationUrl?: string;
  featured?: boolean;
  recurring?: boolean;
  language?: string;
  audience?: string;
  addToCalendar?: boolean;
};

// One-off dates should be added only from a current FPC announcement/app/CMS source.
export const events: ChurchEvent[] = [];

export function futureEvents(now = new Date()) {
  return events
    .filter((event) => new Date(event.endAt ?? event.startAt).getTime() >= now.getTime())
    .sort((a, b) => +new Date(a.startAt) - +new Date(b.startAt));
}

export function eventBySlug(slug: string) {
  return events.find((event) => event.slug === slug);
}

function compactUtc(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function googleCalendarUrl(event: ChurchEvent) {
  const end = event.endAt ?? new Date(new Date(event.startAt).getTime() + 60 * 60 * 1000).toISOString();
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${compactUtc(event.startAt)}/${compactUtc(end)}`,
    details: event.description,
    location: event.location ?? "First Pentecostal Church of Wichita, 1755 E MacArthur Rd, Wichita, KS 67216",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function icsEscape(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

export function eventIcs(event: ChurchEvent) {
  const end = event.endAt ?? new Date(new Date(event.startAt).getTime() + 60 * 60 * 1000).toISOString();
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//FPC Wichita//Events//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${icsEscape(event.id)}@fpcwichita.org`,
    `DTSTAMP:${compactUtc(new Date().toISOString())}`,
    `DTSTART:${compactUtc(event.startAt)}`,
    `DTEND:${compactUtc(end)}`,
    `SUMMARY:${icsEscape(event.title)}`,
    `DESCRIPTION:${icsEscape(event.description)}`,
    `LOCATION:${icsEscape(event.location ?? "First Pentecostal Church of Wichita, 1755 E MacArthur Rd, Wichita, KS 67216")}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
