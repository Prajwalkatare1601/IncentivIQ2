import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  MapPin, 
  Target, 
  TrendingUp, 
  CheckCircle, 
  Clock,
  ArrowLeft,
  Play,
  DollarSign,
  Award,
  Star,
  Activity,
  Zap
} from "lucide-react";
import { Link } from "wouter";

// Incentive Rate Types
const INCENTIVE_TYPES = [
  { value: "flat", label: "Flat Rate", description: "Fixed commission rate on all sales" },
  { value: "progressive", label: "Progressive", description: "Increasing rates based on performance" },
  { value: "tiered", label: "Tier Rate", description: "Different rates for sales thresholds" }
];

// Pharma product categories
const PHARMA_CATEGORIES = [
  { value: "oncology", label: "Oncology", bonus: 0.15 },
  { value: "specialty", label: "Specialty Drugs", bonus: 0.12 },
  { value: "primary-care", label: "Primary Care", bonus: 0.08 },
  { value: "vaccines", label: "Vaccines", bonus: 0.10 },
  { value: "rare-disease", label: "Rare Disease", bonus: 0.18 }
];

interface SimulationParams {
  incentiveType: string;
  baseAmount: number;
  commissionRate: number;
  targetSales: number;
  productCategory: string;
}

export default function SalesJourney() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [selectedIncentiveType, setSelectedIncentiveType] = useState("flat");
  const [selectedCategory, setSelectedCategory] = useState("oncology");
  const [simulationParams, setSimulationParams] = useState<SimulationParams>({
    incentiveType: "flat",
    baseAmount: 80000,
    commissionRate: 0.05,
    targetSales: 500000,
    productCategory: "oncology"
  });
  const [simulationResults, setSimulationResults] = useState<any>(null);
  const [animationStep, setAnimationStep] = useState(0);

  // Fetch sales journey data
  const { data: journeyData, isLoading: journeyLoading } = useQuery({
    queryKey: ["/api/sales-journey"],
    enabled: isAuthenticated,
  });

  // Initialize pharma journey
  const initJourneyMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest(`/api/sales-journey/init-pharma`, {
        method: "POST",
        body: JSON.stringify({}),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sales-journey"] });
      toast({
        title: "Journey Initialized",
        description: "Your pharma sales journey has been set up successfully.",
      });
    },
  });

  // Run simulation
  const simulationMutation = useMutation({
    mutationFn: async (params: SimulationParams) => {
      return await apiRequest(`/api/simulations/what-if`, {
        method: "POST",
        body: JSON.stringify(params),
      });
    },
    onSuccess: (data) => {
      setSimulationResults(data);
      startAnimation();
    },
  });

  const startAnimation = () => {
    setAnimationStep(0);
    const interval = setInterval(() => {
      setAnimationStep((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  const handleSimulate = () => {
    const params = {
      ...simulationParams,
      planType: selectedIncentiveType,
      baseAmount: simulationParams.baseAmount.toString(),
      commissionRate: simulationParams.commissionRate.toString(),
      targetSales: simulationParams.targetSales.toString(),
      planConfig: selectedIncentiveType === "tiered" ? {
        tiers: [
          { threshold: 0, rate: 0.03 },
          { threshold: 250000, rate: 0.05 },
          { threshold: 500000, rate: 0.07 },
          { threshold: 750000, rate: 0.09 }
        ]
      } : null
    };
    
    simulationMutation.mutate(params);
  };

  const getTierConfig = (type: string) => {
    switch (type) {
      case "flat":
        return { description: "Fixed 5% commission on all sales", rate: 0.05 };
      case "progressive":
        return { description: "5% base rate + performance multiplier", rate: 0.05 };
      case "tiered":
        return { 
          description: "3% → 5% → 7% → 9% based on thresholds",
          tiers: [
            { threshold: 0, rate: 0.03, label: "0 - $250K" },
            { threshold: 250000, rate: 0.05, label: "$250K - $500K" },
            { threshold: 500000, rate: 0.07, label: "$500K - $750K" },
            { threshold: 750000, rate: 0.09, label: "$750K+" }
          ]
        };
      default:
        return { description: "Standard commission structure", rate: 0.05 };
    }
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
              <div className="w-8 h-8 bg-gradient-to-br from-[#9FE870] to-[#9FE870]/80 rounded-lg flex items-center justify-center mr-3">
                <MapPin className="text-black" size={16} />
              </div>
              <h1 className="text-xl font-bold text-white">Sales Journey</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white text-sm font-medium">
                  {user.firstName || user.email}
                </p>
                <p className="text-[#9FE870] text-xs">Pharma Sales Rep</p>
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
            Pharmaceutical Sales Journey
          </h2>
          <p className="text-[#C8C8C8]">
            Track your progress through the pharmaceutical sales career path with animated milestone tracking and incentive simulations.
          </p>
        </div>

        {/* Incentive Simulator */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
          
          {/* Simulation Controls */}
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Play className="mr-2 text-[#FF4F59]" size={20} />
                Incentive Simulator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Incentive Type</Label>
                <Select value={selectedIncentiveType} onValueChange={setSelectedIncentiveType}>
                  <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                    {INCENTIVE_TYPES.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-[#C8C8C8] mt-1">
                  {INCENTIVE_TYPES.find(t => t.value === selectedIncentiveType)?.description}
                </p>
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Product Category</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                    {PHARMA_CATEGORIES.map(cat => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-[#C8C8C8] mt-1">
                  Category bonus: +{(PHARMA_CATEGORIES.find(c => c.value === selectedCategory)?.bonus || 0) * 100}%
                </p>
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Base Salary</Label>
                <Input
                  type="number"
                  value={simulationParams.baseAmount}
                  onChange={(e) => setSimulationParams({
                    ...simulationParams,
                    baseAmount: parseInt(e.target.value) || 0
                  })}
                  className="bg-white/10 border-[#C8C8C8]/20 text-white"
                  placeholder="80000"
                />
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Target Sales</Label>
                <Input
                  type="number"
                  value={simulationParams.targetSales}
                  onChange={(e) => setSimulationParams({
                    ...simulationParams,
                    targetSales: parseInt(e.target.value) || 0
                  })}
                  className="bg-white/10 border-[#C8C8C8]/20 text-white"
                  placeholder="500000"
                />
              </div>

              <Button 
                onClick={handleSimulate}
                disabled={simulationMutation.isPending}
                className="w-full bg-gradient-to-r from-[#FF4F59] to-[#FF4F59]/90 hover:from-[#FF4F59]/90 hover:to-[#FF4F59] text-white"
              >
                {simulationMutation.isPending ? (
                  <div className="flex items-center">
                    <LoadingSpinner size="sm" className="mr-2" />
                    Simulating...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Zap className="mr-2" size={16} />
                    Run Simulation
                  </div>
                )}
              </Button>

              {/* Rate Structure Display */}
              <div className="bg-white/5 p-4 rounded-lg">
                <h4 className="text-white font-medium mb-2">Rate Structure</h4>
                {selectedIncentiveType === "tiered" ? (
                  <div className="space-y-2">
                    {getTierConfig(selectedIncentiveType).tiers?.map((tier: any, index: number) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <span className="text-[#C8C8C8]">{tier.label}</span>
                        <span className="text-[#9FE870]">{(tier.rate * 100).toFixed(1)}%</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[#C8C8C8] text-sm">
                    {getTierConfig(selectedIncentiveType).description}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Simulation Results */}
          <Card className="bg-white/5 border-[#C8C8C8]/20 xl:col-span-2">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <TrendingUp className="mr-2 text-[#9FE870]" size={20} />
                Simulation Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              {simulationResults ? (
                <div className="space-y-6">
                  {/* Animated Progress */}
                  <div className="bg-white/5 p-6 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-white text-lg font-semibold">Earnings Projection</h3>
                      <div className="flex items-center text-[#9FE870]">
                        <Activity className="mr-2" size={16} />
                        {animationStep}% Complete
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[#C8C8C8]">Total Annual Earnings</span>
                        <span className="text-[#9FE870] text-2xl font-bold">
                          ${Math.floor((simulationResults.totalEarnings || 0) * (animationStep / 100)).toLocaleString()}
                        </span>
                      </div>
                      
                      <Progress 
                        value={animationStep} 
                        className="h-3 bg-white/10"
                      />
                      
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="bg-white/5 p-3 rounded">
                          <p className="text-[#C8C8C8] text-sm">Base Salary</p>
                          <p className="text-white text-lg font-semibold">
                            ${Math.floor((simulationResults.breakdown?.baseSalary || 0) * (animationStep / 100)).toLocaleString()}
                          </p>
                        </div>
                        <div className="bg-white/5 p-3 rounded">
                          <p className="text-[#C8C8C8] text-sm">Commission</p>
                          <p className="text-[#FF4F59] text-lg font-semibold">
                            ${Math.floor((simulationResults.commission || 0) * (animationStep / 100)).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white/5 p-4 rounded-lg text-center">
                      <Award className="mx-auto mb-2 text-[#FFEB69]" size={24} />
                      <p className="text-[#C8C8C8] text-sm">Achievement</p>
                      <p className="text-white text-lg font-semibold">
                        {simulationResults.achievementPercentage?.toFixed(1)}%
                      </p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-lg text-center">
                      <DollarSign className="mx-auto mb-2 text-[#9FE870]" size={24} />
                      <p className="text-[#C8C8C8] text-sm">Monthly Avg</p>
                      <p className="text-white text-lg font-semibold">
                        ${Math.floor((simulationResults.totalEarnings || 0) / 12).toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-lg text-center">
                      <Star className="mx-auto mb-2 text-[#FF4F59]" size={24} />
                      <p className="text-[#C8C8C8] text-sm">Bonus Eligible</p>
                      <p className="text-white text-lg font-semibold">
                        {simulationResults.breakdown?.bonusEligible ? "Yes" : "No"}
                      </p>
                    </div>
                  </div>

                  {/* Product Category Bonus */}
                  <div className="bg-gradient-to-r from-[#FF4F59]/20 to-[#9FE870]/20 p-4 rounded-lg">
                    <h4 className="text-white font-medium mb-2">Category Bonus Breakdown</h4>
                    <div className="flex justify-between items-center">
                      <span className="text-[#C8C8C8]">
                        {PHARMA_CATEGORIES.find(c => c.value === selectedCategory)?.label}
                      </span>
                      <span className="text-[#9FE870]">
                        +{(PHARMA_CATEGORIES.find(c => c.value === selectedCategory)?.bonus || 0) * 100}%
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-[#C8C8C8]">
                  <TrendingUp size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No simulation results yet</p>
                  <p className="text-sm mt-1">Configure parameters and run a simulation to see your earnings potential</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Journey Milestones */}
        <Card className="bg-white/5 border-[#C8C8C8]/20 mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white flex items-center">
                <Target className="mr-2 text-[#FF4F59]" size={20} />
                Pharma Sales Journey Milestones
              </CardTitle>
              {!journeyData?.length && (
                <Button 
                  onClick={() => initJourneyMutation.mutate()}
                  disabled={initJourneyMutation.isPending}
                  className="bg-[#9FE870] hover:bg-[#9FE870]/90 text-black"
                >
                  {initJourneyMutation.isPending ? (
                    <div className="flex items-center">
                      <LoadingSpinner size="sm" className="mr-2" />
                      Initializing...
                    </div>
                  ) : (
                    "Initialize Journey"
                  )}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {journeyLoading ? (
              <div className="flex items-center justify-center py-8">
                <LoadingSpinner />
              </div>
            ) : journeyData?.length > 0 ? (
              <div className="space-y-4">
                {journeyData.map((milestone: any, index: number) => (
                  <div key={milestone.id} className="flex items-center p-4 bg-white/5 rounded-lg">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                      milestone.isCompleted ? 'bg-[#9FE870] text-black' : 'bg-white/10 text-[#C8C8C8]'
                    }`}>
                      {milestone.isCompleted ? (
                        <CheckCircle size={16} />
                      ) : (
                        <Clock size={16} />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-white font-medium">{milestone.milestone}</h4>
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant={milestone.isCompleted ? "default" : "secondary"}
                            className={milestone.isCompleted ? "bg-[#9FE870] text-black" : ""}
                          >
                            {milestone.productCategory}
                          </Badge>
                          <span className="text-[#FF4F59] font-semibold">
                            ${parseFloat(milestone.incentiveAmount || 0).toLocaleString()}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-[#C8C8C8] text-sm mb-2">
                        {milestone.description}
                      </p>
                      
                      {milestone.targetAmount && parseFloat(milestone.targetAmount) > 0 && (
                        <div className="flex items-center text-sm">
                          <Target size={14} className="mr-1 text-[#FFEB69]" />
                          <span className="text-[#C8C8C8]">
                            Target: ${parseFloat(milestone.targetAmount).toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-[#C8C8C8]">
                <MapPin size={48} className="mx-auto mb-4 opacity-50" />
                <p>No journey milestones set up yet</p>
                <p className="text-sm mt-1">Initialize your pharma sales journey to track your progress</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pharma Industry Insights */}
        <Card className="bg-white/5 border-[#C8C8C8]/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Activity className="mr-2 text-[#FFEB69]" size={20} />
              Industry Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {PHARMA_CATEGORIES.map(category => (
                <div key={category.value} className="bg-white/5 p-4 rounded-lg">
                  <h4 className="text-white font-medium mb-2">{category.label}</h4>
                  <div className="flex justify-between items-center">
                    <span className="text-[#C8C8C8] text-sm">Category Bonus</span>
                    <span className="text-[#9FE870] font-semibold">
                      +{(category.bonus * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}