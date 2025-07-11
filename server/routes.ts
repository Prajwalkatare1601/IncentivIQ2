import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertCompensationPlanSchema, 
  insertQuotaSchema, 
  insertSimulationSchema, 
  insertAuditLogSchema,
  insertBusinessRuleSchema,
  insertSalesJourneySchema
} from "@shared/schema";
import { z } from "zod";

// AI and simulation services
class AIService {
  static async generatePlanRecommendations(userData: any, planParams: any) {
    const {
      industry,
      role,
      experience,
      territory,
      productCategory,
      annualQuota,
      baseDesired,
      performanceHistory,
      teamSize,
      salesCycle,
      avgDealSize,
      marketCompetition,
      customerType
    } = planParams;

    // Enhanced AI logic based on comprehensive parameters
    let baseAmount = parseInt(baseDesired) || 75000;
    let commissionRate = 0.04;
    let planType = 'progressive';
    let quotaTarget = parseInt(annualQuota) || 1000000;
    let reasoning = '';

    // Adjust based on role and experience
    if (role === 'senior-rep' || role === 'key-account') {
      baseAmount *= 1.2;
      commissionRate *= 1.15;
    } else if (role === 'territory-manager') {
      baseAmount *= 1.4;
      commissionRate *= 1.3;
    } else if (role === 'sales-manager') {
      baseAmount *= 1.6;
      commissionRate *= 1.5;
      planType = 'tiered';
    }

    // Experience adjustments
    if (experience === '0-1') {
      baseAmount *= 0.85;
      commissionRate *= 0.9;
    } else if (experience === '5-10') {
      baseAmount *= 1.1;
      commissionRate *= 1.1;
    } else if (experience === '10+') {
      baseAmount *= 1.25;
      commissionRate *= 1.2;
    }

    // Industry-specific adjustments
    if (industry === 'pharma') {
      if (productCategory === 'oncology') {
        commissionRate *= 1.3; // Higher complexity
        reasoning += 'Oncology products receive enhanced commission due to complexity and specialized knowledge requirements. ';
      } else if (productCategory === 'specialty') {
        commissionRate *= 1.2;
        reasoning += 'Specialty pharmaceuticals command premium compensation due to target market expertise. ';
      }
    } else if (industry === 'technology') {
      commissionRate *= 1.1;
      quotaTarget *= 1.2;
    }

    // Territory adjustments
    if (territory === 'rural') {
      commissionRate *= 1.15; // Higher difficulty
      reasoning += 'Rural territory adjustments applied for travel and market penetration challenges. ';
    } else if (territory === 'urban') {
      quotaTarget *= 1.1; // Higher expectations
      reasoning += 'Urban territory with higher volume expectations and competitive landscape. ';
    }

    // Performance history impact
    if (performanceHistory === 'exceeds-expectations') {
      baseAmount *= 1.15;
      commissionRate *= 1.1;
      reasoning += 'Performance history indicates consistently exceeding targets, plan optimized for retention. ';
    } else if (performanceHistory === 'below-expectations') {
      baseAmount *= 1.05; // Slight increase to motivate
      commissionRate *= 1.2; // Higher incentive
      reasoning += 'Performance improvement plan with enhanced incentive structure. ';
    } else if (performanceHistory === 'new-hire') {
      baseAmount *= 1.1; // Competitive offer
      commissionRate *= 0.95; // Slightly lower while ramping
      reasoning += 'New hire package with competitive base and growth-oriented incentives. ';
    }

    // Market competition adjustments
    if (marketCompetition === 'high') {
      baseAmount *= 1.1;
      commissionRate *= 1.05;
      reasoning += 'Competitive market adjustments to ensure talent retention. ';
    }

    // Generate plan configuration based on type
    let planConfig = {};
    if (planType === 'progressive') {
      planConfig = {
        tiers: [
          { threshold: 0, rate: commissionRate * 0.8 },
          { threshold: quotaTarget * 0.6, rate: commissionRate },
          { threshold: quotaTarget * 0.85, rate: commissionRate * 1.25 },
          { threshold: quotaTarget * 1.1, rate: commissionRate * 1.5 }
        ]
      };
    } else if (planType === 'tiered') {
      planConfig = {
        tiers: [
          { threshold: 0, rate: commissionRate * 0.7 },
          { threshold: quotaTarget * 0.25, rate: commissionRate * 0.9 },
          { threshold: quotaTarget * 0.5, rate: commissionRate },
          { threshold: quotaTarget * 0.75, rate: commissionRate * 1.2 },
          { threshold: quotaTarget, rate: commissionRate * 1.4 }
        ]
      };
    }

    // Add default reasoning if none provided
    if (!reasoning) {
      reasoning = 'Plan optimized using AI analysis of role requirements, market conditions, and performance indicators.';
    }

    return {
      suggestedPlanType: planType,
      recommendedBaseAmount: Math.round(baseAmount),
      suggestedCommissionRate: Math.round(commissionRate * 1000) / 1000,
      targetAmount: quotaTarget,
      reasoning,
      planConfig,
      recommendations: [
        `${role} role in ${industry} industry with ${experience} years experience`,
        `Territory: ${territory} with ${productCategory} product focus`,
        `Performance level: ${performanceHistory} with ${marketCompetition} market competition`,
        `Optimized for ${customerType} customer base with ${salesCycle} sales cycle`
      ]
    };
  }

