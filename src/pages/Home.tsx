import React, { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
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
  const { search } = useOutletContext<{ search: string }>();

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
      <div className="flex-1 overflow-y-auto p-8 pt-10 custom-scrollbar">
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
                    className="group block bg-white border border-[#E5E7EB] rounded-3xl p-8 hover:border-[#1A1A1A] hover:shadow-2xl hover:shadow-black/5 transition-all relative overflow-hidden h-full flex flex-col"
                  >
                    {/* Hover Glow Effect */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#1A1A1A]/5 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                    
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <div className="w-14 h-14 bg-[#F3F4F6] rounded-2xl flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white transition-all duration-500 shadow-sm">
                        <LayoutIcon size={28} />
                      </div>
                      <button 
                        onClick={(e) => deleteProject(p.id, e)}
                        className="p-2.5 text-[#9CA3AF] hover:bg-red-50 hover:text-red-600 rounded-xl transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    
                    <div className="relative z-10 flex-1">
                      <h3 className="text-xl font-bold mb-3 group-hover:text-[#1A1A1A] transition-colors">{p.name}</h3>
                      <p className="text-sm text-[#6B7280] line-clamp-3 mb-8 leading-relaxed font-medium italic opacity-80 group-hover:opacity-100 transition-opacity">
                        "{p.prompt}"
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between pt-6 border-t border-[#F3F4F6] relative z-10">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-[0.15em]">
                        <Clock size={14} className="opacity-50" />
                        {new Date(p.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-[#F3F4F6] flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white transition-all duration-500 group-hover:translate-x-1">
                        <ChevronRight size={20} />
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
