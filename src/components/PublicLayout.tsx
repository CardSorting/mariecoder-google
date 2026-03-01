import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { 
  Layout as LayoutIcon, 
  ArrowRight, 
  Twitter, 
  Github 
} from 'lucide-react';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] font-sans selection:bg-[#1A1A1A] selection:text-white overflow-x-hidden flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md z-50 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center text-white shadow-lg shadow-black/10 group-hover:scale-110 transition-transform">
              <LayoutIcon size={22} />
            </div>
            <span className="font-bold text-xl tracking-tight">MarieCoder</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-bold">
            <NavLink 
              to="/features" 
              className={({ isActive }) => 
                `transition-colors ${isActive ? 'text-[#1A1A1A]' : 'text-[#6B7280] hover:text-[#1A1A1A]'}`
              }
            >
              Features
            </NavLink>
            <NavLink 
              to="/templates" 
              className={({ isActive }) => 
                `transition-colors ${isActive ? 'text-[#1A1A1A]' : 'text-[#6B7280] hover:text-[#1A1A1A]'}`
              }
            >
              Templates
            </NavLink>
            <NavLink 
              to="/docs" 
              className={({ isActive }) => 
                `transition-colors ${isActive ? 'text-[#1A1A1A]' : 'text-[#6B7280] hover:text-[#1A1A1A]'}`
              }
            >
              Docs
            </NavLink>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-sm font-bold hover:text-[#1A1A1A] transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link 
              to="/builder" 
              className="bg-[#1A1A1A] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-xl hover:shadow-black/10 transition-all flex items-center gap-2"
            >
              Get Started
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-20 px-6 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="max-w-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center text-white">
                  <LayoutIcon size={22} />
                </div>
                <span className="font-bold text-xl tracking-tight">MarieCoder</span>
              </div>
              <p className="text-[#6B7280] text-sm leading-relaxed font-medium">
                Empowering creators to build the web of tomorrow, one prompt at a time. Built on the frontier of AI-assisted development.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div>
                <h4 className="font-bold mb-6">Product</h4>
                <ul className="space-y-4 text-sm text-[#6B7280] font-medium">
                  <li><Link to="/features" className="hover:text-[#1A1A1A]">Features</Link></li>
                  <li><Link to="/builder" className="hover:text-[#1A1A1A]">Builder</Link></li>
                  <li><Link to="/templates" className="hover:text-[#1A1A1A]">Templates</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6">Company</h4>
                <ul className="space-y-4 text-sm text-[#6B7280] font-medium">
                  <li><Link to="/about" className="hover:text-[#1A1A1A]">About</Link></li>
                  <li><Link to="/blog" className="hover:text-[#1A1A1A]">Blog</Link></li>
                  <li><Link to="/careers" className="hover:text-[#1A1A1A]">Careers</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6">Social</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-[#F3F4F6] rounded-full flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white transition-all">
                    <Twitter size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-[#F3F4F6] rounded-full flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white transition-all">
                    <Github size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-[#E5E7EB] flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-[#9CA3AF] font-bold">© 2026 MarieCoder. All rights reserved.</p>
            <div className="flex gap-8 text-xs text-[#9CA3AF] font-bold">
              <a href="#" className="hover:text-[#1A1A1A]">Privacy Policy</a>
              <a href="#" className="hover:text-[#1A1A1A]">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