  static async optimizeQuota(userData: any, historicalData: any) {
    // Handle imported Excel data if available
    if (historicalData.useImportedData && historicalData.importedRecords) {
      const records = historicalData.importedRecords;
      
      // Calculate weighted averages from imported data
      const totalRecords = records.length;
      const avgPerformance = records.reduce((sum: number, record: any) => 
        sum + (Number(record.historicalPerformance) || 0), 0) / totalRecords;
      const avgGrowth = records.reduce((sum: number, record: any) => 
        sum + (Number(record.marketGrowth) || 0), 0) / totalRecords;
      
      // Enhanced optimization based on imported data
      const performanceMultiplier = avgPerformance / 750000; // Relative to base expectation
      const growthBonus = avgGrowth * 100000; // Growth impact on quota
      
      const optimizedQuota = Math.floor(avgPerformance + growthBonus + 
        (performanceMultiplier * 150000)); // Dynamic adjustment
      
      // Calculate fairness based on data variance
      const performanceVariance = records.reduce((variance: number, record: any) => {
        const diff = Number(record.historicalPerformance) - avgPerformance;
        return variance + (diff * diff);
      }, 0) / totalRecords;
      
      const fairnessScore = Math.max(60, 100 - (performanceVariance / 10000)); // Lower variance = higher fairness
      const opportunityIndex = Math.min(100, 70 + (avgGrowth * 300)); // Growth-based opportunity
      
      return {
        optimizedQuota,
        fairnessScore,
        opportunityIndex,
        reasoning: `Optimized using ${totalRecords} imported records with average performance of $${avgPerformance.toLocaleString()} and ${(avgGrowth * 100).toFixed(1)}% growth rate`,
        dataSource: 'excel_import',
        recordsProcessed: totalRecords,
        avgPerformance,
        avgGrowth
      };
    }
    
    // Fallback to manual parameters
    const fairnessScore = Math.random() * 30 + 70; // 70-100
    const opportunityIndex = Math.random() * 20 + 80; // 80-100
    
    return {
      optimizedQuota: Math.floor(Math.random() * 500000 + 750000),
      fairnessScore,
      opportunityIndex,
      reasoning: 'Optimized based on territory potential and historical performance',
      dataSource: 'manual_parameters'
    };
  }

