import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI, Type } from "@google/genai";
import { Send, Loader2, Sparkles, Wand2, Zap, Shield, Code2, FileCode, FileJson, FileText, ChevronRight, Folder, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import Editor from '@monaco-editor/react';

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
  const currentFile = files.find(f => f.name === activeFile) || files[0];

  return (
    <div className="flex h-[400px] sm:h-[600px] bg-[#1E1E1E] rounded-3xl overflow-hidden border border-white/5 shadow-2xl flex-col md:flex-row">
      {/* Sidebar / Explorer */}
      <div className={`${isExplorerOpen ? 'w-full md:w-64' : 'w-0 md:w-12'} bg-[#181818] border-r border-white/5 flex flex-col transition-all duration-300 overflow-hidden relative`}>
        <div className="p-4 border-b border-white/5 flex items-center justify-between min-w-[200px]">
          <div className="flex items-center gap-2">
            <Folder size={14} className="text-indigo-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Explorer</span>
          </div>
          <button 
            onClick={() => setIsExplorerOpen(false)}
            className="md:hidden p-1 text-white/40 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto py-2 min-w-[200px]">
          <div className="px-4 py-2 flex items-center gap-2 text-[10px] text-white/20 uppercase tracking-widest font-bold">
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
                  ? 'bg-indigo-500/10 text-indigo-400 border-r-2 border-indigo-500' 
                  : 'text-white/40 hover:bg-white/5 hover:text-white/60'
              }`}
            >
              {file.icon}
              <span className="truncate">{file.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-10 bg-[#181818] border-b border-white/5 flex items-center px-4 gap-4 overflow-x-auto custom-scrollbar no-scrollbar">
          <button 
            onClick={() => setIsExplorerOpen(!isExplorerOpen)}
            className="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded transition-colors"
            title="Toggle Explorer"
          >
            <Menu size={14} />
          </button>
          <div className="h-4 w-[1px] bg-white/10 mx-1" />
          {files.map((file) => (
            <button
              key={file.name}
              onClick={() => onFileSelect(file.name)}
              className={`flex items-center gap-2 px-3 h-full text-[10px] font-medium transition-colors whitespace-nowrap border-b-2 ${
                activeFile === file.name 
                  ? 'text-white border-indigo-500 bg-[#1E1E1E]' 
                  : 'text-white/30 border-transparent hover:text-white/60'
              }`}
            >
              {file.icon}
              {file.name}
            </button>
          ))}
        </div>
        <div className="flex-1 relative">
          <Editor
            height="100%"
            theme="vs-dark"
            language={currentFile.language}
            value={currentFile.content}
            options={{
              fontSize: 12,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              lineNumbers: 'on',
              renderWhitespace: 'none',
              fontFamily: 'JetBrains Mono, monospace',
              padding: { top: 20 },
              readOnly: true,
              domReadOnly: true
            }}
          />
          {!currentFile.content && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#1E1E1E]/80 backdrop-blur-sm">
              <div className="text-center">
                <Loader2 size={32} className="animate-spin text-indigo-500 mx-auto mb-4" />
                <p className="text-xs text-white/40 font-mono italic">Waiting for Heroic Spark...</p>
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
  const navigate = useNavigate();
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  const extractPartialCode = (jsonStr: string) => {
    const unescape = (str: string) => {
      return str
        .replace(/\\n/g, '\n')
        .replace(/\\t/g, '\t')
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, '\\');
    };

    const htmlMatch = jsonStr.match(/"html":\s*"((?:[^"\\]|\\.)*)/);
    const cssMatch = jsonStr.match(/"css":\s*"((?:[^"\\]|\\.)*)/);
    const jsMatch = jsonStr.match(/"js":\s*"((?:[^"\\]|\\.)*)/);

    return {
      html: htmlMatch ? unescape(htmlMatch[1]) : '',
      css: cssMatch ? unescape(cssMatch[1]) : '',
      js: jsMatch ? unescape(jsMatch[1]) : '',
    };
  };

  const generateApp = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setStreamingCode({ html: '', css: '', js: '' });
    setStatus('Summoning Heroic Intent...');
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
      for await (const chunk of responseStream) {
        const text = chunk.text;
        if (text) {
          fullText += text;
          const partial = extractPartialCode(fullText);
          setStreamingCode(partial);
          
          if (partial.js) setStatus('Infusing Logic (JS)...');
          else if (partial.css) setStatus('Styling the Soul (CSS)...');
          else if (partial.html) setStatus('Structuring Reality (HTML)...');
          else setStatus('Forging Foundation...');
        }
      }

      setStatus('Purifying System (Finalizing)...');
      const result = JSON.parse(fullText || '{}') as GeneratedCode;
      
      setStatus('Ascending to Monolith (Saving)...');
      // Save to database
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: result.name,
          prompt: prompt,
          html: result.html,
          css: result.css,
          js: result.js
        })
      });
      const data = await res.json();
      
      // Navigate to project view
      navigate(`/project/${data.id}`);
    } catch (error) {
      console.error("Generation failed", error);
      alert("Failed to generate app. Please try again.");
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
