import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FPC Wichita",
    short_name: "FPC Wichita",
    description: "First Pentecostal Church of Wichita, Kansas",
    start_url: "/",
    display: "standalone",
    background_color: "#f4efe5",
    theme_color: "#0a0908",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
