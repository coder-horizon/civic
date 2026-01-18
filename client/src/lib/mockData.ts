
export interface Case {
  id: string;
  title: string;
  applicant: string;
  applicantId?: string; // Link to citizen
  type: "Permit" | "Benefit" | "Asylum" | "Tax" | "Inspection" | "Licensing" | "Civil Status";
  status: "New" | "Processing" | "Review Required" | "Approved" | "Rejected";
  priority: "Low" | "Medium" | "High" | "Critical";
  riskScore: number; // 0-100
  submittedAt: string;
  lastUpdated: string;
  assignedTo?: string;
  department: "Social Services" | "Construction" | "Migration" | "Tax Authority" | "Health & Safety";
  source: "Web Portal" | "In-Person" | "Mail" | "Inter-agency";
}

export interface Citizen {
  id: string;
  firstName: string;
  lastName: string;
  dob: string;
  address: string;
  email: string;
  phone: string;
  status: "Active" | "Flagged" | "Deceased";
}

export interface Department {
  id: string;
  name: string;
  head: string;
  caseCount: number;
}

export const mockDepartments: Department[] = [
  { id: "dept-1", name: "Social Services", head: "Martha Stewart", caseCount: 145 },
  { id: "dept-2", name: "Construction", head: "Bob Builder", caseCount: 89 },
  { id: "dept-3", name: "Migration", head: "Juan Garcia", caseCount: 210 },
  { id: "dept-4", name: "Tax Authority", head: "Scrooge McDuck", caseCount: 567 },
  { id: "dept-5", name: "Health & Safety", head: "Florence N.", caseCount: 34 },
];

export const mockCitizens: Citizen[] = [
  { id: "CIT-8821", firstName: "Sarah", lastName: "Weber", dob: "1985-04-12", address: "Bahnhofstrasse 45, 8001 Zürich", email: "s.weber@email.ch", phone: "+41 79 123 45 67", status: "Active" },
  { id: "CIT-9932", firstName: "Jean-Paul", lastName: "Dubois", dob: "1990-11-23", address: "Rue du Lac 12, 1200 Genève", email: "jp.dubois@email.ch", phone: "+41 78 987 65 43", status: "Active" },
  { id: "CIT-1123", firstName: "Hans", lastName: "Müller", dob: "1975-02-15", address: "Hauptstrasse 1, 3000 Bern", email: "hans.m@email.ch", phone: "+41 76 555 44 33", status: "Flagged" },
  { id: "CIT-4451", firstName: "Elena", lastName: "Rossi", dob: "1998-08-30", address: "Via Roma 4, 6900 Lugano", email: "e.rossi@email.ch", phone: "+41 79 111 22 33", status: "Active" },
];

export const mockCases: Case[] = [
  {
    id: "CASE-2024-001",
    title: "Construction Permit - Residential Extension",
    applicant: "Sarah Weber",
    applicantId: "CIT-8821",
    type: "Permit",
    status: "Processing",
    priority: "Medium",
    riskScore: 12,
    submittedAt: "2024-05-10",
    lastUpdated: "2024-05-12",
    assignedTo: "Officer Mueller",
    department: "Construction",
    source: "Web Portal"
  },
  {
    id: "CASE-2024-002",
    title: "Unemployment Benefit Application",
    applicant: "Jean-Paul Dubois",
    applicantId: "CIT-9932",
    type: "Benefit",
    status: "Review Required",
    priority: "High",
    riskScore: 85,
    submittedAt: "2024-05-11",
    lastUpdated: "2024-05-11",
    department: "Social Services",
    source: "Web Portal"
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
    department: "Health & Safety",
    source: "Inter-agency"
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
    assignedTo: "Auditor Schmidt",
    department: "Tax Authority",
    source: "Mail"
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
    department: "Migration",
    source: "In-Person"
  },
  {
    id: "CASE-2024-006",
    title: "Civil Marriage Registration",
    applicant: "Elena Rossi",
    applicantId: "CIT-4451",
    type: "Civil Status",
    status: "Approved",
    priority: "Low",
    riskScore: 2,
    submittedAt: "2024-05-05",
    lastUpdated: "2024-05-06",
    assignedTo: "Clerk Jones",
    department: "Social Services",
    source: "Web Portal"
  }
];

export const recentActivities = [
  { id: 1, user: "AI System", action: "Flagged risk factor on Case-002", time: "10 mins ago", type: "system" },
  { id: 2, user: "Officer Mueller", action: "Requested document for Case-001", time: "1 hour ago", type: "user" },
  { id: 3, user: "AI System", action: "Verified identity for Case-003", time: "2 hours ago", type: "system" },
  { id: 4, user: "Auditor Schmidt", action: "Approved preliminary review Case-004", time: "4 hours ago", type: "user" },
  { id: 5, user: "System", action: "Integration Sync: Canton Register", time: "5 hours ago", type: "system" },
];

export const integrationsList = [
  { id: 1, name: "National Identity Registry", status: "Connected", lastSync: "10 mins ago", type: "Identity" },
  { id: 2, name: "Cantonal Tax Database", status: "Connected", lastSync: "1 hour ago", type: "Finance" },
  { id: 3, name: "Police Records System", status: "Authorized", lastSync: "On Request", type: "Security" },
  { id: 4, name: "Land Registry (Cadastre)", status: "Disconnected", lastSync: "2 days ago", type: "Property" },
];
