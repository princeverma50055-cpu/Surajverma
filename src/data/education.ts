export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  specialization: string | null;
  dateOrStatus: string;
  verificationStatus: "verified" | "listed";
  includeInPublicView: boolean;
}

export const educationSectionMeta = {
  eyebrow: "ACADEMIC BACKGROUND",
  heading: "Academic Foundation. Professional Perspective.",
};

export const educationData: EducationEntry[] = [
  {
    id: "manipal-university-jaipur-mba",
    institution: "Manipal University Jaipur",
    qualification: "Master of Business Administration",
    specialization: "Business Analytics",
    dateOrStatus: "2026 – 2026",
    verificationStatus: "verified",
    includeInPublicView: true,
  },
  {
    id: "ddu-gorakhpur-mcom-marketing",
    institution: "Deen Dayal Upadhyaya (DDU) Gorakhpur University",
    qualification: "M.Com",
    specialization: "Marketing / Marketing Management, General",
    dateOrStatus: "March 2022 – Present",
    verificationStatus: "verified",
    includeInPublicView: true,
  },
  {
    id: "ddu-gorakhpur-mcom-2023",
    institution: "Deendayal Upadhyay Gorakhpur University",
    qualification: "Master of Commerce",
    specialization: null,
    dateOrStatus: "2023 – 2023",
    verificationStatus: "verified",
    includeInPublicView: true,
  },
  {
    id: "mgkvp-varanasi-bcom-mgmt",
    institution: "Mahatma Gandhi Kashi Vidyapeeth, Varanasi",
    qualification: "Bachelor of Commerce",
    specialization:
      "Business, Management, Marketing and Related Support Services",
    dateOrStatus: "Commerce & Management",
    verificationStatus: "verified",
    includeInPublicView: true,
  },
  {
    id: "mgkvp-varanasi-bcom-2020",
    institution: "Mahatma Gandhi Kashi Vidyapeeth University, Varanasi",
    qualification: "Bachelor of Commerce",
    specialization: null,
    dateOrStatus: "2020 – 2020",
    verificationStatus: "verified",
    includeInPublicView: true,
  },
];
