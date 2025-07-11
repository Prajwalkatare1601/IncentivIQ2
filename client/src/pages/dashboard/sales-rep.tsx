import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { 
  DollarSign, 
  Target, 
  TrendingUp, 
  Award,
  ArrowLeft,
  BarChart3
} from "lucide-react";
import { Link } from "wouter";

export default function SalesRepDashboard() {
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
  }, [isAuthenticated, isLoading, toast]);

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
              <h1 className="text-xl font-bold text-white">Sales Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white text-sm font-medium">
                  {user.firstName || user.email}
                </p>
                <p className="text-[#9FE870] text-xs">Sales Representative</p>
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
            Welcome, {user.firstName || 'Sales Rep'}!
          </h2>
          <p className="text-[#C8C8C8]">
            Track your sales performance and compensation progress.
          </p>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mr-4">
                  <DollarSign className="text-[#9FE870]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Monthly Earnings</p>
                  <p className="text-white text-2xl font-bold">$0</p>
                  <p className="text-[#9FE870] text-xs">+0% from last month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#FFEB69]/20 rounded-lg flex items-center justify-center mr-4">
                  <Target className="text-[#FFEB69]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Quota Achievement</p>
                  <p className="text-white text-2xl font-bold">0%</p>
                  <p className="text-[#C8C8C8] text-xs">of $0 target</p>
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
                  <p className="text-[#C8C8C8] text-sm">Commission Rate</p>
                  <p className="text-white text-2xl font-bold">0%</p>
                  <p className="text-[#C8C8C8] text-xs">Current tier</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mr-4">
                  <Award className="text-[#FF4F59]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Deals Closed</p>
                  <p className="text-white text-2xl font-bold">0</p>
                  <p className="text-[#C8C8C8] text-xs">This month</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          
          {/* Performance Chart */}
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <BarChart3 className="mr-2 text-[#FF4F59]" size={20} />
                Monthly Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-[#C8C8C8]">
                <div className="text-center">
                  <BarChart3 size={48} className="mx-auto mb-4 opacity-50" />
                  <p>Performance chart will appear here</p>
                  <p className="text-sm mt-1">when you start tracking sales</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardHeader>
              <CardTitle className="text-white">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center py-8 text-[#C8C8C8]">
                  <Award size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No recent activity</p>
                  <p className="text-sm mt-1">Your recent deals and updates will appear here</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compensation Plans */}
        <Card className="bg-white/5 border-[#C8C8C8]/20">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white">Your Compensation Plans</CardTitle>
            <Button 
              size="sm"
              className="bg-[#FF4F59] hover:bg-[#FF4F59]/90 text-white"
            >
              View Details
            </Button>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-[#C8C8C8]">
              <DollarSign size={48} className="mx-auto mb-4 opacity-50" />
              <p>No compensation plans assigned</p>
              <p className="text-sm mt-1">Contact your manager to set up your compensation structure</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
