export interface VerificationNotice {
  flagged: boolean;
  note: string;
}

export interface ExperienceRole {
  id: string;
  designation: string;
  dateRange: string;
  isCurrent: boolean;
  employmentType: string | null;
  location: string | null;
  description: string;
  responsibilities: string[];
  skills: string[];
  verification?: VerificationNotice;
}

export interface CompanyExperience {
  id: string;
  companyName: string;
  companyTenure: string;
  isCurrentCompany: boolean;
  companyMonogram: string;
  roles: ExperienceRole[];
}

export const experienceData: CompanyExperience[] = [
  {
    id: "aisshpra-gems-and-jewels",
    companyName: "Aisshpra Gems and Jewels",
    companyTenure: "March 2023 – Present",
    isCurrentCompany: true,
    companyMonogram: "AGJ",
    roles: [
      {
        id: "agj-data-analyst",
        designation: "Data Analyst",
        dateRange: "March 2025 – Present",
        isCurrent: true,
        employmentType: null,
        location: null,
        description:
          "Supporting retail business intelligence through structured MIS reporting, sales performance analysis, KPI monitoring, and management-oriented reporting systems.",
        responsibilities: [
          "Manage MIS and business performance reporting across 8 jewellery retail stores.",
          "Analyse store-wise and employee-wise sales performance, revenue trends, target achievement, and key performance indicators.",
          "Identify performance variations, operational gaps, and emerging business trends through structured data analysis.",
          "Support store-level target planning, allocation, and achievement monitoring.",
          "Assist with employee-wise incentive calculations and performance tracking.",
          "Develop Excel-based management reports and Power BI dashboards to improve performance visibility.",
          "Coordinate with Area Business Managers, Store Managers, BTL teams, and calling teams regarding performance reviews and business follow-ups.",
          "Monitor CRM, BTL, and customer engagement activities.",
          "Validate business data and maintain reporting accuracy.",
        ],
        skills: [
          "MIS Reporting",
          "Retail Performance Analytics",
          "Microsoft Excel",
          "Microsoft Power BI",
          "KPI Monitoring",
          "Sales Performance Analysis",
          "Data Validation",
          "Cross-Functional Coordination",
        ],
        verification: {
          flagged: true,
          note: "Profile record overlaps in date and scope with Information Specialist (2025 – Present). Editable in src/data/experience.ts.",
        },
      },
      {
        id: "agj-information-specialist",
        designation: "Information Specialist",
        dateRange: "2025 – Present",
        isCurrent: true,
        employmentType: null,
        location: null,
        description:
          "Managing store-level MIS reporting, performance visibility, and cross-functional analytical coordination across jewellery retail operations.",
        responsibilities: [
          "Manage MIS and business performance reporting for 8 jewellery retail stores.",
          "Analyse store-wise and employee-wise sales, revenue, target achievement, and KPIs.",
          "Support store-wise target planning and distribution.",
          "Track achievement and employee-wise incentive calculations.",
          "Develop Excel reports and Power BI dashboards.",
          "Coordinate with Area Business Managers, Store Managers, BTL and calling teams.",
          "Track CRM, BTL, and customer engagement activities.",
          "Validate business data and maintain timely, accurate reporting.",
        ],
        skills: [
          "Management Information Systems",
          "Business Performance Reporting",
          "Dashboard Building",
          "Microsoft Excel",
          "Microsoft Power BI",
          "Target Monitoring",
        ],
        verification: {
          flagged: true,
          note: "Overlaps with Data Analyst (March 2025 – Present) in supplied profile records; presented transparently without assuming a separate progression.",
        },
      },
      {
        id: "agj-commercial-executive",
        designation: "Commercial Executive",
        dateRange: "March 2023 – Present",
        isCurrent: false,
        employmentType: null,
        location: null,
        description:
          "Commercial administration and operational record support listed in the supplied LinkedIn profile alongside commercial tenure at Aisshpra Gems and Jewels.",
        responsibilities: [
          "Supported confirmed commercial operations, transaction documentation, and financial coordination activities aligned with Senior Commercial Executive responsibilities.",
        ],
        skills: [
          "Commercial Operations",
          "Commercial Record Management",
          "Financial Documentation",
          "Operational Coordination",
        ],
        verification: {
          flagged: true,
          note: "Listed as March 2023 – Present in supplied LinkedIn profile; overlaps with Senior Commercial Executive (2023 – 2025) and 2025 analytics roles. Verify dates before publishing.",
        },
      },
      {
        id: "agj-senior-commercial-executive",
        designation: "Senior Commercial Executive",
        dateRange: "2023 – 2025",
        isCurrent: false,
        employmentType: null,
        location: null,
        description:
          "Contributed to commercial administration, transaction documentation, financial coordination, and day-to-day commercial process management.",
        responsibilities: [
          "Managed billing and invoicing activities.",
          "Handled vendor payment reconciliation.",
          "Maintained purchase and sales documentation.",
          "Managed debit notes and credit notes.",
          "Coordinated payment follow-ups and outstanding balances.",
          "Maintained commercial transaction records.",
          "Supported audit and compliance requirements.",
          "Monitored daily expenses.",
          "Coordinated resolution of transaction discrepancies.",
        ],
        skills: [
          "Billing and Invoicing",
          "Vendor Payment Reconciliation",
          "Debit and Credit Notes",
          "Financial Documentation",
          "Commercial Record Management",
          "Management Accounting",
        ],
      },
    ],
  },
  {
    id: "master-mobile",
    companyName: "Master Mobile",
    companyTenure: "2021 – 2023",
    isCurrentCompany: false,
    companyMonogram: "MM",
    roles: [
      {
        id: "mm-sales-business-development-manager",
        designation: "Sales Business Development Manager",
        dateRange: "2021 – 2023",
        isCurrent: false,
        employmentType: null,
        location: null,
        description:
          "Supported business growth through sales operations, store management, inventory coordination, customer experience, and performance monitoring.",
        responsibilities: [
          "Managed day-to-day sales and store operations.",
          "Supported business development and customer experience.",
          "Monitored sales performance.",
          "Prepared daily sales reports.",
          "Coordinated product availability.",
          "Managed vendor and distributor requirements.",
          "Supported inventory and stock arrangement.",
          "Maintained product displays.",
          "Addressed customer concerns.",
          "Supported smooth store operations.",
        ],
        skills: [
          "Sales Management",
          "Retail Operations",
          "Operational Planning",
          "Business Process Coordination",
          "Business Communication",
          "Time Management",
        ],
      },
    ],
  },
];
