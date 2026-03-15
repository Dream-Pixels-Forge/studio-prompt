import React, { useState, useEffect, useRef } from 'react';
import { Copy, Check, Terminal, FileCode2, Download } from 'lucide-react';

interface TerminalOutputProps {
  promptText: string;
  isGenerating?: boolean;
  t: any;
}

export const TerminalOutput = ({ promptText, isGenerating, t }: TerminalOutputProps) => {
  const [copied, setCopied] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const previousTextRef = useRef('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    const blob = new Blob([promptText], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PROMPT.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (isGenerating) return;

    const prev = previousTextRef.current;
    previousTextRef.current = promptText;

    // If the change is small (user typing manually), update instantly to avoid flashing
    if (prev && Math.abs(prev.length - promptText.length) < 50) {
      setDisplayedText(promptText);
      return;
    }

    // Typewriter effect for initial load or large changes (AI generation)
    let i = 0;
    setDisplayedText('');
    
    const interval = setInterval(() => {
      i += 15; // Type 15 characters per tick for a fast, satisfying terminal feel
      setDisplayedText(promptText.slice(0, i));
      
      // Auto-scroll to bottom while typing
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }

      if (i >= promptText.length) {
        setDisplayedText(promptText);
        clearInterval(interval);
      }
    }, 10);

    return () => clearInterval(interval);
  }, [promptText, isGenerating]);

  return (
    <div className="h-full flex flex-col bg-[#050505] relative">
      {/* Editor Tabs */}
      <div className="flex items-center bg-[#0a0a0a] border-b border-white/5 pt-2 px-2">
        <div className="flex items-center gap-2 px-4 py-2 bg-[#050505] border-t border-x border-white/5 rounded-t-md text-chartreuse">
          <FileCode2 size={14} />
          <span className="font-mono text-xs tracking-wide">{t.outputFile}</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-[#050505]">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-chartreuse animate-pulse shadow-[0_0_8px_rgba(212,255,0,0.5)]" />
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">{t.systemReady}</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleExport}
            disabled={isGenerating}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md"
          >
            <Download size={14} />
            <span className="font-mono text-[10px] uppercase tracking-widest">{t.exportMd}</span>
          </button>
          <button 
            onClick={handleCopy}
            disabled={isGenerating}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md"
          >
            {copied ? <Check size={14} className="text-chartreuse" /> : <Copy size={14} />}
            <span className="font-mono text-[10px] uppercase tracking-widest">{copied ? t.copied : t.copyPrompt}</span>
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 lg:p-10 terminal-scroll relative">
        {/* Line numbers background */}
        <div className="absolute left-0 top-0 bottom-0 w-12 border-r border-white/5 bg-black/20 pointer-events-none hidden md:block" />
        
        {isGenerating ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-chartreuse bg-[#050505]/80 backdrop-blur-sm z-10">
            <Terminal className="animate-bounce" size={32} />
            <span className="font-mono text-xs uppercase tracking-widest animate-pulse">{t.compiling}</span>
          </div>
        ) : (
          <div className="pl-0 md:pl-10">
            <pre className="font-mono text-[13px] leading-relaxed text-zinc-300 whitespace-pre-wrap">
              {displayedText}
              <span className="inline-block w-2 h-4 ml-1 bg-chartreuse animate-pulse align-middle" />
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
