export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  specialization: string | null;
  dateOrStatus: string;
  /**
   * Indicates whether the entry overlaps or potentially duplicates another entry
   * from the supplied LinkedIn records. Never assumes completion status.
   */
  verificationStatus: "listed" | "needs_verification";
  verificationNote: string | null;
  /**
   * Toggle to false after verifying and consolidating duplicate profile entries.
   */
  includeInPublicView: boolean;
}

export const educationSectionMeta = {
  eyebrow: "ACADEMIC BACKGROUND",
  heading: "Academic Foundation. Professional Perspective.",
  verificationDisclaimer:
    "Academic records below reflect entries from supplied profile records. Overlapping or potentially duplicate entries are flagged for verification in src/data/education.ts and do not assert unverified completion dates.",
};

export const educationData: EducationEntry[] = [
  {
    id: "manipal-university-jaipur-mba",
    institution: "Manipal University Jaipur",
    qualification: "Master of Business Administration",
    specialization: "Business Analytics",
    dateOrStatus: "2026 – 2026 (Listed)",
    verificationStatus: "needs_verification",
    verificationNote:
      "Listed as 2026 – 2026 in supplied profile records; verify enrollment and completion status before final publication.",
    includeInPublicView: true,
  },
  {
    id: "ddu-gorakhpur-mcom-marketing",
    institution: "Deen Dayal Upadhyaya (DDU) Gorakhpur University",
    qualification: "M.Com",
    specialization: "Marketing / Marketing Management, General",
    dateOrStatus: "March 2022 – Present (Listed)",
    verificationStatus: "needs_verification",
    verificationNote:
      "Overlaps with the separate Deendayal Upadhyay Gorakhpur University Master of Commerce (2023 – 2023) entry; verify whether these refer to the same program.",
    includeInPublicView: true,
  },
  {
    id: "ddu-gorakhpur-mcom-2023",
    institution: "Deendayal Upadhyay Gorakhpur University",
    qualification: "Master of Commerce",
    specialization: null,
    dateOrStatus: "2023 – 2023 (Listed)",
    verificationStatus: "needs_verification",
    verificationNote:
      "Potentially duplicates the DDU Gorakhpur University M.Com entry above; editable and toggleable in src/data/education.ts.",
    includeInPublicView: true,
  },
  {
    id: "mgkvp-varanasi-bcom-mgmt",
    institution: "Mahatma Gandhi Kashi Vidyapeeth, Varanasi",
    qualification: "Bachelor of Commerce",
    specialization:
      "Business, Management, Marketing and Related Support Services",
    dateOrStatus: "Date not specified in record",
    verificationStatus: "needs_verification",
    verificationNote:
      "Potentially duplicates the Mahatma Gandhi Kashi Vidyapeeth University, Varanasi Bachelor of Commerce (2020 – 2020) entry.",
    includeInPublicView: true,
  },
  {
    id: "mgkvp-varanasi-bcom-2020",
    institution: "Mahatma Gandhi Kashi Vidyapeeth University, Varanasi",
    qualification: "Bachelor of Commerce",
    specialization: null,
    dateOrStatus: "2020 – 2020 (Listed)",
    verificationStatus: "needs_verification",
    verificationNote:
      "Potentially duplicates the Mahatma Gandhi Kashi Vidyapeeth, Varanasi Bachelor of Commerce entry above.",
    includeInPublicView: true,
  },
];