  static async runSimulation(inputParameters: any) {
    const { 
      planType, 
      baseAmount, 
      commissionRate, 
      targetSales, 
      planConfig,
      // New parameters for advanced features
      scenarioType,
      marketShareOptimization,
      brandPromotion
    } = inputParameters;
    
    let totalEarnings = parseFloat(baseAmount) || 0;
    let commission = 0;
    
    const salesAmount = parseFloat(targetSales) || 0;
    
    // Standard commission calculation
    if (planType === 'flat') {
      commission = salesAmount * (parseFloat(commissionRate) || 0);
    } else if (planType === 'progressive') {
      commission = salesAmount * (parseFloat(commissionRate) || 0) * (1 + (salesAmount / 1000000) * 0.5);
    } else if (planType === 'tiered' && planConfig?.tiers) {
      for (const tier of planConfig.tiers) {
        if (salesAmount > tier.threshold) {
          const tierSales = Math.min(salesAmount - tier.threshold, 
            planConfig.tiers[planConfig.tiers.indexOf(tier) + 1]?.threshold - tier.threshold || salesAmount);
          commission += tierSales * tier.rate;
        }
      }
    }
    
    // Market Share Optimization impact
    let marketShareBonus = 0;
    if (marketShareOptimization) {
      const marketShareGrowth = marketShareOptimization.targetGrowth || 0;
      const competitivePosition = marketShareOptimization.competitivePosition || 'maintain';
      
      if (competitivePosition === 'aggressive') {
        marketShareBonus = salesAmount * 0.15 * (marketShareGrowth / 100);
      } else if (competitivePosition === 'moderate') {
        marketShareBonus = salesAmount * 0.08 * (marketShareGrowth / 100);
      }
    }
    
    // Brand Promotion impact
    let promotionBonus = 0;
    if (brandPromotion) {
      const campaignBudget = brandPromotion.budget || 0;
      const campaignType = brandPromotion.type || 'standard';
      
      // ROI multipliers based on campaign type
      const roiMultipliers = {
        'digital': 3.2,
        'events': 2.8,
        'medical': 4.1,
        'standard': 2.5
      };
      
      const expectedROI = roiMultipliers[campaignType as keyof typeof roiMultipliers] || 2.5;
      promotionBonus = campaignBudget * expectedROI * 0.1; // 10% of ROI as bonus
    }
    
    totalEarnings += commission + marketShareBonus + promotionBonus;
    
    const result: any = {
      totalEarnings,
      commission,
      baseAmount: parseFloat(baseAmount) || 0,
      achievementPercentage: (salesAmount / 1000000) * 100,
      projectedAnnualEarnings: totalEarnings * 12,
      breakdown: {
        baseSalary: parseFloat(baseAmount) || 0,
        commissionEarned: commission,
        marketShareBonus,
        promotionBonus,
        bonusEligible: salesAmount > 800000
      }
    };
    
    // Add advanced analytics if requested
    if (marketShareOptimization || brandPromotion) {
      result.advancedAnalytics = {
        marketShareImpact: marketShareBonus,
        brandPromotionImpact: promotionBonus,
        combinedAdvancedBonus: marketShareBonus + promotionBonus,
        totalImprovementPercentage: ((marketShareBonus + promotionBonus) / commission) * 100
      };
    }
    
    return result;
  }

  // New method for Market Share Optimization
  static async analyzeMarketShare(parameters: any) {
    const { territory, productCategory, targetGrowth, timeframe } = parameters;
    
    // Simulate market data analysis
    const marketData = {
      currentMarketShare: Math.random() * 20 + 15, // 15-35%
      competitorAnalysis: [
        { name: 'Competitor A', marketShare: Math.random() * 15 + 20, trend: 'growing' },
        { name: 'Competitor B', marketShare: Math.random() * 10 + 15, trend: 'stable' },
        { name: 'Competitor C', marketShare: Math.random() * 8 + 12, trend: 'declining' }
      ],
      growthOpportunities: [
        { segment: 'Hospital Systems', potential: Math.random() * 2000000 + 1000000, difficulty: 'moderate' },
        { segment: 'Specialty Clinics', potential: Math.random() * 1500000 + 800000, difficulty: 'low' },
        { segment: 'Academic Centers', potential: Math.random() * 2500000 + 1200000, difficulty: 'high' }
      ],
      predictiveAnalytics: {
        projectedGrowth: targetGrowth * 0.85, // 85% confidence
        riskFactors: ['Regulatory changes', 'New competitor entry', 'Economic downturn'],
        recommendedActions: [
          'Increase territory coverage in underserved areas',
          'Develop strategic partnerships with key accounts',
          'Invest in digital engagement platforms'
        ]
      }
    };
    
    return marketData;
  }

