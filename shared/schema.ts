import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  serial,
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
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Compensation data table for the application
export const compensationPlans = pgTable("compensation_plans", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  planName: varchar("plan_name").notNull(),
  baseAmount: varchar("base_amount").notNull(),
  commissionRate: varchar("commission_rate"),
  targetAmount: varchar("target_amount"),
  currentProgress: varchar("current_progress").default("0"),
  status: varchar("status", { enum: ["active", "inactive", "pending"] }).default("active"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const upsertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
  updatedAt: true,
});

export const insertCompensationPlanSchema = createInsertSchema(compensationPlans).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertCompensationPlan = z.infer<typeof insertCompensationPlanSchema>;
export type CompensationPlan = typeof compensationPlans.$inferSelect;
