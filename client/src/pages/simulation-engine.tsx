import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  PlayCircle, 
  BarChart3, 
  TrendingUp, 
  Target,
  ArrowLeft,
  Globe,
  DollarSign,
  Users,
  Activity,
  MapPin,
  Settings,
  Zap,
  RefreshCw,
  PieChart,
  Megaphone,
  Brain,
  Trophy,
  TrendingDown,
  AlertCircle
} from "lucide-react";
import { Link } from "wouter";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { scaleLinear } from "d3-scale";
import { ResponsivePie } from "@nivo/pie";
import { ResponsiveLine } from "@nivo/line";
import { ResponsiveBar } from "@nivo/bar";

// World map topology URL - using a more reliable CDN source
const geoUrl = "https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json";

// Global sales data with territories
const GLOBAL_TERRITORIES = [
  { name: "North America", lat: 45.0, lng: -100.0, sales: 2500000, incentives: 125000, reps: 45 },
  { name: "Europe", lat: 54.0, lng: 15.0, sales: 1800000, incentives: 95000, reps: 32 },
  { name: "Asia Pacific", lat: 20.0, lng: 100.0, sales: 3200000, incentives: 180000, reps: 58 },
  { name: "Latin America", lat: -15.0, lng: -60.0, sales: 950000, incentives: 52000, reps: 18 },
  { name: "Middle East", lat: 29.0, lng: 47.0, sales: 680000, incentives: 41000, reps: 12 },
  { name: "Africa", lat: 0.0, lng: 20.0, sales: 420000, incentives: 28000, reps: 8 }
];

const SIMULATION_SCENARIOS = [
  { value: "quota-increase", label: "Quota Increase Impact" },
  { value: "commission-change", label: "Commission Rate Change" },
  { value: "territory-expansion", label: "Territory Expansion" },
  { value: "product-mix", label: "Product Mix Optimization" },
  { value: "team-growth", label: "Team Growth Analysis" }
];

const PLAN_TYPES = [
  { value: "flat", label: "Flat Rate" },
  { value: "progressive", label: "Progressive" },
  { value: "tiered", label: "Tiered" }
];

interface SimulationParams {
  scenarioType: string;
  planType: string;
  baseAmount: number;
  commissionRate: number;
  targetSales: number;
  territory: string;
  teamSize: number;
  quotaIncrease: number;
}

