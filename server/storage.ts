import { db } from "./db";
import {
  users, financialMetrics, projects, employeeStats, salesMetrics,
  type User, type InsertUser
} from "@shared/schema";
import { eq } from "drizzle-orm";
import session from "express-session";
import createMemoryStore from "memorystore";

const MemoryStore = createMemoryStore(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Dashboard Data
  getFinancials(): Promise<any[]>;
  getProjects(): Promise<any[]>;
  getHrStats(): Promise<any[]>;
  getSalesMetrics(): Promise<any[]>;
  
  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async getFinancials() {
    return await db.select().from(financialMetrics);
  }

  async getProjects() {
    return await db.select().from(projects);
  }

  async getHrStats() {
    return await db.select().from(employeeStats);
  }

  async getSalesMetrics() {
    return await db.select().from(salesMetrics);
  }
}

export const storage = new DatabaseStorage();
