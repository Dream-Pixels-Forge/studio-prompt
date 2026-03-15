import React from 'react';
import { ProjectConfig, CustomColors, AppSettings } from '../../../types';
import { SectionManager } from './SectionManager';
import { ColorPaletteManager } from './ColorPaletteManager';
import { Wand2, Key, Cpu, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Tab } from '../../../App';

interface ControlPanelProps {
  config: ProjectConfig;
  setConfig: React.Dispatch<React.SetStateAction<ProjectConfig>>;
  onGenerateAI: () => void;
  isGenerating: boolean;
  activeTab: Tab;
  appSettings: AppSettings;
  setAppSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  t: any;
}

const OPTIONS = {
  providers: ["google", "openrouter"],
  googleModels: ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-1.5-flash", "gemini-3.1-pro-preview", "gemini-3-flash-preview"],
  openrouterModels: ["openrouter/free"],
  scrollytelling: ["None", "Parallax Layers", "Horizontal Scroll Sections", "Sticky Image Masking", "Scroll-Driven Text Reveal"],
  threeDimensions: ["None", "Abstract Shaders (GLSL)", "Spline 3D Integration", "Interactive Particles", "Floating 3D Geometry"],
  uiLibrary: [
    "Shadcn UI (Clean & Accessible)", 
    "HeroUI + Tailwind Variants (Modern)", 
    "Aceternity UI + Magic UI (Heavy FX)", 
    "Shadcn UI + GSAP + Lenis (Awwwards Style)", 
    "Radix UI Primitives (Custom Design)", 
    "Tailwind CSS + Framer Motion (Fluid)", 
    "Mantine (Feature-Rich)", 
    "Park UI + Ark UI (Agnostic)", 
    "Chakra UI v3 + Zag.js (State Machines)", 
    "DaisyUI (Utility-First)"
  ],
  typography: ["Modern Sans + Mono", "Serif Display + Sans", "Grotesk Bold + Light", "Condensed Bold + Wide Mono"],
  colorTheme: ["High Contrast Neon", "Monochrome Minimal", "Earthy & Muted", "Glassmorphism Dark", "Brutalist High-Key", "Custom"],
  microInteractions: ["Subtle & Snappy", "Spring Physics (Bouncy)", "Cinematic & Slow", "None (Raw)"],
  stateManagement: ["Zustand (Lightweight)", "Redux Toolkit (Enterprise)", "Context API (Native)", "Jotai (Atomic)"],
  backendStack: ["Supabase (PostgreSQL)", "Firebase (NoSQL)", "Custom Node/Express", "None (Static/Mock)"],
  security: ["JWT + RBAC + Helmet", "OAuth 2.0 (Google/GitHub)", "Auth.js (NextAuth)", "API Keys + Rate Limiting", "None"],
  deployment: ["Vercel (Edge Functions)", "Netlify", "Cloud Run (Docker)", "AWS Amplify", "GitHub Pages"],
  packageManager: ["npm", "pnpm", "yarn", "bun"],
  models: [
    "gemini-2.5-flash",
    "gemini-2.5-pro",
    "gemini-1.5-flash",
    "gemini-3.1-pro-preview",
    "gemini-3-flash-preview",
  ],
  languages: ["Français", "English", "Español", "Deutsch", "日本語"]
};

const THEME_PALETTES: Record<string, CustomColors> = {
  "High Contrast Neon": { primary: "#D4FF00", secondary: "#FF0055", background: "#050505", text: "#FFFFFF" },
  "Monochrome Minimal": { primary: "#FFFFFF", secondary: "#A1A1AA", background: "#09090B", text: "#FAFAFA" },
  "Earthy & Muted": { primary: "#D4A373", secondary: "#84A98C", background: "#1C1C1C", text: "#F2E8CF" },
  "Glassmorphism Dark": { primary: "#60A5FA", secondary: "#C084FC", background: "#020617", text: "#F8FAFC" },
  "Brutalist High-Key": { primary: "#FF0000", secondary: "#0000FF", background: "#F3F4F6", text: "#000000" },
};

const THEME_AESTHETICS: Record<string, string> = {
  "High Contrast Neon": "Hyper-minimalist, high-contrast, Swiss typography with grainy gradients and glowing neon accents.",
  "Monochrome Minimal": "Ultra-clean, stark black and white, heavy use of negative space, brutalist typography, and subtle borders.",
  "Earthy & Muted": "Warm, organic, natural textures, soft shadows, elegant serif typography, and a calming, grounded atmosphere.",
  "Glassmorphism Dark": "Deep space backgrounds, frosted glass panels, subtle colorful glows, layered depth, and futuristic interfaces.",
  "Brutalist High-Key": "Raw, unpolished, harsh borders, overlapping elements, oversized typography, and high-saturation primary colors.",
};

