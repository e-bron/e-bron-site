import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://e-bron.az", changeFrequency: "weekly", priority: 1 },
    { url: "https://e-bron.az/xerite", changeFrequency: "daily", priority: 0.9 },
    { url: "https://e-bron.az/qeydiyyat", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://e-bron.az/mexfilik", changeFrequency: "yearly", priority: 0.3 },
    { url: "https://e-bron.az/sertler", changeFrequency: "yearly", priority: 0.3 },
    { url: "https://e-bron.az/privacy", changeFrequency: "yearly", priority: 0.3 },
  ];
}
