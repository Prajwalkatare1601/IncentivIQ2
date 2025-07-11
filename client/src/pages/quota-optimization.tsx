import { useState, useRef } from "react";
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
import * as XLSX from 'xlsx';
import { 
  Target, 
  TrendingUp, 
  Scale, 
  CheckCircle, 
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Users,
  MapPin,
  Zap,
  Award,
  Upload,
  FileSpreadsheet,
  Download
} from "lucide-react";
import { Link } from "wouter";

const TERRITORIES = [
  { value: "northeast", label: "Northeast", marketSize: "Large" },
  { value: "southeast", label: "Southeast", marketSize: "Medium" },
  { value: "midwest", label: "Midwest", marketSize: "Large" },
  { value: "west", label: "West", marketSize: "Very Large" },
  { value: "southwest", label: "Southwest", marketSize: "Medium" }
];

const QUOTA_PERIODS = [
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "annual", label: "Annual" }
];

const PRODUCT_CATEGORIES = [
  { value: "oncology", label: "Oncology", difficulty: "High" },
  { value: "specialty", label: "Specialty Drugs", difficulty: "Medium" },
  { value: "primary-care", label: "Primary Care", difficulty: "Low" },
  { value: "vaccines", label: "Vaccines", difficulty: "Medium" },
  { value: "rare-disease", label: "Rare Disease", difficulty: "Very High" }
];

