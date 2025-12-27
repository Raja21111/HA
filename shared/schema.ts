import { pgTable, text, serial, integer, boolean, timestamp, decimal, jsonb } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === USERS & ROLES ===
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull(), // 'executive', 'manager', 'hr', 'sales', 'employee'
  department: text("department"),
  avatar: text("avatar"),
});

// === FINANCIAL METRICS (Executive) ===
export const financialMetrics = pgTable("financial_metrics", {
  id: serial("id").primaryKey(),
  period: text("period").notNull(), // e.g., 'Jan 2024'
  revenue: decimal("revenue").notNull(),
  expenses: decimal("expenses").notNull(),
  profitMargin: decimal("profit_margin").notNull(),
  cashFlow: decimal("cash_flow").notNull(),
  receivables0to30: decimal("receivables_0_30"),
  receivables31to60: decimal("receivables_31_60"),
  receivables61to90: decimal("receivables_61_90"),
  receivables90plus: decimal("receivables_90_plus"),
});

// === PROJECTS (Management/Exec) ===
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  status: text("status").notNull(), // 'active', 'completed', 'delayed', 'at-risk'
  progress: integer("progress").notNull(), // 0-100
  budget: decimal("budget").notNull(),
  actualSpend: decimal("actual_spend").notNull(),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  manager: text("manager"),
  teamSize: integer("team_size"),
  riskScore: integer("risk_score"), // 1-100
});

// === HR ANALYTICS (HR) ===
export const employeeStats = pgTable("employee_stats", {
  id: serial("id").primaryKey(),
  department: text("department").notNull(),
  totalEmployees: integer("total_employees").notNull(),
  turnoverRate: decimal("turnover_rate").notNull(),
  satisfactionScore: decimal("satisfaction_score").notNull(), // 0-10
  avgTrainingHours: decimal("avg_training_hours"),
  openPositions: integer("open_positions"),
});

// === SALES FUNNEL (Sales) ===
export const salesMetrics = pgTable("sales_metrics", {
  id: serial("id").primaryKey(),
  stage: text("stage").notNull(), // 'Lead', 'Qualified', 'Proposal', 'Negotiation', 'Closed'
  count: integer("count").notNull(),
  value: decimal("value").notNull(),
  conversionRate: decimal("conversion_rate"),
});

// === SCHEMAS ===
export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertFinancialSchema = createInsertSchema(financialMetrics).omit({ id: true });
export const insertProjectSchema = createInsertSchema(projects).omit({ id: true });
export const insertEmployeeStatsSchema = createInsertSchema(employeeStats).omit({ id: true });
export const insertSalesMetricsSchema = createInsertSchema(salesMetrics).omit({ id: true });

export type User = typeof users.$inferSelect;
export type Role = 'executive' | 'manager' | 'hr' | 'sales' | 'employee';

// API Types
export type LoginRequest = { username: string; role?: string }; // Simple mock auth
