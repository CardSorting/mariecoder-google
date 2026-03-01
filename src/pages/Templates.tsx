import React from 'react';
import { motion } from 'motion/react';
import { 
  Layout as LayoutIcon, 
  ArrowRight, 
  Sparkles, 
  Globe, 
  Zap, 
  Shield, 
  Code2, 
  Search,
  ChevronRight,
  Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PublicLayout from '../components/PublicLayout';

export default function Templates() {
  const templates = [
    {
      title: "SaaS Landing Page",
      desc: "A high-conversion landing page for your next software product. Modern, clean, and responsive.",
      category: "Marketing",
      image: "https://picsum.photos/seed/saas/800/600"
    },
    {
      title: "Task Management Dashboard",
      desc: "A powerful dashboard for managing tasks, projects, and teams. Built-in SQLite integration.",
      category: "Productivity",
      image: "https://picsum.photos/seed/task/800/600"
    },
    {
      title: "E-commerce Storefront",
      desc: "A beautiful storefront for selling products online. Optimized for performance and sales.",
      category: "Commerce",
      image: "https://picsum.photos/seed/shop/800/600"
    },
    {
      title: "Personal Portfolio",
      desc: "Showcase your work and skills with a stunning personal portfolio. Minimalist and elegant.",
      category: "Portfolio",
      image: "https://picsum.photos/seed/portfolio/800/600"
    },
    {
      title: "Social Media Feed",
      desc: "A real-time social media feed with profile views, posts, and interactive elements.",
      category: "Social",
      image: "https://picsum.photos/seed/social/800/600"
    },
    {
      title: "Analytics Dashboard",
      desc: "Visualize your data with a comprehensive analytics dashboard. Built-in Recharts integration.",
      category: "Data",
      image: "https://picsum.photos/seed/data/800/600"
    }
  ];

  return (
    <PublicLayout>
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-indigo-100"
              >
                <Sparkles size={14} />
                Ascended Blueprints
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                Start with a <span className="text-indigo-600 italic">Vision</span>.
              </h1>
              <p className="text-xl text-[#6B7280] font-medium leading-relaxed">
                Choose from our library of pre-built templates or describe your own vision to the AI. Every template is fully customizable and production-ready.
              </p>
            </div>
            <div className="relative group w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] group-focus-within:text-[#1A1A1A] transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search templates..."
                className="w-full pl-12 pr-6 py-4 bg-white border border-[#E5E7EB] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#1A1A1A]/5 focus:border-[#1A1A1A] transition-all text-sm font-medium shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template, i) => (
              <motion.div
                key={template.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-[40px] border border-[#E5E7EB] hover:border-[#1A1A1A] hover:shadow-2xl hover:shadow-black/5 transition-all overflow-hidden flex flex-col h-full"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={template.image} 
                    alt={template.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest shadow-sm">
                    {template.category}
                  </div>
                </div>
                <div className="p-10 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-indigo-600 transition-colors">{template.title}</h3>
                  <p className="text-[#6B7280] leading-relaxed font-medium mb-8 flex-1">{template.desc}</p>
                  <Link 
                    to="/builder" 
                    className="flex items-center gap-2 text-sm font-bold text-[#1A1A1A] hover:gap-3 transition-all"
                  >
                    Use Template <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-32 text-center py-24 bg-[#F9FAFB] rounded-[60px] border border-[#E5E7EB] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-indigo-50/50 to-transparent pointer-events-none" />
            <div className="max-w-2xl mx-auto relative z-10">
              <h2 className="text-4xl font-bold mb-6 tracking-tight">Don't see what you need?</h2>
              <p className="text-[#6B7280] font-medium mb-10 text-lg">
                Describe your unique vision to our AI engine and watch it build a custom blueprint just for you.
              </p>
              <Link 
                to="/builder" 
                className="inline-flex items-center gap-3 px-10 py-5 bg-[#1A1A1A] text-white rounded-full text-lg font-bold hover:scale-105 transition-all shadow-2xl shadow-black/20"
              >
                Start Custom Project
                <Plus size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
