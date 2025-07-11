import {
  users,
  compensationPlans,
  type User,
  type UpsertUser,
  type CompensationPlan,
  type InsertCompensationPlan,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Compensation operations
  getCompensationPlans(userId: string): Promise<CompensationPlan[]>;
  createCompensationPlan(plan: InsertCompensationPlan): Promise<CompensationPlan>;
  updateCompensationPlan(id: number, updates: Partial<InsertCompensationPlan>): Promise<CompensationPlan>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Compensation operations
  async getCompensationPlans(userId: string): Promise<CompensationPlan[]> {
    return await db.select().from(compensationPlans).where(eq(compensationPlans.userId, userId));
  }

  async createCompensationPlan(plan: InsertCompensationPlan): Promise<CompensationPlan> {
    const [newPlan] = await db.insert(compensationPlans).values(plan).returning();
    return newPlan;
  }

  async updateCompensationPlan(id: number, updates: Partial<InsertCompensationPlan>): Promise<CompensationPlan> {
    const [updatedPlan] = await db
      .update(compensationPlans)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(compensationPlans.id, id))
      .returning();
    return updatedPlan;
  }
}

export const storage = new DatabaseStorage();
