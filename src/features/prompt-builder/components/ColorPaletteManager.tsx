import React, { useRef, useState } from 'react';
import { Upload, Palette, Image as ImageIcon, Pipette } from 'lucide-react';
import { CustomColors } from '../../../types';
import { motion, AnimatePresence } from 'motion/react';

interface ColorPaletteManagerProps {
  colors: CustomColors;
  onChange: (colors: CustomColors) => void;
  t: any;
}

type Mode = 'wheel' | 'image';

export const ColorPaletteManager = ({ colors, onChange, t }: ColorPaletteManagerProps) => {
  const [mode, setMode] = useState<Mode>('wheel');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleColorChange = (key: keyof CustomColors, value: string) => {
    onChange({ ...colors, [key]: value });
  };

  const rgbToHex = (r: number, g: number, b: number) => 
    '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreviewImage(url);
    
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      // Sample colors from different parts of the image to build a palette
      // 1. Center (Primary)
      const p1 = ctx.getImageData(img.width * 0.5, img.height * 0.5, 1, 1).data;
      // 2. Top Right (Secondary)
      const p2 = ctx.getImageData(img.width * 0.8, img.height * 0.2, 1, 1).data;
      // 3. Bottom Left (Background - usually darker/lighter)
      const p3 = ctx.getImageData(img.width * 0.2, img.height * 0.8, 1, 1).data;
      // 4. Top Left (Text - contrast)
      const p4 = ctx.getImageData(img.width * 0.1, img.height * 0.1, 1, 1).data;

      onChange({
        primary: rgbToHex(p1[0], p1[1], p1[2]),
        secondary: rgbToHex(p2[0], p2[1], p2[2]),
        background: rgbToHex(p3[0], p3[1], p3[2]),
        text: rgbToHex(p4[0], p4[1], p4[2]),
      });
      
      // We don't revoke the URL immediately so the preview can use it
    };
    img.src = url;
  };

  return (
    <div className="col-span-1 md:col-span-2 space-y-4 bg-surface border border-white/10 p-5">
      <div className="flex items-center justify-between mb-2">
        <label className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-2">
          <Palette size={12} /> {t.colorArch}
        </label>
        <div className="flex bg-black/50 border border-white/10 p-1">
          <button 
            onClick={() => setMode('wheel')}
            className={`px-3 py-1 font-mono text-[10px] uppercase tracking-widest transition-colors ${mode === 'wheel' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            {t.manual}
          </button>
          <button 
            onClick={() => setMode('image')}
            className={`px-3 py-1 font-mono text-[10px] uppercase tracking-widest transition-colors ${mode === 'image' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            {t.extract}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'wheel' ? (
          <motion.div 
            key="wheel"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {Object.entries(colors).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-zinc-400 capitalize">{t[key] || key}</span>
                  <span className="font-mono text-[10px] text-zinc-600">{value}</span>
                </div>
                <div className="relative h-10 w-full rounded-none border border-white/10 overflow-hidden group cursor-pointer">
                  <input 
                    type="color" 
                    value={value}
                    onChange={(e) => handleColorChange(key as keyof CustomColors, e.target.value)}
                    className="absolute inset-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] cursor-pointer"
                  />
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-[2px]">
                    <Pipette size={14} className="text-white drop-shadow-md" />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="image"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="space-y-4"
          >
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="relative border border-dashed border-white/20 hover:border-chartreuse bg-black/20 h-32 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors group overflow-hidden"
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                className="hidden" 
              />
              {previewImage ? (
                <>
                  <img src={previewImage} alt="Palette inspiration" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-opacity" />
                  <div className="relative z-10 bg-black/80 backdrop-blur-md px-4 py-2 border border-white/10 flex items-center gap-2">
                    <ImageIcon size={14} className="text-chartreuse" />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white">{t.changeImage}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-chartreuse/10 transition-colors">
                    <ImageIcon size={18} className="text-zinc-400 group-hover:text-chartreuse transition-colors" />
                  </div>
                  <div className="text-center">
                    <p className="font-sans text-sm text-white font-medium">{t.uploadInspiration}</p>
                    <p className="font-mono text-[10px] text-zinc-500 mt-1 uppercase tracking-widest">{t.aiExtract}</p>
                  </div>
                </>
              )}
            </div>

            {/* Preview extracted colors */}
            <div className="flex h-8 w-full border border-white/10">
              <div className="flex-1 transition-colors duration-500" style={{ backgroundColor: colors.primary }} title={`Primary: ${colors.primary}`} />
              <div className="flex-1 transition-colors duration-500" style={{ backgroundColor: colors.secondary }} title={`Secondary: ${colors.secondary}`} />
              <div className="flex-1 transition-colors duration-500" style={{ backgroundColor: colors.background }} title={`Background: ${colors.background}`} />
              <div className="flex-1 transition-colors duration-500" style={{ backgroundColor: colors.text }} title={`Text: ${colors.text}`} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
