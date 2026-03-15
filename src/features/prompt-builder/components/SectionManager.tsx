import React, { useState, useRef, useEffect } from 'react';
import { Section } from '../../../types';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, ChevronDown, ArrowUp, ArrowDown } from 'lucide-react';

interface SectionManagerProps {
  sections: Section[];
  onChange: (sections: Section[]) => void;
  t: any;
}

const getSectionType = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes('nav') || t.includes('header')) return 'nav';
  if (t.includes('hero')) return 'hero';
  if (t.includes('feature') || t.includes('capabilit') || t.includes('service')) return 'features';
  if (t.includes('contact')) return 'contact';
  if (t.includes('testimon') || t.includes('review')) return 'testimonials';
  if (t.includes('footer')) return 'footer';
  return null;
};

const LAYOUT_OPTIONS: Record<string, string[]> = {
  nav: ["Floating Glassmorphism", "Sticky Minimal", "Mega Menu (Full Screen)", "Sidebar (Left/Right)", "Hidden (Reveal on Scroll Up)"],
  hero: ["Animated Video Sequences", "Static Image", "Grainy Gradient", "3D Spline Canvas", "Solid Color"],
  features: ["Bento Grid", "Alternating Zig-Zag", "Horizontal Scroll (Sticky)", "Accordion / Tabs", "3D Card Carousel"],
  contact: ["Simple Form", "Split Layout (Info + Form)", "Map + Form", "Terminal Style Form"],
  testimonials: ["Grid", "Carousel", "Marquee", "Single Featured", "Masonry"],
  footer: ["Minimal (Links only)", "Fat Footer (Multi-column)", "Reveal (Sticky bottom)", "Brutalist (Oversized Typography)"]
};

const PREDEFINED_SECTIONS = [
  { title: 'Navigation', description: 'Top navigation bar with logo and links.' },
  { title: 'Hero Section', description: 'Main landing area with headline and call to action.' },
  { title: 'Features', description: 'Highlighting key capabilities and benefits.' },
  { title: 'Testimonials', description: 'Social proof and user reviews.' },
  { title: 'Contact', description: 'Form and information for getting in touch.' },
  { title: 'Footer', description: 'Bottom section with links, copyright, and newsletter.' },
  { title: 'Custom Section', description: 'A blank section for custom content.' }
];

export const SectionManager = ({ sections, onChange, t }: SectionManagerProps) => {
  const [showAddMenu, setShowAddMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowAddMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const addSection = (template?: { title: string, description: string }) => {
    if (template) {
      onChange([...sections, { id: Date.now(), title: template.title, description: template.description }]);
    } else {
      onChange([...sections, { id: Date.now(), title: t.newSection, description: '' }]);
    }
    setShowAddMenu(false);
  };

  const updateSection = (id: number, field: keyof Section, value: string) => {
    onChange(sections.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const removeSection = (id: number) => {
    onChange(sections.filter(s => s.id !== id));
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newSections = [...sections];
    if (direction === 'up' && index > 0) {
      [newSections[index - 1], newSections[index]] = [newSections[index], newSections[index - 1]];
      onChange(newSections);
    } else if (direction === 'down' && index < sections.length - 1) {
      [newSections[index + 1], newSections[index]] = [newSections[index], newSections[index + 1]];
      onChange(newSections);
    }
  };

  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout">
        {sections.map((section, index) => {
          const sectionType = getSectionType(section.title);
          
          return (
            <motion.div 
              layout 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95 }} 
              key={section.id} 
              className="group relative bg-surface border border-white/5 p-5 hover:border-white/20 transition-colors"
            >
              <div className="absolute -left-px top-0 bottom-0 w-0.5 bg-chartreuse scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
              
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3 flex-1">
                  <span className="font-mono text-[10px] text-zinc-600">{(index + 1).toString().padStart(2, '0')}</span>
                  <input 
                    value={section.title} 
                    onChange={(e) => updateSection(section.id, 'title', e.target.value)} 
                    className="bg-transparent text-white font-medium focus:outline-none text-sm tracking-tight w-full placeholder:text-zinc-700" 
                    placeholder={t.sectionTitle}
                  />
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => moveSection(index, 'up')} 
                    disabled={index === 0}
                    className="text-zinc-600 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-600 transition-colors p-1"
                    title={t.moveUp}
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button 
                    onClick={() => moveSection(index, 'down')} 
                    disabled={index === sections.length - 1}
                    className="text-zinc-600 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-600 transition-colors p-1"
                    title={t.moveDown}
                  >
                    <ArrowDown size={14} />
                  </button>
                  <div className="w-px h-3 bg-white/10 mx-1" />
                  <button 
                    onClick={() => removeSection(section.id)} 
                    className="text-zinc-600 hover:text-red-500 transition-colors p-1"
                    title={t.removeSection}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <textarea 
                value={section.description} 
                onChange={(e) => updateSection(section.id, 'description', e.target.value)} 
                className="w-full bg-transparent text-sm text-zinc-400 focus:outline-none resize-none h-12 leading-relaxed placeholder:text-zinc-700" 
                placeholder={t.sectionDesc}
              />
              {sectionType && (
                <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    {sectionType === 'nav' ? 'Navigation' : sectionType.charAt(0).toUpperCase() + sectionType.slice(1)} {t.layoutMode}
                  </label>
                  <div className="relative">
                    <select 
                      value={section.layoutMode || LAYOUT_OPTIONS[sectionType][0]}
                      onChange={(e) => updateSection(section.id, 'layoutMode', e.target.value)}
                      className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-chartreuse transition-colors appearance-none font-sans cursor-pointer"
                    >
                      {LAYOUT_OPTIONS[sectionType].map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-chartreuse text-[10px]">
                      ▼
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
      <div className="relative" ref={menuRef}>
        <button 
          onClick={() => setShowAddMenu(!showAddMenu)} 
          className="w-full py-4 border border-dashed border-white/10 text-zinc-500 hover:text-chartreuse hover:border-chartreuse transition-colors flex items-center justify-center gap-2"
        >
          <Plus size={16} />
          <span className="font-mono text-xs uppercase tracking-widest">{t.addSection}</span>
          <ChevronDown size={14} className={`transition-transform ${showAddMenu ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {showAddMenu && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute bottom-full left-0 w-full mb-2 bg-zinc-900 border border-white/10 shadow-xl overflow-hidden z-10"
            >
              <div className="max-h-60 overflow-y-auto custom-scrollbar">
                {PREDEFINED_SECTIONS.map((template) => (
                  <button
                    key={template.title}
                    onClick={() => addSection(template)}
                    className="w-full text-left px-4 py-3 hover:bg-white/5 border-b border-white/5 last:border-0 transition-colors flex flex-col gap-1"
                  >
                    <span className="text-sm text-white font-medium">{template.title}</span>
                    <span className="text-xs text-zinc-500">{template.description}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
