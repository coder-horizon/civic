
export interface Case {
  id: string;
  title: string;
  applicant: string;
  type: "Permit" | "Benefit" | "Asylum" | "Tax" | "Inspection";
  status: "New" | "Processing" | "Review Required" | "Approved" | "Rejected";
  priority: "Low" | "Medium" | "High" | "Critical";
  riskScore: number; // 0-100
  submittedAt: string;
  lastUpdated: string;
  assignedTo?: string;
}

export const mockCases: Case[] = [
  {
    id: "CASE-2024-001",
    title: "Construction Permit - Residential Extension",
    applicant: "Sarah Weber",
    type: "Permit",
    status: "Processing",
    priority: "Medium",
    riskScore: 12,
    submittedAt: "2024-05-10",
    lastUpdated: "2024-05-12",
    assignedTo: "Officer Mueller"
  },
  {
    id: "CASE-2024-002",
    title: "Unemployment Benefit Application",
    applicant: "Jean-Paul Dubois",
    type: "Benefit",
    status: "Review Required",
    priority: "High",
    riskScore: 85, // High risk flag
    submittedAt: "2024-05-11",
    lastUpdated: "2024-05-11",
  },
  {
    id: "CASE-2024-003",
    title: "Restaurant Hygiene Inspection",
    applicant: "La Bella Vita GmbH",
    type: "Inspection",
    status: "New",
    priority: "Low",
    riskScore: 5,
    submittedAt: "2024-05-13",
    lastUpdated: "2024-05-13",
  },
  {
    id: "CASE-2024-004",
    title: "Corporate Tax Review FY23",
    applicant: "TechSolv AG",
    type: "Tax",
    status: "Processing",
    priority: "Medium",
    riskScore: 45,
    submittedAt: "2024-05-09",
    lastUpdated: "2024-05-12",
    assignedTo: "Auditor Schmidt"
  },
  {
    id: "CASE-2024-005",
    title: "Asylum Request #8821",
    applicant: "Confidential",
    type: "Asylum",
    status: "Review Required",
    priority: "Critical",
    riskScore: 60,
    submittedAt: "2024-05-01",
    lastUpdated: "2024-05-13",
  }
];

export const recentActivities = [
  { id: 1, user: "AI System", action: "Flagged risk factor on Case-002", time: "10 mins ago", type: "system" },
  { id: 2, user: "Officer Mueller", action: "Requested document for Case-001", time: "1 hour ago", type: "user" },
  { id: 3, user: "AI System", action: "Verified identity for Case-003", time: "2 hours ago", type: "system" },
  { id: 4, user: "Auditor Schmidt", action: "Approved preliminary review Case-004", time: "4 hours ago", type: "user" },
];
