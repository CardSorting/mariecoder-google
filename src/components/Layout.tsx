import React, { useState, useEffect } from 'react';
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
  ChevronLeft,
  User,
  Bell,
  LogOut,
  Search,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder="Search projects..."]') as HTMLInputElement;
        if (searchInput) searchInput.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Wand2, label: 'App Builder', path: '/builder' },
  ];

  const secondaryNavItems = [
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: HelpCircle, label: 'Documentation', path: '/docs' },
  ];

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-[#1A1A1A] selection:text-white overflow-hidden">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ 
          width: isSidebarOpen ? 260 : 80,
          x: isMobileMenuOpen ? 0 : (window.innerWidth < 1024 ? -260 : 0)
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`bg-white border-r border-[#E5E7EB] flex flex-col fixed lg:relative h-full z-[70] shadow-[4px_0_24px_rgba(0,0,0,0.02)] ${!isMobileMenuOpen && 'hidden lg:flex'}`}
      >
        {/* Toggle Button - Desktop Only */}
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white border border-[#E5E7EB] rounded-full hidden lg:flex items-center justify-center shadow-sm hover:shadow-md transition-all z-50 text-[#6B7280] hover:text-[#1A1A1A]"
        >
          {isSidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </button>

        {/* Mobile Close Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute right-4 top-6 lg:hidden p-2 text-[#6B7280] hover:text-[#1A1A1A]"
        >
          <X size={20} />
        </button>

        {/* Brand */}
        <div className="h-20 flex items-center px-5 border-b border-[#E5E7EB]/50">
          <Link to="/" className="flex items-center gap-3 overflow-hidden">
            <div className="min-w-[40px] h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center text-white shadow-lg shadow-black/10 transition-transform hover:scale-105 active:scale-95">
              <LayoutIcon size={22} />
            </div>
            <AnimatePresence mode="wait">
              {isSidebarOpen && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="whitespace-nowrap"
                >
                  <h1 className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#1A1A1A] to-[#4B5563]">MarieCoder</h1>
                  <p className="text-[9px] font-bold opacity-40 uppercase tracking-[0.2em] leading-none">Hero of Ascension</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 py-8 px-3 space-y-10 overflow-y-auto custom-scrollbar overflow-x-hidden">
          {/* Main Nav */}
          <div className="space-y-2">
            {isSidebarOpen && (
              <p className="px-4 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-4">Core Systems</p>
            )}
            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all group relative ${
                      isActive 
                        ? 'bg-[#1A1A1A] text-white shadow-lg shadow-black/10' 
                        : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#1A1A1A]'
                    }`}
                  >
                    <item.icon size={20} className={`${isActive ? 'text-white' : 'group-hover:scale-110 transition-transform'} flex-shrink-0`} />
                    <AnimatePresence mode="wait">
                      {isSidebarOpen && (
                        <motion.span 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="font-bold text-sm whitespace-nowrap"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {isActive && isSidebarOpen && (
                      <motion.div 
                        layoutId="active-indicator"
                        className="ml-auto"
                      >
                        <ChevronRight size={14} className="opacity-50" />
                      </motion.div>
                    )}
                    
                    {/* Tooltip for collapsed state */}
                    {!isSidebarOpen && (
                      <div className="absolute left-full ml-4 px-3 py-1.5 bg-[#1A1A1A] text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[100] shadow-xl">
                        {item.label}
                      </div>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Secondary Nav */}
          <div className="space-y-2">
            {isSidebarOpen && (
              <p className="px-4 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-4">Support & Config</p>
            )}
            <nav className="space-y-1.5">
              {secondaryNavItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all group relative ${
                      isActive 
                        ? 'bg-[#1A1A1A] text-white shadow-lg shadow-black/10' 
                        : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#1A1A1A]'
                    }`}
                  >
                    <item.icon size={20} className={`${isActive ? 'text-white' : 'group-hover:scale-110 transition-transform'} flex-shrink-0`} />
                    <AnimatePresence mode="wait">
                      {isSidebarOpen && (
                        <motion.span 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="font-bold text-sm whitespace-nowrap"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    
                    {/* Tooltip for collapsed state */}
                    {!isSidebarOpen && (
                      <div className="absolute left-full ml-4 px-3 py-1.5 bg-[#1A1A1A] text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[100] shadow-xl">
                        {item.label}
                      </div>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* User / Bottom Section */}
        <div className="p-4 border-t border-[#E5E7EB]/50 bg-[#F9FAFB]/50">
          <div className={`flex items-center gap-3 p-2.5 rounded-2xl hover:bg-white hover:shadow-sm transition-all cursor-pointer group relative ${!isSidebarOpen && 'justify-center'}`}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A1A1A] to-[#4B5563] flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:scale-105 transition-transform">
              WC
            </div>
            <AnimatePresence mode="wait">
              {isSidebarOpen && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex-1 min-w-0"
                >
                  <p className="text-sm font-bold truncate">Will Cruz</p>
                  <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-tighter truncate">Pro Ascendant</p>
                </motion.div>
              )}
            </AnimatePresence>
            {isSidebarOpen && <LogOut size={14} className="text-[#9CA3AF] hover:text-red-500 transition-colors" />}
            
            {/* Tooltip for collapsed state */}
            {!isSidebarOpen && (
              <div className="absolute left-full ml-4 px-3 py-1.5 bg-[#1A1A1A] text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[100] shadow-xl">
                Will Cruz (Pro)
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="h-20 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-4 lg:px-8 z-40 shadow-[0_4px_20px_rgba(0,0,0,0.01)]">
          <div className="flex items-center gap-4 lg:gap-6 flex-1">
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[#6B7280] hover:bg-[#F3F4F6] rounded-xl transition-colors"
            >
              <Menu size={24} />
            </button>

            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-[0.2em] mb-0.5">
                <span className="hidden sm:inline">Workspace</span>
                <ChevronRight size={10} className="opacity-40 hidden sm:inline" />
                <span className="text-[#1A1A1A]">
                  {location.pathname === '/dashboard' ? 'Dashboard' : 
                   location.pathname === '/builder' ? 'App Builder' : 
                   location.pathname.startsWith('/project') ? 'Project View' : 'Page'}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <h2 className="text-base lg:text-lg font-bold text-[#1A1A1A] truncate max-w-[150px] sm:max-w-none">
                  {location.pathname === '/dashboard' ? 'Dashboard' : 
                   location.pathname === '/builder' ? 'App Builder' : 
                   location.pathname.startsWith('/project') ? 'Project View' : 'Page'}
                </h2>
                {location.pathname === '/dashboard' && (
                  <>
                    <div className="h-4 w-[1px] bg-[#E5E7EB] hidden md:block" />
                    <p className="text-xs text-[#6B7280] font-medium opacity-60 hidden md:block">
                      Manage and monitor your AI-generated applications
                    </p>
                  </>
                )}
              </div>
            </div>

            {location.pathname === '/dashboard' && (
              <div className="relative group ml-8 flex-1 max-w-md hidden md:block">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] group-focus-within:text-[#1A1A1A] transition-colors" size={16} />
                <input 
                  type="text" 
                  placeholder="Search projects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-4 focus:ring-[#1A1A1A]/5 focus:border-[#1A1A1A] transition-all text-sm font-medium"
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 lg:gap-6">
            <div className="hidden xl:flex items-center gap-2 px-4 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-[10px] font-bold text-[#6B7280] tracking-widest">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span>SQLITE_SYNCED</span>
            </div>
            
            <div className="flex items-center gap-1 lg:gap-2">
              <button 
                onClick={toggleTheme}
                className="p-2 lg:p-2.5 text-[#6B7280] hover:bg-[#F3F4F6] rounded-xl transition-colors"
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              <button className="p-2 lg:p-2.5 text-[#6B7280] hover:bg-[#F3F4F6] rounded-xl relative transition-colors">
                <Bell size={20} />
                <span className="absolute top-2 lg:top-2.5 right-2 lg:right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              {location.pathname === '/dashboard' && (
                <button 
                  onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                  className="p-2 lg:p-2.5 text-[#6B7280] hover:bg-[#F3F4F6] rounded-xl transition-colors md:hidden"
                >
                  <Search size={20} />
                </button>
              )}
            </div>

            <div className="h-8 w-[1px] bg-[#E5E7EB] hidden sm:block" />
            
            <Link 
              to="/builder"
              className="flex items-center gap-2 px-4 lg:px-6 py-2 lg:py-2.5 bg-[#1A1A1A] text-white rounded-xl hover:shadow-xl hover:shadow-black/20 hover:-translate-y-0.5 active:translate-y-0 transition-all text-sm font-bold"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">New Project</span>
            </Link>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-[#F8F9FA]">
          <AnimatePresence>
            {isMobileSearchOpen && location.pathname === '/dashboard' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden bg-white border-b border-[#E5E7EB] px-4 py-3"
              >
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={14} />
                  <input 
                    type="text" 
                    placeholder="Search projects..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#1A1A1A] text-sm"
                    autoFocus
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <Outlet context={{ search, setSearch }} />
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
