import React from 'react';
import { motion } from 'motion/react';
import { 
  History, 
  Trash2, 
  ChevronRight, 
  Plus, 
  Search, 
  Layout as LayoutIcon, 
  Clock, 
  Sparkles,
  Zap,
  Shield,
  Code2,
  Cpu,
  Globe,
  Layers,
  Wand2,
  ArrowRight,
  ExternalLink,
  Calendar,
  User
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PublicLayout from '../components/PublicLayout';

export default function Blog() {
  const posts = [
    {
      title: "The Future of AI-Assisted Development",
      desc: "How Large Language Models are transforming the way we build software, from prompt to production.",
      date: "March 1, 2026",
      author: "Marie YOLO",
      category: "AI & Tech",
      image: "https://picsum.photos/seed/future/800/600"
    },
    {
      title: "Mastering the JOYZONING Protocol",
      desc: "A deep dive into the philosophy of zero entropy and surgical precision in code generation.",
      date: "February 24, 2026",
      author: "Will Cruz",
      category: "Engineering",
      image: "https://picsum.photos/seed/joyzoning/800/600"
    },
    {
      title: "Building Full-Stack Apps with MarieCoder",
      desc: "A step-by-step guide to integrating SQLite and Express into your AI-generated applications.",
      date: "February 18, 2026",
      author: "The AI Engine",
      category: "Tutorial",
      image: "https://picsum.photos/seed/stack/800/600"
    },
    {
      title: "The Art of Refinement Passes",
      desc: "Learn how to surgically mutate your code without full regeneration for maximum control.",
      date: "February 12, 2026",
      author: "Marie YOLO",
      category: "Advanced",
      image: "https://picsum.photos/seed/refine/800/600"
    },
    {
      title: "Designing for AI: A New Paradigm",
      desc: "How to craft interfaces that are optimized for AI-assisted development and human creativity.",
      date: "February 5, 2026",
      author: "Will Cruz",
      category: "Design",
      image: "https://picsum.photos/seed/design/800/600"
    },
    {
      title: "MarieCoder v2.0: What's New",
      desc: "Explore the latest features, improvements, and performance upgrades in our newest release.",
      date: "January 28, 2026",
      author: "The Team",
      category: "Product",
      image: "https://picsum.photos/seed/release/800/600"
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
                The Ascendant Blog
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                Insights from the <br />
                <span className="text-indigo-600 italic">Frontier</span>.
              </h1>
              <p className="text-xl text-[#6B7280] font-medium leading-relaxed">
                Explore the latest thoughts, tutorials, and updates from the team behind MarieCoder. Learn how to master the art of AI-assisted development.
              </p>
            </div>
            <div className="relative group w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] group-focus-within:text-[#1A1A1A] transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search blog posts..."
                className="w-full pl-12 pr-6 py-4 bg-white border border-[#E5E7EB] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#1A1A1A]/5 focus:border-[#1A1A1A] transition-all text-sm font-medium shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col h-full"
              >
                <div className="relative h-64 overflow-hidden rounded-[40px] border border-[#E5E7EB] mb-8 group-hover:border-[#1A1A1A] transition-all duration-500">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest shadow-sm">
                    {post.category}
                  </div>
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs font-bold text-[#9CA3AF] uppercase tracking-widest mb-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                    <div className="w-1 h-1 bg-[#E5E7EB] rounded-full" />
                    <div className="flex items-center gap-1.5">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-indigo-600 transition-colors leading-tight">{post.title}</h3>
                  <p className="text-[#6B7280] leading-relaxed font-medium mb-8 flex-1">{post.desc}</p>
                  <button className="flex items-center gap-2 text-sm font-bold text-[#1A1A1A] hover:gap-3 transition-all">
                    Read Full Post <ArrowRight size={16} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Newsletter Section */}
          <div className="mt-32 p-12 lg:p-24 bg-[#1A1A1A] rounded-[60px] text-white text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
            <div className="max-w-2xl mx-auto relative z-10">
              <h2 className="text-4xl font-bold mb-6 tracking-tight">Stay Ascended.</h2>
              <p className="text-white/60 font-medium mb-10 text-lg leading-relaxed">
                Join our newsletter to receive the latest updates, tutorials, and insights from the frontier of AI-assisted development.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="flex-1 px-8 py-5 bg-white/10 border border-white/10 rounded-full text-white placeholder-white/40 focus:outline-none focus:ring-4 focus:ring-white/5 focus:border-white/20 transition-all text-lg font-medium"
                />
                <button className="px-10 py-5 bg-white text-[#1A1A1A] rounded-full text-lg font-bold hover:scale-105 transition-all shadow-2xl shadow-black/20">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
