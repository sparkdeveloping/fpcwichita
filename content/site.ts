export type Service = {
  id: string;
  label: string;
  day: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  time: string;
  hour: number;
  minute: number;
  language: "English";
};

export const site = {
  name: "First Pentecostal Church of Wichita",
  shortName: "FPC Wichita",
  tagline: "There is room in the house of God for everybody.",
  address: {
    street: "1755 E MacArthur Rd",
    city: "Wichita",
    state: "KS",
    zip: "67216",
    full: "1755 E MacArthur Rd, Wichita, KS 67216",
  },
  phone: "316-529-0600",
  timezone: "America/Chicago",
  affiliation: "United Pentecostal Church International (UPCI)",
  youtubeChannelId: "UCt9TKF3-sdqAW_sjAF9T8lQ",
  social: {
    facebook: "https://www.facebook.com/FPCWichita/",
    instagram: "https://www.instagram.com/fpcwichita/",
    youtube: "https://www.youtube.com/@FPCWichitaKS",
  },
  giveUrl: "https://ppay.co/5Tj31ez1L5Q",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=1755+E+MacArthur+Rd,+Wichita,+KS+67216",
  languages: ["English", "Spanish translation", "French translation"],
  services: [
    { id: "sun-am", label: "Sunday Morning", day: 0, time: "10:00 AM", hour: 10, minute: 0, language: "English" },
    { id: "sun-pm", label: "Sunday Evening", day: 0, time: "6:00 PM", hour: 18, minute: 0, language: "English" },
    { id: "wed", label: "Wednesday", day: 3, time: "7:00 PM", hour: 19, minute: 0, language: "English" },
  ] satisfies Service[],
} as const;

export function servicesText() {
  return "Sunday 10:00 AM & 6:00 PM · Wednesday 7:00 PM";
}
