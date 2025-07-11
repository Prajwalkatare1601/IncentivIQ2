import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertCompensationPlanSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Compensation plan routes
  app.get("/api/compensation-plans", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const plans = await storage.getCompensationPlans(userId);
      res.json(plans);
    } catch (error) {
      console.error("Error fetching compensation plans:", error);
      res.status(500).json({ message: "Failed to fetch compensation plans" });
    }
  });

  app.post("/api/compensation-plans", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const planData = insertCompensationPlanSchema.parse({
        ...req.body,
        userId,
      });
      const plan = await storage.createCompensationPlan(planData);
      res.json(plan);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid plan data", errors: error.errors });
      } else {
        console.error("Error creating compensation plan:", error);
        res.status(500).json({ message: "Failed to create compensation plan" });
      }
    }
  });

  app.patch("/api/compensation-plans/:id", isAuthenticated, async (req: any, res) => {
    try {
      const planId = parseInt(req.params.id);
      const updates = req.body;
      const plan = await storage.updateCompensationPlan(planId, updates);
      res.json(plan);
    } catch (error) {
      console.error("Error updating compensation plan:", error);
      res.status(500).json({ message: "Failed to update compensation plan" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
