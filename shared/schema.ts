import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  serial,
  integer,
  decimal,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table with roles for IncentivIQ
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role", { enum: ["sales-rep", "manager", "director", "admin"] }).notNull().default("sales-rep"),
  territory: varchar("territory"),
  salesLevel: varchar("sales_level", { enum: ["entry", "mid", "senior", "executive"] }).default("entry"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Enhanced compensation plans with AI and automation features
export const compensationPlans = pgTable("compensation_plans", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  planName: varchar("plan_name").notNull(),
  planType: varchar("plan_type", { enum: ["flat", "progressive", "tiered"] }).notNull(),
  baseAmount: decimal("base_amount", { precision: 10, scale: 2 }).notNull(),
  commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }),
  targetAmount: decimal("target_amount", { precision: 12, scale: 2 }),
  currentProgress: decimal("current_progress", { precision: 12, scale: 2 }).default("0"),
  status: varchar("status", { enum: ["active", "inactive", "pending"] }).default("active"),
  industry: varchar("industry").default("pharma"),
  planConfig: jsonb("plan_config"), // For storing tier configurations, rules, etc.
  aiGenerated: boolean("ai_generated").default(false),
  approvedBy: varchar("approved_by"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Quota assignments and optimization
export const quotas = pgTable("quotas", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  planId: integer("plan_id").references(() => compensationPlans.id).notNull(),
  quotaAmount: decimal("quota_amount", { precision: 12, scale: 2 }).notNull(),
  period: varchar("period", { enum: ["monthly", "quarterly", "annual"] }).notNull(),
  territory: varchar("territory"),
  productCategory: varchar("product_category"),
  fairnessScore: decimal("fairness_score", { precision: 3, scale: 2 }), // 0-100
  opportunityIndex: decimal("opportunity_index", { precision: 3, scale: 2 }), // 0-100
  aiOptimized: boolean("ai_optimized").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Simulation scenarios and results
export const simulations = pgTable("simulations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  planId: integer("plan_id").references(() => compensationPlans.id),
  scenarioName: varchar("scenario_name").notNull(),
  scenarioType: varchar("scenario_type", { enum: ["what-if", "optimization", "forecast"] }).notNull(),
  inputParameters: jsonb("input_parameters").notNull(),
  results: jsonb("results").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Audit trail for governance and compliance
export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  entityType: varchar("entity_type").notNull(), // plan, quota, simulation, etc.
  entityId: varchar("entity_id").notNull(),
  action: varchar("action").notNull(), // create, update, delete, approve, etc.
  previousValues: jsonb("previous_values"),
  newValues: jsonb("new_values"),
  reason: text("reason"),
  ipAddress: varchar("ip_address"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Business rules for plan automation
export const businessRules = pgTable("business_rules", {
  id: serial("id").primaryKey(),
  ruleName: varchar("rule_name").notNull(),
  ruleType: varchar("rule_type", { enum: ["eligibility", "calculation", "approval", "compliance"] }).notNull(),
  conditions: jsonb("conditions").notNull(),
  actions: jsonb("actions").notNull(),
  priority: integer("priority").default(1),
  isActive: boolean("is_active").default(true),
  createdBy: varchar("created_by").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Sales journey milestones for pharma industry
export const salesJourney = pgTable("sales_journey", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  milestone: varchar("milestone").notNull(),
  description: text("description"),
  targetAmount: decimal("target_amount", { precision: 12, scale: 2 }),
  incentiveAmount: decimal("incentive_amount", { precision: 10, scale: 2 }),
  productCategory: varchar("product_category"),
  isCompleted: boolean("is_completed").default(false),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Schema definitions for forms and validation
export const upsertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
  updatedAt: true,
});

export const insertCompensationPlanSchema = createInsertSchema(compensationPlans).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertQuotaSchema = createInsertSchema(quotas).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSimulationSchema = createInsertSchema(simulations).omit({
  id: true,
  createdAt: true,
});

export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({
  id: true,
  createdAt: true,
});

export const insertBusinessRuleSchema = createInsertSchema(businessRules).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSalesJourneySchema = createInsertSchema(salesJourney).omit({
  id: true,
  createdAt: true,
});

// Type definitions
export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertCompensationPlan = z.infer<typeof insertCompensationPlanSchema>;
export type CompensationPlan = typeof compensationPlans.$inferSelect;
export type InsertQuota = z.infer<typeof insertQuotaSchema>;
export type Quota = typeof quotas.$inferSelect;
export type InsertSimulation = z.infer<typeof insertSimulationSchema>;
export type Simulation = typeof simulations.$inferSelect;
export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
export type AuditLog = typeof auditLogs.$inferSelect;
export type InsertBusinessRule = z.infer<typeof insertBusinessRuleSchema>;
export type BusinessRule = typeof businessRules.$inferSelect;
export type InsertSalesJourney = z.infer<typeof insertSalesJourneySchema>;
export type SalesJourney = typeof salesJourney.$inferSelect;
