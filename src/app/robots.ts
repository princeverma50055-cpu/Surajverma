import type { MetadataRoute } from "next";
import { profileData } from "@/data/profile";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = profileData.siteUrl
    ? profileData.siteUrl.replace(/\/+$/, "")
    : null;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(baseUrl ? { sitemap: baseUrl + "/sitemap.xml" } : {}),
  };
}
