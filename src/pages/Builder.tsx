import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI, Type } from "@google/genai";
import { Send, Loader2, Sparkles, Wand2, Zap, Shield, Code2, FileCode, FileJson, FileText, ChevronRight, Folder, Menu, X, Copy, Check, Download, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useToast } from '../components/Toast';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

interface GeneratedCode {
  name: string;
  html: string;
  css: string;
  js: string;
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
    <div className="flex h-[400px] sm:h-[600px] bg-[#0D1117] rounded-3xl overflow-hidden border border-[#30363D] shadow-2xl flex-col md:flex-row">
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
          {!currentFile.content && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#0D1117]/80 backdrop-blur-sm z-20">
              <div className="text-center">
                <Loader2 size={32} className="animate-spin text-[#58A6FF] mx-auto mb-4" />
                <p className="text-xs text-[#8B949E] font-mono italic">Waiting for Heroic Spark...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Builder() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingCode, setStreamingCode] = useState({ html: '', css: '', js: '' });
  const [activeFile, setActiveFile] = useState('index.html');
  const [status, setStatus] = useState('Idle');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const abortControllerRef = useRef<AbortController | null>(null);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !isGenerating && prompt.trim()) {
        e.preventDefault();
        generateApp();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGenerating, prompt]);

  const addLog = (msg: string) => {
    setTerminalLogs(prev => [...prev.slice(-100), `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const extractPartialCode = (jsonStr: string) => {
    const result = { html: '', css: '', js: '' };
    
    try {
      // Very basic partial JSON extractor
      // We look for the keys and try to find the start of the string
      const keys = ['html', 'css', 'js'] as const;
      
      keys.forEach(key => {
        const keyIndex = jsonStr.lastIndexOf(`"${key}":`);
        if (keyIndex !== -1) {
          let start = jsonStr.indexOf('"', keyIndex + key.length + 3);
          if (start !== -1) {
            start += 1;
            // Find the end of the string, considering escaped quotes
            let end = start;
            let escaped = false;
            while (end < jsonStr.length) {
              if (jsonStr[end] === '\\' && !escaped) {
                escaped = true;
              } else if (jsonStr[end] === '"' && !escaped) {
                break;
              } else {
                escaped = false;
              }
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
    } catch (e) {
      // Ignore parsing errors during streaming
    }
    
    return result;
  };

  const stopGeneration = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsGenerating(false);
      setStatus('Interrupted');
      addLog('Generation stopped by user.');
    }
  };

  const generateApp = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setStreamingCode({ html: '', css: '', js: '' });
    setTerminalLogs([]);
    setStatus('Summoning Heroic Intent...');
    addLog('Initializing AI Engine...');
    
    // Initialize AbortController
    abortControllerRef.current = new AbortController();

    try {
      const responseStream = await ai.models.generateContentStream({
        model: "gemini-3.1-pro-preview",
        contents: `Create a single-page web application based on this prompt: "${prompt}". 
        The app should be modern, responsive, and functional.
        Include HTML, CSS, and JavaScript.
        The JavaScript should be self-contained.
        Return the result as a JSON object with keys: "name", "html", "css", "js".`,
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

      let fullText = '';
      let lastStatus = '';

      for await (const chunk of responseStream) {
        const text = chunk.text;
        if (text) {
          fullText += text;
          const partial = extractPartialCode(fullText);
          setStreamingCode(partial);
          
          let currentStatus = '';
          if (partial.js) currentStatus = 'Infusing Logic (JS)...';
          else if (partial.css) currentStatus = 'Styling the Soul (CSS)...';
          else if (partial.html) currentStatus = 'Structuring Reality (HTML)...';
          else currentStatus = 'Forging Foundation...';

          if (currentStatus !== lastStatus) {
            setStatus(currentStatus);
            addLog(currentStatus);
            lastStatus = currentStatus;
          }
        }
      }

      setStatus('Purifying System (Finalizing)...');
      addLog('Validating system integrity...');
      
      let result: GeneratedCode;
      try {
        result = JSON.parse(fullText || '{}') as GeneratedCode;
      } catch (e) {
        // Fallback if JSON is slightly malformed but we have the parts
        const partial = extractPartialCode(fullText);
        result = {
          name: 'Generated App',
          ...partial
        };
        addLog('Warning: JSON structure recovered from stream.');
      }
      
      setStatus('Ascending to Monolith (Saving)...');
      addLog('Persisting to secure storage...');
      
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: result.name || 'Untitled App',
          prompt: prompt,
          html: result.html,
          css: result.css,
          js: result.js
        })
      });
      
      if (!res.ok) throw new Error('Failed to save project');
      
      const data = await res.json();
      addLog('Success! Redirecting to workspace...');
      showToast('Application forged successfully!', 'success');
      
      setTimeout(() => {
        navigate(`/project/${data.id}`);
      }, 1000);
    } catch (error: any) {
      if (error.name === 'AbortError') return;
      console.error("Generation failed", error);
      setStatus('Error');
      addLog(`Critical Error: ${error.message}`);
      showToast(error.message || 'Generation failed', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-start sm:justify-center p-4 sm:p-8 bg-[#F8F9FA] overflow-y-auto custom-scrollbar">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-6xl"
      >
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 sm:mb-6 border border-indigo-100">
            <Sparkles size={12} />
            AI-Powered Engine
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4 text-[#1A1A1A]">What are we building today?</h2>
          <p className="text-base sm:text-lg text-[#6B7280] max-w-2xl mx-auto">
            Describe your application idea in natural language. Our engine will generate 
            the structure, styling, and logic in seconds.
          </p>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-[24px] sm:rounded-[32px] p-6 sm:p-10 shadow-2xl shadow-black/5 relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 opacity-50 blur-3xl" />
          
          <div className="relative">
            {!isGenerating ? (
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'A minimalist habit tracker with a dark theme and progress charts...'"
                className="w-full h-32 sm:h-48 bg-transparent text-xl sm:text-2xl font-medium placeholder:text-[#9CA3AF] focus:outline-none resize-none leading-relaxed"
                autoFocus
              />
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-indigo-50 border border-indigo-100 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-bold text-indigo-900 uppercase tracking-widest truncate max-w-[150px]">{status}</span>
                  </div>
                  <div className="text-[9px] sm:text-[10px] font-mono text-indigo-400 hidden xs:block">ENTROPY_LEVEL: 0.02</div>
                </div>
                
                <IDE 
                  activeFile={activeFile}
                  onFileSelect={setActiveFile}
                  files={[
                    { 
                      name: 'index.html', 
                      content: streamingCode.html, 
                      language: 'html',
                      icon: <FileCode size={14} className="text-orange-400" />
                    },
                    { 
                      name: 'styles.css', 
                      content: streamingCode.css, 
                      language: 'css',
                      icon: <FileText size={14} className="text-blue-400" />
                    },
                    { 
                      name: 'script.js', 
                      content: streamingCode.js, 
                      language: 'javascript',
                      icon: <FileJson size={14} className="text-yellow-400" />
                    }
                  ]}
                />

                {/* Terminal Output */}
                <div className="bg-[#010409] border border-[#30363D] rounded-2xl overflow-hidden shadow-inner">
                  <div className="px-4 py-2 border-b border-[#30363D] flex items-center justify-between bg-[#0D1117]">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-bold text-[#8B949E] uppercase tracking-widest">Build Terminal</span>
                    </div>
                    <div className="text-[9px] font-mono text-[#484F58]">v1.0.4-ascension</div>
                  </div>
                  <div className="p-4 h-32 overflow-y-auto font-mono text-[11px] leading-relaxed custom-scrollbar bg-black/20">
                    {terminalLogs.map((log, i) => (
                      <div key={i} className="text-[#8B949E] mb-1">
                        <span className="text-[#484F58] mr-2">$</span>
                        {log}
                      </div>
                    ))}
                    <div className="animate-pulse inline-block w-2 h-4 bg-[#58A6FF] ml-1" />
                  </div>
                </div>
              </div>
            )}
            
            <div className="flex flex-col md:flex-row md:items-center justify-between mt-6 sm:mt-10 pt-6 sm:pt-8 border-t border-[#F3F4F6] gap-6">
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <div className="flex items-center gap-2 text-[#6B7280]">
                  <Zap size={14} className="text-amber-500 sm:size-[16px]" />
                  <span className="text-[10px] sm:text-xs font-medium">Instant Preview</span>
                </div>
                <div className="flex items-center gap-2 text-[#6B7280]">
                  <Shield size={14} className="text-emerald-500 sm:size-[16px]" />
                  <span className="text-[10px] sm:text-xs font-medium">Secure SQLite</span>
                </div>
                <div className="flex items-center gap-2 text-[#6B7280]">
                  <Code2 size={14} className="text-indigo-500 sm:size-[16px]" />
                  <span className="text-[10px] sm:text-xs font-medium">Clean Code</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                {isGenerating && (
                  <button
                    onClick={stopGeneration}
                    className="px-6 py-3 rounded-2xl border border-red-200 text-red-600 hover:bg-red-50 transition-all font-bold text-sm"
                  >
                    Stop
                  </button>
                )}
                <button
                  onClick={generateApp}
                  disabled={isGenerating || !prompt.trim()}
                  className="bg-[#1A1A1A] text-white px-6 sm:px-10 py-3 sm:py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-black hover:shadow-xl transition-all disabled:opacity-50 disabled:scale-100 font-bold text-base sm:text-lg group"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 size={20} className="animate-spin sm:size-[24px]" />
                      Forging...
                    </>
                  ) : (
                    <>
                      <Wand2 size={20} className="group-hover:rotate-12 transition-transform sm:size-[24px]" />
                      Generate App
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Describe', desc: 'Detail your vision, features, and preferred aesthetic.' },
            { title: 'Generate', desc: 'AI processes your request and builds the full-stack code.' },
            { title: 'Deploy', desc: 'View your live app instantly and manage it from your dashboard.' }
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center px-4">
              <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[10px] font-bold text-[#1A1A1A] mb-4 border border-[#E5E7EB]">
                0{i + 1}
              </div>
              <h4 className="font-bold text-[#1A1A1A] mb-2">{step.title}</h4>
              <p className="text-xs text-[#6B7280] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
