import React, { useState } from 'react';
import { 
  Book, 
  Search, 
  ChevronRight, 
  Terminal, 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  Zap,
  ArrowRight,
  ExternalLink,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';
import PublicLayout from '../components/PublicLayout';

export default function Docs() {
  const [search, setSearch] = useState('');
  const [activeSection, setActiveSection] = useState('getting-started');

  const sections = [
    { id: 'getting-started', label: 'Getting Started', icon: Zap },
    { id: 'core-concepts', label: 'Core Concepts', icon: Cpu },
    { id: 'api-reference', label: 'API Reference', icon: Terminal },
    { id: 'deployment', label: 'Deployment', icon: Globe },
    { id: 'advanced', label: 'Advanced Usage', icon: Layers },
  ];

  const guides = [
    { title: 'Your First AI Generation', description: 'Learn how to craft prompts that yield high-quality results.', category: 'getting-started' },
    { title: 'The JOYZONING Protocol', description: 'Understanding the governance of AI-assisted development.', category: 'core-concepts' },
    { title: 'Refinement Passes', description: 'Mastering the art of surgical code mutation.', category: 'advanced' },
    { title: 'Customizing the IDE', description: 'Tailoring the workspace to your heroic needs.', category: 'getting-started' },
    { title: 'Exporting to Vercel', description: 'Taking your ascended apps to the production world.', category: 'deployment' },
  ];

  return (
    <PublicLayout>
      <div className="h-full flex flex-col p-8 lg:p-12 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#1A1A1A] rounded-2xl flex items-center justify-center text-white shadow-lg">
              <Book size={20} />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">Documentation</h1>
          </div>
          <p className="text-lg text-[#6B7280] font-medium leading-relaxed">
            Master the art of AI-assisted development with MarieCoder. Learn how to build, refine, and deploy high-performance applications.
          </p>
        </div>
        <div className="relative group w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] group-focus-within:text-[#1A1A1A] transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search documentation..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-6 py-3.5 bg-white border border-[#E5E7EB] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#1A1A1A]/5 focus:border-[#1A1A1A] transition-all text-sm font-medium shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 flex-1 min-h-0">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-8">
          <nav className="space-y-1">
            <p className="px-4 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-4">Navigation</p>
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all text-sm font-bold ${
                  activeSection === section.id 
                    ? 'bg-[#1A1A1A] text-white shadow-lg shadow-black/10' 
                    : 'text-[#6B7280] hover:bg-white hover:text-[#1A1A1A]'
                }`}
              >
                <section.icon size={18} />
                <span>{section.label}</span>
                {activeSection === section.id && <ChevronRight size={14} className="ml-auto opacity-50" />}
              </button>
            ))}
          </nav>

          <div className="p-6 bg-gradient-to-br from-[#1A1A1A] to-[#4B5563] rounded-[32px] text-white shadow-xl shadow-black/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10">
              <h4 className="font-bold mb-2">Need Help?</h4>
              <p className="text-xs opacity-70 mb-4 leading-relaxed">Our Hero Support team is ready to assist you in your journey.</p>
              <button className="flex items-center gap-2 text-xs font-bold hover:gap-3 transition-all">
                Contact Support <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9 space-y-12 overflow-y-auto custom-scrollbar pr-4">
          <section className="space-y-8">
            <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-800">
              <Info size={20} className="flex-shrink-0" />
              <p className="text-sm font-medium">
                <span className="font-bold">New:</span> The Refinement Pass system has been upgraded to v2.0. Learn how to surgically mutate your code with higher precision.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {guides.map((guide, idx) => (
                <motion.div
                  key={guide.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group p-8 bg-white border border-[#E5E7EB] rounded-[32px] hover:border-[#1A1A1A] hover:shadow-2xl hover:shadow-black/5 transition-all cursor-pointer flex flex-col h-full"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-[#F3F4F6] rounded-2xl flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white transition-all duration-500 shadow-sm">
                      <Code2 size={24} />
                    </div>
                    <ExternalLink size={16} className="text-[#9CA3AF] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-[#1A1A1A] transition-colors">{guide.title}</h3>
                  <p className="text-sm text-[#6B7280] font-medium leading-relaxed mb-8 flex-1">{guide.description}</p>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">
                    <span>{guide.category.replace('-', ' ')}</span>
                    <div className="w-1 h-1 bg-[#E5E7EB] rounded-full" />
                    <span>5 min read</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="p-10 bg-white border border-[#E5E7EB] rounded-[40px] space-y-8 shadow-sm">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">Quick Start Guide</h2>
              <p className="text-[#6B7280] font-medium leading-relaxed">
                To begin your journey as a Hero of Ascension, follow these three simple steps to generate your first application.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { step: '01', title: 'Craft Your Vision', desc: 'Enter a detailed prompt in the App Builder. Be specific about features, layout, and styling.' },
                { step: '02', title: 'Witness the Ascension', desc: 'Watch as MarieCoder streams HTML, CSS, and JS directly into the integrated IDE panes.' },
                { step: '03', title: 'Refine & Deploy', desc: 'Use the Refinement Pass to surgically mutate code or export your project to production.' },
              ].map((item) => (
                <div key={item.step} className="flex gap-6 group">
                  <div className="text-4xl font-black text-[#F3F4F6] group-hover:text-[#1A1A1A] transition-colors duration-500 select-none">{item.step}</div>
                  <div className="space-y-1 pt-2">
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-sm text-[#6B7280] font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
    </PublicLayout>
  );
}
