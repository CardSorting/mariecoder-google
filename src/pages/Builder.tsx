import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI, Type } from "@google/genai";
import { Send, Loader2, Sparkles, Wand2, Zap, Shield, Code2 } from 'lucide-react';
import { motion } from 'motion/react';

interface GeneratedCode {
  name: string;
  html: string;
  css: string;
  js: string;
}

export default function Builder() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const navigate = useNavigate();
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  const generateApp = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    try {
      const response = await ai.models.generateContent({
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

      const result = JSON.parse(response.text || '{}') as GeneratedCode;
      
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
    <div className="h-full flex flex-col items-center justify-center p-8 bg-[#F8F9FA]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 border border-indigo-100">
            <Sparkles size={12} />
            AI-Powered Engine
          </div>
          <h2 className="text-5xl font-bold tracking-tight mb-4 text-[#1A1A1A]">What are we building today?</h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Describe your application idea in natural language. Our engine will generate 
            the structure, styling, and logic in seconds.
          </p>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-[32px] p-10 shadow-2xl shadow-black/5 relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 opacity-50 blur-3xl" />
          
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'A minimalist habit tracker with a dark theme and progress charts...'"
              className="w-full h-48 bg-transparent text-2xl font-medium placeholder:text-[#9CA3AF] focus:outline-none resize-none leading-relaxed"
              autoFocus
            />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between mt-10 pt-8 border-t border-[#F3F4F6] gap-6">
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-[#6B7280]">
                  <Zap size={16} className="text-amber-500" />
                  <span className="text-xs font-medium">Instant Preview</span>
                </div>
                <div className="flex items-center gap-2 text-[#6B7280]">
                  <Shield size={16} className="text-emerald-500" />
                  <span className="text-xs font-medium">Secure SQLite</span>
                </div>
                <div className="flex items-center gap-2 text-[#6B7280]">
                  <Code2 size={16} className="text-indigo-500" />
                  <span className="text-xs font-medium">Clean Code</span>
                </div>
              </div>
              
              <button
                onClick={generateApp}
                disabled={isGenerating || !prompt.trim()}
                className="bg-[#1A1A1A] text-white px-10 py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-black hover:shadow-xl transition-all disabled:opacity-50 disabled:scale-100 font-bold text-lg group"
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={24} className="animate-spin" />
                    Forging Application...
                  </>
                ) : (
                  <>
                    <Wand2 size={24} className="group-hover:rotate-12 transition-transform" />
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
