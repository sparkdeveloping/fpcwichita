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
};

// Intentionally empty until a verified event source (CMS/CCB) is wired in.
// Never ship stale hard-coded church events.
export const events: ChurchEvent[] = [];

export function futureEvents(now = new Date()) {
  return events
    .filter((event) => new Date(event.endAt ?? event.startAt).getTime() >= now.getTime())
    .sort((a, b) => +new Date(a.startAt) - +new Date(b.startAt));
}
