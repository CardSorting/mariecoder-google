import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Zap, 
  Shield, 
  Code2, 
  Sparkles, 
  ChevronRight, 
  Layout as LayoutIcon, 
  ArrowRight,
  Github,
  Twitter,
  Cpu,
  Globe,
  Layers,
  Wand2
} from 'lucide-react';
import PublicLayout from '../components/PublicLayout';

export default function Landing() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[120px] opacity-60" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-50 rounded-full blur-[120px] opacity-60" />
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-indigo-100">
              <Sparkles size={14} />
              The Future of App Development
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9] max-w-5xl mx-auto">
              From <span className="text-indigo-600 italic">Prompt</span> to <br />
              Production in Seconds.
            </h1>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto mb-12 leading-relaxed">
              Describe your application idea in natural language and watch our AI engine 
              forge a fully functional, full-stack ready web app instantly.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/builder" 
                className="w-full sm:w-auto bg-[#1A1A1A] text-white px-10 py-5 rounded-full text-lg font-bold hover:scale-105 transition-all shadow-2xl shadow-black/20 flex items-center justify-center gap-3"
              >
                Start Building Free
                <Wand2 size={20} />
              </Link>
              <Link 
                to="/dashboard" 
                className="w-full sm:w-auto bg-white border border-[#E5E7EB] text-[#1A1A1A] px-10 py-5 rounded-full text-lg font-bold hover:bg-[#F9FAFB] transition-all flex items-center justify-center gap-3"
              >
                View Dashboard
                <LayoutIcon size={20} />
              </Link>
            </div>
          </motion.div>

          {/* Hero Image / Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-24 relative max-w-6xl mx-auto"
          >
            <div className="relative bg-white rounded-[32px] border border-[#E5E7EB] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden">
              <div className="h-12 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center px-6 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 bg-white border border-[#E5E7EB] rounded-full text-[10px] text-[#9CA3AF] font-medium w-96 truncate text-center">
                    mariecoder.io/builder
                  </div>
                </div>
              </div>
              <img 
                src="https://picsum.photos/seed/builder/1200/800" 
                alt="App Builder Interface" 
                className="w-full h-auto opacity-90"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Elements */}
              <div className="absolute top-1/4 -left-12 bg-white p-6 rounded-2xl border border-[#E5E7EB] shadow-2xl hidden lg:block">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                    <Zap size={18} />
                  </div>
                  <span className="font-bold text-sm">Instant Sync</span>
                </div>
                <div className="w-32 h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-emerald-500" />
                </div>
              </div>

              <div className="absolute bottom-1/4 -right-12 bg-white p-6 rounded-2xl border border-[#E5E7EB] shadow-2xl hidden lg:block">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                    <Code2 size={18} />
                  </div>
                  <span className="font-bold text-sm">Clean Code</span>
                </div>
                <div className="space-y-2">
                  <div className="w-24 h-1.5 bg-[#F3F4F6] rounded-full" />
                  <div className="w-32 h-1.5 bg-[#F3F4F6] rounded-full" />
                  <div className="w-20 h-1.5 bg-[#F3F4F6] rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Everything you need to build.</h2>
            <p className="text-[#6B7280] max-w-xl mx-auto">Powerful features to take your ideas from concept to reality without writing a single line of code.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Cpu,
                title: "Gemini 3.1 Pro Engine",
                desc: "Powered by the latest LLMs to ensure high-quality, bug-free, and modern code generation."
              },
              {
                icon: Globe,
                title: "Full-Stack Ready",
                desc: "Not just static HTML. Our engine prepares your app for full-stack integration with SQLite."
              },
              {
                icon: Layers,
                title: "Component Library",
                desc: "Access a vast library of pre-styled components that the AI uses to build your interfaces."
              },
              {
                icon: Shield,
                title: "Secure by Design",
                desc: "Your data is stored in a local, encrypted SQLite database, ensuring total privacy."
              },
              {
                icon: Zap,
                title: "Instant Previews",
                desc: "See your changes in real-time with our integrated multi-device preview environment."
              },
              {
                icon: Code2,
                title: "Export Anywhere",
                desc: "Download your code as a clean, production-ready package whenever you're ready."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-10 rounded-[32px] border border-[#E5E7EB] hover:border-[#1A1A1A] transition-all group">
                <div className="w-14 h-14 bg-[#F3F4F6] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#1A1A1A] group-hover:text-white transition-all">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-[#6B7280] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="py-20 border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10k+</div>
              <div className="text-sm text-[#6B7280] font-mono uppercase tracking-widest">Apps Built</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-sm text-[#6B7280] font-mono uppercase tracking-widest">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">2s</div>
              <div className="text-sm text-[#6B7280] font-mono uppercase tracking-widest">Generation Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-sm text-[#6B7280] font-mono uppercase tracking-widest">AI Support</div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
