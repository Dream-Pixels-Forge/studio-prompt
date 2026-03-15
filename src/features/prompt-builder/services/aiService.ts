import { GoogleGenAI, Type } from "@google/genai";
import { ProjectConfig, AppSettings } from "../../../types";

export const generateDesignConfig = async (
  projectName: string, 
  projectBrief: string,
  settings: AppSettings
): Promise<Partial<ProjectConfig>> => {
  const apiKey = settings.apiKey || import.meta.env.VITE_GEMINI_API_KEY || '';
  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `Tu es un Senior Creative Technologist et Design Architect. 
Ta mission est de transformer un brief de projet en une architecture design et technique de pointe.

OPTIONS DISPONIBLES (choisis parmi celles-ci pour la cohérence) :
- UI Library: Shadcn UI (Clean & Accessible), HeroUI (Modern & Vibrant), Chakra UI (Flexible), Tailwind UI (Utility-First), Headless UI (Unstyled)
- Typography: Modern Sans + Mono, Serif Display + Sans, Geometric Sans (Inter/Outfit), Swiss Style (Helvetica/Akzidenz), Brutalist Mono
- Color Theme: High Contrast Neon, Monochrome Minimal, Earthy & Muted, Glassmorphism Dark, Brutalist High-Key
- Micro-Interactions: Subtle & Snappy, Spring Physics (Bouncy), Cinematic & Slow, None (Raw)
- Scrollytelling: Smooth Scroll (Lenis) + Reveal on Scroll, Parallax Layers, Horizontal Section Wipe, None
- 3D Style: Spline Interactive, Three.js Particles, CSS 3D Transforms, None
- State Management: Zustand (Lightweight), Redux Toolkit (Enterprise), Context API (Native), Jotai (Atomic)
- Backend Stack: Supabase (PostgreSQL), Firebase (NoSQL), Custom Node/Express, None (Static/Mock)
- Security: JWT + RBAC + Helmet, OAuth 2.0 (Google/GitHub), Auth.js (NextAuth), API Keys + Rate Limiting, None
- Deployment: Vercel (Edge Functions), Netlify, Cloud Run (Docker), AWS Amplify, GitHub Pages
- Package Manager: npm, pnpm, yarn, bun

LAYOUT MODES PAR TYPE DE SECTION :
- nav: Floating Glassmorphism, Sticky Minimal, Mega Menu (Full Screen), Sidebar (Left/Right), Hidden (Reveal on Scroll Up)
- hero: Animated Video Sequences, Static Image, Grainy Gradient, 3D Spline Canvas, Solid Color
- features: Bento Grid, Alternating Zig-Zag, Horizontal Scroll (Sticky), Accordion / Tabs, 3D Card Carousel
- contact: Simple Form, Split Layout (Info + Form), Map + Form, Terminal Style Form
- testimonials: Grid, Carousel, Marquee, Single Featured, Masonry
- footer: Minimal (Links only), Fat Footer (Multi-column), Reveal (Sticky bottom), Brutalist (Oversized Typography)

CONSIGNES :
1. Génère des couleurs hexadécimales précises pour 'customColors' qui correspondent au thème choisi.
2. Pour chaque section, choisis un 'layoutMode' approprié parmi la liste ci-dessus.
3. Sois créatif et avant-gardiste.`;

  const prompt = `Projet: ${projectName}. 
Brief: ${projectBrief}. 
Langue de sortie souhaitée pour les descriptions : ${settings.language}.

Génère une configuration complète incluant l'esthétique, la stack technique, une palette de couleurs personnalisée et une structure de sections détaillée avec des modes de mise en page spécifiques.`;

  const response = await ai.models.generateContent({
    model: settings.model || "gemini-2.5-flash",
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          aesthetic: { type: Type.STRING },
          scrollytelling: { type: Type.STRING },
          threeDimensions: { type: Type.STRING },
          uiLibrary: { type: Type.STRING },
          typographyPairing: { type: Type.STRING },
          colorTheme: { type: Type.STRING },
          microInteractions: { type: Type.STRING },
          stateManagement: { type: Type.STRING },
          backendStack: { type: Type.STRING },
          security: { type: Type.STRING },
          deployment: { type: Type.STRING },
          packageManager: { type: Type.STRING },
          customColors: {
            type: Type.OBJECT,
            properties: {
              primary: { type: Type.STRING },
              secondary: { type: Type.STRING },
              background: { type: Type.STRING },
              text: { type: Type.STRING }
            },
            required: ["primary", "secondary", "background", "text"]
          },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                layoutMode: { type: Type.STRING }
              },
              required: ["title", "description", "layoutMode"]
            }
          }
        },
        required: ["aesthetic", "scrollytelling", "threeDimensions", "uiLibrary", "typographyPairing", "colorTheme", "microInteractions", "stateManagement", "backendStack", "security", "deployment", "packageManager", "customColors", "sections"]
      }
    }
  });

  if (!response.text) throw new Error("No response from AI");
  return JSON.parse(response.text);
};
