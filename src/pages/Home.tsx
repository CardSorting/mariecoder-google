import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { History, Trash2, ChevronRight, Plus, Search, Layout as LayoutIcon, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface Project {
  id: number;
  name: string;
  prompt: string;
  created_at: string;
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      console.error("Failed to fetch projects", error);
    }
  };

  const deleteProject = async (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      fetchProjects();
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.prompt.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="p-8 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-1">Dashboard</h2>
            <p className="text-sm text-[#6B7280]">Manage and monitor your AI-generated applications</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
              <input 
                type="text" 
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/5 focus:border-[#1A1A1A] transition-all w-72 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        <div className="max-w-6xl mx-auto">
          {filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-3xl border border-[#E5E7EB] border-dashed">
              <div className="w-20 h-20 bg-[#F3F4F6] rounded-full flex items-center justify-center mb-6">
                <LayoutIcon size={32} className="text-[#9CA3AF]" />
              </div>
              <h3 className="text-xl font-bold mb-2">No projects found</h3>
              <p className="text-sm text-[#6B7280] mb-8 max-w-xs">Start by describing your idea and let the AI builder handle the rest.</p>
              <Link 
                to="/builder"
                className="flex items-center gap-2 px-8 py-3 bg-[#1A1A1A] text-white rounded-xl hover:shadow-lg transition-all font-bold"
              >
                <Plus size={20} />
                Create New Project
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link 
                    to={`/project/${p.id}`}
                    className="group block bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:border-[#1A1A1A] hover:shadow-xl hover:shadow-black/5 transition-all relative overflow-hidden h-full flex flex-col"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-[#F3F4F6] rounded-xl flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white transition-all">
                        <History size={24} />
                      </div>
                      <button 
                        onClick={(e) => deleteProject(p.id, e)}
                        className="p-2 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-[#1A1A1A]">{p.name}</h3>
                    <p className="text-sm text-[#6B7280] line-clamp-3 mb-6 flex-1 italic">"{p.prompt}"</p>
                    <div className="flex items-center justify-between pt-4 border-t border-[#F3F4F6]">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider">
                        <Clock size={12} />
                        {new Date(p.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white transition-all">
                        <ChevronRight size={16} />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
