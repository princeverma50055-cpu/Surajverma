export interface SkillItem {
  id: string;
  name: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  skills: SkillItem[];
}

export const skillsSectionMeta = {
  eyebrow: "CORE EXPERTISE",
  heading: "Capabilities That Connect Data With Business.",
  supportingText:
    "A multidisciplinary professional skill set spanning business operations, reporting systems, analytical workflows, and commercial coordination.",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "business-operations-management",
    code: "01",
    title: "Business Operations & Management",
    shortTitle: "Operations & Mgmt",
    summary:
      "Structured operational coordination across retail store networks, sales processes, and commercial execution.",
    skills: [
      {
        id: "business-operations",
        name: "Business Operations",
        description:
          "Supporting day-to-day retail and commercial workflows to maintain consistent operational execution.",
      },
      {
        id: "business-analysis",
        name: "Business Analysis",
        description:
          "Evaluating store and operational data to surface performance variations, gaps, and emerging trends.",
      },
      {
        id: "business-insights",
        name: "Business Insights",
        description:
          "Translating operational numbers into clear, structured takeaways for management visibility.",
      },
      {
        id: "strategic-planning",
        name: "Strategic Planning",
        description:
          "Supporting store-level target planning, allocation, and structured performance review cycles.",
      },
      {
        id: "project-management",
        name: "Project Management",
        description:
          "Organizing reporting timelines, operational follow-ups, and multi-team deliverables.",
      },
      {
        id: "operational-planning",
        name: "Operational Planning",
        description:
          "Aligning inventory, store routines, and reporting cadences with commercial priorities.",
      },
      {
        id: "sales-management",
        name: "Sales Management",
        description:
          "Tracking store-wise and employee-wise sales execution, targets, and daily performance.",
      },
      {
        id: "retail-operations",
        name: "Retail Operations",
        description:
          "Hands-on familiarity with store operations, display standards, stock coordination, and multi-store retail reporting.",
      },
      {
        id: "business-process-coordination",
        name: "Business Process Coordination",
        description:
          "Connecting store teams, BTL teams, calling teams, and commercial stakeholders around shared workflows.",
      },
      {
        id: "commercial-operations",
        name: "Commercial Operations",
        description:
          "Managing billing documentation, vendor coordination, expense monitoring, and transaction records.",
      },
    ],
  },
  {
    id: "data-analytics-bi",
    code: "02",
    title: "Data Analytics & Business Intelligence",
    shortTitle: "Analytics & BI",
    summary:
      "End-to-end MIS reporting, KPI tracking, and structured data validation for multi-store retail performance.",
    skills: [
      {
        id: "data-analysis",
        name: "Data Analysis",
        description:
          "Examining store, sales, and engagement datasets to uncover variations and operational patterns.",
      },
      {
        id: "mis-reporting",
        name: "MIS Reporting",
        description:
          "Managing recurring management information reports across 8 jewellery retail stores.",
      },
      {
        id: "business-performance-reporting",
        name: "Business Performance Reporting",
        description:
          "Structuring store-wise and employee-wise performance reports for leadership review.",
      },
      {
        id: "dashboard-building",
        name: "Dashboard Building",
        description:
          "Developing Excel management views and Power BI dashboards for clear operational visibility.",
      },
      {
        id: "trend-analysis",
        name: "Trend Analysis",
        description:
          "Tracking revenue movements, target pacing, and recurring business trends over time.",
      },
      {
        id: "data-validation",
        name: "Data Validation",
        description:
          "Verifying operational and commercial figures to maintain timely, accurate reporting outputs.",
      },
      {
        id: "kpi-monitoring",
        name: "KPI Monitoring",
        description:
          "Tracking key performance indicators, target achievement, and incentive alignment.",
      },
      {
        id: "sales-performance-analysis",
        name: "Sales Performance Analysis",
        description:
          "Measuring store-level and individual sales outcomes against planned targets.",
      },
      {
        id: "management-reporting",
        name: "Management Reporting",
        description:
          "Delivering concise, decision-ready reporting packs for Area Business Managers and leadership.",
      },
      {
        id: "revenue-performance-tracking",
        name: "Revenue Performance Tracking",
        description:
          "Monitoring store revenue trends, variances, and target attainment across reporting periods.",
      },
    ],
  },
  {
    id: "tools-technologies",
    code: "03",
    title: "Tools & Technologies",
    shortTitle: "Tools & Tech",
    summary:
      "Core spreadsheet, dashboarding, and business documentation platforms used in daily reporting workflows.",
    skills: [
      {
        id: "microsoft-excel",
        name: "Microsoft Excel",
        description:
          "Building structured trackers, sales reports, incentive sheets, and commercial reconciliation files.",
      },
      {
        id: "advanced-excel",
        name: "Advanced Excel",
        description:
          "Designing multi-store management reports, data validation checks, and performance summaries.",
      },
      {
        id: "microsoft-power-bi",
        name: "Microsoft Power BI",
        description:
          "Creating interactive dashboards to improve visibility into store-level KPIs and sales trends.",
      },
      {
        id: "microsoft-office",
        name: "Microsoft Office",
        description:
          "Using the Microsoft Office suite for structured operational reporting and commercial documentation.",
      },
      {
        id: "microsoft-word",
        name: "Microsoft Word",
        description:
          "Preparing formal commercial documentation, operational notes, and business correspondence.",
      },
      {
        id: "management-information-systems",
        name: "Management Information Systems",
        description:
          "Maintaining structured reporting processes that connect store data with management decision-making.",
      },
    ],
  },
  {
    id: "commercial-financial-operations",
    code: "04",
    title: "Commercial & Financial Operations",
    shortTitle: "Commercial & Finance",
    summary:
      "Accurate commercial administration, billing controls, vendor reconciliation, and audit-ready record keeping.",
    skills: [
      {
        id: "management-accounting",
        name: "Management Accounting",
        description:
          "Applying commerce and accounting fundamentals to daily expense tracking and commercial reporting.",
      },
      {
        id: "financial-documentation",
        name: "Financial Documentation",
        description:
          "Maintaining organized purchase, sales, and commercial records to support audit and compliance.",
      },
      {
        id: "billing-and-invoicing",
        name: "Billing and Invoicing",
        description:
          "Managing accurate billing workflows and timely invoicing documentation.",
      },
      {
        id: "vendor-payment-reconciliation",
        name: "Vendor Payment Reconciliation",
        description:
          "Reconciling vendor accounts, tracking outstanding balances, and resolving transaction discrepancies.",
      },
      {
        id: "debit-and-credit-notes",
        name: "Debit and Credit Notes",
        description:
          "Handling commercial adjustments through accurate debit note and credit note documentation.",
      },
      {
        id: "commercial-record-management",
        name: "Commercial Record Management",
        description:
          "Maintaining clean, traceable transaction logs for internal reviews and compliance checks.",
      },
    ],
  },
  {
    id: "marketing-professional-capabilities",
    code: "05",
    title: "Marketing & Professional Capabilities",
    shortTitle: "Marketing & Collab",
    summary:
      "Cross-functional communication, campaign tracking, and disciplined execution across business teams.",
    skills: [
      {
        id: "marketing-strategy",
        name: "Marketing Strategy",
        description:
          "Supporting retail visibility through monitoring of BTL campaigns, CRM, and customer engagement activities.",
      },
      {
        id: "social-media",
        name: "Social Media",
        description:
          "Understanding digital engagement touchpoints alongside retail customer outreach.",
      },
      {
        id: "time-management",
        name: "Time Management",
        description:
          "Delivering recurring daily and periodic reports on schedule across multiple retail locations.",
      },
      {
        id: "cross-functional-coordination",
        name: "Cross-Functional Coordination",
        description:
          "Collaborating with Area Business Managers, Store Managers, BTL teams, calling teams, and vendors.",
      },
      {
        id: "business-communication",
        name: "Business Communication",
        description:
          "Communicating performance updates, follow-ups, and commercial reconciliations clearly to stakeholders.",
      },
    ],
  },
];
