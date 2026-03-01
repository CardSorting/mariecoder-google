import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { 
  Layout as LayoutIcon, 
  Database as DbIcon, 
  Plus, 
  Home, 
  Wand2, 
  Settings, 
  HelpCircle, 
  Menu, 
  X,
  ChevronRight,
  User,
  Bell
} from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Wand2, label: 'App Builder', path: '/builder' },
  ];

  const secondaryNavItems = [
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: HelpCircle, label: 'Documentation', path: '/docs' },
  ];

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-[#1A1A1A] selection:text-white">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-[#E5E7EB] flex flex-col transition-all duration-300 ease-in-out z-50`}
      >
        {/* Brand */}
        <div className="h-16 flex items-center px-6 border-b border-[#E5E7EB]">
          <Link to="/" className="flex items-center gap-3 overflow-hidden">
            <div className="min-w-[40px] h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center text-white shadow-lg shadow-black/10">
              <LayoutIcon size={22} />
            </div>
            {isSidebarOpen && (
              <div className="whitespace-nowrap">
                <h1 className="font-bold text-lg tracking-tight">MarieCoder</h1>
                <p className="text-[10px] font-mono opacity-40 uppercase tracking-widest leading-none">Hero of Ascension</p>
              </div>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 py-6 px-4 space-y-8 overflow-y-auto custom-scrollbar">
          {/* Main Nav */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                    isActive 
                      ? 'bg-[#1A1A1A] text-white shadow-md' 
                      : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#1A1A1A]'
                  }`}
                >
                  <item.icon size={20} className={isActive ? 'text-white' : 'group-hover:scale-110 transition-transform'} />
                  {isSidebarOpen && <span className="font-medium text-sm">{item.label}</span>}
                  {isActive && isSidebarOpen && <ChevronRight size={14} className="ml-auto opacity-50" />}
                </Link>
              );
            })}
          </nav>

          {/* Secondary Nav */}
          <div className="space-y-4">
            {isSidebarOpen && <p className="px-3 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">Support</p>}
            <nav className="space-y-1">
              {secondaryNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#1A1A1A] transition-all group"
                >
                  <item.icon size={20} className="group-hover:scale-110 transition-transform" />
                  {isSidebarOpen && <span className="font-medium text-sm">{item.label}</span>}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* User / Bottom Section */}
        <div className="p-4 border-t border-[#E5E7EB]">
          <div className={`flex items-center gap-3 p-2 rounded-xl hover:bg-[#F3F4F6] transition-colors cursor-pointer ${!isSidebarOpen && 'justify-center'}`}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-inner">
              WC
            </div>
            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">Will Cruz</p>
                <p className="text-xs text-[#6B7280] truncate">Pro Plan</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-8 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-[#F3F4F6] rounded-lg transition-colors text-[#6B7280]"
            >
              <Menu size={20} />
            </button>
            <div className="h-6 w-[1px] bg-[#E5E7EB]" />
            <div className="flex items-center gap-2 text-sm font-medium text-[#6B7280]">
              <span className="hover:text-[#1A1A1A] cursor-pointer">Workspace</span>
              <ChevronRight size={14} className="opacity-40" />
              <span className="text-[#1A1A1A] font-bold">
                {location.pathname === '/dashboard' ? 'Dashboard' : 
                 location.pathname === '/builder' ? 'App Builder' : 
                 location.pathname.startsWith('/project') ? 'Project View' : 'Page'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#F3F4F6] rounded-full text-[10px] font-mono text-[#6B7280] border border-[#E5E7EB]">
              <DbIcon size={12} />
              <span>SQLITE_SYNCED</span>
            </div>
            <button className="p-2 text-[#6B7280] hover:bg-[#F3F4F6] rounded-lg relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 w-[1px] bg-[#E5E7EB]" />
            <Link 
              to="/builder"
              className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-white rounded-xl hover:shadow-lg hover:shadow-black/10 transition-all text-sm font-bold"
            >
              <Plus size={18} />
              New Project
            </Link>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-[#F8F9FA]">
          <Outlet />
        </main>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E5E7EB;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #D1D5DB;
        }
      `}</style>
    </div>
  );
}
