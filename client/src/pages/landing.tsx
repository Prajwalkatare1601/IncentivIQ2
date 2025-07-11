import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Rocket, Users, TrendingUp, Settings, Eye, EyeOff } from "lucide-react";

export default function Landing() {
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const roles = [
    { id: "sales-rep", label: "Sales Rep", icon: Users },
    { id: "manager", label: "Manager", icon: Users },
    { id: "director", label: "Director", icon: TrendingUp },
    { id: "admin", label: "Admin", icon: Settings },
  ];

  const handleLogin = () => {
    if (!selectedRole) {
      // Highlight role selection area
      const roleContainer = document.querySelector('.role-grid');
      if (roleContainer) {
        roleContainer.classList.add('ring-2', 'ring-[#FF424D]');
        setTimeout(() => {
          roleContainer.classList.remove('ring-2', 'ring-[#FF424D]');
        }, 2000);
      }
      return;
    }

    setIsLoading(true);
    
    // Store selected role in session storage for after auth
    sessionStorage.setItem('selectedRole', selectedRole);
    
    // Redirect to Replit Auth
    setTimeout(() => {
      window.location.href = "/api/login";
    }, 1000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Galaxy Background */}
      <div className="fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1446776877081-d282a0f896e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2072&h=1080')"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0E0F0C]/80 via-[#0E0F0C]/60 to-[#0E0F0C]/90" />
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          <div className="animate-float absolute top-1/4 left-1/4 w-2 h-2 bg-[#FF4F59]/30 rounded-full" />
          <div 
            className="animate-float absolute top-1/3 right-1/3 w-1 h-1 bg-[#9FE870]/40 rounded-full" 
            style={{ animationDelay: '-2s' }}
          />
          <div 
            className="animate-float absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-[#C8C8C8]/20 rounded-full" 
            style={{ animationDelay: '-4s' }}
          />
          <div 
            className="animate-float absolute top-2/3 right-1/4 w-1 h-1 bg-[#FF4F59]/40 rounded-full" 
            style={{ animationDelay: '-1s' }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md animate-slide-up">
          
          {/* Brand Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FF4F59] to-[#FF4F59]/80 rounded-xl mb-4 animate-glow">
              <Rocket className="text-2xl text-white" size={24} />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">IncentivIQ</h1>
            <p className="text-[#C8C8C8] text-sm">Compensation Management Platform</p>
          </div>

          {/* Login Form */}
          <Card className="glassmorphism border-[#C8C8C8]/20 shadow-2xl">
            <CardContent className="p-8">
              
              {/* Role Selector */}
              <div className="mb-6">
                <Label className="block text-white text-sm font-medium mb-3">Select Your Role</Label>
                <div className="grid grid-cols-2 gap-3 role-grid">
                  {roles.map((role) => {
                    const IconComponent = role.icon;
                    return (
                      <button
                        key={role.id}
                        onClick={() => setSelectedRole(role.id)}
                        className={`group relative p-3 rounded-lg transition-all duration-300 text-center ${
                          selectedRole === role.id
                            ? 'bg-[#FF4F59]/20 border border-[#FF4F59] shadow-lg'
                            : 'bg-white/5 hover:bg-[#FF4F59]/10 border border-[#C8C8C8]/20 hover:border-[#FF4F59]/50'
                        }`}
                      >
                        <div className="flex flex-col items-center space-y-1">
                          <IconComponent 
                            className={`text-lg ${
                              selectedRole === role.id 
                                ? 'text-[#FF4F59]' 
                                : 'text-[#C8C8C8] group-hover:text-[#FF4F59]'
                            }`} 
                            size={18}
                          />
                          <span className={`text-xs font-medium ${
                            selectedRole === role.id 
                              ? 'text-white' 
                              : 'text-[#C8C8C8] group-hover:text-white'
                          }`}>
                            {role.label}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Authentication Notice */}
              <div className="space-y-6">
                <div className="text-center p-4 bg-white/5 rounded-lg border border-[#C8C8C8]/20">
                  <p className="text-white text-sm mb-2">Secure Enterprise Authentication</p>
                  <p className="text-[#C8C8C8] text-xs">
                    Click below to authenticate with your enterprise credentials
                  </p>
                </div>

                {/* Login Button */}
                <Button 
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-[#FF4F59] to-[#FF4F59]/90 hover:from-[#FF4F59]/90 hover:to-[#FF4F59] text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-[#FF4F59]/25 focus:outline-none focus:ring-2 focus:ring-[#FF4F59]/50 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <LoadingSpinner size="sm" className="mr-2" />
                      Authenticating...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Rocket className="mr-2" size={16} />
                      Sign In to Dashboard
                    </div>
                  )}
                </Button>

                {/* Security Notice */}
                <div className="pt-6 border-t border-[#C8C8C8]/20">
                  <div className="flex items-center justify-center text-xs text-[#C8C8C8]">
                    <div className="w-2 h-2 bg-[#9FE870] rounded-full mr-2" />
                    <span>Secure enterprise-grade authentication</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-6">
            <p className="text-xs text-[#C8C8C8]">
              Need help? <a href="#" className="text-[#FF4F59] hover:text-[#FF4F59]/80 transition-colors">Contact Support</a>
            </p>
            <p className="text-xs text-[#C8C8C8]/60 mt-2">Version 2.1.0 • © 2024 IncentivIQ</p>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-[#0E0F0C]/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="glassmorphism rounded-2xl p-8 flex flex-col items-center">
            <LoadingSpinner className="mb-4" />
            <p className="text-white font-medium">Authenticating...</p>
            <p className="text-[#C8C8C8] text-sm mt-1">Verifying your credentials</p>
          </div>
        </div>
      )}
    </div>
  );
}
