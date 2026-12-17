export interface HighlightItem {
  id: string;
  index: string;
  title: string;
  description: string;
  domain: string;
}

export interface ApproachStage {
  id: string;
  step: string;
  title: string;
  description: string;
}

export const highlightsSectionMeta = {
  eyebrow: "PROFESSIONAL HIGHLIGHTS",
  heading: "Where Business Meets Analytical Thinking.",
  supportingText:
    "Core areas of operational focus across retail reporting, commercial processes, and cross-functional visibility.",
};

export const highlightsData: HighlightItem[] = [
  {
    id: "retail-business-intelligence",
    index: "01",
    title: "Retail Business Intelligence",
    description:
      "Focus on structured visibility into store-level business performance.",
    domain: "Multi-Store Retail",
  },
  {
    id: "mis-management-reporting",
    index: "02",
    title: "MIS & Management Reporting",
    description:
      "Organizing operational information into meaningful reporting formats.",
    domain: "Executive Visibility",
  },
  {
    id: "sales-performance-analysis",
    index: "03",
    title: "Sales Performance Analysis",
    description:
      "Monitoring revenue, target achievement, and employee-wise performance indicators.",
    domain: "Commercial KPIs",
  },
  {
    id: "dashboard-development",
    index: "04",
    title: "Dashboard Development",
    description:
      "Using Excel reporting and Power BI dashboards for business performance visibility.",
    domain: "Excel & Power BI",
  },
  {
    id: "commercial-process-management",
    index: "05",
    title: "Commercial Process Management",
    description:
      "Experience with invoicing, financial documentation, reconciliations, and transaction records.",
    domain: "Financial Controls",
  },
  {
    id: "operational-coordination",
    index: "06",
    title: "Operational Coordination",
    description:
      "Working across business stakeholders and teams to support reporting and follow-up activities.",
    domain: "Stakeholder Alignment",
  },
];

export const approachSectionMeta = {
  eyebrow: "PROFESSIONAL APPROACH",
  heading: "An Analytical Approach to Operational Excellence.",
  supportingText:
    "A structured working framework for turning day-to-day operational data into clear management visibility.",
};

export const approachStages: ApproachStage[] = [
  {
    id: "understand",
    step: "01",
    title: "Understand",
    description:
      "Understand business objectives, reporting requirements, and operational context.",
  },
  {
    id: "analyse",
    step: "02",
    title: "Analyse",
    description:
      "Examine available business information, performance indicators, and reporting patterns.",
  },
  {
    id: "interpret",
    step: "03",
    title: "Interpret",
    description:
      "Translate findings into meaningful operational insights and management visibility.",
  },
  {
    id: "support-decisions",
    step: "04",
    title: "Support Decisions",
    description:
      "Help stakeholders use structured information for informed business decisions.",
  },
];
