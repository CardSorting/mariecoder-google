import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Eye, Code, Trash2, ChevronLeft, ExternalLink, Save, Loader2, Maximize2, Monitor, Smartphone, Tablet } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Project {
  id: number;
  name: string;
  prompt: string;
  html: string;
  css: string;
  js: string;
  created_at: string;
}

export default function ProjectView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [isLoading, setIsLoading] = useState(true);
  const [previewSize, setPreviewSize] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    fetchProject();
  }, [id]);

  useEffect(() => {
    if (project && viewMode === 'preview') {
      updatePreview();
    }
  }, [project, viewMode]);

  const fetchProject = async () => {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      const found = data.find((p: Project) => p.id === Number(id));
      if (found) {
        setProject(found);
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error("Failed to fetch project", error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteProject = async () => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      navigate('/dashboard');
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  const updatePreview = () => {
    if (!iframeRef.current || !project) return;
    const { html, css, js } = project;
    const combined = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <style>${css}</style>
          <script src="https://cdn.tailwindcss.com"></script>
        </head>
        <body style="margin: 0; padding: 0;">
          ${html}
          <script>${js}</script>
        </body>
      </html>
    `;
    const blob = new Blob([combined], { type: 'text/html' });
    iframeRef.current.src = URL.createObjectURL(blob);
  };

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center bg-white">
        <Loader2 className="animate-spin text-indigo-600" size={48} />
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="h-full flex flex-col bg-[#F8F9FA]">
      {/* Workspace Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-[#E5E7EB] bg-white">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-[#F3F4F6] rounded-lg transition-colors text-[#6B7280]"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="flex bg-[#F3F4F6] p-1 rounded-xl">
            <button 
              onClick={() => setViewMode('preview')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'preview' ? 'bg-white text-[#1A1A1A] shadow-sm' : 'text-[#6B7280] hover:text-[#1A1A1A]'}`}
            >
              <Eye size={14} />
              Preview
            </button>
            <button 
              onClick={() => setViewMode('code')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'code' ? 'bg-white text-[#1A1A1A] shadow-sm' : 'text-[#6B7280] hover:text-[#1A1A1A]'}`}
            >
              <Code size={14} />
              Code
            </button>
          </div>

          {viewMode === 'preview' && (
            <div className="flex items-center gap-1 bg-[#F3F4F6] p-1 rounded-xl ml-2">
              {[
                { id: 'desktop', icon: Monitor },
                { id: 'tablet', icon: Tablet },
                { id: 'mobile', icon: Smartphone }
              ].map((size) => (
                <button
                  key={size.id}
                  onClick={() => setPreviewSize(size.id as any)}
                  className={`p-1.5 rounded-lg transition-all ${previewSize === size.id ? 'bg-white text-[#1A1A1A] shadow-sm' : 'text-[#9CA3AF] hover:text-[#1A1A1A]'}`}
                >
                  <size.icon size={14} />
                </button>
              ))}
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right mr-4 hidden md:block">
            <h2 className="font-bold text-sm text-[#1A1A1A]">{project.name}</h2>
            <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">
              ID: {project.id.toString().padStart(4, '0')}
            </p>
          </div>
          <div className="h-8 w-[1px] bg-[#E5E7EB]" />
          <button 
            onClick={deleteProject}
            className="p-2 text-[#6B7280] hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
            title="Delete Project"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div className="flex-1 overflow-hidden relative flex flex-col">
        <AnimatePresence mode="wait">
          {viewMode === 'preview' ? (
            <motion.div 
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 overflow-auto p-8 flex justify-center bg-[#F3F4F6]"
            >
              <div 
                className={`bg-white rounded-3xl shadow-2xl shadow-black/5 overflow-hidden border border-[#E5E7EB] transition-all duration-500 ease-in-out ${
                  previewSize === 'desktop' ? 'w-full' : 
                  previewSize === 'tablet' ? 'w-[768px]' : 'w-[375px]'
                }`}
              >
                <div className="h-8 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center px-4 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="px-3 py-0.5 bg-white border border-[#E5E7EB] rounded-full text-[10px] text-[#9CA3AF] font-medium w-64 truncate text-center">
                      {project.name.toLowerCase().replace(/\s+/g, '-')}.app
                    </div>
                  </div>
                </div>
                <iframe 
                  ref={iframeRef}
                  title="App Preview"
                  className="w-full h-[calc(100%-32px)] border-none"
                />
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="code"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col bg-white"
            >
              <div className="flex border-b border-[#E5E7EB] bg-[#F9FAFB] px-6">
                {(['html', 'css', 'js'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-[#1A1A1A]' : 'text-[#9CA3AF] hover:text-[#1A1A1A]'}`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div 
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A1A1A]"
                      />
                    )}
                  </button>
                ))}
              </div>
              <div className="flex-1 p-8 bg-[#1E1E1E] overflow-auto custom-scrollbar">
                <pre className="font-mono text-sm text-emerald-400 leading-relaxed">
                  <code>{project[activeTab]}</code>
                </pre>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
