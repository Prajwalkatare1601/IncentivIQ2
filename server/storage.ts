import {
  users,
  compensationPlans,
  quotas,
  simulations,
  auditLogs,
  businessRules,
  salesJourney,
  type User,
  type UpsertUser,
  type CompensationPlan,
  type InsertCompensationPlan,
  type Quota,
  type InsertQuota,
  type Simulation,
  type InsertSimulation,
  type AuditLog,
  type InsertAuditLog,
  type BusinessRule,
  type InsertBusinessRule,
  type SalesJourney,
  type InsertSalesJourney,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, asc } from "drizzle-orm";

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
  getCompensationPlanById(id: number): Promise<CompensationPlan | undefined>;
  
  // Quota operations
  getQuotas(userId: string): Promise<Quota[]>;
  createQuota(quota: InsertQuota): Promise<Quota>;
  updateQuota(id: number, updates: Partial<InsertQuota>): Promise<Quota>;
  getQuotaById(id: number): Promise<Quota | undefined>;
  
  // Simulation operations
  getSimulations(userId: string): Promise<Simulation[]>;
  createSimulation(simulation: InsertSimulation): Promise<Simulation>;
  getSimulationById(id: number): Promise<Simulation | undefined>;
  
  // Audit operations
  createAuditLog(log: InsertAuditLog): Promise<AuditLog>;
  getAuditLogs(entityType?: string, entityId?: string): Promise<AuditLog[]>;
  
  // Business Rules operations
  getBusinessRules(): Promise<BusinessRule[]>;
  createBusinessRule(rule: InsertBusinessRule): Promise<BusinessRule>;
  updateBusinessRule(id: number, updates: Partial<InsertBusinessRule>): Promise<BusinessRule>;
  getActiveBusinessRules(ruleType?: string): Promise<BusinessRule[]>;
  
  // Sales Journey operations
  getSalesJourney(userId: string): Promise<SalesJourney[]>;
  createSalesJourneyMilestone(milestone: InsertSalesJourney): Promise<SalesJourney>;
  updateSalesJourneyMilestone(id: number, updates: Partial<InsertSalesJourney>): Promise<SalesJourney>;
  completeSalesJourneyMilestone(id: number): Promise<SalesJourney>;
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

  async getCompensationPlanById(id: number): Promise<CompensationPlan | undefined> {
    const [plan] = await db.select().from(compensationPlans).where(eq(compensationPlans.id, id));
    return plan;
  }

  // Quota operations
  async getQuotas(userId: string): Promise<Quota[]> {
    return await db.select().from(quotas).where(eq(quotas.userId, userId));
  }

  async createQuota(quota: InsertQuota): Promise<Quota> {
    const [newQuota] = await db.insert(quotas).values(quota).returning();
    return newQuota;
  }

  async updateQuota(id: number, updates: Partial<InsertQuota>): Promise<Quota> {
    const [updatedQuota] = await db
      .update(quotas)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(quotas.id, id))
      .returning();
    return updatedQuota;
  }

  async getQuotaById(id: number): Promise<Quota | undefined> {
    const [quota] = await db.select().from(quotas).where(eq(quotas.id, id));
    return quota;
  }

  // Simulation operations
  async getSimulations(userId: string): Promise<Simulation[]> {
    return await db.select().from(simulations).where(eq(simulations.userId, userId)).orderBy(desc(simulations.createdAt));
  }

  async createSimulation(simulation: InsertSimulation): Promise<Simulation> {
    const [newSimulation] = await db.insert(simulations).values(simulation).returning();
    return newSimulation;
  }

  async getSimulationById(id: number): Promise<Simulation | undefined> {
    const [simulation] = await db.select().from(simulations).where(eq(simulations.id, id));
    return simulation;
  }

  // Audit operations
  async createAuditLog(log: InsertAuditLog): Promise<AuditLog> {
    const [newLog] = await db.insert(auditLogs).values(log).returning();
    return newLog;
  }

  async getAuditLogs(entityType?: string, entityId?: string): Promise<AuditLog[]> {
    if (entityType && entityId) {
      return await db.select().from(auditLogs)
        .where(and(eq(auditLogs.entityType, entityType), eq(auditLogs.entityId, entityId)))
        .orderBy(desc(auditLogs.createdAt));
    } else if (entityType) {
      return await db.select().from(auditLogs)
        .where(eq(auditLogs.entityType, entityType))
        .orderBy(desc(auditLogs.createdAt));
    }
    
    return await db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt));
  }

  // Business Rules operations
  async getBusinessRules(): Promise<BusinessRule[]> {
    return await db.select().from(businessRules).orderBy(asc(businessRules.priority));
  }

  async createBusinessRule(rule: InsertBusinessRule): Promise<BusinessRule> {
    const [newRule] = await db.insert(businessRules).values(rule).returning();
    return newRule;
  }

  async updateBusinessRule(id: number, updates: Partial<InsertBusinessRule>): Promise<BusinessRule> {
    const [updatedRule] = await db
      .update(businessRules)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(businessRules.id, id))
      .returning();
    return updatedRule;
  }

  async getActiveBusinessRules(ruleType?: string): Promise<BusinessRule[]> {
    if (ruleType) {
      return await db.select().from(businessRules)
        .where(and(eq(businessRules.isActive, true), eq(businessRules.ruleType, ruleType as any)))
        .orderBy(asc(businessRules.priority));
    }
    
    return await db.select().from(businessRules)
      .where(eq(businessRules.isActive, true))
      .orderBy(asc(businessRules.priority));
  }

  // Sales Journey operations
  async getSalesJourney(userId: string): Promise<SalesJourney[]> {
    return await db.select().from(salesJourney).where(eq(salesJourney.userId, userId)).orderBy(asc(salesJourney.createdAt));
  }

  async createSalesJourneyMilestone(milestone: InsertSalesJourney): Promise<SalesJourney> {
    const [newMilestone] = await db.insert(salesJourney).values(milestone).returning();
    return newMilestone;
  }

  async updateSalesJourneyMilestone(id: number, updates: Partial<InsertSalesJourney>): Promise<SalesJourney> {
    const [updatedMilestone] = await db
      .update(salesJourney)
      .set(updates)
      .where(eq(salesJourney.id, id))
      .returning();
    return updatedMilestone;
  }

  async completeSalesJourneyMilestone(id: number): Promise<SalesJourney> {
    const [completedMilestone] = await db
      .update(salesJourney)
      .set({ isCompleted: true, completedAt: new Date() })
      .where(eq(salesJourney.id, id))
      .returning();
    return completedMilestone;
  }
}

export const storage = new DatabaseStorage();
