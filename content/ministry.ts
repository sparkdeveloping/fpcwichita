export type Ministry = {
  slug: string;
  name: string;
  eyebrow: string;
  category: "kids" | "students" | "adults" | "language" | "growth" | "care";
  description: string;
  schedule?: string;
  location?: string;
  href?: string;
};

export const ministries: Ministry[] = [
  {
    slug: "kids",
    name: "FPC Kids",
    eyebrow: "Children",
    category: "kids",
    description: "FPC’s current public channels feature Kids Klub, Little Praisers, and Kingdom Kids Sunday School.",
    href: "/visit#kids",
  },
  {
    slug: "teen-outreach",
    name: "Teen Outreach",
    eyebrow: "Students",
    category: "students",
    description: "A long-running FPC outreach focused on teenagers and the next generation.",
    href: "https://www.facebook.com/FPCWichita/",
  },
  {
    slug: "adult-sunday-school",
    name: "Adult Sunday School",
    eyebrow: "Adults",
    category: "adults",
    description: "Bible teaching for adults is part of FPC’s current Sunday ministry rhythm.",
    href: "https://www.facebook.com/FPCWichita/",
  },
  {
    slug: "asian-filipino",
    name: "International Asian & Filipino Ministry",
    eyebrow: "Language + community",
    category: "language",
    description: "The Word, worship, outreach, Home Bible Study, and fellowship for Wichita’s Asian community.",
    schedule: "Saturday · 5:30–8:00 PM",
    location: "Auxiliary Sanctuary",
    href: "https://www.fpcwichita.org/asian-ministry.html",
  },
  {
    slug: "home-bible-study",
    name: "Home Bible Study",
    eyebrow: "Spiritual growth",
    category: "growth",
    description: "A free Bible study for people in the Greater Wichita area, taught in the comfort of home.",
    href: "/bible-study",
  },
  {
    slug: "prayer",
    name: "Prayer",
    eyebrow: "Care",
    category: "care",
    description: "Share a prayer request with privacy options and let the church pray with you.",
    href: "/prayer",
  },
];
