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
  Briefcase,
  MapPin,
  Clock3
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PublicLayout from '../components/PublicLayout';

export default function Careers() {
  const jobs = [
    {
      title: "Senior AI Engineer",
      team: "Intelligence",
      location: "Remote / San Francisco",
      type: "Full-time",
      desc: "Help us build the next generation of AI-assisted development tools using the latest LLMs and surgical precision techniques."
    },
    {
      title: "Lead Product Designer",
      team: "Design",
      location: "Remote / New York",
      type: "Full-time",
      desc: "Craft interfaces that feel 'crafted,' not just 'coded.' Bridge the gap between human creativity and AI-assisted execution."
    },
    {
      title: "Full-Stack Developer",
      team: "Engineering",
      location: "Remote / London",
      type: "Full-time",
      desc: "Build the robust infrastructure that powers MarieCoder, from our high-performance IDE to our seamless SQLite integration."
    },
    {
      title: "AI Ethics Researcher",
      team: "Intelligence",
      location: "Remote",
      type: "Full-time",
      desc: "Ensure that our AI-assisted development tools are built on a foundation of ethical considerations and responsible AI practices."
    },
    {
      title: "Community Manager",
      team: "Growth",
      location: "Remote",
      type: "Full-time",
      desc: "Build and nurture our community of creators, helping them master the art of AI-assisted development and share their visions."
    },
    {
      title: "Technical Writer",
      team: "Product",
      location: "Remote",
      type: "Full-time",
      desc: "Create the documentation, tutorials, and insights that empower our users to become true Heroes of Ascension."
    }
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
              Join the Ascension
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9] max-w-5xl mx-auto">
              Build the <span className="text-indigo-600 italic">Future</span> of <br />
              Development.
            </h1>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed font-medium">
              We're looking for visionary creators, engineers, and designers to join our mission of empowering the world to build the web of tomorrow.
            </p>
          </div>

          {/* Values Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
            {[
              { title: "Zero Entropy", desc: "We believe in intentional, precise, and high-energy work. Every interaction matters." },
              { title: "Radical Transparency", desc: "We build in public and prioritize open communication across every level of the team." },
              { title: "Human Centric", desc: "We use AI to empower human creativity, not replace it. Our tools are built for creators." }
            ].map((value, i) => (
              <div key={value.title} className="p-10 bg-white border border-[#E5E7EB] rounded-[40px] hover:border-[#1A1A1A] hover:shadow-2xl hover:shadow-black/5 transition-all group">
                <div className="w-12 h-12 bg-[#F3F4F6] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#1A1A1A] group-hover:text-white transition-all duration-500">
                  <Zap size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-[#6B7280] leading-relaxed font-medium">{value.desc}</p>
              </div>
            ))}
          </div>

          {/* Job Listings */}
          <div className="space-y-12">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-4xl font-bold tracking-tight">Open Positions.</h2>
              <div className="flex items-center gap-4 text-sm font-bold text-[#6B7280]">
                <span>{jobs.length} Opportunities</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {jobs.map((job, i) => (
                <motion.div
                  key={job.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-10 bg-white border border-[#E5E7EB] rounded-[40px] hover:border-[#1A1A1A] hover:shadow-2xl hover:shadow-black/5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-8 cursor-pointer"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <div className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest border border-indigo-100">
                        {job.team}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#9CA3AF] uppercase tracking-widest">
                        <MapPin size={14} />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#9CA3AF] uppercase tracking-widest">
                        <Clock3 size={14} />
                        <span>{job.type}</span>
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold mb-4 group-hover:text-indigo-600 transition-colors leading-tight">{job.title}</h3>
                    <p className="text-[#6B7280] leading-relaxed font-medium">{job.desc}</p>
                  </div>
                  <button className="flex items-center gap-3 px-8 py-4 bg-[#F3F4F6] text-[#1A1A1A] rounded-2xl text-sm font-bold group-hover:bg-[#1A1A1A] group-hover:text-white transition-all">
                    Apply Now <ArrowRight size={18} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-32 p-12 lg:p-24 bg-[#1A1A1A] rounded-[60px] text-white text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
            <div className="max-w-2xl mx-auto relative z-10">
              <h2 className="text-4xl font-bold mb-6 tracking-tight">Don't see a fit?</h2>
              <p className="text-white/60 font-medium mb-10 text-lg leading-relaxed">
                We're always looking for talented individuals who are passionate about the future of AI-assisted development. Send us your vision.
              </p>
              <button className="px-10 py-5 bg-white text-[#1A1A1A] rounded-full text-lg font-bold hover:scale-105 transition-all shadow-2xl shadow-black/20">
                General Application
              </button>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
