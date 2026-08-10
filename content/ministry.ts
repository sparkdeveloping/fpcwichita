export type Ministry = {
  slug: string;
  name: string;
  category: "mission" | "language" | "growth";
  description: string;
  schedule?: string;
  location?: string;
  verified: boolean;
};

export const ministries: Ministry[] = [
  {
    slug: "home-bible-study",
    name: "Home Bible Study",
    category: "growth",
    description: "A free Bible study for people in the Greater Wichita area, taught in the comfort of home.",
    verified: true,
  },
  {
    slug: "asian-filipino",
    name: "International Asian & Filipino Ministry",
    category: "language",
    description: "A ministry focused on reaching the Asian community through the Word, worship, outreach, Bible study, and fellowship.",
    schedule: "Saturday · 5:30–8:00 PM",
    location: "Auxiliary Sanctuary",
    verified: true,
  },
];
