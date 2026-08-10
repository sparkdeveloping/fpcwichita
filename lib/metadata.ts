import type { Metadata } from "next";

const defaultImage = { url: "/images/fpc-campus-social.jpg", width: 623, height: 711, alt: "FPC Wichita" };

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | FPC Wichita`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "FPC Wichita",
      title: fullTitle,
      description,
      url: path,
      images: [defaultImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [defaultImage.url],
    },
  };
}
