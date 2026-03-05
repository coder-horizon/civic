import {
  type User,
  type InsertUser,
  type Case,
  type InsertCase,
  type Citizen,
  type InsertCitizen,
  type Department,
  type InsertDepartment,
  type UpdateCase,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  // Cases
  getCases(): Promise<Case[]>;
  getCaseById(id: string): Promise<Case | undefined>;
  createCase(c: InsertCase): Promise<Case>;
  updateCase(id: string, updates: UpdateCase): Promise<Case | undefined>;
  // Citizens
  getCitizens(): Promise<Citizen[]>;
  getCitizenById(id: string): Promise<Citizen | undefined>;
  // Departments
  getDepartments(): Promise<Department[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private cases: Map<string, Case>;
  private citizens: Map<string, Citizen>;
  private departments: Map<string, Department>;
  private caseSeq: number;

  constructor() {
    this.users = new Map();
    this.cases = new Map();
    this.citizens = new Map();
    this.departments = new Map();
    this.caseSeq = 7; // next after seed data

    // Seed departments
    const seedDepartments: Department[] = [
      { id: "dept-1", name: "Social Services", head: "Martha Stewart", caseCount: 145 },
      { id: "dept-2", name: "Construction", head: "Bob Builder", caseCount: 89 },
      { id: "dept-3", name: "Migration", head: "Juan Garcia", caseCount: 210 },
      { id: "dept-4", name: "Tax Authority", head: "Scrooge McDuck", caseCount: 567 },
      { id: "dept-5", name: "Health & Safety", head: "Florence N.", caseCount: 34 },
    ];
    for (const d of seedDepartments) this.departments.set(d.id, d);

    // Seed citizens
    const seedCitizens: Citizen[] = [
      { id: "CIT-8821", firstName: "Sarah", lastName: "Weber", dob: "1985-04-12", address: "Bahnhofstrasse 45, 8001 Zürich", email: "s.weber@email.ch", phone: "+41 79 123 45 67", status: "Active" },
      { id: "CIT-9932", firstName: "Jean-Paul", lastName: "Dubois", dob: "1990-11-23", address: "Rue du Lac 12, 1200 Genève", email: "jp.dubois@email.ch", phone: "+41 78 987 65 43", status: "Active" },
      { id: "CIT-1123", firstName: "Hans", lastName: "Müller", dob: "1975-02-15", address: "Hauptstrasse 1, 3000 Bern", email: "hans.m@email.ch", phone: "+41 76 555 44 33", status: "Flagged" },
      { id: "CIT-4451", firstName: "Elena", lastName: "Rossi", dob: "1998-08-30", address: "Via Roma 4, 6900 Lugano", email: "e.rossi@email.ch", phone: "+41 79 111 22 33", status: "Active" },
    ];
    for (const c of seedCitizens) this.citizens.set(c.id, c);

    // Seed cases
    const seedCases: Case[] = [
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
        source: "Web Portal",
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
        assignedTo: null,
        department: "Social Services",
        source: "Web Portal",
      },
      {
        id: "CASE-2024-003",
        title: "Restaurant Hygiene Inspection",
        applicant: "La Bella Vita GmbH",
        applicantId: null,
        type: "Inspection",
        status: "New",
        priority: "Low",
        riskScore: 5,
        submittedAt: "2024-05-13",
        lastUpdated: "2024-05-13",
        assignedTo: null,
        department: "Health & Safety",
        source: "Inter-agency",
      },
      {
        id: "CASE-2024-004",
        title: "Corporate Tax Review FY23",
        applicant: "TechSolv AG",
        applicantId: null,
        type: "Tax",
        status: "Processing",
        priority: "Medium",
        riskScore: 45,
        submittedAt: "2024-05-09",
        lastUpdated: "2024-05-12",
        assignedTo: "Auditor Schmidt",
        department: "Tax Authority",
        source: "Mail",
      },
      {
        id: "CASE-2024-005",
        title: "Asylum Request #8821",
        applicant: "Confidential",
        applicantId: null,
        type: "Asylum",
        status: "Review Required",
        priority: "Critical",
        riskScore: 60,
        submittedAt: "2024-05-01",
        lastUpdated: "2024-05-13",
        assignedTo: null,
        department: "Migration",
        source: "In-Person",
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
        source: "Web Portal",
      },
    ];
    for (const c of seedCases) this.cases.set(c.id, c);
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Cases
  async getCases(): Promise<Case[]> {
    return Array.from(this.cases.values());
  }

  async getCaseById(id: string): Promise<Case | undefined> {
    return this.cases.get(id);
  }

  async createCase(input: InsertCase): Promise<Case> {
    const year = new Date().getFullYear();
    const seq = String(this.caseSeq++).padStart(3, "0");
    const id = `CASE-${year}-${seq}`;
    const now = new Date().toISOString().slice(0, 10);
    const newCase: Case = {
      ...input,
      id,
      applicantId: input.applicantId ?? null,
      assignedTo: input.assignedTo ?? null,
      priority: input.priority ?? "Medium",
      status: "New",
      riskScore: 0,
      submittedAt: now,
      lastUpdated: now,
    };
    this.cases.set(id, newCase);
    return newCase;
  }

  async updateCase(id: string, updates: UpdateCase): Promise<Case | undefined> {
    const existing = this.cases.get(id);
    if (!existing) return undefined;
    const updated: Case = {
      ...existing,
      ...updates,
      lastUpdated: new Date().toISOString().slice(0, 10),
    };
    this.cases.set(id, updated);
    return updated;
  }

  // Citizens
  async getCitizens(): Promise<Citizen[]> {
    return Array.from(this.citizens.values());
  }

  async getCitizenById(id: string): Promise<Citizen | undefined> {
    return this.citizens.get(id);
  }

  // Departments
  async getDepartments(): Promise<Department[]> {
    return Array.from(this.departments.values());
  }
}

export const storage = new MemStorage();
