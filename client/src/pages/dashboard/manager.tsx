import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { 
  Users, 
  TrendingUp, 
  DollarSign,
  Target,
  ArrowLeft,
  UserPlus,
  Settings
} from "lucide-react";
import { Link } from "wouter";

export default function ManagerDashboard() {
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
    
    if (!isLoading && user && !['manager', 'director', 'admin'].includes(user.role)) {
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
              <h1 className="text-xl font-bold text-white">Team Management</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white text-sm font-medium">
                  {user.firstName || user.email}
                </p>
                <p className="text-[#FFEB69] text-xs">
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </p>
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
            Team Overview
          </h2>
          <p className="text-[#C8C8C8]">
            Manage your team's compensation plans and monitor performance.
          </p>
        </div>

        {/* Team Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#FFEB69]/20 rounded-lg flex items-center justify-center mr-4">
                  <Users className="text-[#FFEB69]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Team Members</p>
                  <p className="text-white text-2xl font-bold">0</p>
                  <p className="text-[#C8C8C8] text-xs">Active reps</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mr-4">
                  <DollarSign className="text-[#9FE870]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Team Revenue</p>
                  <p className="text-white text-2xl font-bold">$0</p>
                  <p className="text-[#9FE870] text-xs">+0% from last month</p>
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
                  <p className="text-[#C8C8C8] text-sm">Team Target</p>
                  <p className="text-white text-2xl font-bold">0%</p>
                  <p className="text-[#C8C8C8] text-xs">Achievement rate</p>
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
                  <p className="text-[#C8C8C8] text-sm">Avg Performance</p>
                  <p className="text-white text-2xl font-bold">0%</p>
                  <p className="text-[#C8C8C8] text-xs">Team average</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <UserPlus className="mr-2 text-[#9FE870]" size={20} />
                Add Team Member
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                Invite new sales representatives to your team.
              </p>
              <Button size="sm" className="bg-[#9FE870] hover:bg-[#9FE870]/90 text-black">
                Invite Rep
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Settings className="mr-2 text-[#FFEB69]" size={20} />
                Manage Plans
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                Create and modify compensation plans for your team.
              </p>
              <Button size="sm" className="bg-[#FFEB69] hover:bg-[#FFEB69]/90 text-black">
                Manage Plans
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <TrendingUp className="mr-2 text-[#FF4F59]" size={20} />
                Team Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                View detailed performance reports and analytics.
              </p>
              <Button size="sm" className="bg-[#FF4F59] hover:bg-[#FF4F59]/90 text-white">
                View Reports
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Team Members Table */}
        <Card className="bg-white/5 border-[#C8C8C8]/20">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white">Team Members</CardTitle>
            <Button 
              size="sm"
              className="bg-[#FF4F59] hover:bg-[#FF4F59]/90 text-white"
            >
              <UserPlus size={16} className="mr-2" />
              Add Member
            </Button>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-[#C8C8C8]">
              <Users size={48} className="mx-auto mb-4 opacity-50" />
              <p>No team members assigned</p>
              <p className="text-sm mt-1">Start building your team by adding sales representatives</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
