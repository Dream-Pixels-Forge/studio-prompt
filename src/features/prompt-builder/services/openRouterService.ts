import { ProjectConfig, AppSettings } from "../../../types";

export const generateDesignConfigOpenRouter = async (
  projectName: string,
  projectBrief: string,
  settings: AppSettings
): Promise<Partial<ProjectConfig>> => {
  const apiKey = settings.apiKey;
  
  if (!apiKey) {
    throw new Error("OpenRouter API key is required");
  }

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

  const userPrompt = `Projet: ${projectName}. 
Brief: ${projectBrief}. 
Langue de sortie souhaitée pour les descriptions : ${settings.language}.

Génère une configuration complète incluant l'esthétique, la stack technique, une palette de couleurs personnalisée et une structure de sections détaillée avec des modes de mise en page spécifiques.
Réponds UNIQUEMENT en JSON valide avec ce schema :
{
  "aesthetic": "string",
  "scrollytelling": "string",
  "threeDimensions": "string",
  "uiLibrary": "string",
  "typographyPairing": "string",
  "colorTheme": "string",
  "microInteractions": "string",
  "stateManagement": "string",
  "backendStack": "string",
  "security": "string",
  "deployment": "string",
  "packageManager": "string",
  "customColors": {
    "primary": "string",
    "secondary": "string",
    "background": "string",
    "text": "string"
  },
  "sections": [
    {
      "title": "string",
      "description": "string",
      "layoutMode": "string"
    }
  ]
}`;

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": window.location.origin,
      "X-Title": "Studio Prompt"
    },
    body: JSON.stringify({
      model: settings.model || "openrouter/free",
      messages: [
        { role: "system", content: systemInstruction },
        { role: "user", content: userPrompt }
      ],
      reasoning: { enabled: true }
    })
  });

  if (!response.ok) {
    const error = await response.json();
    console.error("OpenRouter error:", error);
    throw new Error(error.error?.message || error.error?.code || `OpenRouter API error: ${response.status}`);
  }

  const data = await response.json();
  let content = data.choices?.[0]?.message?.content;
  
  if (!content) throw new Error("No response from OpenRouter");
  
  // Clean up markdown code blocks if present
  content = content.replace(/^```json\n?/, '').replace(/\n?```$/, '').trim();
  
  return JSON.parse(content);
};