const Select = ({ label, value, options, onChange }: { label: string, value: string, options: string[], onChange: (v: string) => void }) => (
  <div className="flex flex-col gap-2">
    <label className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">{label}</label>
    <div className="relative">
      <select 
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-black/20 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-chartreuse transition-colors appearance-none font-sans cursor-pointer shadow-inner"
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-chartreuse text-xs">
        ▼
      </div>
    </div>
  </div>
);

export const ControlPanel = ({ 
  config, 
  setConfig, 
  onGenerateAI, 
  isGenerating, 
  activeTab,
  appSettings,
  setAppSettings,
  t
}: ControlPanelProps) => {
  const handleThemeChange = (theme: string) => {
    const newConfig = { ...config, colorTheme: theme };
    if (theme !== "Custom" && THEME_PALETTES[theme]) {
      newConfig.customColors = THEME_PALETTES[theme];
      if (THEME_AESTHETICS[theme]) {
        newConfig.aesthetic = THEME_AESTHETICS[theme];
      }
    }
    setConfig(newConfig);
  };

  const handleCustomColorsChange = (customColors: CustomColors) => {
    setConfig({ ...config, customColors, colorTheme: "Custom" });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Tab Content */}
      <div className="relative">
        <AnimatePresence mode="wait">
          {activeTab === 'identity' && (
            <motion.div
              key="identity"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">{t.projectName}</label>
                <input 
                  value={config.projectName}
                  onChange={e => setConfig({...config, projectName: e.target.value})}
                  className="bg-transparent border-b border-white/10 pb-2 text-2xl font-light text-white focus:outline-none focus:border-chartreuse transition-colors placeholder:text-zinc-700"
                  placeholder="E.g. Aether Dynamics"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">{t.projectBrief}</label>
                <textarea 
                  value={config.projectBrief}
                  onChange={e => setConfig({...config, projectBrief: e.target.value})}
                  className="bg-transparent border-b border-white/10 pb-2 text-sm font-light text-zinc-300 focus:outline-none focus:border-chartreuse transition-colors resize-none h-32 placeholder:text-zinc-700 leading-relaxed custom-scrollbar"
                  placeholder={t.briefPlaceholder}
                />
              </div>
              <button 
                onClick={onGenerateAI}
                disabled={isGenerating}
                className="group relative flex items-center justify-center gap-3 w-full py-4 bg-white/5 hover:bg-chartreuse hover:text-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed border border-white/10 hover:border-chartreuse rounded-lg shadow-sm"
              >
                <Wand2 size={16} className={isGenerating ? 'animate-spin text-chartreuse group-hover:text-black' : 'text-chartreuse group-hover:text-black'} />
                <span className="font-mono text-xs uppercase tracking-widest font-semibold">
                  {isGenerating ? t.analyzing : t.autoConfigure}
                </span>
              </button>
            </motion.div>
          )}

          {activeTab === 'specifications' && (
            <motion.div
              key="specifications"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <div className="flex flex-col gap-6">
                <Select 
                  label={t.uiLibrary} 
                  value={config.uiLibrary} 
                  options={OPTIONS.uiLibrary} 
                  onChange={v => setConfig({...config, uiLibrary: v})} 
                />
                <Select 
                  label={t.typography} 
                  value={config.typographyPairing} 
                  options={OPTIONS.typography} 
                  onChange={v => setConfig({...config, typographyPairing: v})} 
                />
                
                {/* Advanced Color Palette Manager */}
                <ColorPaletteManager 
                  colors={config.customColors} 
                  onChange={handleCustomColorsChange} 
                  t={t}
                />

                <Select 
                  label={t.colorTheme} 
                  value={config.colorTheme} 
                  options={OPTIONS.colorTheme} 
                  onChange={handleThemeChange} 
                />
                
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">{t.aesthetic}</label>
                  <textarea 
                    value={config.aesthetic}
                    onChange={e => setConfig({...config, aesthetic: e.target.value})}
                    className="w-full bg-black/20 border border-white/5 rounded-lg p-4 text-sm text-white focus:outline-none focus:border-chartreuse transition-colors resize-none h-24 placeholder:text-zinc-700 custom-scrollbar shadow-inner"
                    placeholder={t.aestheticPlaceholder}
                  />
                </div>

                <Select 
                  label={t.microInteractions} 
                  value={config.microInteractions} 
                  options={OPTIONS.microInteractions} 
                  onChange={v => setConfig({...config, microInteractions: v})} 
                />
                <Select 
                  label={t.scrollytelling} 
                  value={config.scrollytelling} 
                  options={OPTIONS.scrollytelling} 
                  onChange={v => setConfig({...config, scrollytelling: v})} 
                />
                <Select 
                  label={t.threeDimensions} 
                  value={config.threeDimensions} 
                  options={OPTIONS.threeDimensions} 
                  onChange={v => setConfig({...config, threeDimensions: v})} 
                />
                <Select 
                  label={t.stateManager} 
                  value={config.stateManagement} 
                  options={OPTIONS.stateManagement} 
                  onChange={v => setConfig({...config, stateManagement: v})} 
                />
                <Select 
                  label={t.backendStack} 
                  value={config.backendStack} 
                  options={OPTIONS.backendStack} 
                  onChange={v => setConfig({...config, backendStack: v})} 
                />
                <Select 
                  label={t.security} 
                  value={config.security} 
                  options={OPTIONS.security} 
                  onChange={v => setConfig({...config, security: v})} 
                />
                <Select 
                  label={t.deployment} 
                  value={config.deployment} 
                  options={OPTIONS.deployment} 
                  onChange={v => setConfig({...config, deployment: v})} 
                />
                <Select 
                  label={t.packageManager} 
                  value={config.packageManager} 
                  options={OPTIONS.packageManager} 
                  onChange={v => setConfig({...config, packageManager: v})} 
                />
              </div>
            </motion.div>
          )}

          {activeTab === 'structures' && (
            <motion.div
              key="structures"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <SectionManager 
                sections={config.sections} 
                onChange={sections => setConfig({...config, sections})} 
                t={t}
              />
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-10"
            >
              <div className="space-y-6">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-chartreuse">
                    <Cpu size={14} />
                    <label className="font-mono text-[10px] uppercase tracking-widest">AI Provider</label>
                  </div>
                  <Select 
                    label="" 
                    value={appSettings.provider} 
                    options={OPTIONS.providers} 
                    onChange={v => setAppSettings({...appSettings, provider: v as 'google' | 'openrouter', model: v === 'google' ? 'gemini-2.5-flash' : 'openrouter/free'})} 
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-chartreuse">
                    <Key size={14} />
                    <label className="font-mono text-[10px] uppercase tracking-widest">{t.apiKey}</label>
                  </div>
                  <input 
                    type="password"
                    value={appSettings.apiKey}
                    onChange={e => setAppSettings({...appSettings, apiKey: e.target.value})}
                    className="bg-black/20 border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-chartreuse transition-colors placeholder:text-zinc-700 shadow-inner"
                    placeholder={appSettings.provider === 'google' ? 'Enter Google AI API Key' : 'Enter OpenRouter API Key (Free Models Only)'}
                  />
                  <p className="text-[10px] text-zinc-500 leading-relaxed">
                    {appSettings.provider === 'google' ? 'Get key from ai.google.dev' : 'Get key from openrouter.ai'}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-chartreuse">
                    <Cpu size={14} />
                    <label className="font-mono text-[10px] uppercase tracking-widest">{t.modelSelection}</label>
                  </div>
                  <Select 
                    label="" 
                    value={appSettings.model} 
                    options={appSettings.provider === 'google' ? OPTIONS.googleModels : OPTIONS.openrouterModels} 
                    onChange={v => setAppSettings({...appSettings, model: v})} 
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-chartreuse">
                    <Languages size={14} />
                    <label className="font-mono text-[10px] uppercase tracking-widest">{t.interfaceLanguage}</label>
                  </div>
                  <Select 
                    label="" 
                    value={appSettings.language} 
                    options={OPTIONS.languages} 
                    onChange={v => setAppSettings({...appSettings, language: v})} 
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-white/5">
                <div className="p-4 bg-chartreuse/5 border border-chartreuse/10 rounded-xl">
                  <h4 className="text-xs font-semibold text-chartreuse mb-2 uppercase tracking-wider">{t.systemInfo}</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-zinc-500">{t.version}</span>
                      <span className="text-zinc-300">4.0.2-stable</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-zinc-500">{t.environment}</span>
                      <span className="text-zinc-300">Production</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
