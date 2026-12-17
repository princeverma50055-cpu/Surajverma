import React from "react";
import { profileData } from "@/data/profile";

export function StructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.fullName,
    jobTitle: profileData.identity,
    description: profileData.hero.supportingParagraph,
    ...(profileData.siteUrl ? { url: profileData.siteUrl } : {}),
    sameAs: [profileData.linkedinUrl],
    worksFor: {
      "@type": "Organization",
      name: profileData.currentCompany,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gorakhpur",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Business Operations",
      "Management Information Systems",
      "Retail Analytics",
      "Business Intelligence",
      "Sales Performance Analysis",
      "Commercial Operations",
      "Microsoft Excel",
      "Microsoft Power BI",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
    />
  );
}