export default function SimulationEngine() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [simulationParams, setSimulationParams] = useState<SimulationParams>({
    scenarioType: "quota-increase",
    planType: "progressive",
    baseAmount: 80000,
    commissionRate: 5,
    targetSales: 1000000,
    territory: "North America",
    teamSize: 10,
    quotaIncrease: 15
  });
  
  const [simulationResults, setSimulationResults] = useState<any>(null);
  const [selectedTerritory, setSelectedTerritory] = useState<any>(null);
  const [isRunning, setIsRunning] = useState(false);
  
  // Market Share Optimization states
  const [marketShareData, setMarketShareData] = useState<any>(null);
  const [marketShareParams, setMarketShareParams] = useState({
    territory: 'North America',
    productCategory: 'Oncology',
    targetGrowth: 15,
    timeframe: '12 months',
    competitivePosition: 'moderate'
  });
  
  // Brand Promotion states
  const [promotionStrategy, setPromotionStrategy] = useState<any>(null);
  const [promotionParams, setPromotionParams] = useState({
    productCategory: 'Oncology',
    budget: 500000,
    targetAudience: 'Oncologists',
    objectives: ['Brand Awareness', 'Market Share'],
    campaignType: 'digital'
  });

  // Fetch existing simulations
  const { data: simulations, isLoading: simulationsLoading } = useQuery({
    queryKey: ["/api/simulations"],
    enabled: isAuthenticated,
  });

  // Run simulation
  const simulationMutation = useMutation({
    mutationFn: async (params: SimulationParams) => {
      const response = await apiRequest("POST", "/api/simulations/what-if", {
        planType: params.planType,
        baseAmount: params.baseAmount,
        commissionRate: params.commissionRate / 100,
        targetSales: params.targetSales,
        scenarioType: params.scenarioType,
        territory: params.territory,
        teamSize: params.teamSize,
        quotaIncrease: params.quotaIncrease / 100
      });
      return await response.json();
    },
    onSuccess: (data) => {
      setSimulationResults({
        ...data,
        territory: simulationParams.territory,
        teamSize: simulationParams.teamSize,
        scenarioType: simulationParams.scenarioType
      });
      toast({
        title: "Simulation Complete",
        description: "Your performance model has been generated successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Simulation Failed",
        description: "Failed to run simulation. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Market Share Analysis
  const marketShareMutation = useMutation({
    mutationFn: async (params: any) => {
      const response = await apiRequest("POST", "/api/market-share/analyze", params);
      return await response.json();
    },
    onSuccess: (data) => {
      setMarketShareData(data);
      toast({
        title: "Market Analysis Complete",
        description: "Market share opportunities identified successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze market share. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Brand Promotion Strategy
  const promotionMutation = useMutation({
    mutationFn: async (params: any) => {
      const response = await apiRequest("POST", "/api/brand-promotion/strategy", params);
      return await response.json();
    },
    onSuccess: (data) => {
      setPromotionStrategy(data);
      toast({
        title: "Strategy Generated",
        description: "Brand promotion strategy created successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Strategy Failed",
        description: "Failed to generate promotion strategy. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleRunSimulation = async () => {
    setIsRunning(true);
    try {
      await simulationMutation.mutateAsync(simulationParams);
    } finally {
      setIsRunning(false);
    }
  };

  const handleMarketShareAnalysis = async () => {
    try {
      await marketShareMutation.mutateAsync(marketShareParams);
    } catch (error) {
      console.error('Market share analysis failed:', error);
    }
  };

  const handlePromotionStrategy = async () => {
    try {
      await promotionMutation.mutateAsync(promotionParams);
    } catch (error) {
      console.error('Promotion strategy failed:', error);
    }
  };

  const handleTerritoryHover = (territory: any) => {
    setSelectedTerritory(territory);
  };

  const colorScale = scaleLinear<string>()
    .domain([400000, 3200000])
    .range(["#FF4F59", "#9FE870"]);

  // Generate performance trend data
  const generateTrendData = () => {
    if (!simulationResults) return [];
    
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return [{
      id: "projected",
      data: months.map((month, index) => ({
        x: month,
        y: simulationResults.totalEarnings * (1 + (index * 0.05)) + (Math.random() * 5000 - 2500)
      }))
    }];
  };

  // Generate performance distribution data
  const generateDistributionData = () => {
    if (!simulationResults) return [];
    
    return [
      { id: "Base Salary", label: "Base Salary", value: simulationResults.breakdown?.baseSalary || 0, color: "#9FE870" },
      { id: "Commission", label: "Commission", value: simulationResults.breakdown?.commissionEarned || 0, color: "#FFEB69" },
      { id: "Bonus", label: "Bonus", value: simulationResults.breakdown?.bonusEligible ? 15000 : 0, color: "#FF4F59" }
    ];
  };

  // Generate territory comparison data
  const generateTerritoryData = () => {
    return GLOBAL_TERRITORIES.map(territory => ({
      territory: territory.name,
      sales: territory.sales / 1000, // Convert to thousands
      incentives: territory.incentives / 1000,
      efficiency: (territory.incentives / territory.sales) * 100
    }));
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
                <PlayCircle className="text-white" size={16} />
              </div>
              <h1 className="text-xl font-bold text-white">Simulation Engine</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white text-sm font-medium">
                  {user.firstName || user.email}
                </p>
                <p className="text-[#FF4F59] text-xs">Real-time Modeling</p>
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
            Real-time Performance Simulation
          </h2>
          <p className="text-[#C8C8C8]">
            Model "what-if" scenarios with interactive charts and global territory analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Simulation Controls */}
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Settings className="mr-2 text-[#FF4F59]" size={20} />
                Simulation Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Scenario Type</Label>
                <Select 
                  value={simulationParams.scenarioType} 
                  onValueChange={(value) => setSimulationParams({...simulationParams, scenarioType: value})}
                >
                  <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                    {SIMULATION_SCENARIOS.map(scenario => (
                      <SelectItem key={scenario.value} value={scenario.value}>
                        {scenario.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Plan Type</Label>
                <Select 
                  value={simulationParams.planType} 
                  onValueChange={(value) => setSimulationParams({...simulationParams, planType: value})}
                >
                  <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                    {PLAN_TYPES.map(plan => (
                      <SelectItem key={plan.value} value={plan.value}>
                        {plan.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">
                  Base Amount: ${simulationParams.baseAmount.toLocaleString()}
                </Label>
                <Slider
                  value={[simulationParams.baseAmount]}
                  onValueChange={(value) => setSimulationParams({...simulationParams, baseAmount: value[0]})}
                  max={150000}
                  min={50000}
                  step={5000}
                  className="w-full"
                />
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">
                  Commission Rate: {simulationParams.commissionRate}%
                </Label>
                <Slider
                  value={[simulationParams.commissionRate]}
                  onValueChange={(value) => setSimulationParams({...simulationParams, commissionRate: value[0]})}
                  max={15}
                  min={1}
                  step={0.5}
                  className="w-full"
                />
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">
                  Target Sales: ${simulationParams.targetSales.toLocaleString()}
                </Label>
                <Slider
                  value={[simulationParams.targetSales]}
                  onValueChange={(value) => setSimulationParams({...simulationParams, targetSales: value[0]})}
                  max={2000000}
                  min={500000}
                  step={50000}
                  className="w-full"
                />
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">
                  Team Size: {simulationParams.teamSize}
                </Label>
                <Slider
                  value={[simulationParams.teamSize]}
                  onValueChange={(value) => setSimulationParams({...simulationParams, teamSize: value[0]})}
                  max={50}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>

              <Button 
                onClick={handleRunSimulation}
                disabled={isRunning || simulationMutation.isPending}
                className="w-full bg-gradient-to-r from-[#FF4F59] to-[#FF4F59]/90 hover:from-[#FF4F59]/90 hover:to-[#FF4F59] text-white"
              >
                {isRunning ? (
                  <div className="flex items-center">
                    <LoadingSpinner size="sm" className="mr-2" />
                    Running Simulation...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <PlayCircle className="mr-2" size={16} />
                    Run Simulation
                  </div>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results Panel */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Key Metrics */}
            {simulationResults && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-white/5 border-[#C8C8C8]/20">
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mr-3">
                        <DollarSign className="text-[#9FE870]" size={20} />
                      </div>
                      <div>
                        <p className="text-[#C8C8C8] text-sm">Total Earnings</p>
                        <p className="text-white text-xl font-bold">
                          ${simulationResults.totalEarnings?.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-[#C8C8C8]/20">
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#FFEB69]/20 rounded-lg flex items-center justify-center mr-3">
                        <Target className="text-[#FFEB69]" size={20} />
                      </div>
                      <div>
                        <p className="text-[#C8C8C8] text-sm">Achievement</p>
                        <p className="text-white text-xl font-bold">
                          {simulationResults.achievementPercentage?.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-[#C8C8C8]/20">
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mr-3">
                        <TrendingUp className="text-[#FF4F59]" size={20} />
                      </div>
                      <div>
                        <p className="text-[#C8C8C8] text-sm">Annual Projection</p>
                        <p className="text-white text-xl font-bold">
                          ${simulationResults.projectedAnnualEarnings?.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Charts Tabs */}
            <Tabs defaultValue="trends" className="w-full">
              <TabsList className="grid w-full grid-cols-6 bg-white/5 border-[#C8C8C8]/20">
                <TabsTrigger value="trends" className="text-[#C8C8C8] data-[state=active]:text-white">
                  Trends
                </TabsTrigger>
                <TabsTrigger value="distribution" className="text-[#C8C8C8] data-[state=active]:text-white">
                  Distribution
                </TabsTrigger>
                <TabsTrigger value="territories" className="text-[#C8C8C8] data-[state=active]:text-white">
                  Territories
                </TabsTrigger>
                <TabsTrigger value="map" className="text-[#C8C8C8] data-[state=active]:text-white">
                  Global Map
                </TabsTrigger>
                <TabsTrigger value="market-share" className="text-[#C8C8C8] data-[state=active]:text-white">
                  <PieChart className="mr-1" size={14} />
                  Market Share
                </TabsTrigger>
                <TabsTrigger value="promotion" className="text-[#C8C8C8] data-[state=active]:text-white">
                  <Megaphone className="mr-1" size={14} />
                  Brand Promotion
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="trends">
                <Card className="bg-white/5 border-[#C8C8C8]/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <TrendingUp className="mr-2 text-[#9FE870]" size={20} />
                      Performance Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      {simulationResults ? (
                        <ResponsiveLine
                          data={generateTrendData()}
                          margin={{ top: 20, right: 30, bottom: 60, left: 80 }}
                          xScale={{ type: 'point' }}
                          yScale={{ type: 'linear', min: 'auto', max: 'auto' }}
                          axisBottom={{
                            tickSize: 5,
                            tickPadding: 5,
                            tickRotation: 0,
                          }}
                          axisLeft={{
                            tickSize: 5,
                            tickPadding: 5,
                            tickRotation: 0,
                            format: (value) => `$${(value / 1000).toFixed(0)}k`
                          }}
                          curve="cardinal"
                          colors={["#9FE870"]}
                          pointSize={6}
                          pointColor={{ theme: 'background' }}
                          pointBorderWidth={2}
                          pointBorderColor={{ from: 'serieColor' }}
                          enableGridX={true}
                          enableGridY={true}
                          gridXValues={undefined}
                          gridYValues={undefined}
                          theme={{
                            background: 'transparent',
                            textColor: '#C8C8C8',
                            grid: { line: { stroke: '#C8C8C8', strokeOpacity: 0.2 } },
                            axis: { ticks: { text: { fill: '#C8C8C8' } } }
                          }}
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-[#C8C8C8]">
                          <div className="text-center">
                            <BarChart3 size={48} className="mx-auto mb-4 opacity-50" />
                            <p>Run a simulation to see performance trends</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="distribution">
                <Card className="bg-white/5 border-[#C8C8C8]/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Activity className="mr-2 text-[#FFEB69]" size={20} />
                      Earnings Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      {simulationResults ? (
                        <ResponsivePie
                          data={generateDistributionData()}
                          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                          innerRadius={0.5}
                          padAngle={2}
                          cornerRadius={3}
                          activeOuterRadiusOffset={8}
                          colors={{ datum: 'data.color' }}
                          borderWidth={1}
                          borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
                          arcLinkLabelsSkipAngle={10}
                          arcLinkLabelsTextColor="#C8C8C8"
                          arcLinkLabelsThickness={2}
                          arcLinkLabelsColor={{ from: 'color' }}
                          arcLabelsSkipAngle={10}
                          arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
                          theme={{
                            background: 'transparent',
                            textColor: '#C8C8C8'
                          }}
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-[#C8C8C8]">
                          <div className="text-center">
                            <Activity size={48} className="mx-auto mb-4 opacity-50" />
                            <p>Run a simulation to see earnings distribution</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="territories">
                <Card className="bg-white/5 border-[#C8C8C8]/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <BarChart3 className="mr-2 text-[#FF4F59]" size={20} />
                      Territory Comparison
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveBar
                        data={generateTerritoryData()}
                        keys={['sales', 'incentives']}
                        indexBy="territory"
                        margin={{ top: 20, right: 130, bottom: 60, left: 80 }}
                        padding={0.3}
                        valueScale={{ type: 'linear' }}
                        indexScale={{ type: 'band', round: true }}
                        colors={['#9FE870', '#FFEB69']}
                        borderColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
                        axisTop={null}
                        axisRight={null}
                        axisBottom={{
                          tickSize: 5,
                          tickPadding: 5,
                          tickRotation: -45,
                        }}
                        axisLeft={{
                          tickSize: 5,
                          tickPadding: 5,
                          tickRotation: 0,
                          format: (value) => `$${value}k`
                        }}
                        labelSkipWidth={12}
                        labelSkipHeight={12}
                        labelTextColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
                        legends={[
                          {
                            dataFrom: 'keys',
                            anchor: 'bottom-right',
                            direction: 'column',
                            justify: false,
                            translateX: 120,
                            translateY: 0,
                            itemsSpacing: 2,
                            itemWidth: 100,
                            itemHeight: 20,
                            itemDirection: 'left-to-right',
                            itemOpacity: 0.85,
                            symbolSize: 20,
                            effects: [
                              {
                                on: 'hover',
                                style: {
                                  itemOpacity: 1
                                }
                              }
                            ]
                          }
                        ]}
                        theme={{
                          background: 'transparent',
                          textColor: '#C8C8C8',
                          grid: { line: { stroke: '#C8C8C8', strokeOpacity: 0.2 } },
                          axis: { ticks: { text: { fill: '#C8C8C8' } } },
                          legends: { text: { fill: '#C8C8C8' } }
                        }}
                        animate={true}
                        motionStiffness={90}
                        motionDamping={15}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="map">
                <Card className="bg-white/5 border-[#C8C8C8]/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Globe className="mr-2 text-[#9FE870]" size={20} />
                      Global Sales Map
                      {selectedTerritory && (
                        <span className="ml-4 text-sm text-[#FFEB69]">
                          Hover: {selectedTerritory.name}
                        </span>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 relative bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#C8C8C8]/10">
                      {/* Map Loading/Error Fallback */}
                      <div className="absolute inset-0 flex items-center justify-center text-[#C8C8C8] bg-[#1a1a1a]">
                        <div className="text-center">
                          <Globe size={32} className="mx-auto mb-2 opacity-50" />
                          <p className="text-sm">Loading global map...</p>
                        </div>
                      </div>
                      
                      <ComposableMap 
                        projection="geoNaturalEarth1"
                        projectionConfig={{
                          scale: 140,
                          center: [0, 0]
                        }}
                        style={{ 
                          width: "100%", 
                          height: "100%",
                          position: "relative",
                          zIndex: 10,
                          background: "transparent"
                        }}
                      >
                        <Geographies geography={geoUrl}>
                          {({ geographies }) =>
                            geographies.map((geo) => (
                              <Geography
                                key={geo.rsmKey}
                                geography={geo}
                                fill="#2a2a2a"
                                stroke="#C8C8C8"
                                strokeWidth={0.75}
                                style={{
                                  default: { 
                                    outline: "none", 
                                    fill: "#2a2a2a",
                                    stroke: "#C8C8C8",
                                    strokeWidth: 0.75
                                  },
                                  hover: { 
                                    outline: "none", 
                                    fill: "#3a3a3a",
                                    stroke: "#C8C8C8",
                                    strokeWidth: 1
                                  },
                                  pressed: { 
                                    outline: "none",
                                    fill: "#4a4a4a"
                                  },
                                }}
                              />
                            ))
                          }
                        </Geographies>
                        {GLOBAL_TERRITORIES.map((territory, index) => (
                          <Marker key={index} coordinates={[territory.lng, territory.lat]}>
                            <circle
                              r={10 + (territory.sales / 400000)}
                              fill={colorScale(territory.sales)}
                              stroke="#ffffff"
                              strokeWidth={2}
                              style={{ cursor: "pointer", filter: "drop-shadow(0 0 6px rgba(255,255,255,0.4))" }}
                              onMouseEnter={() => handleTerritoryHover(territory)}
                              onMouseLeave={() => setSelectedTerritory(null)}
                            />
                            <text
                              textAnchor="middle"
                              y={-18}
                              fill="#ffffff"
                              fontSize="10"
                              fontWeight="bold"
                              style={{ 
                                textShadow: "1px 1px 1px rgba(0,0,0,0.8)",
                                pointerEvents: "none"
                              }}
                            >
                              {territory.name}
                            </text>
                          </Marker>
                        ))}
                      </ComposableMap>
                      
                      {/* Territory Info Tooltip */}
                      {selectedTerritory && (
                        <div className="absolute top-4 right-4 bg-[#0E0F0C]/90 border border-[#C8C8C8]/20 rounded-lg p-4 backdrop-blur-sm">
                          <h4 className="text-white font-medium mb-2">{selectedTerritory.name}</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-[#C8C8C8]">Sales:</span>
                              <span className="text-[#9FE870]">${selectedTerritory.sales.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#C8C8C8]">Incentives:</span>
                              <span className="text-[#FFEB69]">${selectedTerritory.incentives.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#C8C8C8]">Reps:</span>
                              <span className="text-[#FF4F59]">{selectedTerritory.reps}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#C8C8C8]">Efficiency:</span>
                              <span className="text-white">
                                {((selectedTerritory.incentives / selectedTerritory.sales) * 100).toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Map Legend */}
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-[#FF4F59] mr-2"></div>
                          <span className="text-[#C8C8C8]">Low Sales</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-[#9FE870] mr-2"></div>
                          <span className="text-[#C8C8C8]">High Sales</span>
                        </div>
                      </div>
                      <span className="text-[#C8C8C8]">Circle size = Sales volume</span>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              {/* Market Share Optimization Tab */}
              <TabsContent value="market-share">
                <div className="space-y-6">
                  {/* Market Share Parameters */}
                  <Card className="bg-white/5 border-[#C8C8C8]/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <PieChart className="mr-2 text-[#9FE870]" size={20} />
                        Market Share Optimization
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div>
                          <Label className="text-white text-sm font-medium mb-2 block">Territory</Label>
                          <Select 
                            value={marketShareParams.territory} 
                            onValueChange={(value) => setMarketShareParams({...marketShareParams, territory: value})}
                          >
                            <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                              {GLOBAL_TERRITORIES.map(territory => (
                                <SelectItem key={territory.name} value={territory.name}>
                                  {territory.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label className="text-white text-sm font-medium mb-2 block">Product Category</Label>
                          <Select 
                            value={marketShareParams.productCategory} 
                            onValueChange={(value) => setMarketShareParams({...marketShareParams, productCategory: value})}
                          >
                            <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                              <SelectItem value="Oncology">Oncology</SelectItem>
                              <SelectItem value="Cardiology">Cardiology</SelectItem>
                              <SelectItem value="Neurology">Neurology</SelectItem>
                              <SelectItem value="Immunology">Immunology</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label className="text-white text-sm font-medium mb-2 block">
                            Target Growth: {marketShareParams.targetGrowth}%
                          </Label>
                          <Slider
                            value={[marketShareParams.targetGrowth]}
                            onValueChange={(value) => setMarketShareParams({...marketShareParams, targetGrowth: value[0]})}
                            max={50}
                            min={1}
                            step={1}
                            className="w-full"
                          />
                        </div>
                        
                        <div>
                          <Label className="text-white text-sm font-medium mb-2 block">Competitive Position</Label>
                          <Select 
                            value={marketShareParams.competitivePosition} 
                            onValueChange={(value) => setMarketShareParams({...marketShareParams, competitivePosition: value})}
                          >
                            <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                              <SelectItem value="maintain">Maintain Position</SelectItem>
                              <SelectItem value="moderate">Moderate Growth</SelectItem>
                              <SelectItem value="aggressive">Aggressive Expansion</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <Button 
                        onClick={handleMarketShareAnalysis}
                        disabled={marketShareMutation.isPending}
                        className="w-full bg-[#9FE870] hover:bg-[#9FE870]/90 text-black"
                      >
                        {marketShareMutation.isPending ? (
                          <>
                            <LoadingSpinner className="mr-2" size="sm" />
                            Analyzing Market...
                          </>
                        ) : (
                          <>
                            <Brain className="mr-2" size={16} />
                            Analyze Market Opportunities
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                  
                  {/* Market Share Results */}
                  {marketShareData && (
                    <Card className="bg-white/5 border-[#C8C8C8]/20">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center">
                          <Trophy className="mr-2 text-[#FFEB69]" size={20} />
                          Market Analysis Results
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Current Market Position */}
                          <div className="space-y-4">
                            <h4 className="text-white font-medium">Current Market Position</h4>
                            <div className="bg-white/5 p-4 rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[#C8C8C8]">Market Share</span>
                                <span className="text-[#9FE870] font-bold">
                                  {marketShareData.currentMarketShare.toFixed(1)}%
                                </span>
                              </div>
                              <div className="w-full bg-white/10 rounded-full h-2">
                                <div 
                                  className="bg-[#9FE870] h-2 rounded-full" 
                                  style={{ width: `${marketShareData.currentMarketShare}%` }}
                                ></div>
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <h5 className="text-white text-sm font-medium">Competitor Analysis</h5>
                              {marketShareData.competitorAnalysis.map((competitor: any, index: number) => (
                                <div key={index} className="flex items-center justify-between bg-white/5 p-2 rounded">
                                  <span className="text-[#C8C8C8] text-sm">{competitor.name}</span>
                                  <div className="flex items-center space-x-2">
                                    <span className="text-white text-sm">
                                      {competitor.marketShare.toFixed(1)}%
                                    </span>
                                    <span className={`text-xs px-2 py-1 rounded ${
                                      competitor.trend === 'growing' ? 'bg-[#9FE870]/20 text-[#9FE870]' :
                                      competitor.trend === 'declining' ? 'bg-[#FF4F59]/20 text-[#FF4F59]' :
                                      'bg-[#FFEB69]/20 text-[#FFEB69]'
                                    }`}>
                                      {competitor.trend}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* Growth Opportunities */}
                          <div className="space-y-4">
                            <h4 className="text-white font-medium">Growth Opportunities</h4>
                            {marketShareData.growthOpportunities.map((opportunity: any, index: number) => (
                              <div key={index} className="bg-white/5 p-4 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-white font-medium">{opportunity.segment}</span>
                                  <span className={`text-xs px-2 py-1 rounded ${
                                    opportunity.difficulty === 'low' ? 'bg-[#9FE870]/20 text-[#9FE870]' :
                                    opportunity.difficulty === 'high' ? 'bg-[#FF4F59]/20 text-[#FF4F59]' :
                                    'bg-[#FFEB69]/20 text-[#FFEB69]'
                                  }`}>
                                    {opportunity.difficulty}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-[#C8C8C8] text-sm">Potential Revenue</span>
                                  <span className="text-[#9FE870] font-bold">
                                    ${opportunity.potential.toLocaleString()}
                                  </span>
                                </div>
                              </div>
                            ))}
                            
                            <div className="bg-[#9FE870]/10 border border-[#9FE870]/20 p-4 rounded-lg">
                              <h5 className="text-[#9FE870] font-medium mb-2">AI Recommendations</h5>
                              <ul className="space-y-1 text-sm">
                                {marketShareData.predictiveAnalytics.recommendedActions.map((action: string, index: number) => (
                                  <li key={index} className="text-[#C8C8C8] flex items-start">
                                    <span className="text-[#9FE870] mr-2">•</span>
                                    {action}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>
              
              {/* Brand Promotion Tab */}
              <TabsContent value="promotion">
                <div className="space-y-6">
                  {/* Brand Promotion Parameters */}
                  <Card className="bg-white/5 border-[#C8C8C8]/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Megaphone className="mr-2 text-[#FFEB69]" size={20} />
                        Brand Promotion Strategy
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div>
                          <Label className="text-white text-sm font-medium mb-2 block">Product Category</Label>
                          <Select 
                            value={promotionParams.productCategory} 
                            onValueChange={(value) => setPromotionParams({...promotionParams, productCategory: value})}
                          >
                            <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                              <SelectItem value="Oncology">Oncology</SelectItem>
                              <SelectItem value="Cardiology">Cardiology</SelectItem>
                              <SelectItem value="Neurology">Neurology</SelectItem>
                              <SelectItem value="Immunology">Immunology</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label className="text-white text-sm font-medium mb-2 block">
                            Budget: ${promotionParams.budget.toLocaleString()}
                          </Label>
                          <Slider
                            value={[promotionParams.budget]}
                            onValueChange={(value) => setPromotionParams({...promotionParams, budget: value[0]})}
                            max={2000000}
                            min={50000}
                            step={25000}
                            className="w-full"
                          />
                        </div>
                        
                        <div>
                          <Label className="text-white text-sm font-medium mb-2 block">Target Audience</Label>
                          <Select 
                            value={promotionParams.targetAudience} 
                            onValueChange={(value) => setPromotionParams({...promotionParams, targetAudience: value})}
                          >
                            <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                              <SelectItem value="Oncologists">Oncologists</SelectItem>
                              <SelectItem value="Cardiologists">Cardiologists</SelectItem>
                              <SelectItem value="Neurologists">Neurologists</SelectItem>
                              <SelectItem value="General Practitioners">General Practitioners</SelectItem>
                              <SelectItem value="Hospital Administrators">Hospital Administrators</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label className="text-white text-sm font-medium mb-2 block">Campaign Type</Label>
                          <Select 
                            value={promotionParams.campaignType} 
                            onValueChange={(value) => setPromotionParams({...promotionParams, campaignType: value})}
                          >
                            <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                              <SelectItem value="digital">Digital Engagement</SelectItem>
                              <SelectItem value="events">Medical Events</SelectItem>
                              <SelectItem value="medical">Medical Education</SelectItem>
                              <SelectItem value="standard">Standard Marketing</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <Button 
                        onClick={handlePromotionStrategy}
                        disabled={promotionMutation.isPending}
                        className="w-full bg-[#FFEB69] hover:bg-[#FFEB69]/90 text-black"
                      >
                        {promotionMutation.isPending ? (
                          <>
                            <LoadingSpinner className="mr-2" size="sm" />
                            Generating Strategy...
                          </>
                        ) : (
                          <>
                            <Brain className="mr-2" size={16} />
                            Generate Promotion Strategy
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                  
                  {/* Promotion Strategy Results */}
                  {promotionStrategy && (
                    <Card className="bg-white/5 border-[#C8C8C8]/20">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center">
                          <Target className="mr-2 text-[#FFEB69]" size={20} />
                          Recommended Campaign Strategy
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          {/* Campaign Recommendations */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {promotionStrategy.recommendedCampaigns.map((campaign: any, index: number) => (
                              <div key={index} className="bg-white/5 p-4 rounded-lg">
                                <div className="flex items-center justify-between mb-3">
                                  <h4 className="text-white font-medium">{campaign.name}</h4>
                                  <span className="text-[#9FE870] text-sm font-bold">
                                    {campaign.expectedROI.toFixed(1)}x ROI
                                  </span>
                                </div>
                                
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-[#C8C8C8]">Budget:</span>
                                    <span className="text-white">${campaign.budget.toLocaleString()}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-[#C8C8C8]">Timeline:</span>
                                    <span className="text-white">{campaign.timeline}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-[#C8C8C8]">Type:</span>
                                    <span className="text-[#FFEB69] capitalize">{campaign.type}</span>
                                  </div>
                                </div>
                                
                                <div className="mt-3">
                                  <h5 className="text-white text-sm font-medium mb-2">Channels</h5>
                                  <div className="flex flex-wrap gap-1">
                                    {campaign.channels.map((channel: string, channelIndex: number) => (
                                      <span key={channelIndex} className="bg-[#FFEB69]/20 text-[#FFEB69] text-xs px-2 py-1 rounded">
                                        {channel}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          {/* Tracking Metrics */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-white/5 p-4 rounded-lg">
                              <h4 className="text-white font-medium mb-3">Brand Awareness</h4>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-[#C8C8C8]">Baseline</span>
                                  <span className="text-[#FF4F59]">
                                    {promotionStrategy.trackingMetrics.awareness.baseline.toFixed(1)}%
                                  </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-[#C8C8C8]">Target</span>
                                  <span className="text-[#9FE870]">
                                    {promotionStrategy.trackingMetrics.awareness.target.toFixed(1)}%
                                  </span>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-2">
                                  <div 
                                    className="bg-[#9FE870] h-2 rounded-full" 
                                    style={{ width: `${(promotionStrategy.trackingMetrics.awareness.target / 100) * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-white/5 p-4 rounded-lg">
                              <h4 className="text-white font-medium mb-3">Consideration</h4>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-[#C8C8C8]">Baseline</span>
                                  <span className="text-[#FF4F59]">
                                    {promotionStrategy.trackingMetrics.consideration.baseline.toFixed(1)}%
                                  </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-[#C8C8C8]">Target</span>
                                  <span className="text-[#9FE870]">
                                    {promotionStrategy.trackingMetrics.consideration.target.toFixed(1)}%
                                  </span>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-2">
                                  <div 
                                    className="bg-[#FFEB69] h-2 rounded-full" 
                                    style={{ width: `${(promotionStrategy.trackingMetrics.consideration.target / 100) * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-white/5 p-4 rounded-lg">
                              <h4 className="text-white font-medium mb-3">Prescription Rate</h4>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-[#C8C8C8]">Baseline</span>
                                  <span className="text-[#FF4F59]">
                                    {promotionStrategy.trackingMetrics.prescription.baseline.toFixed(1)}%
                                  </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-[#C8C8C8]">Target</span>
                                  <span className="text-[#9FE870]">
                                    {promotionStrategy.trackingMetrics.prescription.target.toFixed(1)}%
                                  </span>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-2">
                                  <div 
                                    className="bg-[#FF4F59] h-2 rounded-full" 
                                    style={{ width: `${(promotionStrategy.trackingMetrics.prescription.target / 100) * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          {/* AI Suggestions */}
                          <div className="bg-[#FFEB69]/10 border border-[#FFEB69]/20 p-4 rounded-lg">
                            <h4 className="text-[#FFEB69] font-medium mb-3 flex items-center">
                              <Brain className="mr-2" size={16} />
                              AI-Powered Recommendations
                            </h4>
                            <ul className="space-y-2 text-sm">
                              {promotionStrategy.aiSuggestions.map((suggestion: string, index: number) => (
                                <li key={index} className="text-[#C8C8C8] flex items-start">
                                  <span className="text-[#FFEB69] mr-2">•</span>
                                  {suggestion}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}