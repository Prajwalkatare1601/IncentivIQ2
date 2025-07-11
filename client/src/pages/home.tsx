import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { 
  Users, 
  TrendingUp, 
  Settings, 
  LogOut, 
  BarChart3, 
  DollarSign,
  Target,
  Award
} from "lucide-react";

export default function Home() {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && user) {
      // Get the role selected during login or default to user's role
      const selectedRole = sessionStorage.getItem('selectedRole') || user.role;
      sessionStorage.removeItem('selectedRole'); // Clean up
      
      // Redirect to role-specific dashboard
      setLocation(`/dashboard/${selectedRole}`);
    }
  }, [user, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0E0F0C] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <LoadingSpinner />
          <p className="text-white mt-4">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const getRoleInfo = (role: string) => {
    switch (role) {
      case 'sales-rep':
        return { icon: Users, label: 'Sales Representative', color: '#9FE870' };
      case 'manager':
        return { icon: Users, label: 'Manager', color: '#FFEB69' };
      case 'director':
        return { icon: TrendingUp, label: 'Director', color: '#FF4F59' };
      case 'admin':
        return { icon: Settings, label: 'Administrator', color: '#FF4F59' };
      default:
        return { icon: Users, label: 'User', color: '#C8C8C8' };
    }
  };

  const roleInfo = user ? getRoleInfo(user.role) : null;
  const IconComponent = roleInfo?.icon || Users;

  return (
    <div className="min-h-screen bg-[#0E0F0C]">
      {/* Header */}
      <header className="border-b border-[#C8C8C8]/20 bg-[#0E0F0C]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-[#FF4F59] to-[#FF4F59]/80 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">IQ</span>
              </div>
              <h1 className="text-xl font-bold text-white">IncentivIQ</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {user && (
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <IconComponent size={16} style={{ color: roleInfo?.color }} />
                    <span className="text-[#C8C8C8] text-sm">{roleInfo?.label}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-white text-sm font-medium">
                      {user.firstName || user.email}
                    </p>
                    <p className="text-[#C8C8C8] text-xs">{user.email}</p>
                  </div>
                  {user.profileImageUrl && (
                    <img 
                      src={user.profileImageUrl} 
                      alt="Profile" 
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  )}
                </div>
              )}
              
              <Button
                onClick={() => window.location.href = '/api/logout'}
                variant="outline"
                size="sm"
                className="border-[#C8C8C8]/20 text-[#C8C8C8] hover:text-white hover:border-[#FF4F59]"
              >
                <LogOut size={16} className="mr-2" />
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
            Welcome back, {user?.firstName || 'User'}!
          </h2>
          <p className="text-[#C8C8C8]">
            Manage your compensation plans and track performance metrics.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mr-4">
                  <DollarSign className="text-[#9FE870]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Total Earnings</p>
                  <p className="text-white text-2xl font-bold">$0</p>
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
                  <p className="text-[#C8C8C8] text-sm">Target Progress</p>
                  <p className="text-white text-2xl font-bold">0%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mr-4">
                  <BarChart3 className="text-[#FF4F59]" size={24} />
                </div>
                <div>
                  <p className="text-[#C8C8C8] text-sm">Active Plans</p>
                  <p className="text-white text-2xl font-bold">0</p>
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
                  <p className="text-[#C8C8C8] text-sm">Achievements</p>
                  <p className="text-white text-2xl font-bold">0</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Role-specific Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {user?.role === 'sales-rep' && (
            <Link href="/dashboard/sales-rep">
              <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Users className="mr-2 text-[#9FE870]" size={20} />
                    Sales Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#C8C8C8] text-sm">
                    View your sales performance, commissions, and targets.
                  </p>
                </CardContent>
              </Card>
            </Link>
          )}

          {(user?.role === 'manager' || user?.role === 'director' || user?.role === 'admin') && (
            <Link href="/dashboard/manager">
              <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Users className="mr-2 text-[#FFEB69]" size={20} />
                    Team Management
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#C8C8C8] text-sm">
                    Manage team compensation plans and performance metrics.
                  </p>
                </CardContent>
              </Card>
            </Link>
          )}

          {(user?.role === 'director' || user?.role === 'admin') && (
            <Link href="/dashboard/director">
              <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <TrendingUp className="mr-2 text-[#FF4F59]" size={20} />
                    Strategic Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#C8C8C8] text-sm">
                    High-level analytics and strategic compensation insights.
                  </p>
                </CardContent>
              </Card>
            </Link>
          )}

          {user?.role === 'admin' && (
            <Link href="/dashboard/admin">
              <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Settings className="mr-2 text-[#FF4F59]" size={20} />
                    System Administration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#C8C8C8] text-sm">
                    Configure system settings, manage users, and plan structures.
                  </p>
                </CardContent>
              </Card>
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
