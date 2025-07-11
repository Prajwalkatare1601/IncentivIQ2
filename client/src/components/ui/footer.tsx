import { Logo } from "@/components/ui/logo";
import { Link } from "wouter";
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail,
  Phone,
  MapPin as MapPinIcon,
  ExternalLink
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0E0F0C]/95 border-t border-[#C8C8C8]/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Logo size="lg" className="mb-4" />
            <p className="text-[#C8C8C8] text-sm leading-relaxed mb-6 max-w-md">
              IncentivIQ is a comprehensive sales compensation management platform designed specifically 
              for the pharmaceutical industry. Leverage AI-powered analytics and real-time modeling 
              to optimize your incentive programs.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://github.com/genpact" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://twitter.com/genpact" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="https://linkedin.com/company/genpact" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Features</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/plan-automation">
                  <span className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors cursor-pointer">
                    Plan Automation
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/quota-optimization">
                  <span className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors cursor-pointer">
                    Quota Optimization
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/simulation-engine">
                  <span className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors cursor-pointer">
                    Simulation Engine
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/sales-journey">
                  <span className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors cursor-pointer">
                    Sales Journey
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/governance">
                  <span className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors cursor-pointer">
                    Governance & Compliance
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-[#C8C8C8]">
                <Mail size={16} className="mr-3 text-[#FF4F59]" />
                <a href="mailto:incentiviq@genpact.com" className="hover:text-[#9FE870] transition-colors">
                  incentiviq@genpact.com
                </a>
              </li>
              <li className="flex items-center text-[#C8C8C8]">
                <Phone size={16} className="mr-3 text-[#FF4F59]" />
                <a href="tel:+1-800-GENPACT" className="hover:text-[#9FE870] transition-colors">
                  +1 (800) GENPACT
                </a>
              </li>
              <li className="flex items-start text-[#C8C8C8]">
                <MapPinIcon size={16} className="mr-3 text-[#FF4F59] mt-1" />
                <span>
                  Genpact Limited<br />
                  Tower B, Global Business Park<br />
                  Gurgaon, India 122002
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#C8C8C8]/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-[#C8C8C8] text-sm mb-4 md:mb-0">
              © {currentYear} Genpact. All rights reserved. IncentivIQ is a trademark of Genpact Limited.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors">
                Cookie Policy
              </a>
              <a 
                href="https://www.genpact.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#C8C8C8] hover:text-[#9FE870] transition-colors flex items-center"
              >
                About Genpact
                <ExternalLink size={12} className="ml-1" />
              </a>
            </div>
          </div>
          
          {/* Genpact Branding */}
          <div className="text-center mt-6 pt-6 border-t border-[#C8C8C8]/10">
            <p className="text-[#C8C8C8] text-xs">
              Powered by Genpact's Digital Transformation Solutions
            </p>
            <p className="text-[#FF4F59] text-xs font-medium mt-1">
              Transforming businesses through intelligent automation and analytics
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}