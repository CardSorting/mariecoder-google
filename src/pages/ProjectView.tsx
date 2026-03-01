import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Eye, Code, Trash2, ChevronLeft, ExternalLink, Save, Loader2, Maximize2, Monitor, Smartphone, Tablet, FileCode, FileJson, FileText, ChevronRight, Folder, Sparkles, Wand2, Send, Menu, X, Copy, Check, Download, Share2, Archive } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { GoogleGenAI, Type } from "@google/genai";
import { useToast } from '../components/Toast';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

interface Project {
  id: number;
  name: string;
  prompt: string;
  html: string;
  css: string;
  js: string;
  created_at: string;
}

function IDE({ files, activeFile, onFileSelect }: { 
  files: { name: string; content: string; language: string; icon: React.ReactNode }[];
  activeFile: string;
  onFileSelect: (name: string) => void;
}) {
  const [isExplorerOpen, setIsExplorerOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();
  const currentFile = files.find(f => f.name === activeFile) || files[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentFile.content);
    setCopied(true);
    showToast(`${currentFile.name} copied to clipboard`, 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([currentFile.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFile.name;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`${currentFile.name} downloaded`, 'success');
  };

  const handleCopyAll = () => {
    const allContent = files.map(f => `// --- ${f.name} ---\n${f.content}`).join('\n\n');
    navigator.clipboard.writeText(allContent);
    setCopied(true);
    showToast('All files copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-1 bg-[#0D1117] overflow-hidden border-t border-white/5 flex-col md:flex-row">
      {/* Sidebar / Explorer */}
      <div className={`${isExplorerOpen ? 'w-full md:w-64' : 'w-0 md:w-12'} bg-[#010409] border-r border-[#30363D] flex flex-col transition-all duration-300 overflow-hidden relative`}>
        <div className="p-4 border-b border-[#30363D] flex items-center justify-between min-w-[200px]">
          <div className="flex items-center gap-2">
            <Folder size={14} className="text-[#8B949E]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B949E]">Explorer</span>
          </div>
          <button 
            onClick={() => setIsExplorerOpen(false)}
            className="md:hidden p-1 text-[#8B949E] hover:text-[#C9D1D9]"
          >
            <X size={14} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto py-2 min-w-[200px] no-scrollbar">
          <div className="px-4 py-2 flex items-center gap-2 text-[10px] text-[#484F58] uppercase tracking-widest font-bold">
            <ChevronRight size={10} />
            src
          </div>
          {files.map((file) => (
            <button
              key={file.name}
              onClick={() => {
                onFileSelect(file.name);
                if (window.innerWidth < 768) setIsExplorerOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-6 py-2.5 text-xs transition-colors ${
                activeFile === file.name 
                  ? 'bg-[#161B22] text-[#58A6FF] border-r-2 border-[#58A6FF]' 
                  : 'text-[#8B949E] hover:bg-[#161B22] hover:text-[#C9D1D9]'
              }`}
            >
              {file.icon}
              <span className="truncate font-medium">{file.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#0D1117]">
        <div className="h-10 bg-[#010409] border-b border-[#30363D] flex items-center px-4 gap-4 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setIsExplorerOpen(!isExplorerOpen)}
            className="p-1.5 text-[#8B949E] hover:text-[#C9D1D9] hover:bg-[#161B22] rounded transition-colors"
            title="Toggle Explorer"
          >
            <Menu size={14} />
          </button>
          <div className="h-4 w-[1px] bg-[#30363D] mx-1" />
          {files.map((file) => (
            <button
              key={file.name}
              onClick={() => onFileSelect(file.name)}
              className={`flex items-center gap-2 px-3 h-full text-[10px] font-bold transition-colors whitespace-nowrap border-b-2 ${
                activeFile === file.name 
                  ? 'text-[#C9D1D9] border-[#F78166] bg-[#0D1117]' 
                  : 'text-[#8B949E] border-transparent hover:text-[#C9D1D9]'
              }`}
            >
              {file.icon}
              {file.name}
            </button>
          ))}
        </div>

        {/* File Breadcrumbs & Actions */}
        <div className="h-12 bg-[#0D1117] border-b border-[#30363D] flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-2 text-[10px] font-bold text-[#8B949E] uppercase tracking-widest truncate">
            <Folder size={12} className="opacity-50" />
            <span>src</span>
            <ChevronRight size={10} className="opacity-30" />
            <span className="text-[#C9D1D9]">{currentFile.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleCopyAll}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold text-[#8B949E] hover:text-[#C9D1D9] hover:bg-[#161B22] transition-all border border-transparent hover:border-[#30363D]"
              title="Copy all files"
            >
              <Copy size={12} className="opacity-50" />
              <span className="hidden lg:inline">Copy All</span>
            </button>
            <button 
              onClick={handleCopy}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold text-[#8B949E] hover:text-[#C9D1D9] hover:bg-[#161B22] transition-all border border-transparent hover:border-[#30363D]"
            >
              {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
              <span className="hidden xs:inline">{copied ? 'Copied!' : 'Copy'}</span>
            </button>
            <button 
              onClick={handleDownload}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold text-[#8B949E] hover:text-[#C9D1D9] hover:bg-[#161B22] transition-all border border-transparent hover:border-[#30363D]"
            >
              <Download size={12} />
              <span className="hidden xs:inline">Download</span>
            </button>
          </div>
        </div>

        <div className="flex-1 relative overflow-hidden">
          <div className="absolute inset-0 overflow-auto custom-scrollbar no-scrollbar">
            <SyntaxHighlighter
              language={currentFile.language}
              style={vscDarkPlus}
              showLineNumbers={true}
              lineNumberStyle={{ 
                minWidth: '3.5em', 
                paddingRight: '1.5em', 
                color: '#484F58', 
                textAlign: 'right',
                userSelect: 'none',
                borderRight: '1px solid #30363D',
                marginRight: '1.5em',
                background: '#0D1117'
              }}
              customStyle={{
                margin: 0,
                padding: '20px 0',
                fontSize: '13px',
                lineHeight: '1.6',
                background: '#0D1117',
                fontFamily: '"JetBrains Mono", "Fira Code", monospace',
              }}
              codeTagProps={{
                style: {
                  fontFamily: 'inherit',
                }
              }}
            >
              {currentFile.content || ' '}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [activeFile, setActiveFile] = useState('index.html');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefining, setIsRefining] = useState(false);
  const [refinementPrompt, setRefinementPrompt] = useState('');
  const [refinementStatus, setRefinementStatus] = useState('');
  const [previewSize, setPreviewSize] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const previewUrlRef = useRef<string | null>(null);
  const { showToast } = useToast();
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  useEffect(() => {
    fetchProject();
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, [id]);

  useEffect(() => {
    if (project && viewMode === 'preview') {
      updatePreview();
    }
  }, [project, viewMode]);

  const fetchProject = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/projects');
      if (!res.ok) throw new Error('Failed to fetch projects');
      const data = await res.json();
      const found = data.find((p: Project) => p.id === Number(id));
      if (found) {
        setProject(found);
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error("Failed to fetch project", error);
      showToast('Failed to load project', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteProject = async () => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      showToast('Project deleted successfully', 'success');
      navigate('/dashboard');
    } catch (error) {
      console.error("Delete failed", error);
      showToast('Failed to delete project', 'error');
    }
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    showToast('Project link copied to clipboard!', 'success');
  };

  const handleExportZip = async () => {
    if (!project) return;
    const zip = new JSZip();
    zip.file('index.html', project.html);
    zip.file('styles.css', project.css);
    zip.file('script.js', project.js);
    zip.file('README.md', `# ${project.name}\n\nGenerated with MarieCoder\n\n## Prompt\n${project.prompt}`);
    
    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, `${project.name.toLowerCase().replace(/\s+/g, '-')}.zip`);
    showToast('Project exported as ZIP!', 'success');
  };

  const updatePreview = () => {
    if (!iframeRef.current || !project) return;
    
    // Revoke old URL to prevent memory leaks
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);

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
    const url = URL.createObjectURL(blob);
    previewUrlRef.current = url;
    iframeRef.current.src = url;
  };

  const extractPartialCode = (jsonStr: string) => {
    const result = { name: project?.name || '', html: '', css: '', js: '' };
    try {
      const keys = ['name', 'html', 'css', 'js'] as const;
      keys.forEach(key => {
        const keyIndex = jsonStr.lastIndexOf(`"${key}":`);
        if (keyIndex !== -1) {
          let start = jsonStr.indexOf('"', keyIndex + key.length + 3);
          if (start !== -1) {
            start += 1;
            let end = start;
            let escaped = false;
            while (end < jsonStr.length) {
              if (jsonStr[end] === '\\' && !escaped) escaped = true;
              else if (jsonStr[end] === '"' && !escaped) break;
              else escaped = false;
              end++;
            }
            const content = jsonStr.substring(start, end);
            result[key] = content
              .replace(/\\n/g, '\n')
              .replace(/\\t/g, '\t')
              .replace(/\\"/g, '"')
              .replace(/\\\\/g, '\\');
          }
        }
      });
    } catch (e) {}
    return result;
  };

  const refineProject = async () => {
    if (!refinementPrompt.trim() || !project) return;
    setIsRefining(true);
    setRefinementStatus('Analyzing System...');
    
    try {
      const currentApp = {
        name: project.name,
        html: project.html,
        css: project.css,
        js: project.js
      };

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `
You are refining an existing single-page application under strict Marie Joy Zoning governance.

CURRENT APPLICATION (JSON):
${JSON.stringify(currentApp)}

USER REQUEST:
"${refinementPrompt}"

INSTRUCTIONS:
- Do NOT regenerate from scratch.
- Modify only what is necessary to satisfy the request.
- Preserve working structure unless entropy reduction requires change.
- Do NOT introduce new frameworks.
- Keep HTML, CSS, and JS self-contained.
- Maintain modern responsive design.
- Return the FULL updated JSON object with keys: "name", "html", "css", "js".
`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              html: { type: Type.STRING },
              css: { type: Type.STRING },
              js: { type: Type.STRING },
            },
            required: ["name", "html", "css", "js"]
          }
        }
      });

      let result;
      try {
        result = JSON.parse(response.text || '{}');
      } catch (e) {
        result = extractPartialCode(response.text || '');
      }
      
      setRefinementStatus('Applying Mutations...');
      
      const res = await fetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: result.name || project.name,
          prompt: project.prompt + "\n\nRefinement: " + refinementPrompt,
          html: result.html || project.html,
          css: result.css || project.css,
          js: result.js || project.js
        })
      });

      if (res.ok) {
        const updatedProject = await res.json();
        setProject(updatedProject);
        setRefinementPrompt('');
        setRefinementStatus('');
        showToast('Application refined successfully!', 'success');
      } else {
        throw new Error('Failed to update project');
      }
    } catch (error) {
      console.error("Refinement failed", error);
      showToast('Refinement failed. Please try again.', 'error');
    } finally {
      setIsRefining(false);
    }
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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 lg:px-6 py-3 border-b border-[#E5E7EB] bg-white gap-4 sm:gap-0">
        <div className="flex items-center gap-3 lg:gap-6 w-full sm:w-auto overflow-x-auto no-scrollbar pb-2 sm:pb-0">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-[#F3F4F6] rounded-lg transition-colors text-[#6B7280] flex-shrink-0"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="flex bg-[#F3F4F6] p-1 rounded-xl flex-shrink-0">
            <button 
              onClick={() => setViewMode('preview')}
              className={`flex items-center gap-2 px-3 lg:px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'preview' ? 'bg-white text-[#1A1A1A] shadow-sm' : 'text-[#6B7280] hover:text-[#1A1A1A]'}`}
            >
              <Eye size={14} />
              <span className="hidden xs:inline">Preview</span>
            </button>
            <button 
              onClick={() => setViewMode('code')}
              className={`flex items-center gap-2 px-3 lg:px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'code' ? 'bg-white text-[#1A1A1A] shadow-sm' : 'text-[#6B7280] hover:text-[#1A1A1A]'}`}
            >
              <Code size={14} />
              <span className="hidden xs:inline">Code</span>
            </button>
          </div>

          {viewMode === 'preview' && (
            <div className="flex items-center gap-1 bg-[#F3F4F6] p-1 rounded-xl flex-shrink-0">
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
        
        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
          <div className="text-left sm:text-right">
            <h2 className="font-bold text-sm text-[#1A1A1A] truncate max-w-[120px] sm:max-w-[200px]">{project.name}</h2>
            <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">
              ID: {project.id.toString().padStart(4, '0')}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="h-8 w-[1px] bg-[#E5E7EB]" />
            <button 
              onClick={handleShare}
              className="p-2 text-[#6B7280] hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
              title="Share Project"
            >
              <Share2 size={20} />
            </button>
            <button 
              onClick={handleExportZip}
              className="p-2 text-[#6B7280] hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
              title="Export as ZIP"
            >
              <Archive size={20} />
            </button>
            <button 
              onClick={deleteProject}
              className="p-2 text-[#6B7280] hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              title="Delete Project"
            >
              <Trash2 size={20} />
            </button>
          </div>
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
              className="flex-1 overflow-auto p-8 flex flex-col items-center bg-[#F3F4F6]"
            >
              <div 
                className={`bg-white rounded-3xl shadow-2xl shadow-black/5 overflow-hidden border border-[#E5E7EB] transition-all duration-500 ease-in-out mb-8 max-w-full ${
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
                    <div className="px-3 py-0.5 bg-white border border-[#E5E7EB] rounded-full text-[10px] text-[#9CA3AF] font-medium w-full max-w-[256px] truncate text-center">
                      {project.name.toLowerCase().replace(/\s+/g, '-')}.app
                    </div>
                  </div>
                </div>
                <iframe 
                  ref={iframeRef}
                  title="App Preview"
                  className="w-full h-[500px] sm:h-[600px] border-none"
                />
              </div>

              {/* Refinement Input */}
              <div className="w-full max-w-3xl bg-white rounded-2xl border border-[#E5E7EB] p-4 shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Sparkles size={16} className="text-indigo-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]">Refine Application</span>
                </div>
                <div className="relative">
                  <textarea
                    value={refinementPrompt}
                    onChange={(e) => setRefinementPrompt(e.target.value)}
                    placeholder="Describe changes (e.g., 'Change the primary color to emerald', 'Add a search bar to the header')..."
                    className="w-full h-24 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                    disabled={isRefining}
                  />
                  <button
                    onClick={refineProject}
                    disabled={isRefining || !refinementPrompt.trim()}
                    className="absolute bottom-3 right-3 bg-[#1A1A1A] text-white p-2 rounded-lg hover:bg-black transition-all disabled:opacity-50"
                  >
                    {isRefining ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Send size={18} />
                    )}
                  </button>
                </div>
                {isRefining && (
                  <div className="mt-3 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{refinementStatus}</span>
                  </div>
                )}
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
              <IDE 
                activeFile={activeFile}
                onFileSelect={setActiveFile}
                files={[
                  { 
                    name: 'index.html', 
                    content: project.html, 
                    language: 'html',
                    icon: <FileCode size={14} className="text-orange-400" />
                  },
                  { 
                    name: 'styles.css', 
                    content: project.css, 
                    language: 'css',
                    icon: <FileText size={14} className="text-blue-400" />
                  },
                  { 
                    name: 'script.js', 
                    content: project.js, 
                    language: 'javascript',
                    icon: <FileJson size={14} className="text-yellow-400" />
                  }
                ]}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
