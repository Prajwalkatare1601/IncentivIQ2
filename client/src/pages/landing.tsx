import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Logo } from "@/components/ui/logo";
import { HeroSection } from "@/components/ui/hero-section";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Rocket, Users, TrendingUp, Settings, ArrowRight, Star, CheckCircle } from "lucide-react";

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
    <div className="min-h-screen bg-[#0E0F0C]">
      {/* Header */}
      <header className="relative z-50 border-b border-[#C8C8C8]/20 bg-[#0E0F0C]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Logo size="md" />
            
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                className="text-[#C8C8C8] hover:text-white"
              >
                Features
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                className="text-[#C8C8C8] hover:text-white"
              >
                About
              </Button>
              <Button 
                onClick={handleLogin}
                disabled={isLoading}
                className="bg-gradient-to-r from-[#FF4F59] to-[#FF4F59]/90 hover:from-[#FF4F59]/90 hover:to-[#FF4F59] text-white"
              >
                {isLoading ? <LoadingSpinner size="sm" /> : "Sign In"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection />
      
      {/* Role Selection Section */}
      <section className="py-16 bg-[#0E0F0C]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Choose Your Role</h2>
            <p className="text-[#C8C8C8] text-lg">
              Select your role to access personalized dashboards and features
            </p>
          </div>
          
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 role-grid rounded-xl transition-all duration-300`}>
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <Card
                  key={role.id}
                  className={`cursor-pointer transition-all duration-300 border-2 ${
                    selectedRole === role.id
                      ? "border-[#FF4F59] bg-[#FF4F59]/10 shadow-lg shadow-[#FF4F59]/20"
                      : "border-[#C8C8C8]/20 bg-white/5 hover:border-[#C8C8C8]/40 hover:bg-white/10"
                  }`}
                  onClick={() => setSelectedRole(role.id)}
                >
                  <CardContent className="flex flex-col items-center p-6">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${
                      selectedRole === role.id 
                        ? "bg-[#FF4F59]/20" 
                        : "bg-[#C8C8C8]/20"
                    }`}>
                      <Icon 
                        size={24} 
                        className={selectedRole === role.id ? "text-[#FF4F59]" : "text-[#C8C8C8]"} 
                      />
                    </div>
                    <span className={`font-medium ${
                      selectedRole === role.id ? "text-white" : "text-[#C8C8C8]"
                    }`}>
                      {role.label}
                    </span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="text-center mt-8">
            <Button 
              onClick={handleLogin}
              disabled={!selectedRole || isLoading}
              size="lg"
              className="bg-gradient-to-r from-[#FF4F59] to-[#FF4F59]/90 hover:from-[#FF4F59]/90 hover:to-[#FF4F59] text-white disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <LoadingSpinner size="sm" className="mr-2" />
                  Signing In...
                </div>
              ) : (
                <div className="flex items-center">
                  Continue with Replit Auth
                  <ArrowRight className="ml-2" size={16} />
                </div>
              )}
            </Button>
            {!selectedRole && (
              <p className="text-[#C8C8C8] text-sm mt-2">Please select a role to continue</p>
            )}
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-16 bg-gradient-to-br from-[#0E0F0C] to-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Powerful Features</h2>
            <p className="text-[#C8C8C8] text-lg max-w-2xl mx-auto">
              Comprehensive tools designed specifically for pharmaceutical sales compensation management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Settings,
                title: "Plan Automation",
                description: "AI-powered compensation plan creation and optimization",
                color: "#9FE870"
              },
              {
                icon: TrendingUp,
                title: "Quota Optimization", 
                description: "Intelligent quota setting based on historical performance",
                color: "#FFEB69"
              },
              {
                icon: Rocket,
                title: "Simulation Engine",
                description: "Real-time 'what-if' modeling with interactive charts",
                color: "#FF4F59"
              }
            ].map((feature, index) => (
              <Card key={index} className="bg-white/5 border-[#C8C8C8]/20 hover:border-[#C8C8C8]/40 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${feature.color}20` }}>
                    <feature.icon size={24} style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                  <p className="text-[#C8C8C8] text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-[#0E0F0C] border-t border-[#C8C8C8]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <p className="text-[#C8C8C8] text-sm mb-4">Trusted by leading pharmaceutical companies</p>
            <div className="flex items-center justify-center space-x-8 opacity-60">
              {/* Company logos placeholder */}
              <div className="w-24 h-8 bg-[#C8C8C8]/20 rounded"></div>
              <div className="w-24 h-8 bg-[#C8C8C8]/20 rounded"></div>
              <div className="w-24 h-8 bg-[#C8C8C8]/20 rounded"></div>
            </div>
          </div>
          
          <div className="bg-white/5 rounded-xl p-8 border border-[#C8C8C8]/20">
            <div className="flex items-center justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-[#FFEB69] fill-current" />
              ))}
            </div>
            <blockquote className="text-white text-lg mb-4">
              "IncentivIQ has transformed our compensation management process. The AI-powered insights and real-time analytics have improved our sales performance by 30%."
            </blockquote>
            <cite className="text-[#C8C8C8] text-sm">— Sarah Johnson, VP Sales, Global Pharma Corp</cite>
          </div>
        </div>
      </section>
    </div>
  );
}
