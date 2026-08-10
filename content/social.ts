export type SocialMoment = {
  date: string;
  platform: "Instagram" | "Facebook" | "YouTube";
  label: string;
  title: string;
  body: string;
  href: string;
  image?: string;
};

export const socialMoments: SocialMoment[] = [
  {
    date: "2026-08-09",
    platform: "Facebook",
    label: "Sunday in Wichita",
    title: "Worship is happening now—not someday.",
    body: "FPC’s official channels streamed both Sunday worship services on August 9 and continue to publish current services throughout the week.",
    href: "https://www.facebook.com/FPCWichita/videos/4682541185359295/",
    image: "https://i.ytimg.com/vi/Mh_ZJnwHO3o/maxresdefault.jpg",
  },
  {
    date: "2026-08-08",
    platform: "Instagram",
    label: "You are invited",
    title: "A place for you in the house.",
    body: "Recent FPC social content is openly invitational: come worship, praise, pray, and fellowship with real people in Wichita.",
    href: "https://www.instagram.com/fpcwichita/p/DbzJOsoCRcx/",
    image: "https://i.ytimg.com/vi/EkR0jDYka8U/maxresdefault.jpg",
  },
  {
    date: "2026-07-19",
    platform: "Instagram",
    label: "Prayer + fasting",
    title: "Spiritual life beyond a Sunday program.",
    body: "A July post celebrated the close of a church fast after morning service—one visible example of FPC’s emphasis on prayer and consecration.",
    href: "https://www.instagram.com/fpcwichita/p/Da-eqZsC-Xw/",
    image: "https://i.ytimg.com/vi/w8qL0yFqZj4/maxresdefault.jpg",
  },
  {
    date: "2026-05-10",
    platform: "Facebook",
    label: "Next generation",
    title: "Teen Outreach has deep roots here.",
    body: "FPC’s official Facebook page marked 31 years of Teen Outreach in 2026, reflecting sustained ministry to young people.",
    href: "https://www.facebook.com/FPCWichita/posts/337224122294623/",
    image: "https://i.ytimg.com/vi/tyjXk88m_wo/maxresdefault.jpg",
  },
];
