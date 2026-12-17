export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

export interface ProfileImageAsset {
  src: string;
  alt: string;
  caption: string;
  fallbackLabel: string;
}

export interface ProfileConfig {
  fullName: string;
  monogram: string;
  identity: string;
  positioningLine: string;
  currentCompany: string;
  previousCompany: string;
  location: string;
  linkedinUrl: string;
  /**
   * Set to a verified file path inside /public (e.g. "/resume/Suraj-Verma-Resume.pdf")
   * once an official resume file is added. When null, the download button stays hidden.
   */
  resumeUrl: string | null;
  /**
   * Optional verified domain for canonical SEO tags (e.g. "https://surajverma.in").
   * Keep null until the production domain is confirmed.
   */
  siteUrl: string | null;
  /**
   * Optional form backend endpoint (e.g. Formspree, Resend API route).
   * Keep null when no backend is configured; the UI will validate inputs and display setup guidance.
   */
  contactFormEndpoint: string | null;
  hero: {
    eyebrow: string;
    heading: string;
    designation: string;
    statement: string;
    brandPositioning: string;
    supportingParagraph: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    themes: string[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    supportingCopy: string;
    closingStatement: string;
  };
  footer: {
    tagline: string;
    navigation: NavigationItem[];
  };
  navigation: NavigationItem[];
  images: {
    hero: ProfileImageAsset;
    about: ProfileImageAsset;
    professional: ProfileImageAsset;
  };
}

export const profileData: ProfileConfig = {
  fullName: "Suraj Verma",
  monogram: "SV",
  identity: "Business Operations & MIS Analyst",
  positioningLine:
    "Business Intelligence | Retail Analytics | MIS Reporting | Commercial Operations | Sales Performance Analysis | Business Process Optimization",
  currentCompany: "Aisshpra Gems and Jewels",
  previousCompany: "Master Mobile",
  location: "Gorakhpur, Uttar Pradesh, India",
  linkedinUrl: "https://www.linkedin.com/in/suraj-verma-079245166",
  resumeUrl: null,
  siteUrl: null,
  contactFormEndpoint: null,
  hero: {
    eyebrow: "BUSINESS OPERATIONS • ANALYTICS • INTELLIGENCE",
    heading: "SURAJ VERMA.",
    designation: "Business Operations & MIS Analyst",
    statement: "Turning Business Data Into Meaningful Insights.",
    brandPositioning: "Turning Business Data into Strategic Intelligence.",
    supportingParagraph:
      "Focused on connecting business operations with analytical intelligence through structured reporting, performance monitoring, and data-driven decision support.",
  },
  about: {
    eyebrow: "PROFESSIONAL PROFILE",
    heading: "Beyond Numbers. Into Business Intelligence.",
    paragraphs: [
      "I am a commerce professional with experience across commercial operations, business reporting, retail performance monitoring, and management information systems.",
      "My professional journey has involved working with business data, supporting operational processes, coordinating with teams, and developing structured reporting practices that contribute to informed management decisions.",
      "At Aisshpra Gems and Jewels, my responsibilities span MIS reporting, retail sales analysis, KPI monitoring, business performance visibility, and coordination with operational stakeholders.",
      "I am particularly interested in the intersection of business strategy, data analytics, operational efficiency, and technology-enabled decision-making.",
    ],
    themes: [
      "Analytical Perspective",
      "Business Acumen",
      "Operational Understanding",
      "Data-Oriented Thinking",
      "Cross-Functional Coordination",
      "Continuous Professional Development",
    ],
  },
  contact: {
    eyebrow: "PROFESSIONAL INQUIRIES",
    heading: "Let's Connect Professionally.",
    supportingCopy:
      "Open to meaningful professional conversations, knowledge exchange, and opportunities to collaborate across business operations, analytics, and commercial management.",
    closingStatement:
      "Direct professional inquiries are best initiated through LinkedIn.",
  },
  navigation: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "expertise", label: "Expertise", href: "#expertise" },
    { id: "education", label: "Education", href: "#education" },
    { id: "highlights", label: "Highlights", href: "#highlights" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  footer: {
    tagline: "Connecting Business Intelligence with Operational Excellence.",
    navigation: [
      { id: "home", label: "Home", href: "#home" },
      { id: "about", label: "About", href: "#about" },
      { id: "experience", label: "Experience", href: "#experience" },
      { id: "expertise", label: "Expertise", href: "#expertise" },
      { id: "education", label: "Education", href: "#education" },
      { id: "contact", label: "Contact", href: "#contact" },
    ],
  },
  images: {
    hero: {
      src: "/images/%20suraj-profile.jpg",
      alt: "Suraj Verma — Business Operations and MIS Analyst executive portrait",
      caption: "Suraj Verma — Business Operations & MIS Analyst",
      fallbackLabel: "EXECUTIVE PORTRAIT",
    },
    about: {
      src: "/images/%20suraj-work.jpg",
      alt: "Suraj Verma working on retail analytics and MIS reporting",
      caption: "Structured reporting & operational coordination",
      fallbackLabel: "OPERATIONAL PROFILE",
    },
    professional: {
      src: "/images/suraj-professional.jpg",
      alt: "Suraj Verma — Professional business intelligence and commercial operations",
      caption: "Retail Business Intelligence & Commercial Operations",
      fallbackLabel: "PROFESSIONAL JOURNEY",
    },
  },
};
