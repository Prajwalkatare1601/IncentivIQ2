import { Zap } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

export function Logo({ size = "md", showText = true, className = "" }: LogoProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8", 
    lg: "w-12 h-12"
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl"
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div className={`${sizeClasses[size]} bg-gradient-to-br from-[#FF4F59] via-[#FF4F59] to-[#9FE870] rounded-lg flex items-center justify-center mr-3 relative overflow-hidden`}>
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF4F59]/80 via-[#FFEB69]/60 to-[#9FE870]/80 animate-pulse"></div>
        <Zap className="text-white relative z-10" size={size === "sm" ? 14 : size === "md" ? 18 : 24} />
      </div>
      {showText && (
        <div className="flex items-center">
          <span className={`font-bold text-white ${textSizeClasses[size]} bg-gradient-to-r from-white to-[#C8C8C8] bg-clip-text text-transparent`}>
            IncentivIQ
          </span>
          <span className={`ml-2 text-[#FF4F59] ${size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base"} font-medium`}>
            Pro
          </span>
        </div>
      )}
    </div>
  );
}