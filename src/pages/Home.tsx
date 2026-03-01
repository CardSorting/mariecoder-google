import React, { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { History, Trash2, ChevronRight, Plus, Search, Layout as LayoutIcon, Clock, Calendar, Copy as CopyIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { useToast } from '../components/Toast';
import { formatDistanceToNow } from 'date-fns';

interface Project {
  id: number;
  name: string;
  prompt: string;
  created_at: string;
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const { search } = useOutletContext<{ search: string }>();
  const { showToast } = useToast();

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
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      showToast('Project deleted successfully', 'success');
      fetchProjects();
    } catch (error) {
      console.error("Delete failed", error);
      showToast('Failed to delete project', 'error');
    }
  };

  const copyPrompt = (prompt: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(prompt);
    showToast('Prompt copied to clipboard!', 'success');
  };

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.prompt.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 pt-6 sm:pt-10 custom-scrollbar">
        <div className="max-w-6xl mx-auto">
          {filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 sm:py-24 px-6 text-center bg-white rounded-3xl border border-[#E5E7EB] border-dashed">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F3F4F6] rounded-full flex items-center justify-center mb-6">
                <LayoutIcon size={28} className="text-[#9CA3AF] sm:size-[32px]" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">No projects found</h3>
              <p className="text-sm text-[#6B7280] mb-8 max-w-xs">Start by describing your idea and let the AI builder handle the rest.</p>
              <Link 
                to="/builder"
                className="flex items-center gap-2 px-6 sm:px-8 py-3 bg-[#1A1A1A] text-white rounded-xl hover:shadow-lg transition-all font-bold text-sm sm:text-base"
              >
                <Plus size={20} />
                Create New Project
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredProjects.map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link 
                    to={`/project/${p.id}`}
                    className="group block bg-white border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 hover:border-[#1A1A1A] hover:shadow-2xl hover:shadow-black/5 transition-all relative overflow-hidden h-full flex flex-col"
                  >
                    {/* Hover Glow Effect */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#1A1A1A]/5 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                    
                    <div className="flex justify-between items-start mb-4 sm:mb-6 relative z-10">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#F3F4F6] rounded-2xl flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white transition-all duration-500 shadow-sm">
                        <LayoutIcon size={24} className="sm:size-[28px]" />
                      </div>
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={(e) => copyPrompt(p.prompt, e)}
                          className="p-2.5 text-[#9CA3AF] hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all sm:opacity-0 group-hover:opacity-100 sm:translate-y-2 group-hover:translate-y-0"
                          title="Copy Prompt"
                        >
                          <CopyIcon size={18} />
                        </button>
                        <button 
                          onClick={(e) => deleteProject(p.id, e)}
                          className="p-2.5 text-[#9CA3AF] hover:bg-red-50 hover:text-red-600 rounded-xl transition-all sm:opacity-0 group-hover:opacity-100 sm:translate-y-2 group-hover:translate-y-0"
                          title="Delete Project"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="relative z-10 flex-1">
                      <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-[#1A1A1A] transition-colors line-clamp-1">{p.name}</h3>
                      <p className="text-xs sm:text-sm text-[#6B7280] line-clamp-3 mb-6 sm:mb-8 leading-relaxed font-medium italic opacity-80 group-hover:opacity-100 transition-opacity">
                        "{p.prompt}"
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 sm:pt-6 border-t border-[#F3F4F6] relative z-10">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-bold text-[#9CA3AF] uppercase tracking-[0.15em]">
                          <Clock size={12} className="sm:size-[14px] opacity-50" />
                          {formatDistanceToNow(new Date(p.created_at), { addSuffix: true })}
                        </div>
                        <div className="flex items-center gap-2 text-[8px] font-bold text-[#D1D5DB] uppercase tracking-widest">
                          <Calendar size={10} className="opacity-40" />
                          {new Date(p.created_at).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#F3F4F6] flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white transition-all duration-500 group-hover:translate-x-1">
                        <ChevronRight size={18} className="sm:size-[20px]" />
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
