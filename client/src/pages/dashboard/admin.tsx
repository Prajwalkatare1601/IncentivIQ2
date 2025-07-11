import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { 
  Settings, 
  Users, 
  Shield,
  Database,
  ArrowLeft,
  UserPlus,
  Cog,
  Activity
} from "lucide-react";
import { Link } from "wouter";

export default function AdminDashboard() {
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
    
    if (!isLoading && user && user.role !== 'admin') {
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
              <h1 className="text-xl font-bold text-white">System Administration</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white text-sm font-medium">
                  {user.firstName || user.email}
                </p>
                <p className="text-[#FF4F59] text-xs">Administrator</p>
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
            System Administration
          </h2>
          <p className="text-[#C8C8C8]">
            Manage system settings, users, and compensation plan configurations.
          </p>
        </div>

        {/* System Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mr-4">
                  <Users className="text-[#9FE870]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Total Users</p>
                  <p className="text-white text-2xl font-bold">0</p>
                  <p className="text-[#C8C8C8] text-xs">Registered</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#FFEB69]/20 rounded-lg flex items-center justify-center mr-4">
                  <Activity className="text-[#FFEB69]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Active Sessions</p>
                  <p className="text-white text-2xl font-bold">0</p>
                  <p className="text-[#C8C8C8] text-xs">Current</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mr-4">
                  <Database className="text-[#FF4F59]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Database Health</p>
                  <p className="text-white text-2xl font-bold">100%</p>
                  <p className="text-[#9FE870] text-xs">Operational</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mr-4">
                  <Shield className="text-[#FF4F59]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Security Status</p>
                  <p className="text-white text-2xl font-bold">Secure</p>
                  <p className="text-[#9FE870] text-xs">All systems</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Admin Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <UserPlus className="mr-2 text-[#9FE870]" size={20} />
                User Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                Create, edit, and manage user accounts and permissions.
              </p>
              <Button size="sm" className="bg-[#9FE870] hover:bg-[#9FE870]/90 text-black">
                Manage Users
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Cog className="mr-2 text-[#FFEB69]" size={20} />
                System Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                Configure global system settings and preferences.
              </p>
              <Button size="sm" className="bg-[#FFEB69] hover:bg-[#FFEB69]/90 text-black">
                Open Settings
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Database className="mr-2 text-[#FF4F59]" size={20} />
                Database Admin
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                Monitor database performance and run maintenance tasks.
              </p>
              <Button size="sm" className="bg-[#FF4F59] hover:bg-[#FF4F59]/90 text-white">
                Database Tools
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="mr-2 text-[#FF4F59]" size={20} />
                Security Center
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                Manage security policies and access controls.
              </p>
              <Button size="sm" className="bg-[#FF4F59] hover:bg-[#FF4F59]/90 text-white">
                Security Settings
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Activity className="mr-2 text-[#FFEB69]" size={20} />
                System Logs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                View system activity logs and audit trails.
              </p>
              <Button size="sm" className="bg-[#FFEB69] hover:bg-[#FFEB69]/90 text-black">
                View Logs
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Settings className="mr-2 text-[#C8C8C8]" size={20} />
                Plan Templates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#C8C8C8] text-sm mb-4">
                Create and manage compensation plan templates.
              </p>
              <Button size="sm" className="bg-[#C8C8C8] hover:bg-[#C8C8C8]/90 text-black">
                Manage Templates
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="bg-white/5 border-[#C8C8C8]/20">
          <CardHeader>
            <CardTitle className="text-white">Recent System Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-[#C8C8C8]">
              <Activity size={48} className="mx-auto mb-4 opacity-50" />
              <p>No recent system activity</p>
              <p className="text-sm mt-1">System events and admin actions will appear here</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
