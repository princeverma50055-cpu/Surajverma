import type { MetadataRoute } from "next";
import { profileData } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!profileData.siteUrl) {
    return [];
  }

  const baseUrl = profileData.siteUrl.replace(/\/+$/, "");

  return [
    {
      url: baseUrl + "/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
