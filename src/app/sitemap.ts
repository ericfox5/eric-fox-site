import type { MetadataRoute } from "next";
import { SITE_URL, PROFILE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
  if (PROFILE.resume) {
    entries.push({
      url: `${SITE_URL}${PROFILE.resume}`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    });
  }
  return entries;
}
