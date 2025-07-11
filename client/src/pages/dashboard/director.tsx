import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { 
  TrendingUp, 
  BarChart3, 
  DollarSign,
  Users,
  ArrowLeft,
  Building,
  Target
} from "lucide-react";
import { Link } from "wouter";

export default function DirectorDashboard() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
    
    if (!isLoading && user && !['director', 'admin'].includes(user.role)) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 500);
    }
  }, [isAuthenticated, isLoading, user, toast]);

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
                <span className="text-white font-bold text-sm">IQ</span>
              </div>
              <h1 className="text-xl font-bold text-white">Strategic Overview</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white text-sm font-medium">
                  {user.firstName || user.email}
                </p>
                <p className="text-[#FF4F59] text-xs">Director</p>
              </div>
              
              <Button
                onClick={() => window.location.href = '/api/logout'}
                variant="outline"
                size="sm"
                className="border-[#C8C8C8]/20 text-[#C8C8C8] hover:text-white hover:border-[#FF4F59]"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Strategic Dashboard
          </h2>
          <p className="text-[#C8C8C8]">
            Monitor organization-wide compensation metrics and strategic KPIs.
          </p>
        </div>

        {/* Executive Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mr-4">
                  <DollarSign className="text-[#9FE870]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Total Revenue</p>
                  <p className="text-white text-2xl font-bold">$0</p>
                  <p className="text-[#9FE870] text-xs">+0% YoY</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#FFEB69]/20 rounded-lg flex items-center justify-center mr-4">
                  <Users className="text-[#FFEB69]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Total Employees</p>
                  <p className="text-white text-2xl font-bold">0</p>
                  <p className="text-[#C8C8C8] text-xs">Active users</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mr-4">
                  <Target className="text-[#FF4F59]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Org Target</p>
                  <p className="text-white text-2xl font-bold">0%</p>
                  <p className="text-[#C8C8C8] text-xs">Achievement</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mr-4">
                  <TrendingUp className="text-[#FF4F59]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Growth Rate</p>
                  <p className="text-white text-2xl font-bold">0%</p>
                  <p className="text-[#C8C8C8] text-xs">Quarterly</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Strategic Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          
          {/* Revenue Trends */}
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <TrendingUp className="mr-2 text-[#FF4F59]" size={20} />
                Revenue Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-[#C8C8C8]">
                <div className="text-center">
                  <BarChart3 size={48} className="mx-auto mb-4 opacity-50" />
                  <p>Revenue analytics will appear here</p>
                  <p className="text-sm mt-1">when data becomes available</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Department Performance */}
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Building className="mr-2 text-[#FFEB69]" size={20} />
                Department Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-[#C8C8C8]">
                <div className="text-center">
                  <Building size={48} className="mx-auto mb-4 opacity-50" />
                  <p>Department metrics will appear here</p>
                  <p className="text-sm mt-1">as teams are established</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Strategic Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <BarChart3 className="mr-2 text-[#9FE870]" size={20} />
                Analytics Suite
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                Advanced analytics and business intelligence tools.
              </p>
              <Button size="sm" className="bg-[#9FE870] hover:bg-[#9FE870]/90 text-black">
                Open Analytics
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Target className="mr-2 text-[#FFEB69]" size={20} />
                Strategic Planning
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                Set organizational targets and compensation strategies.
              </p>
              <Button size="sm" className="bg-[#FFEB69] hover:bg-[#FFEB69]/90 text-black">
                Plan Strategy
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Users className="mr-2 text-[#FF4F59]" size={20} />
                Executive Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                Comprehensive reports for executive decision making.
              </p>
              <Button size="sm" className="bg-[#FF4F59] hover:bg-[#FF4F59]/90 text-white">
                Generate Reports
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Organization Overview */}
        <Card className="bg-white/5 border-[#C8C8C8]/20">
          <CardHeader>
            <CardTitle className="text-white">Organization Structure</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-[#C8C8C8]">
              <Building size={48} className="mx-auto mb-4 opacity-50" />
              <p>Organization chart will appear here</p>
              <p className="text-sm mt-1">as departments and teams are configured</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
