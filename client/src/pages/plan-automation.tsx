import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Brain, 
  Target, 
  TrendingUp, 
  CheckCircle, 
  AlertTriangle,
  ArrowLeft,
  Sparkles,
  Settings,
  BarChart3
} from "lucide-react";
import { Link } from "wouter";

export default function PlanAutomation() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [selectedIndustry, setSelectedIndustry] = useState("pharma");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState<any>(null);
  
  // Enhanced input parameters for better AI plan generation
  const [planParameters, setPlanParameters] = useState({
    industry: "pharma",
    role: "sales-rep",
    experience: "2-5",
    territory: "urban",
    productCategory: "oncology",
    teamSize: "individual",
    salesCycle: "long",
    avgDealSize: "250000",
    annualQuota: "1000000",
    baseDesired: "85000",
    incentiveGoal: "25",
    performanceHistory: "meets-expectations",
    marketCompetition: "high",
    customerType: "healthcare-providers"
  });

  // Fetch business rules
  const { data: businessRules, isLoading: rulesLoading } = useQuery({
    queryKey: ["/api/business-rules"],
    enabled: isAuthenticated,
  });

  // AI Plan Generation
  const generatePlanMutation = useMutation({
    mutationFn: async (params: any) => {
      const response = await apiRequest("POST", "/api/ai/generate-plan", params);
      return await response.json();
    },
    onSuccess: (data) => {
      setAiRecommendation(data);
      toast({
        title: "AI Plan Generated",
        description: "Your personalized compensation plan has been generated successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Generation Failed",
        description: "Failed to generate AI plan. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Create compensation plan from AI recommendation
  const createPlanMutation = useMutation({
    mutationFn: async (planData: any) => {
      const response = await apiRequest("POST", "/api/compensation-plans", planData);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/compensation-plans"] });
      toast({
        title: "Plan Created",
        description: "Your compensation plan has been created successfully.",
      });
      setAiRecommendation(null);
    },
    onError: (error) => {
      toast({
        title: "Creation Failed",
        description: "Failed to create compensation plan. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleGeneratePlan = async () => {
    setIsGenerating(true);
    try {
      await generatePlanMutation.mutateAsync(planParameters);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreatePlan = async () => {
    if (!aiRecommendation) return;
    
    const planData = {
      planName: `AI-Generated ${selectedIndustry.charAt(0).toUpperCase() + selectedIndustry.slice(1)} Plan`,
      planType: aiRecommendation.suggestedPlanType,
      baseAmount: aiRecommendation.recommendedBaseAmount.toString(),
      commissionRate: aiRecommendation.suggestedCommissionRate.toString(),
      targetAmount: aiRecommendation.targetAmount.toString(),
      industry: selectedIndustry,
      planConfig: aiRecommendation.planConfig,
      aiGenerated: true,
      status: "pending"
    };
    
    await createPlanMutation.mutateAsync(planData);
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#0E0F0C] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0E0F0C]">
      {/* Header */}
      <header className="border-b border-[#C8C8C8]/20 bg-[#0E0F0C]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-[#C8C8C8] hover:text-white mr-4">
                  <ArrowLeft size={16} className="mr-2" />
                  Back
                </Button>
              </Link>
              <div className="w-8 h-8 bg-gradient-to-br from-[#FF4F59] to-[#FF4F59]/80 rounded-lg flex items-center justify-center mr-3">
                <Brain className="text-white" size={16} />
              </div>
              <h1 className="text-xl font-bold text-white">Plan Automation</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white text-sm font-medium">
                  {user.firstName || user.email}
                </p>
                <p className="text-[#FF4F59] text-xs">AI-Powered Planning</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            AI-Powered Plan Generation
          </h2>
          <p className="text-[#C8C8C8]">
            Create optimized compensation plans using AI recommendations based on industry best practices and business rules.
          </p>
        </div>

        {/* AI Plan Generator */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Comprehensive Generation Panel */}
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Sparkles className="mr-2 text-[#FF4F59]" size={20} />
                AI Plan Generator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Industry & Role */}
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Industry</Label>
                  <Select value={planParameters.industry} onValueChange={(value) => setPlanParameters({...planParameters, industry: value})}>
                    <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                      <SelectItem value="pharma">Pharmaceutical</SelectItem>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="finance">Financial Services</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Role</Label>
                  <Select value={planParameters.role} onValueChange={(value) => setPlanParameters({...planParameters, role: value})}>
                    <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                      <SelectItem value="sales-rep">Sales Representative</SelectItem>
                      <SelectItem value="senior-rep">Senior Sales Rep</SelectItem>
                      <SelectItem value="key-account">Key Account Manager</SelectItem>
                      <SelectItem value="territory-manager">Territory Manager</SelectItem>
                      <SelectItem value="sales-manager">Sales Manager</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Experience Level</Label>
                  <Select value={planParameters.experience} onValueChange={(value) => setPlanParameters({...planParameters, experience: value})}>
                    <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                      <SelectItem value="0-1">0-1 Years</SelectItem>
                      <SelectItem value="2-5">2-5 Years</SelectItem>
                      <SelectItem value="5-10">5-10 Years</SelectItem>
                      <SelectItem value="10+">10+ Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Product Category</Label>
                  <Select value={planParameters.productCategory} onValueChange={(value) => setPlanParameters({...planParameters, productCategory: value})}>
                    <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                      <SelectItem value="oncology">Oncology</SelectItem>
                      <SelectItem value="cardiology">Cardiology</SelectItem>
                      <SelectItem value="neurology">Neurology</SelectItem>
                      <SelectItem value="immunology">Immunology</SelectItem>
                      <SelectItem value="specialty">Specialty Products</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Territory Type</Label>
                  <Select value={planParameters.territory} onValueChange={(value) => setPlanParameters({...planParameters, territory: value})}>
                    <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                      <SelectItem value="urban">Urban</SelectItem>
                      <SelectItem value="suburban">Suburban</SelectItem>
                      <SelectItem value="rural">Rural</SelectItem>
                      <SelectItem value="mixed">Mixed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Annual Quota</Label>
                  <Input
                    type="number"
                    value={planParameters.annualQuota}
                    onChange={(e) => setPlanParameters({...planParameters, annualQuota: e.target.value})}
                    className="bg-white/10 border-[#C8C8C8]/20 text-white placeholder:text-[#C8C8C8]/50"
                    placeholder="1000000"
                  />
                </div>

                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Desired Base Salary</Label>
                  <Input
                    type="number"
                    value={planParameters.baseDesired}
                    onChange={(e) => setPlanParameters({...planParameters, baseDesired: e.target.value})}
                    className="bg-white/10 border-[#C8C8C8]/20 text-white placeholder:text-[#C8C8C8]/50"
                    placeholder="85000"
                  />
                </div>

                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Performance History</Label>
                  <Select value={planParameters.performanceHistory} onValueChange={(value) => setPlanParameters({...planParameters, performanceHistory: value})}>
                    <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                      <SelectItem value="exceeds-expectations">Exceeds Expectations</SelectItem>
                      <SelectItem value="meets-expectations">Meets Expectations</SelectItem>
                      <SelectItem value="below-expectations">Below Expectations</SelectItem>
                      <SelectItem value="new-hire">New Hire</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleGeneratePlan}
                disabled={isGenerating || generatePlanMutation.isPending}
                className="w-full bg-gradient-to-r from-[#FF4F59] to-[#FF4F59]/90 hover:from-[#FF4F59]/90 hover:to-[#FF4F59] text-white"
              >
                {isGenerating ? (
                  <div className="flex items-center">
                    <LoadingSpinner size="sm" className="mr-2" />
                    Generating Plan...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Brain className="mr-2" size={16} />
                    Generate AI Plan
                  </div>
                )}
              </Button>

              <div className="text-center pt-4 border-t border-[#C8C8C8]/20">
                <p className="text-xs text-[#C8C8C8]">
                  Plans generated using machine learning algorithms and industry benchmarks
                </p>
              </div>
            </CardContent>
          </Card>

          {/* AI Recommendation Display */}
          <Card className="bg-white/5 border-[#C8C8C8]/20 lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Target className="mr-2 text-[#9FE870]" size={20} />
                AI Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              {aiRecommendation ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Plan Type</h4>
                      <p className="text-[#FF4F59] text-lg font-semibold capitalize">
                        {aiRecommendation.suggestedPlanType}
                      </p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Base Amount</h4>
                      <p className="text-[#9FE870] text-lg font-semibold">
                        ${aiRecommendation.recommendedBaseAmount.toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Commission Rate</h4>
                      <p className="text-[#FFEB69] text-lg font-semibold">
                        {(aiRecommendation.suggestedCommissionRate * 100).toFixed(1)}%
                      </p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Target Amount</h4>
                      <p className="text-[#FF4F59] text-lg font-semibold">
                        ${aiRecommendation.targetAmount.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/5 p-4 rounded-lg">
                    <h4 className="text-white font-medium mb-2">AI Reasoning</h4>
                    <p className="text-[#C8C8C8] text-sm">
                      {aiRecommendation.reasoning}
                    </p>
                  </div>

                  {aiRecommendation.recommendations && (
                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="text-white font-medium mb-3">Plan Insights</h4>
                      <div className="space-y-2">
                        {aiRecommendation.recommendations.map((recommendation: string, index: number) => (
                          <div key={index} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-[#9FE870] rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-[#C8C8C8] text-sm">{recommendation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {aiRecommendation.planConfig?.tiers && (
                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="text-white font-medium mb-3">Tier Structure</h4>
                      <div className="space-y-2">
                        {aiRecommendation.planConfig.tiers.map((tier: any, index: number) => (
                          <div key={index} className="flex justify-between items-center text-sm">
                            <span className="text-[#C8C8C8]">
                              ${tier.threshold.toLocaleString()}+
                            </span>
                            <span className="text-[#9FE870]">
                              {(tier.rate * 100).toFixed(1)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4 pt-4">
                    <Button 
                      onClick={handleCreatePlan}
                      disabled={createPlanMutation.isPending}
                      className="flex-1 bg-[#9FE870] hover:bg-[#9FE870]/90 text-black"
                    >
                      {createPlanMutation.isPending ? (
                        <div className="flex items-center">
                          <LoadingSpinner size="sm" className="mr-2" />
                          Creating Plan...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <CheckCircle className="mr-2" size={16} />
                          Create Plan
                        </div>
                      )}
                    </Button>
                    <Button 
                      onClick={() => setAiRecommendation(null)}
                      variant="outline"
                      className="border-[#C8C8C8]/20 text-[#C8C8C8] hover:text-white"
                    >
                      Reset
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-[#C8C8C8]">
                  <Brain size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No AI recommendations generated yet</p>
                  <p className="text-sm mt-1">Use the generator to create personalized plan recommendations</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Business Rules Overview */}
        <Card className="bg-white/5 border-[#C8C8C8]/20 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Settings className="mr-2 text-[#FFEB69]" size={20} />
              Active Business Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            {rulesLoading ? (
              <div className="flex items-center justify-center py-8">
                <LoadingSpinner />
              </div>
            ) : businessRules?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {businessRules.map((rule: any) => (
                  <div key={rule.id} className="bg-white/5 p-4 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-white font-medium">{rule.ruleName}</h4>
                      <span className={`text-xs px-2 py-1 rounded ${
                        rule.ruleType === 'eligibility' ? 'bg-[#9FE870]/20 text-[#9FE870]' :
                        rule.ruleType === 'calculation' ? 'bg-[#FFEB69]/20 text-[#FFEB69]' :
                        rule.ruleType === 'approval' ? 'bg-[#FF4F59]/20 text-[#FF4F59]' :
                        'bg-[#C8C8C8]/20 text-[#C8C8C8]'
                      }`}>
                        {rule.ruleType}
                      </span>
                    </div>
                    <p className="text-[#C8C8C8] text-sm">
                      Priority: {rule.priority} | Status: {rule.isActive ? 'Active' : 'Inactive'}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-[#C8C8C8]">
                <Settings size={48} className="mx-auto mb-4 opacity-50" />
                <p>No business rules configured</p>
                <p className="text-sm mt-1">Configure rules to automate plan generation and approval workflows</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Process Flow */}
        <Card className="bg-white/5 border-[#C8C8C8]/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <BarChart3 className="mr-2 text-[#FF4F59]" size={20} />
              Automation Process
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Brain className="text-[#9FE870]" size={24} />
                </div>
                <h4 className="text-white font-medium mb-1">AI Analysis</h4>
                <p className="text-[#C8C8C8] text-xs">
                  Analyze user profile, industry benchmarks, and historical data
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#FFEB69]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Settings className="text-[#FFEB69]" size={24} />
                </div>
                <h4 className="text-white font-medium mb-1">Rule Engine</h4>
                <p className="text-[#C8C8C8] text-xs">
                  Apply business rules and compliance requirements
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Target className="text-[#FF4F59]" size={24} />
                </div>
                <h4 className="text-white font-medium mb-1">Optimization</h4>
                <p className="text-[#C8C8C8] text-xs">
                  Optimize for fairness, performance, and business objectives
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#C8C8C8]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="text-[#C8C8C8]" size={24} />
                </div>
                <h4 className="text-white font-medium mb-1">Approval</h4>
                <p className="text-[#C8C8C8] text-xs">
                  Automated approval workflow with audit trail
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}