  // New method for Brand Promotion
  static async generatePromotionStrategy(parameters: any) {
    const { productCategory, budget, targetAudience, objectives } = parameters;
    
    const strategy = {
      recommendedCampaigns: [
        {
          type: 'digital',
          name: 'Digital Engagement Initiative',
          budget: budget * 0.4,
          expectedROI: 3.2,
          channels: ['Medical Websites', 'Professional Networks', 'E-detailing'],
          timeline: '3 months',
          kpis: ['Click-through rate', 'Engagement time', 'Lead generation']
        },
        {
          type: 'events',
          name: 'Medical Conference Presence',
          budget: budget * 0.35,
          expectedROI: 2.8,
          channels: ['Conferences', 'Symposiums', 'Advisory Boards'],
          timeline: '6 months',
          kpis: ['Event attendance', 'Lead quality', 'Brand awareness']
        },
        {
          type: 'medical',
          name: 'Medical Education Program',
          budget: budget * 0.25,
          expectedROI: 4.1,
          channels: ['CME Programs', 'Medical Publications', 'Expert Panels'],
          timeline: '12 months',
          kpis: ['Program completion', 'Prescription lift', 'Physician engagement']
        }
      ],
      trackingMetrics: {
        awareness: {
          baseline: Math.random() * 30 + 40, // 40-70%
          target: Math.random() * 20 + 75,   // 75-95%
        },
        consideration: {
          baseline: Math.random() * 25 + 30, // 30-55%
          target: Math.random() * 20 + 60,   // 60-80%
        },
        prescription: {
          baseline: Math.random() * 15 + 20, // 20-35%
          target: Math.random() * 15 + 40,   // 40-55%
        }
      },
      aiSuggestions: [
        'Focus on high-value physician segments with personalized messaging',
        'Leverage data analytics to optimize campaign timing and frequency',
        'Implement cross-channel attribution to measure campaign effectiveness',
        'Use predictive modeling to identify best prospects for engagement'
      ]
    };
    
    return strategy;
  }
}

