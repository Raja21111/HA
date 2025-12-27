import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { setupAuth } from "./auth";
import { db } from "./db";
import { financialMetrics, projects, employeeStats, salesMetrics } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  setupAuth(app);

  app.get(api.dashboard.financials.path, async (req, res) => {
    // Basic role check
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const data = await storage.getFinancials();
    res.json(data);
  });

  app.get(api.dashboard.projects.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const data = await storage.getProjects();
    res.json(data);
  });

  app.get(api.dashboard.hr.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const data = await storage.getHrStats();
    res.json(data);
  });

  app.get(api.dashboard.sales.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const data = await storage.getSalesMetrics();
    res.json(data);
  });

  await seedData();

  return httpServer;
}

async function seedData() {
  const existingFinance = await storage.getFinancials();
  if (existingFinance.length === 0) {
    console.log("Seeding data...");
    
    // Financials
    await db.insert(financialMetrics).values([
      { period: 'Jan', revenue: '150000', expenses: '90000', profitMargin: '40', cashFlow: '60000', receivables0to30: '20000', receivables31to60: '5000', receivables61to90: '1000', receivables90plus: '500' },
      { period: 'Feb', revenue: '165000', expenses: '95000', profitMargin: '42', cashFlow: '70000', receivables0to30: '22000', receivables31to60: '6000', receivables61to90: '1200', receivables90plus: '400' },
      { period: 'Mar', revenue: '180000', expenses: '98000', profitMargin: '45', cashFlow: '82000', receivables0to30: '25000', receivables31to60: '5500', receivables61to90: '800', receivables90plus: '300' },
    ]);

    // Projects
    await db.insert(projects).values([
      { name: 'AI Integration', status: 'active', progress: 75, budget: '50000', actualSpend: '35000', teamSize: 5, riskScore: 20 },
      { name: 'Cloud Migration', status: 'at-risk', progress: 40, budget: '120000', actualSpend: '60000', teamSize: 8, riskScore: 65 },
      { name: 'Mobile App Redesign', status: 'completed', progress: 100, budget: '40000', actualSpend: '38000', teamSize: 4, riskScore: 10 },
      { name: 'Internal HR System', status: 'delayed', progress: 20, budget: '30000', actualSpend: '15000', teamSize: 3, riskScore: 85 },
    ]);

    // HR Stats
    await db.insert(employeeStats).values([
      { department: 'Engineering', totalEmployees: 45, turnoverRate: '5.2', satisfactionScore: '8.5', avgTrainingHours: '12', openPositions: 5 },
      { department: 'Sales', totalEmployees: 20, turnoverRate: '12.5', satisfactionScore: '7.8', avgTrainingHours: '20', openPositions: 3 },
      { department: 'Marketing', totalEmployees: 15, turnoverRate: '8.0', satisfactionScore: '8.2', avgTrainingHours: '10', openPositions: 1 },
      { department: 'HR', totalEmployees: 5, turnoverRate: '2.0', satisfactionScore: '9.0', avgTrainingHours: '15', openPositions: 0 },
    ]);

    // Sales Funnel
    await db.insert(salesMetrics).values([
      { stage: 'Visitors', count: 5000, value: '0', conversionRate: '100' },
      { stage: 'Leads', count: 800, value: '0', conversionRate: '16' },
      { stage: 'Qualified', count: 200, value: '500000', conversionRate: '25' },
      { stage: 'Proposal', count: 80, value: '350000', conversionRate: '40' },
      { stage: 'Negotiation', count: 40, value: '200000', conversionRate: '50' },
      { stage: 'Closed', count: 25, value: '150000', conversionRate: '62.5' },
    ]);
  }
}
