import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shagunly",
    short_name: "Shagunly",
    description: "Invites, RSVP, blessings and shagun for every Indian ceremony",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#FCF4E4",
    theme_color: "#5E0F22",
    icons: [
      { src: "/icon", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
