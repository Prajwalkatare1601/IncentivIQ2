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
  Award,
  Bot,
  Zap,
  PlayCircle,
  Shield,
  MapPin,
  ArrowRight
} from "lucide-react";

export default function Home() {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  // Comment out auto-redirect to show main feature dashboard
  // useEffect(() => {
  //   if (!isLoading && user) {
  //     const selectedRole = sessionStorage.getItem('selectedRole') || user.role;
  //     sessionStorage.removeItem('selectedRole');
  //     setLocation(`/dashboard/${selectedRole}`);
  //   }
  // }, [user, isLoading, setLocation]);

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

        {/* Advanced Features Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-4">Advanced Features</h3>
          <p className="text-[#C8C8C8] mb-6">
            Experience the power of AI-driven compensation management with these cutting-edge features.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Plan Automation */}
            <Link href="/plan-automation">
              <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#9FE870]/50 transition-all duration-300 cursor-pointer group">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mr-3">
                        <Bot className="text-[#9FE870]" size={20} />
                      </div>
                      Plan Automation
                    </div>
                    <ArrowRight className="text-[#C8C8C8] group-hover:text-[#9FE870] transition-colors" size={16} />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#C8C8C8] text-sm leading-relaxed">
                    AI-powered plan generation with intelligent recommendations based on industry best practices and your historical data.
                  </p>
                </CardContent>
              </Card>
            </Link>

            {/* Quota Optimization */}
            <Link href="/quota-optimization">
              <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FFEB69]/50 transition-all duration-300 cursor-pointer group">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#FFEB69]/20 rounded-lg flex items-center justify-center mr-3">
                        <Zap className="text-[#FFEB69]" size={20} />
                      </div>
                      Quota Optimization
                    </div>
                    <ArrowRight className="text-[#C8C8C8] group-hover:text-[#FFEB69] transition-colors" size={16} />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#C8C8C8] text-sm leading-relaxed">
                    Advanced algorithms to create fair, achievable quotas that maximize team performance and satisfaction.
                  </p>
                </CardContent>
              </Card>
            </Link>

            {/* Simulation Engine */}
            <Link href="/simulation-engine">
              <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-all duration-300 cursor-pointer group">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mr-3">
                        <PlayCircle className="text-[#FF4F59]" size={20} />
                      </div>
                      Simulation Engine
                    </div>
                    <ArrowRight className="text-[#C8C8C8] group-hover:text-[#FF4F59] transition-colors" size={16} />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#C8C8C8] text-sm leading-relaxed">
                    Real-time "what-if" payout modeling with interactive charts and global territory analysis.
                  </p>
                </CardContent>
              </Card>
            </Link>

            {/* Sales Journey */}
            <Link href="/sales-journey">
              <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#9FE870]/50 transition-all duration-300 cursor-pointer group">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mr-3">
                        <MapPin className="text-[#9FE870]" size={20} />
                      </div>
                      Sales Journey
                    </div>
                    <ArrowRight className="text-[#C8C8C8] group-hover:text-[#9FE870] transition-colors" size={16} />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#C8C8C8] text-sm leading-relaxed">
                    Interactive pharma sales journey with animated incentive visualizations and milestone tracking.
                  </p>
                </CardContent>
              </Card>
            </Link>

            {/* Governance & Compliance */}
            <Link href="/governance">
              <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#FF4F59]/50 transition-all duration-300 cursor-pointer group">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center mr-3">
                        <Shield className="text-[#FF4F59]" size={20} />
                      </div>
                      Governance
                    </div>
                    <ArrowRight className="text-[#C8C8C8] group-hover:text-[#FF4F59] transition-colors" size={16} />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#C8C8C8] text-sm leading-relaxed">
                    Complete audit trails, compliance monitoring, and governance controls for enterprise-grade security.
                  </p>
                </CardContent>
              </Card>
            </Link>

            {/* Quick Access to Role Dashboard */}
            <Link href={`/dashboard/${user?.role || 'sales-rep'}`}>
              <Card className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#9FE870]/50 transition-all duration-300 cursor-pointer group">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#9FE870]/20 rounded-lg flex items-center justify-center mr-3">
                        {user?.role === 'admin' ? <Settings className="text-[#9FE870]" size={20} /> :
                         user?.role === 'director' ? <TrendingUp className="text-[#9FE870]" size={20} /> :
                         <Users className="text-[#9FE870]" size={20} />}
                      </div>
                      My Dashboard
                    </div>
                    <ArrowRight className="text-[#C8C8C8] group-hover:text-[#9FE870] transition-colors" size={16} />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#C8C8C8] text-sm leading-relaxed">
                    Access your personalized {getRoleInfo(user?.role || 'sales-rep').label} dashboard with tailored insights.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
