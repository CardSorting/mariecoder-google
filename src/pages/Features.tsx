import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Shield, 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  Sparkles,
  Search,
  Layout as LayoutIcon,
  ArrowRight
} from 'lucide-react';
import PublicLayout from '../components/PublicLayout';

export default function Features() {
  const features = [
    {
      icon: Cpu,
      title: "Gemini 3.1 Pro Engine",
      desc: "Powered by the latest LLMs to ensure high-quality, bug-free, and modern code generation. Our engine understands context, intent, and complex logic.",
      color: "bg-indigo-50 text-indigo-600"
    },
    {
      icon: Globe,
      title: "Full-Stack Ready",
      desc: "Not just static HTML. Our engine prepares your app for full-stack integration with SQLite, Express, and Vite out of the box.",
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      icon: Layers,
      title: "Component Library",
      desc: "Access a vast library of pre-styled components that the AI uses to build your interfaces. Consistent, accessible, and beautiful.",
      color: "bg-amber-50 text-amber-600"
    },
    {
      icon: Shield,
      title: "Secure by Design",
      desc: "Your data is stored in a local, encrypted SQLite database. We prioritize privacy and security in every line of code generated.",
      color: "bg-rose-50 text-rose-600"
    },
    {
      icon: Zap,
      title: "Instant Previews",
      desc: "See your changes in real-time with our integrated multi-device preview environment. No more waiting for builds.",
      color: "bg-sky-50 text-sky-600"
    },
    {
      icon: Code2,
      title: "Export Anywhere",
      desc: "Download your code as a clean, production-ready package. No vendor lock-in, just pure, high-quality TypeScript code.",
      color: "bg-purple-50 text-purple-600"
    }
  ];

  return (
    <PublicLayout>
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-indigo-100"
            >
              <Sparkles size={14} />
              Capabilities
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              The Power to <span className="text-indigo-600 italic">Create</span>.
            </h1>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              Explore the advanced features that make MarieCoder the most powerful AI-assisted development platform in the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-[40px] border border-[#E5E7EB] hover:border-[#1A1A1A] hover:shadow-2xl hover:shadow-black/5 transition-all group"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                  <feature.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-[#6B7280] leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Detailed Feature Section */}
          <div className="mt-32 bg-[#1A1A1A] rounded-[60px] p-12 lg:p-24 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
            <div className="max-w-3xl relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                Surgical Precision with <br />
                <span className="text-indigo-400">Refinement Passes</span>.
              </h2>
              <p className="text-xl text-white/60 mb-12 leading-relaxed">
                Our unique JOYZONING protocol allows you to modify existing code without full regeneration. 
                Point to a section, describe the change, and watch the AI perform a surgical mutation.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="px-6 py-3 bg-white/10 rounded-2xl border border-white/10 text-sm font-bold">
                  Zero Entropy
                </div>
                <div className="px-6 py-3 bg-white/10 rounded-2xl border border-white/10 text-sm font-bold">
                  Context Aware
                </div>
                <div className="px-6 py-3 bg-white/10 rounded-2xl border border-white/10 text-sm font-bold">
                  Non-Destructive
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