export default function QuotaOptimization() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [optimizationParams, setOptimizationParams] = useState({
    territory: "northeast",
    period: "quarterly",
    productCategory: "oncology",
    historicalPerformance: 750000,
    marketGrowth: 0.08,
    competitiveFactor: 0.15
  });
  
  const [optimizationResults, setOptimizationResults] = useState<any>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [importedData, setImportedData] = useState<any[]>([]);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch existing quotas
  const { data: quotas, isLoading: quotasLoading } = useQuery({
    queryKey: ["/api/quotas"],
    enabled: isAuthenticated,
  });

  // Excel file processing
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      toast({
        title: "Invalid File Type",
        description: "Please upload an Excel file (.xlsx or .xls)",
        variant: "destructive",
      });
      return;
    }

    setIsProcessingFile(true);
    
    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);
      
      // Validate required columns
      const requiredColumns = ['territory', 'historicalPerformance', 'marketGrowth'];
      const firstRow = jsonData[0] as any;
      const missingColumns = requiredColumns.filter(col => !(col in firstRow));
      
      if (missingColumns.length > 0) {
        toast({
          title: "Missing Required Columns",
          description: `Please ensure your Excel file has these columns: ${missingColumns.join(', ')}`,
          variant: "destructive",
        });
        setIsProcessingFile(false);
        return;
      }
      
      setImportedData(jsonData);
      toast({
        title: "File Imported Successfully",
        description: `Imported ${jsonData.length} records from Excel file`,
      });
      
      // Auto-populate optimization parameters from first row
      if (jsonData.length > 0) {
        const firstRecord = jsonData[0] as any;
        setOptimizationParams(prev => ({
          ...prev,
          territory: firstRecord.territory || prev.territory,
          historicalPerformance: Number(firstRecord.historicalPerformance) || prev.historicalPerformance,
          marketGrowth: Number(firstRecord.marketGrowth) || prev.marketGrowth,
          productCategory: firstRecord.productCategory || prev.productCategory,
          competitiveFactor: Number(firstRecord.competitiveFactor) || prev.competitiveFactor
        }));
      }
      
    } catch (error) {
      toast({
        title: "File Processing Error",
        description: "Failed to process the Excel file. Please check the format and try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessingFile(false);
    }
  };

  const downloadTemplate = () => {
    const templateData = [
      {
        territory: "northeast",
        historicalPerformance: 750000,
        marketGrowth: 0.08,
        productCategory: "oncology",
        competitiveFactor: 0.15,
        period: "quarterly"
      },
      {
        territory: "southeast", 
        historicalPerformance: 650000,
        marketGrowth: 0.06,
        productCategory: "specialty",
        competitiveFactor: 0.12,
        period: "quarterly"
      }
    ];
    
    const worksheet = XLSX.utils.json_to_sheet(templateData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Quota Data");
    XLSX.writeFile(workbook, "quota_optimization_template.xlsx");
    
    toast({
      title: "Template Downloaded",
      description: "Excel template has been downloaded to help you format your data",
    });
  };

  const clearImportedData = () => {
    setImportedData([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    toast({
      title: "Data Cleared",
      description: "Imported data has been cleared",
    });
  };

  // Quota optimization
  const optimizeMutation = useMutation({
    mutationFn: async (params: any) => {
      const response = await apiRequest("POST", "/api/quotas/optimize", { historicalData: params });
      return await response.json();
    },
    onSuccess: (data) => {
      setOptimizationResults(data);
      toast({
        title: "Optimization Complete",
        description: "Your quota has been optimized for fairness and performance.",
      });
    },
    onError: (error) => {
      toast({
        title: "Optimization Failed",
        description: "Failed to optimize quota. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Create optimized quota
  const createQuotaMutation = useMutation({
    mutationFn: async (quotaData: any) => {
      const response = await apiRequest("POST", "/api/quotas", quotaData);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/quotas"] });
      toast({
        title: "Quota Created",
        description: "Your optimized quota has been saved successfully.",
      });
      setOptimizationResults(null);
    },
    onError: (error) => {
      toast({
        title: "Creation Failed",
        description: "Failed to create quota. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleOptimize = async () => {
    setIsOptimizing(true);
    try {
      // Use imported data if available, otherwise use manual parameters
      const dataToOptimize = importedData.length > 0 ? {
        ...optimizationParams,
        importedRecords: importedData,
        useImportedData: true
      } : optimizationParams;
      
      await optimizeMutation.mutateAsync(dataToOptimize);
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleCreateQuota = async () => {
    if (!optimizationResults) return;
    
    const quotaData = {
      quotaAmount: optimizationResults.optimizedQuota.toString(),
      period: optimizationParams.period,
      territory: optimizationParams.territory,
      productCategory: optimizationParams.productCategory,
      fairnessScore: optimizationResults.fairnessScore.toString(),
      opportunityIndex: optimizationResults.opportunityIndex.toString(),
      aiOptimized: true,
      planId: 1 // This would come from selected plan
    };
    
    await createQuotaMutation.mutateAsync(quotaData);
  };

  const getFairnessColor = (score: number) => {
    if (score >= 90) return "text-[#9FE870]";
    if (score >= 80) return "text-[#FFEB69]";
    if (score >= 70) return "text-[#FF4F59]";
    return "text-[#C8C8C8]";
  };

  const getFairnessLabel = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 80) return "Good";
    if (score >= 70) return "Fair";
    return "Poor";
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
              <div className="w-8 h-8 bg-gradient-to-br from-[#FFEB69] to-[#FFEB69]/80 rounded-lg flex items-center justify-center mr-3">
                <Scale className="text-black" size={16} />
              </div>
              <h1 className="text-xl font-bold text-white">Quota Optimization</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white text-sm font-medium">
                  {user.firstName || user.email}
                </p>
                <p className="text-[#FFEB69] text-xs">Fairness-First Quotas</p>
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
            Fairness-Aware Quota Optimization
          </h2>
          <p className="text-[#C8C8C8]">
            Create balanced quotas that align with market opportunities while ensuring fairness across territories and product categories.
          </p>
        </div>

        {/* Excel Import Section */}
        <Card className="bg-white/5 border-[#C8C8C8]/20 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <FileSpreadsheet className="mr-2 text-[#9FE870]" size={20} />
              Excel Data Import
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* File Upload */}
              <div className="space-y-4">
                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Upload Excel File</Label>
                  <div className="relative">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".xlsx,.xls"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isProcessingFile}
                      className="w-full bg-white/10 hover:bg-white/20 border border-[#C8C8C8]/20 text-white"
                    >
                      {isProcessingFile ? (
                        <LoadingSpinner size="sm" className="mr-2" />
                      ) : (
                        <Upload className="mr-2" size={16} />
                      )}
                      {isProcessingFile ? "Processing..." : "Choose Excel File"}
                    </Button>
                  </div>
                  <p className="text-xs text-[#C8C8C8] mt-1">
                    Supports .xlsx and .xls files
                  </p>
                </div>
                
                <Button
                  onClick={downloadTemplate}
                  variant="outline"
                  size="sm"
                  className="w-full border-[#C8C8C8]/20 text-[#C8C8C8] hover:text-white"
                >
                  <Download className="mr-2" size={14} />
                  Download Template
                </Button>
              </div>

              {/* Import Status */}
              <div className="space-y-4">
                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Import Status</Label>
                  <div className="bg-white/5 p-4 rounded-lg border border-[#C8C8C8]/20">
                    {importedData.length > 0 ? (
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <CheckCircle className="text-[#9FE870] mr-2" size={16} />
                          <span className="text-[#9FE870] text-sm font-medium">
                            {importedData.length} records imported
                          </span>
                        </div>
                        <p className="text-xs text-[#C8C8C8]">
                          Data successfully loaded and validated
                        </p>
                        <Button
                          onClick={clearImportedData}
                          variant="outline"
                          size="sm"
                          className="mt-2 border-[#FF4F59]/20 text-[#FF4F59] hover:bg-[#FF4F59]/10"
                        >
                          Clear Data
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <AlertTriangle className="text-[#C8C8C8] mr-2" size={16} />
                          <span className="text-[#C8C8C8] text-sm">
                            No data imported
                          </span>
                        </div>
                        <p className="text-xs text-[#C8C8C8]">
                          Upload an Excel file to import historical data
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Data Preview */}
              <div className="space-y-4">
                <div>
                  <Label className="text-white text-sm font-medium mb-2 block">Data Preview</Label>
                  <div className="bg-white/5 p-4 rounded-lg border border-[#C8C8C8]/20 max-h-40 overflow-y-auto">
                    {importedData.length > 0 ? (
                      <div className="space-y-2">
                        <div className="text-xs text-[#C8C8C8] font-medium border-b border-[#C8C8C8]/20 pb-1">
                          Sample Records:
                        </div>
                        {importedData.slice(0, 3).map((record: any, index) => (
                          <div key={index} className="text-xs text-[#C8C8C8] bg-white/5 p-2 rounded">
                            <div>Territory: {record.territory}</div>
                            <div>Performance: ${Number(record.historicalPerformance).toLocaleString()}</div>
                            <div>Growth: {(Number(record.marketGrowth) * 100).toFixed(1)}%</div>
                          </div>
                        ))}
                        {importedData.length > 3 && (
                          <div className="text-xs text-[#C8C8C8] text-center">
                            ...and {importedData.length - 3} more records
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-xs text-[#C8C8C8] text-center">
                        Upload data to see preview
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Optimization Interface */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
          
          {/* Optimization Parameters */}
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Target className="mr-2 text-[#FF4F59]" size={20} />
                Optimization Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Territory</Label>
                <Select 
                  value={optimizationParams.territory} 
                  onValueChange={(value) => setOptimizationParams({...optimizationParams, territory: value})}
                >
                  <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                    {TERRITORIES.map(territory => (
                      <SelectItem key={territory.value} value={territory.value}>
                        {territory.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-[#C8C8C8] mt-1">
                  Market Size: {TERRITORIES.find(t => t.value === optimizationParams.territory)?.marketSize}
                </p>
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Period</Label>
                <Select 
                  value={optimizationParams.period} 
                  onValueChange={(value) => setOptimizationParams({...optimizationParams, period: value})}
                >
                  <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                    {QUOTA_PERIODS.map(period => (
                      <SelectItem key={period.value} value={period.value}>
                        {period.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Product Category</Label>
                <Select 
                  value={optimizationParams.productCategory} 
                  onValueChange={(value) => setOptimizationParams({...optimizationParams, productCategory: value})}
                >
                  <SelectTrigger className="bg-white/10 border-[#C8C8C8]/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                    {PRODUCT_CATEGORIES.map(category => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-[#C8C8C8] mt-1">
                  Difficulty: {PRODUCT_CATEGORIES.find(c => c.value === optimizationParams.productCategory)?.difficulty}
                </p>
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Historical Performance</Label>
                <Input
                  type="number"
                  value={optimizationParams.historicalPerformance}
                  onChange={(e) => setOptimizationParams({
                    ...optimizationParams,
                    historicalPerformance: parseInt(e.target.value) || 0
                  })}
                  className="bg-white/10 border-[#C8C8C8]/20 text-white"
                  placeholder="750000"
                />
                <p className="text-xs text-[#C8C8C8] mt-1">Previous period sales performance</p>
              </div>

              <div>
                <Label className="text-white text-sm font-medium mb-2 block">Market Growth Rate</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={optimizationParams.marketGrowth}
                  onChange={(e) => setOptimizationParams({
                    ...optimizationParams,
                    marketGrowth: parseFloat(e.target.value) || 0
                  })}
                  className="bg-white/10 border-[#C8C8C8]/20 text-white"
                  placeholder="0.08"
                />
                <p className="text-xs text-[#C8C8C8] mt-1">Expected market growth (0.08 = 8%)</p>
              </div>

              <Button 
                onClick={handleOptimize}
                disabled={isOptimizing || optimizeMutation.isPending}
                className={`w-full ${importedData.length > 0 
                  ? "bg-gradient-to-r from-[#9FE870] to-[#9FE870]/90 hover:from-[#9FE870]/90 hover:to-[#9FE870]"
                  : "bg-gradient-to-r from-[#FFEB69] to-[#FFEB69]/90 hover:from-[#FFEB69]/90 hover:to-[#FFEB69]"
                } text-black`}
              >
                {isOptimizing ? (
                  <div className="flex items-center">
                    <LoadingSpinner size="sm" className="mr-2" />
                    Optimizing...
                  </div>
                ) : (
                  <div className="flex items-center">
                    {importedData.length > 0 ? (
                      <>
                        <FileSpreadsheet className="mr-2" size={16} />
                        Optimize with Excel Data ({importedData.length} records)
                      </>
                    ) : (
                      <>
                        <Zap className="mr-2" size={16} />
                        Optimize Quota
                      </>
                    )}
                  </div>
                )}
              </Button>
              
              {importedData.length > 0 && (
                <div className="mt-2 p-3 bg-[#9FE870]/10 border border-[#9FE870]/20 rounded-lg">
                  <div className="flex items-center">
                    <CheckCircle className="text-[#9FE870] mr-2" size={14} />
                    <span className="text-[#9FE870] text-sm font-medium">
                      Using imported Excel data for optimization
                    </span>
                  </div>
                  <p className="text-xs text-[#C8C8C8] mt-1">
                    Manual parameters will be used as fallbacks when needed
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Optimization Results */}
          <Card className="bg-white/5 border-[#C8C8C8]/20 xl:col-span-2">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <BarChart3 className="mr-2 text-[#9FE870]" size={20} />
                Optimization Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              {optimizationResults ? (
                <div className="space-y-6">
                  {/* Main Results */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white/5 p-4 rounded-lg text-center">
                      <Target className="mx-auto mb-2 text-[#FF4F59]" size={24} />
                      <p className="text-[#C8C8C8] text-sm">Optimized Quota</p>
                      <p className="text-white text-xl font-bold">
                        ${optimizationResults.optimizedQuota?.toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-lg text-center">
                      <Scale className="mx-auto mb-2 text-[#FFEB69]" size={24} />
                      <p className="text-[#C8C8C8] text-sm">Fairness Score</p>
                      <p className={`text-xl font-bold ${getFairnessColor(optimizationResults.fairnessScore)}`}>
                        {optimizationResults.fairnessScore?.toFixed(1)}
                      </p>
                      <p className={`text-xs ${getFairnessColor(optimizationResults.fairnessScore)}`}>
                        {getFairnessLabel(optimizationResults.fairnessScore)}
                      </p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-lg text-center">
                      <TrendingUp className="mx-auto mb-2 text-[#9FE870]" size={24} />
                      <p className="text-[#C8C8C8] text-sm">Opportunity Index</p>
                      <p className="text-[#9FE870] text-xl font-bold">
                        {optimizationResults.opportunityIndex?.toFixed(1)}
                      </p>
                    </div>
                  </div>

                  {/* Data Source Info */}
                  {optimizationResults.dataSource === 'excel_import' && (
                    <div className="bg-[#9FE870]/10 border border-[#9FE870]/20 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <FileSpreadsheet className="text-[#9FE870] mr-2" size={16} />
                        <span className="text-[#9FE870] font-medium">Excel Data Analysis</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-[#C8C8C8]">Records Processed:</span>
                          <span className="text-white ml-2">{optimizationResults.recordsProcessed}</span>
                        </div>
                        <div>
                          <span className="text-[#C8C8C8]">Avg Performance:</span>
                          <span className="text-white ml-2">${Math.round(optimizationResults.avgPerformance).toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-[#C8C8C8]">Avg Growth Rate:</span>
                          <span className="text-white ml-2">{(optimizationResults.avgGrowth * 100).toFixed(1)}%</span>
                        </div>
                        <div>
                          <span className="text-[#C8C8C8]">Data Source:</span>
                          <span className="text-[#9FE870] ml-2">Excel Import</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Fairness Breakdown */}
                  <div className="bg-white/5 p-4 rounded-lg">
                    <h4 className="text-white font-medium mb-3">Fairness Analysis</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[#C8C8C8] text-sm">Territory Balance</span>
                        <div className="flex items-center">
                          <Progress value={optimizationResults.fairnessScore} className="w-20 h-2 mr-2" />
                          <span className="text-[#9FE870] text-sm">{optimizationResults.fairnessScore?.toFixed(0)}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#C8C8C8] text-sm">Opportunity Alignment</span>
                        <div className="flex items-center">
                          <Progress value={optimizationResults.opportunityIndex} className="w-20 h-2 mr-2" />
                          <span className="text-[#9FE870] text-sm">{optimizationResults.opportunityIndex?.toFixed(0)}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#C8C8C8] text-sm">Historical Performance</span>
                        <div className="flex items-center">
                          <Progress value={85} className="w-20 h-2 mr-2" />
                          <span className="text-[#9FE870] text-sm">85%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Reasoning */}
                  <div className="bg-white/5 p-4 rounded-lg">
                    <h4 className="text-white font-medium mb-2">AI Reasoning</h4>
                    <p className="text-[#C8C8C8] text-sm">
                      {optimizationResults.reasoning}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <Button 
                      onClick={handleCreateQuota}
                      disabled={createQuotaMutation.isPending}
                      className="flex-1 bg-[#9FE870] hover:bg-[#9FE870]/90 text-black"
                    >
                      {createQuotaMutation.isPending ? (
                        <div className="flex items-center">
                          <LoadingSpinner size="sm" className="mr-2" />
                          Creating...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <CheckCircle className="mr-2" size={16} />
                          Create Quota
                        </div>
                      )}
                    </Button>
                    <Button 
                      onClick={() => setOptimizationResults(null)}
                      variant="outline"
                      className="border-[#C8C8C8]/20 text-[#C8C8C8] hover:text-white"
                    >
                      Reset
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-[#C8C8C8]">
                  <Scale size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No optimization results yet</p>
                  <p className="text-sm mt-1">Configure parameters and run optimization to see balanced quota recommendations</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Existing Quotas */}
        <Card className="bg-white/5 border-[#C8C8C8]/20 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="mr-2 text-[#FF4F59]" size={20} />
              Current Quotas
            </CardTitle>
          </CardHeader>
          <CardContent>
            {quotasLoading ? (
              <div className="flex items-center justify-center py-8">
                <LoadingSpinner />
              </div>
            ) : quotas?.length > 0 ? (
              <div className="space-y-4">
                {quotas.map((quota: any) => (
                  <div key={quota.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#FFEB69]/20 rounded-lg flex items-center justify-center mr-4">
                        <MapPin className="text-[#FFEB69]" size={16} />
                      </div>
                      <div>
                        <h4 className="text-white font-medium">{quota.territory} - {quota.period}</h4>
                        <p className="text-[#C8C8C8] text-sm">{quota.productCategory}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-white font-semibold">${parseFloat(quota.quotaAmount).toLocaleString()}</p>
                        <div className="flex items-center text-sm">
                          {quota.aiOptimized && (
                            <Badge className="bg-[#9FE870]/20 text-[#9FE870] mr-2">AI Optimized</Badge>
                          )}
                          {quota.fairnessScore && (
                            <span className={`${getFairnessColor(parseFloat(quota.fairnessScore))}`}>
                              {parseFloat(quota.fairnessScore).toFixed(1)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-[#C8C8C8]">
                <Target size={48} className="mx-auto mb-4 opacity-50" />
                <p>No quotas configured yet</p>
                <p className="text-sm mt-1">Create your first optimized quota to get started</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Optimization Process */}
        <Card className="bg-white/5 border-[#C8C8C8]/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Award className="mr-2 text-[#9FE870]" size={20} />
              Optimization Process
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="text-[#FF4F59]" size={24} />
                </div>
                <h4 className="text-white font-medium mb-1">Data Analysis</h4>
                <p className="text-[#C8C8C8] text-xs">
                  Analyze historical performance, market conditions, and territory characteristics
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#FFEB69]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Scale className="text-[#FFEB69]" size={24} />
                </div>
                <h4 className="text-white font-medium mb-1">Fairness Assessment</h4>
                <p className="text-[#C8C8C8] text-xs">
                  Evaluate equity across territories and ensure balanced opportunity distribution
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="text-[#9FE870]" size={24} />
                </div>
                <h4 className="text-white font-medium mb-1">Optimization</h4>
                <p className="text-[#C8C8C8] text-xs">
                  Apply AI algorithms to balance fairness, achievability, and business growth
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#C8C8C8]/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="text-[#C8C8C8]" size={24} />
                </div>
                <h4 className="text-white font-medium mb-1">Implementation</h4>
                <p className="text-[#C8C8C8] text-xs">
                  Deploy optimized quotas with continuous monitoring and adjustment
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}