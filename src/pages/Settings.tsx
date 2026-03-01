import React, { useState } from 'react';
import { 
  User, 
  Bell, 
  Shield, 
  Database, 
  Zap, 
  CreditCard,
  ChevronRight,
  Save,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaved, setIsSaved] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'api', label: 'API & Integration', icon: Zap },
  ];

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="h-full flex flex-col p-8 lg:p-12 max-w-6xl mx-auto w-full">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-[#6B7280] font-medium">Manage your account preferences and system configuration</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 flex-1 min-h-0">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all text-sm font-bold ${
                  activeTab === tab.id 
                    ? 'bg-[#1A1A1A] text-white shadow-lg shadow-black/10' 
                    : 'text-[#6B7280] hover:bg-white hover:text-[#1A1A1A]'
                }`}
              >
                <tab.icon size={18} />
                <span>{tab.label}</span>
                {activeTab === tab.id && <ChevronRight size={14} className="ml-auto opacity-50" />}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-[32px] border border-[#E5E7EB] p-8 lg:p-10 shadow-sm overflow-y-auto custom-scrollbar relative">
          {activeTab === 'profile' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <section className="space-y-6">
                <h3 className="text-lg font-bold border-b border-[#F3F4F6] pb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      defaultValue="Will Cruz"
                      className="w-full px-5 py-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#1A1A1A]/5 focus:border-[#1A1A1A] transition-all text-sm font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">Email Address</label>
                    <input 
                      type="email" 
                      defaultValue="willcruzdesigner@gmail.com"
                      className="w-full px-5 py-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#1A1A1A]/5 focus:border-[#1A1A1A] transition-all text-sm font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">Bio</label>
                  <textarea 
                    rows={4}
                    defaultValue="Hero of Ascension. Building the future of AI-assisted development."
                    className="w-full px-5 py-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#1A1A1A]/5 focus:border-[#1A1A1A] transition-all text-sm font-medium resize-none"
                  />
                </div>
              </section>

              <section className="space-y-6">
                <h3 className="text-lg font-bold border-b border-[#F3F4F6] pb-4">Professional Status</h3>
                <div className="flex items-center gap-4 p-6 bg-gradient-to-br from-[#1A1A1A] to-[#4B5563] rounded-[24px] text-white shadow-xl shadow-black/10">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md">
                    <Zap size={32} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold opacity-70 uppercase tracking-widest">Current Tier</p>
                    <h4 className="text-2xl font-bold">Pro Ascendant</h4>
                    <p className="text-xs opacity-60 mt-1">Unlimited AI generations & priority support</p>
                  </div>
                  <button className="ml-auto px-6 py-2.5 bg-white text-[#1A1A1A] rounded-xl text-sm font-bold hover:scale-105 transition-transform">
                    Manage Plan
                  </button>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'api' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <section className="space-y-6">
                <h3 className="text-lg font-bold border-b border-[#F3F4F6] pb-4">Gemini API Configuration</h3>
                <div className="p-6 bg-[#F9FAFB] border border-[#E5E7EB] rounded-[24px] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-[#E5E7EB] shadow-sm">
                        <Zap size={20} className="text-[#1A1A1A]" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">API Key Status</p>
                        <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Active & Connected</p>
                      </div>
                    </div>
                    <button className="text-xs font-bold text-[#6B7280] hover:text-[#1A1A1A] transition-colors">Rotate Key</button>
                  </div>
                  <div className="relative">
                    <input 
                      type="password" 
                      value="••••••••••••••••••••••••••••••••"
                      readOnly
                      className="w-full px-5 py-3 bg-white border border-[#E5E7EB] rounded-2xl text-sm font-mono"
                    />
                    <button className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#1A1A1A] hover:underline">Reveal</button>
                  </div>
                </div>
              </section>

              <section className="space-y-6">
                <h3 className="text-lg font-bold border-b border-[#F3F4F6] pb-4">System Integration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'GitHub', status: 'Connected', icon: 'github' },
                    { name: 'Vercel', status: 'Not Connected', icon: 'vercel' },
                    { name: 'Supabase', status: 'Connected', icon: 'database' },
                    { name: 'Stripe', status: 'Not Connected', icon: 'credit-card' },
                  ].map((item) => (
                    <div key={item.name} className="p-5 border border-[#E5E7EB] rounded-2xl flex items-center justify-between hover:border-[#1A1A1A] transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#F3F4F6] rounded-xl flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white transition-all">
                          <Database size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold">{item.name}</p>
                          <p className={`text-[9px] font-bold uppercase tracking-widest ${item.status === 'Connected' ? 'text-emerald-500' : 'text-[#9CA3AF]'}`}>
                            {item.status}
                          </p>
                        </div>
                      </div>
                      <button className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                        item.status === 'Connected' 
                          ? 'bg-[#F3F4F6] text-[#6B7280] hover:bg-red-50 hover:text-red-500' 
                          : 'bg-[#1A1A1A] text-white hover:shadow-lg'
                      }`}>
                        {item.status === 'Connected' ? 'Disconnect' : 'Connect'}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {/* Placeholder for other tabs */}
          {activeTab !== 'profile' && activeTab !== 'api' && (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-20 h-20 bg-[#F3F4F6] rounded-[24px] flex items-center justify-center text-[#9CA3AF] mb-6">
                <Shield size={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">Section Under Construction</h3>
              <p className="text-sm text-[#6B7280] max-w-xs">We're currently refining this module of the Hero's Command Center.</p>
            </div>
          )}

          {/* Footer Save Button */}
          <div className="mt-12 pt-8 border-t border-[#F3F4F6] flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isSaved && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-emerald-500 text-sm font-bold"
                >
                  <CheckCircle2 size={16} />
                  <span>Changes saved successfully</span>
                </motion.div>
              )}
            </div>
            <div className="flex items-center gap-4">
              <button className="px-6 py-3 text-sm font-bold text-[#6B7280] hover:text-[#1A1A1A] transition-colors">Discard</button>
              <button 
                onClick={handleSave}
                className="flex items-center gap-2 px-8 py-3 bg-[#1A1A1A] text-white rounded-2xl hover:shadow-xl hover:shadow-black/20 hover:-translate-y-0.5 active:translate-y-0 transition-all text-sm font-bold"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
