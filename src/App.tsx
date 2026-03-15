import React, { useState, useEffect } from 'react';
import { ProjectConfig, AppSettings } from './types';
import { ControlPanel } from './features/prompt-builder/components/ControlPanel';
import { TerminalOutput } from './features/prompt-builder/components/TerminalOutput';
import { generateDesignConfig } from './features/prompt-builder/services/aiService';
import { generateDesignConfigOpenRouter } from './features/prompt-builder/services/openRouterService';
import { Layers, Settings2, Code2, Sparkles, Settings } from 'lucide-react';
import { translations } from './translations';
import { SplashScreen } from './components/SplashScreen';

export type Tab = 'identity' | 'specifications' | 'structures' | 'settings';

const STORAGE_KEY = 'studio-prompt-settings';
const CONFIG_KEY = 'studio-prompt-config';

const INITIAL_CONFIG: ProjectConfig = {
  projectName: "Aether Dynamics",
  projectBrief: "Une plateforme SaaS minimaliste pour la gestion de workflows créatifs.",
  techStack: "React 19 + Vite + TS + Tailwind + Motion",
  uiLibrary: "Shadcn UI (Clean & Accessible)",
  scrollytelling: "Smooth Scroll (Lenis) + Reveal on Scroll",
  threeDimensions: "None",
  aesthetic: "Hyper-minimalist, high-contrast, Swiss typography with grainy gradients",
  logicLevel: "Advanced (State & API)",
  typographyPairing: "Modern Sans + Mono",
  colorTheme: "High Contrast Neon",
  customColors: {
    primary: "#D4FF00",
    secondary: "#FF0055",
    background: "#050505",
    text: "#FFFFFF"
  },
  microInteractions: "Subtle & Snappy",
  stateManagement: "Zustand (Lightweight)",
  backendStack: "Supabase (PostgreSQL)",
  security: "JWT + RBAC + Helmet",
  deployment: "Vercel (Edge Functions)",
  packageManager: "pnpm",
  sections: [
    { id: 1, title: "Global Layout", description: "Custom scrollbar, smooth-scroll (Lenis), and a global noise overlay for texture." },
    { id: 2, title: "Navigation", description: "Floating glass morphism bar with magnetic hover effects.", layoutMode: "Floating Glassmorphism" },
    { id: 3, title: "Hero Section", description: "Typography-first layout. Large-scale split text animation.", layoutMode: "Animated Video Sequences" },
    { id: 4, title: "Capabilities", description: "Bento grid with hover-aware lighting effects.", layoutMode: "Bento Grid" },
    { id: 5, title: "Footer", description: "Large typography footer with social links and newsletter.", layoutMode: "Reveal (Sticky bottom)" }
  ]
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [config, setConfig] = useState<ProjectConfig>(() => {
    const saved = localStorage.getItem(CONFIG_KEY);
    return saved ? JSON.parse(saved) : INITIAL_CONFIG;
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('identity');
  const [appSettings, setAppSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {
      apiKey: '',
      provider: 'google',
      model: 'gemini-2.5-flash',
      language: 'Français'
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appSettings));
  }, [appSettings]);

  useEffect(() => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  }, [config]);

  const t = translations[appSettings.language] || translations["English"];

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    try {
      const aiData = appSettings.provider === 'openrouter'
        ? await generateDesignConfigOpenRouter(config.projectName, config.projectBrief, appSettings)
        : await generateDesignConfig(config.projectName, config.projectBrief, appSettings);
      setConfig(prev => ({
        ...prev,
        ...aiData,
        sections: aiData.sections?.map((s: any, i: number) => ({ ...s, id: Date.now() + i })) || prev.sections
      }));
    } catch (error) {
      console.error("AI Generation failed", error);
      alert("Failed to generate config. Check console or API key.");
    } finally {
      setIsGenerating(false);
    }
  };

  const generatePromptText = () => {
    return `### PROJECT MANIFESTO: ${config.projectName.toUpperCase()}
**Brief:** ${config.projectBrief}

#### 1. TECH STACK & ARCHITECTURE
- **Core:** ${config.techStack}
- **UI Base:** ${config.uiLibrary}
- **State Management:** ${config.stateManagement}
- **Backend Stack:** ${config.backendStack}
- **Security:** ${config.security}
- **Logic:** ${config.logicLevel}

#### 2. DEPLOYMENT & OPS
- **Platform:** ${config.deployment}
- **Package Manager:** ${config.packageManager}

#### 3. DESIGN SYSTEM (DNA)
- **Aesthetic:** ${config.aesthetic}
- **Color Theme:** ${config.colorTheme}
- **Exact Palette:** Primary (${config.customColors.primary}), Secondary (${config.customColors.secondary}), Background (${config.customColors.background}), Text (${config.customColors.text})
- **Typography:** ${config.typographyPairing}
- **Interactions:** ${config.scrollytelling} ${config.threeDimensions !== 'None' ? '+ ' + config.threeDimensions : ''}
- **Micro-interactions:** ${config.microInteractions}

#### 3. COMPONENT BLUEPRINTS
${config.sections.map((s, i) => `[SECTION ${i + 1}: ${s.title.toUpperCase()}]
- Description: ${s.description}${s.layoutMode ? `\n- Layout Mode: ${s.layoutMode}` : ''}`).join('\n\n')}

#### 4. PERFORMANCE & POLISH
- 100/100 Lighthouse Score target.
- Use 'lucide-react' for iconography.
- Implement responsive design (Mobile-first).

---
**Instruction:** Act as an expert. Write clean, modular, and DRY code. Start with the 'App.tsx' and core styles.`;
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      
      <div className="flex h-screen w-full overflow-hidden bg-[#0a0a0a] text-white font-sans selection:bg-chartreuse selection:text-black">
      
      {/* Activity Bar (Leftmost narrow sidebar) */}
      <div className="w-16 flex flex-col items-center py-6 border-r border-white/5 bg-black/40 z-20">
        <div className="w-8 h-8 rounded-lg bg-chartreuse flex items-center justify-center mb-8 shadow-[0_0_15px_rgba(212,255,0,0.2)]">
          <Sparkles size={16} className="text-black" />
        </div>
        
        <div className="flex flex-col gap-4 w-full px-2">
          <button 
            onClick={() => setActiveTab('identity')}
            className={`w-full aspect-square rounded-xl flex items-center justify-center transition-all ${activeTab === 'identity' ? 'bg-white/10 text-chartreuse shadow-inner' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
            title={t.identity}
          >
            <Code2 size={20} strokeWidth={1.5} />
          </button>
          <button 
            onClick={() => setActiveTab('specifications')}
            className={`w-full aspect-square rounded-xl flex items-center justify-center transition-all ${activeTab === 'specifications' ? 'bg-white/10 text-chartreuse shadow-inner' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
            title={t.specifications}
          >
            <Settings2 size={20} strokeWidth={1.5} />
          </button>
          <button 
            onClick={() => setActiveTab('structures')}
            className={`w-full aspect-square rounded-xl flex items-center justify-center transition-all ${activeTab === 'structures' ? 'bg-white/10 text-chartreuse shadow-inner' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
            title={t.structures}
          >
            <Layers size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-auto flex flex-col gap-4 w-full px-2">
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full aspect-square rounded-xl flex items-center justify-center transition-all ${activeTab === 'settings' ? 'bg-white/10 text-chartreuse shadow-inner' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
            title={t.settings}
          >
            <Settings size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Settings Panel (Middle column) */}
      <div className="w-[420px] flex flex-col border-r border-white/5 bg-[#0f0f11] z-10 shadow-2xl relative">
        <header className="px-8 py-6 border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-10">
          <h1 className="text-xl font-semibold tracking-tight text-white flex items-center gap-2">
            STUDIO<span className="text-chartreuse">.</span>PROMPT
          </h1>
          <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest mt-1">{t.version} 4.0.2</p>
        </header>
        
        <div className="flex-1 overflow-y-auto terminal-scroll p-8">
          <ControlPanel 
            config={config} 
            setConfig={setConfig} 
            onGenerateAI={handleGenerateAI} 
            isGenerating={isGenerating}
            activeTab={activeTab}
            appSettings={appSettings}
            setAppSettings={setAppSettings}
            t={t}
          />
        </div>
      </div>

      {/* Terminal Output (Right column) */}
      <div className="flex-1 min-w-0 bg-[#050505] relative">
        <TerminalOutput promptText={generatePromptText()} isGenerating={isGenerating} t={t} />
      </div>
    </div>
    </>
  );
}