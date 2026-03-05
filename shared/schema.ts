import { sql } from "drizzle-orm";
import { pgTable, pgEnum, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ── Users ──────────────────────────────────────────────

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// ── Enums ──────────────────────────────────────────────

export const caseTypeEnum = pgEnum("case_type", [
  "Permit",
  "Benefit",
  "Asylum",
  "Tax",
  "Inspection",
  "Licensing",
  "Civil Status",
]);

export const caseStatusEnum = pgEnum("case_status", [
  "New",
  "Processing",
  "Review Required",
  "Approved",
  "Rejected",
]);

export const casePriorityEnum = pgEnum("case_priority", [
  "Low",
  "Medium",
  "High",
  "Critical",
]);

export const departmentNameEnum = pgEnum("department_name", [
  "Social Services",
  "Construction",
  "Migration",
  "Tax Authority",
  "Health & Safety",
]);

export const caseSourceEnum = pgEnum("case_source", [
  "Web Portal",
  "In-Person",
  "Mail",
  "Inter-agency",
]);

export const citizenStatusEnum = pgEnum("citizen_status", [
  "Active",
  "Flagged",
  "Deceased",
]);

// ── Departments ────────────────────────────────────────

export const departments = pgTable("departments", {
  id: varchar("id").primaryKey(),
  name: departmentNameEnum("name").notNull(),
  head: text("head").notNull(),
  caseCount: integer("case_count").notNull().default(0),
});

export const insertDepartmentSchema = createInsertSchema(departments).omit({ id: true });
export type InsertDepartment = z.infer<typeof insertDepartmentSchema>;
export type Department = typeof departments.$inferSelect;

// ── Citizens ───────────────────────────────────────────

export const citizens = pgTable("citizens", {
  id: varchar("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  dob: text("dob").notNull(),
  address: text("address").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  status: citizenStatusEnum("status").notNull().default("Active"),
});

export const insertCitizenSchema = createInsertSchema(citizens).omit({ id: true });
export type InsertCitizen = z.infer<typeof insertCitizenSchema>;
export type Citizen = typeof citizens.$inferSelect;

// ── Cases ──────────────────────────────────────────────

export const cases = pgTable("cases", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  applicant: text("applicant").notNull(),
  applicantId: text("applicant_id"),
  type: caseTypeEnum("type").notNull(),
  status: caseStatusEnum("status").notNull().default("New"),
  priority: casePriorityEnum("priority").notNull().default("Medium"),
  riskScore: integer("risk_score").notNull().default(0),
  submittedAt: text("submitted_at").notNull(),
  lastUpdated: text("last_updated").notNull(),
  assignedTo: text("assigned_to"),
  department: departmentNameEnum("department").notNull(),
  source: caseSourceEnum("source").notNull(),
});

export const insertCaseSchema = createInsertSchema(cases).omit({
  id: true,
  submittedAt: true,
  lastUpdated: true,
  status: true,
  riskScore: true,
});
export type InsertCase = z.infer<typeof insertCaseSchema>;
export type Case = typeof cases.$inferSelect;

export const updateCaseSchema = z.object({
  status: z.enum(["New", "Processing", "Review Required", "Approved", "Rejected"]).optional(),
  assignedTo: z.string().nullable().optional(),
  priority: z.enum(["Low", "Medium", "High", "Critical"]).optional(),
});
export type UpdateCase = z.infer<typeof updateCaseSchema>;
