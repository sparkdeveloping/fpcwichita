export type CuratedMedia = {
  src: string;
  fallback?: string;
  alt: string;
  position?: string;
  href?: string;
  label?: string;
};

const yt = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

export const media = {
  hero: {
    src: yt("EkR0jDYka8U"),
    fallback: "/images/fpc-campus-social.jpg",
    alt: "A recent worship service at First Pentecostal Church of Wichita",
    position: "54% 46%",
    href: "https://www.youtube.com/watch?v=EkR0jDYka8U",
    label: "07/26/26 · Walking In Spiritual Power · Pastor Scott Cornwell",
  },
  worship: {
    src: yt("Mh_ZJnwHO3o"),
    fallback: "/images/fpc-campus-social.jpg",
    alt: "A recent FPC Wichita Sunday evening service",
    position: "50% 48%",
    href: "https://www.youtube.com/watch?v=Mh_ZJnwHO3o",
    label: "08/02/26 · Sunday evening",
  },
  word: {
    src: yt("w8qL0yFqZj4"),
    fallback: "/images/fpc-campus-social.jpg",
    alt: "Bishop J. Marrell Cornwell preaching at FPC Wichita",
    position: "50% 42%",
    href: "https://www.youtube.com/watch?v=w8qL0yFqZj4",
    label: "07/05/26 · God Answers Prayer · Bishop J. Marrell Cornwell",
  },
  camp: {
    src: yt("tyjXk88m_wo"),
    fallback: "/images/fpc-campus-social.jpg",
    alt: "A Kansas Family Camp service published by FPC Wichita",
    position: "50% 50%",
    href: "https://www.youtube.com/watch?v=tyjXk88m_wo",
    label: "06/25/26 · Kansas Family Camp",
  },
  campus: {
    src: "/images/fpc-campus-social.jpg",
    alt: "First Pentecostal Church of Wichita campus at 1755 E MacArthur Road",
    position: "50% 50%",
  },
  bishop: {
    src: yt("w8qL0yFqZj4"),
    fallback: "/images/fpc-campus-social.jpg",
    alt: "Bishop J. Marrell Cornwell preaching",
    href: "https://www.youtube.com/watch?v=w8qL0yFqZj4",
    label: "Hear Bishop Cornwell preach",
  },
  pastor: {
    src: yt("EkR0jDYka8U"),
    fallback: "/images/fpc-campus-social.jpg",
    alt: "Pastor Scott Cornwell preaching",
    href: "https://www.youtube.com/watch?v=EkR0jDYka8U",
    label: "Hear Pastor Scott preach",
  },
} satisfies Record<string, CuratedMedia>;
