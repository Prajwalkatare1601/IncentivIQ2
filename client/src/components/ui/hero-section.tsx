import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  TrendingUp, 
  Target, 
  BarChart3, 
  PlayCircle,
  ArrowRight,
  Zap,
  DollarSign,
  Users,
  Activity
} from "lucide-react";

// Animated SVG component for incentive compensation visualization
function IncentiveVisualization() {
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-[#0E0F0C] via-[#1a1a1a] to-[#0E0F0C] rounded-2xl border border-[#C8C8C8]/20 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" className="text-[#C8C8C8]/30">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Central Hub */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className={`w-20 h-20 bg-gradient-to-br from-[#FF4F59] to-[#9FE870] rounded-full flex items-center justify-center transition-all duration-1000 ${
          animationPhase === 0 ? 'scale-110 shadow-lg shadow-[#FF4F59]/50' : 'scale-100'
        }`}>
          <DollarSign className="text-white" size={32} />
        </div>
      </div>

      {/* Orbiting Elements */}
      <div className="absolute inset-0">
        {/* Sales Performance Orbit */}
        <div className={`absolute top-1/2 left-1/2 w-48 h-48 border border-[#9FE870]/30 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-2000 ${
          animationPhase === 1 ? 'border-[#9FE870]/60 shadow-lg shadow-[#9FE870]/20' : ''
        }`}>
          <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 transition-all duration-2000 ${
            animationPhase === 1 ? 'scale-110' : 'scale-100'
          }`}>
            <div className="w-8 h-8 bg-[#9FE870]/80 rounded-full flex items-center justify-center">
              <TrendingUp size={16} className="text-white" />
            </div>
          </div>
          <div className={`absolute top-1/2 -right-4 transform -translate-y-1/2 transition-all duration-2000 ${
            animationPhase === 1 ? 'scale-110' : 'scale-100'
          }`}>
            <div className="w-8 h-8 bg-[#9FE870]/80 rounded-full flex items-center justify-center">
              <Target size={16} className="text-white" />
            </div>
          </div>
        </div>

        {/* Analytics Orbit */}
        <div className={`absolute top-1/2 left-1/2 w-64 h-64 border border-[#FFEB69]/30 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-2000 ${
          animationPhase === 2 ? 'border-[#FFEB69]/60 shadow-lg shadow-[#FFEB69]/20' : ''
        }`}>
          <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 transition-all duration-2000 ${
            animationPhase === 2 ? 'scale-110' : 'scale-100'
          }`}>
            <div className="w-8 h-8 bg-[#FFEB69]/80 rounded-full flex items-center justify-center">
              <BarChart3 size={16} className="text-[#0E0F0C]" />
            </div>
          </div>
          <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 transition-all duration-2000 ${
            animationPhase === 2 ? 'scale-110' : 'scale-100'
          }`}>
            <div className="w-8 h-8 bg-[#FFEB69]/80 rounded-full flex items-center justify-center">
              <Activity size={16} className="text-[#0E0F0C]" />
            </div>
          </div>
        </div>

        {/* Simulation Orbit */}
        <div className={`absolute top-1/2 left-1/2 w-80 h-80 border border-[#FF4F59]/30 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-2000 ${
          animationPhase === 3 ? 'border-[#FF4F59]/60 shadow-lg shadow-[#FF4F59]/20' : ''
        }`}>
          <div className={`absolute top-1/2 -left-4 transform -translate-y-1/2 transition-all duration-2000 ${
            animationPhase === 3 ? 'scale-110' : 'scale-100'
          }`}>
            <div className="w-8 h-8 bg-[#FF4F59]/80 rounded-full flex items-center justify-center">
              <PlayCircle size={16} className="text-white" />
            </div>
          </div>
          <div className={`absolute top-1/2 -right-4 transform -translate-y-1/2 transition-all duration-2000 ${
            animationPhase === 3 ? 'scale-110' : 'scale-100'
          }`}>
            <div className="w-8 h-8 bg-[#FF4F59]/80 rounded-full flex items-center justify-center">
              <Users size={16} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Data Points */}
      <div className="absolute top-8 right-8">
        <div className={`bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-[#C8C8C8]/20 transition-all duration-1000 ${
          animationPhase === 0 ? 'transform scale-105 shadow-lg' : ''
        }`}>
          <div className="text-[#9FE870] text-lg font-bold">$2.5M</div>
          <div className="text-[#C8C8C8] text-xs">Total Incentives</div>
        </div>
      </div>

      <div className="absolute bottom-8 left-8">
        <div className={`bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-[#C8C8C8]/20 transition-all duration-1000 ${
          animationPhase === 1 ? 'transform scale-105 shadow-lg' : ''
        }`}>
          <div className="text-[#FFEB69] text-lg font-bold">127%</div>
          <div className="text-[#C8C8C8] text-xs">Quota Achievement</div>
        </div>
      </div>

      <div className="absolute top-1/3 left-8">
        <div className={`bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-[#C8C8C8]/20 transition-all duration-1000 ${
          animationPhase === 2 ? 'transform scale-105 shadow-lg' : ''
        }`}>
          <div className="text-[#FF4F59] text-lg font-bold">98.7%</div>
          <div className="text-[#C8C8C8] text-xs">Accuracy</div>
        </div>
      </div>

      {/* Animated Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className={`absolute w-1 h-1 bg-[#9FE870] rounded-full opacity-60 transition-all duration-4000 ${
            animationPhase === i % 4 ? 'animate-pulse' : ''
          }`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 200}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-[#0E0F0C] overflow-hidden">
      {/* Background Galaxy Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0E0F0C] via-[#1a1a1a] to-[#0E0F0C]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FF4F59]/10 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#9FE870]/10 via-transparent to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center bg-white/5 rounded-full px-4 py-2 border border-[#C8C8C8]/20">
                <Zap className="text-[#FF4F59] mr-2" size={16} />
                <span className="text-[#C8C8C8] text-sm">Powered by AI & Real-time Analytics</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
                <span className="bg-gradient-to-r from-white via-[#C8C8C8] to-white bg-clip-text text-transparent">
                  Incentive
                </span>
                <br />
                <span className="bg-gradient-to-r from-[#FF4F59] via-[#FFEB69] to-[#9FE870] bg-clip-text text-transparent">
                  Intelligence
                </span>
              </h1>
              
              <p className="text-[#C8C8C8] text-lg md:text-xl max-w-2xl leading-relaxed">
                Transform your pharmaceutical sales compensation with AI-powered analytics, 
                real-time simulations, and intelligent optimization. Maximize performance 
                while ensuring compliance and transparency.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/plan-automation">
                <Button size="lg" className="bg-gradient-to-r from-[#FF4F59] to-[#FF4F59]/90 hover:from-[#FF4F59]/90 hover:to-[#FF4F59] text-white border-0">
                  Get Started
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
              
              <Link href="/simulation-engine">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-[#C8C8C8]/30 text-white hover:bg-white/10 hover:border-[#9FE870]/50"
                >
                  <PlayCircle className="mr-2" size={18} />
                  Try Simulation
                </Button>
              </Link>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#9FE870]/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-[#9FE870]" size={16} />
                </div>
                <span className="text-[#C8C8C8] text-sm">Real-time Analytics</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#FFEB69]/20 rounded-lg flex items-center justify-center">
                  <Target className="text-[#FFEB69]" size={16} />
                </div>
                <span className="text-[#C8C8C8] text-sm">Quota Optimization</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#FF4F59]/20 rounded-lg flex items-center justify-center">
                  <PlayCircle className="text-[#FF4F59]" size={16} />
                </div>
                <span className="text-[#C8C8C8] text-sm">What-if Modeling</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#9FE870]/20 rounded-lg flex items-center justify-center">
                  <BarChart3 className="text-[#9FE870]" size={16} />
                </div>
                <span className="text-[#C8C8C8] text-sm">Global Territories</span>
              </div>
            </div>
          </div>

          {/* Animated Visualization */}
          <div className="relative">
            <IncentiveVisualization />
            
            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-[#C8C8C8]/20">
              <div className="text-center">
                <div className="text-[#9FE870] text-2xl font-bold">6</div>
                <div className="text-[#C8C8C8] text-xs">Advanced Features</div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-[#C8C8C8]/20">
              <div className="text-center">
                <div className="text-[#FF4F59] text-2xl font-bold">24/7</div>
                <div className="text-[#C8C8C8] text-xs">Real-time Sync</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}