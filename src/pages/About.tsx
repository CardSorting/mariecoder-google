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
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PublicLayout from '../components/PublicLayout';

export default function About() {
  const team = [
    { name: "Marie YOLO", role: "Hero of Ascension", bio: "Building the future of AI-assisted development with a focus on zero entropy and surgical precision.", image: "https://picsum.photos/seed/marie/400/400" },
    { name: "Will Cruz", role: "Lead Designer", bio: "Crafting interfaces that feel 'crafted,' not just 'coded.' Focused on the intersection of AI and human creativity.", image: "https://picsum.photos/seed/will/400/400" },
    { name: "The AI Engine", role: "Core Intelligence", bio: "Powered by Gemini 3.1 Pro, our core intelligence is the engine that drives every line of code generated.", image: "https://picsum.photos/seed/ai/400/400" }
  ];

  return (
    <PublicLayout>
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-indigo-100"
            >
              <Sparkles size={14} />
              Our Mission
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9] max-w-5xl mx-auto">
              Empowering <span className="text-indigo-600 italic">Creators</span> to <br />
              Build the Future.
            </h1>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed font-medium">
              MarieCoder is more than just an AI code generator. It's a platform designed to bridge the gap between human vision and technical execution.
            </p>
          </div>

          {/* Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
            <div className="relative">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-indigo-50 rounded-full blur-[100px] opacity-60" />
              <div className="relative bg-white rounded-[60px] border border-[#E5E7EB] p-12 shadow-2xl shadow-black/5 overflow-hidden group">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-indigo-50/50 to-transparent pointer-events-none" />
                <div className="relative z-10">
                  <h2 className="text-4xl font-bold mb-8 tracking-tight">The Vision</h2>
                  <p className="text-lg text-[#6B7280] leading-relaxed font-medium mb-8">
                    We believe that the future of software development isn't just about writing code—it's about orchestrating intelligence. 
                    Our platform is built on the philosophy of "JOYZONING," where every interaction is intentional, precise, and high-energy.
                  </p>
                  <p className="text-lg text-[#6B7280] leading-relaxed font-medium">
                    By combining the latest in Large Language Models with a professional-grade IDE and a surgical refinement system, 
                    we've created a workspace where anyone can build production-ready applications in seconds.
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-12">
              <div className="flex items-start gap-6 group">
                <div className="w-16 h-16 bg-[#1A1A1A] text-white rounded-[24px] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <Zap size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Speed of Thought</h3>
                  <p className="text-[#6B7280] font-medium leading-relaxed">
                    We've optimized every part of the stack to ensure that your ideas are translated into code as fast as you can describe them.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-16 h-16 bg-[#1A1A1A] text-white rounded-[24px] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <Shield size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Surgical Precision</h3>
                  <p className="text-[#6B7280] font-medium leading-relaxed">
                    Our refinement system ensures that you have total control over every line of code, allowing for precise mutations without full regeneration.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-16 h-16 bg-[#1A1A1A] text-white rounded-[24px] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <Code2 size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Production Ready</h3>
                  <p className="text-[#6B7280] font-medium leading-relaxed">
                    We don't just generate snippets; we build full-stack ready applications that are optimized for performance and security.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Meet the Ascendants.</h2>
            <p className="text-[#6B7280] max-w-xl mx-auto font-medium">The team behind the platform, dedicated to pushing the boundaries of AI-assisted development.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-[40px] border border-[#E5E7EB] hover:border-[#1A1A1A] hover:shadow-2xl hover:shadow-black/5 transition-all overflow-hidden flex flex-col h-full"
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-10 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold mb-1 group-hover:text-indigo-600 transition-colors">{member.name}</h3>
                  <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-6">{member.role}</p>
                  <p className="text-[#6B7280] leading-relaxed font-medium flex-1">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
