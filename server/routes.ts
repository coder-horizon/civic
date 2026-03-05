import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCaseSchema, updateCaseSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Cases
  app.get("/api/cases", async (_req, res) => {
    const cases = await storage.getCases();
    res.json(cases);
  });

  app.get("/api/cases/:id", async (req, res) => {
    const c = await storage.getCaseById(req.params.id);
    if (!c) return res.status(404).json({ message: "Case not found" });
    res.json(c);
  });

  app.post("/api/cases", async (req, res) => {
    const parsed = insertCaseSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid case data", errors: parsed.error.flatten() });
    }
    const newCase = await storage.createCase(parsed.data);
    res.status(201).json(newCase);
  });

  app.patch("/api/cases/:id", async (req, res) => {
    const parsed = updateCaseSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid update data", errors: parsed.error.flatten() });
    }
    const updated = await storage.updateCase(req.params.id, parsed.data);
    if (!updated) return res.status(404).json({ message: "Case not found" });
    res.json(updated);
  });

  // Citizens
  app.get("/api/citizens", async (_req, res) => {
    const citizens = await storage.getCitizens();
    res.json(citizens);
  });

  app.get("/api/citizens/:id", async (req, res) => {
    const c = await storage.getCitizenById(req.params.id);
    if (!c) return res.status(404).json({ message: "Citizen not found" });
    res.json(c);
  });

  // Departments
  app.get("/api/departments", async (_req, res) => {
    const departments = await storage.getDepartments();
    res.json(departments);
  });

  return httpServer;
}
