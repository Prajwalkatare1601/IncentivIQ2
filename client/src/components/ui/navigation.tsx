import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { 
  Home, 
  BarChart3, 
  Target, 
  PlayCircle, 
  MapPin, 
  Shield,
  Settings,
  ChevronDown,
  User,
  LogOut
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";

const navigationItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/plan-automation", label: "Plan Automation", icon: Settings },
  { href: "/quota-optimization", label: "Quota Optimization", icon: Target },
  { href: "/simulation-engine", label: "Simulation Engine", icon: PlayCircle },
  { href: "/sales-journey", label: "Sales Journey", icon: MapPin },
  { href: "/governance", label: "Governance", icon: Shield },
];

export function Navigation() {
  const [location] = useLocation();
  const { user } = useAuth();

  return (
    <nav className="border-b border-[#C8C8C8]/20 bg-[#0E0F0C]/95 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <Logo size="md" className="cursor-pointer hover:opacity-80 transition-opacity" />
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              
              return (
                <Link key={item.href} href={item.href}>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className={`text-[#C8C8C8] hover:text-white hover:bg-white/10 transition-all duration-200 ${
                      isActive ? "text-white bg-white/10 border border-[#FF4F59]/30" : ""
                    }`}
                  >
                    <Icon size={16} className="mr-2" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* User Menu */}
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-[#C8C8C8] hover:text-white">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#FF4F59] to-[#9FE870] rounded-full flex items-center justify-center mr-2">
                      <User size={16} className="text-white" />
                    </div>
                    <span className="hidden sm:block mr-1">
                      {user.firstName || user.email?.split('@')[0] || 'User'}
                    </span>
                    <ChevronDown size={14} />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-[#0E0F0C] border-[#C8C8C8]/20">
                <DropdownMenuItem className="text-[#C8C8C8] hover:text-white hover:bg-white/10">
                  <User size={16} className="mr-2" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="text-[#C8C8C8] hover:text-white hover:bg-white/10">
                  <Settings size={16} className="mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-[#C8C8C8]/20" />
                <DropdownMenuItem 
                  className="text-[#FF4F59] hover:text-[#FF4F59] hover:bg-[#FF4F59]/10"
                  onClick={() => window.location.href = '/api/logout'}
                >
                  <LogOut size={16} className="mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </nav>
  );
}