// Audit middleware
const auditMiddleware = async (req: any, res: any, next: any) => {
  const originalSend = res.send;
  
  res.send = function(data: any) {
    // Log the action after response is sent
    if (req.method !== 'GET' && req.user?.claims?.sub) {
      const auditLog = {
        userId: req.user.claims.sub,
        entityType: req.route?.path?.split('/')[2] || 'unknown',
        entityId: req.params?.id || 'new',
        action: req.method.toLowerCase(),
        newValues: req.body || {},
        ipAddress: req.ip || req.connection.remoteAddress,
        userAgent: req.get('User-Agent') || ''
      };
      
      storage.createAuditLog(auditLog).catch(console.error);
    }
    
    return originalSend.call(this, data);
  };
  
  next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Add audit middleware
  app.use(auditMiddleware);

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

  // AI Plan Generation
  app.post("/api/ai/generate-plan", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const recommendations = await AIService.generatePlanRecommendations(user, req.body);
      res.json(recommendations);
    } catch (error) {
      console.error("Error generating AI plan:", error);
      res.status(500).json({ message: "Failed to generate plan recommendations" });
    }
  });

  // Quota routes
  app.get("/api/quotas", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const quotas = await storage.getQuotas(userId);
      res.json(quotas);
    } catch (error) {
      console.error("Error fetching quotas:", error);
      res.status(500).json({ message: "Failed to fetch quotas" });
    }
  });

  app.post("/api/quotas", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const quotaData = insertQuotaSchema.parse({
        ...req.body,
        userId,
      });
      const quota = await storage.createQuota(quotaData);
      res.json(quota);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid quota data", errors: error.errors });
      } else {
        console.error("Error creating quota:", error);
        res.status(500).json({ message: "Failed to create quota" });
      }
    }
  });

  // Quota optimization
  app.post("/api/quotas/optimize", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const optimization = await AIService.optimizeQuota(user, req.body.historicalData);
      res.json(optimization);
    } catch (error) {
      console.error("Error optimizing quota:", error);
      res.status(500).json({ message: "Failed to optimize quota" });
    }
  });

  // Market Share Optimization
  app.post("/api/market-share/analyze", isAuthenticated, async (req: any, res) => {
    try {
      const marketAnalysis = await AIService.analyzeMarketShare(req.body);
      res.json(marketAnalysis);
    } catch (error) {
      console.error("Error analyzing market share:", error);
      res.status(500).json({ message: "Failed to analyze market share" });
    }
  });

  // Brand Promotion
  app.post("/api/brand-promotion/strategy", isAuthenticated, async (req: any, res) => {
    try {
      const promotionStrategy = await AIService.generatePromotionStrategy(req.body);
      res.json(promotionStrategy);
    } catch (error) {
      console.error("Error generating promotion strategy:", error);
      res.status(500).json({ message: "Failed to generate promotion strategy" });
    }
  });

  // Simulation routes
  app.get("/api/simulations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const simulations = await storage.getSimulations(userId);
      res.json(simulations);
    } catch (error) {
      console.error("Error fetching simulations:", error);
      res.status(500).json({ message: "Failed to fetch simulations" });
    }
  });

  app.post("/api/simulations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const results = await AIService.runSimulation(req.body.inputParameters);
      
      const simulationData = insertSimulationSchema.parse({
        userId,
        scenarioName: req.body.scenarioName || 'Untitled Simulation',
        scenarioType: req.body.scenarioType || 'what-if',
        inputParameters: req.body.inputParameters,
        results,
        planId: req.body.planId || null,
      });
      
      const simulation = await storage.createSimulation(simulationData);
      res.json({ ...simulation, results });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid simulation data", errors: error.errors });
      } else {
        console.error("Error running simulation:", error);
        res.status(500).json({ message: "Failed to run simulation" });
      }
    }
  });

  // Real-time what-if simulation
  app.post("/api/simulations/what-if", isAuthenticated, async (req: any, res) => {
    try {
      const results = await AIService.runSimulation(req.body);
      res.json(results);
    } catch (error) {
      console.error("Error running what-if simulation:", error);
      res.status(500).json({ message: "Failed to run what-if simulation" });
    }
  });

  // Audit and compliance routes
  app.get("/api/audit-logs", isAuthenticated, async (req: any, res) => {
    try {
      const { entityType, entityId } = req.query;
      const logs = await storage.getAuditLogs(entityType as string, entityId as string);
      res.json(logs);
    } catch (error) {
      console.error("Error fetching audit logs:", error);
      res.status(500).json({ message: "Failed to fetch audit logs" });
    }
  });

  // Business rules routes
  app.get("/api/business-rules", isAuthenticated, async (req: any, res) => {
    try {
      let rules = await storage.getBusinessRules();
      
      // If no rules exist, create default pharmaceutical industry rules
      if (rules.length === 0) {
        const defaultRules = [
          {
            ruleName: "Quota Eligibility",
            ruleType: "eligibility" as const,
            ruleDescription: "Sales representatives must achieve minimum 60% of quota to be eligible for commission payments",
            conditions: { quota_achievement: { operator: ">=", value: 0.6 } },
            actions: { commission_eligible: true },
            priority: 1,
            isActive: true,
            effectiveDate: new Date(),
            createdBy: req.user.claims.sub
          },
          {
            ruleName: "Territory Bonus Cap",
            ruleType: "calculation" as const,
            ruleDescription: "Maximum territory expansion bonus is capped at $25,000 per quarter",
            conditions: { territory_bonus: { operator: ">", value: 25000 } },
            actions: { territory_bonus: 25000 },
            priority: 2,
            isActive: true,
            effectiveDate: new Date(),
            createdBy: req.user.claims.sub
          },
          {
            ruleName: "Oncology Product Multiplier",
            ruleType: "calculation" as const,
            ruleDescription: "Sales of oncology products receive 1.5x commission multiplier due to complexity",
            conditions: { product_category: { operator: "==", value: "oncology" } },
            actions: { commission_multiplier: 1.5 },
            priority: 3,
            isActive: true,
            effectiveDate: new Date(),
            createdBy: req.user.claims.sub
          },
          {
            ruleName: "New Rep Ramp Protection",
            ruleType: "calculation" as const,
            ruleDescription: "New representatives receive 75% quota protection for first 6 months",
            conditions: { tenure_months: { operator: "<", value: 6 } },
            actions: { quota_protection: 0.75 },
            priority: 4,
            isActive: true,
            effectiveDate: new Date(),
            createdBy: req.user.claims.sub
          },
          {
            ruleName: "Annual Performance Threshold",
            ruleType: "eligibility" as const,
            ruleDescription: "Annual bonus eligibility requires achieving 80% of annual target",
            conditions: { annual_achievement: { operator: ">=", value: 0.8 } },
            actions: { annual_bonus_eligible: true },
            priority: 5,
            isActive: true,
            effectiveDate: new Date(),
            createdBy: req.user.claims.sub
          },
          {
            ruleName: "Specialty Product Certification",
            ruleType: "eligibility" as const,
            ruleDescription: "Specialty product commission requires completion of certification training",
            conditions: { specialty_certified: { operator: "==", value: true } },
            actions: { specialty_commission_eligible: true },
            priority: 6,
            isActive: true,
            effectiveDate: new Date(),
            createdBy: req.user.claims.sub
          }
        ];
        
        for (const rule of defaultRules) {
          await storage.createBusinessRule(rule);
        }
        
        rules = await storage.getBusinessRules();
      }
      
      res.json(rules);
    } catch (error) {
      console.error("Error fetching business rules:", error);
      res.status(500).json({ message: "Failed to fetch business rules" });
    }
  });

  app.post("/api/business-rules", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const ruleData = insertBusinessRuleSchema.parse({
        ...req.body,
        createdBy: userId,
      });
      const rule = await storage.createBusinessRule(ruleData);
      res.json(rule);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid rule data", errors: error.errors });
      } else {
        console.error("Error creating business rule:", error);
        res.status(500).json({ message: "Failed to create business rule" });
      }
    }
  });

  // Sales journey routes (Pharma-specific)
  app.get("/api/sales-journey", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const journey = await storage.getSalesJourney(userId);
      res.json(journey);
    } catch (error) {
      console.error("Error fetching sales journey:", error);
      res.status(500).json({ message: "Failed to fetch sales journey" });
    }
  });

  app.post("/api/sales-journey", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const milestoneData = insertSalesJourneySchema.parse({
        ...req.body,
        userId,
      });
      const milestone = await storage.createSalesJourneyMilestone(milestoneData);
      res.json(milestone);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid milestone data", errors: error.errors });
      } else {
        console.error("Error creating sales journey milestone:", error);
        res.status(500).json({ message: "Failed to create milestone" });
      }
    }
  });

  app.patch("/api/sales-journey/:id/complete", isAuthenticated, async (req: any, res) => {
    try {
      const milestoneId = parseInt(req.params.id);
      const milestone = await storage.completeSalesJourneyMilestone(milestoneId);
      res.json(milestone);
    } catch (error) {
      console.error("Error completing sales journey milestone:", error);
      res.status(500).json({ message: "Failed to complete milestone" });
    }
  });

  // Pharma-specific journey initialization
  app.post("/api/sales-journey/init-pharma", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      const pharmaMilestones = [
        {
          milestone: 'First Month - Product Training',
          description: 'Complete comprehensive product training for assigned therapeutic areas',
          targetAmount: '0',
          incentiveAmount: '2500',
          productCategory: 'Training'
        },
        {
          milestone: 'First Quarter - Initial Sales',
          description: 'Achieve first $50,000 in sales across all product lines',
          targetAmount: '50000',
          incentiveAmount: '5000',
          productCategory: 'All Products'
        },
        {
          milestone: 'Q2 - Specialty Products',
          description: 'Focus on high-value specialty pharmaceuticals - $150,000 target',
          targetAmount: '150000',
          incentiveAmount: '15000',
          productCategory: 'Specialty'
        },
        {
          milestone: 'Q3 - Market Expansion',
          description: 'Expand into new territories and reach $300,000 in total sales',
          targetAmount: '300000',
          incentiveAmount: '25000',
          productCategory: 'Territory Expansion'
        },
        {
          milestone: 'Q4 - Annual Goal',
          description: 'Achieve annual sales target of $500,000 with focus on oncology products',
          targetAmount: '500000',
          incentiveAmount: '50000',
          productCategory: 'Oncology'
        },
        {
          milestone: 'Year 2 - Senior Rep Status',
          description: 'Maintain consistent performance and achieve $750,000 annual sales',
          targetAmount: '750000',
          incentiveAmount: '75000',
          productCategory: 'All Products'
        }
      ];
      
      const createdMilestones = [];
      for (const milestone of pharmaMilestones) {
        const milestoneData = insertSalesJourneySchema.parse({
          ...milestone,
          userId,
        });
        const created = await storage.createSalesJourneyMilestone(milestoneData);
        createdMilestones.push(created);
      }
      
      res.json(createdMilestones);
    } catch (error) {
      console.error("Error initializing pharma journey:", error);
      res.status(500).json({ message: "Failed to initialize pharma sales journey" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
