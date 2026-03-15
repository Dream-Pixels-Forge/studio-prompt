# Studio Prompt

AI-Powered Design Architecture Tool

## Overview

Studio Prompt is an intelligent design configuration tool that helps you generate complete project specifications using AI. Define your project vision through a simple interface and let AI create detailed technical and design specifications including UI libraries, color palettes, typography, layouts, and section structures.

## Features

- **AI-Powered Configuration**: Generate complete design and technical specs using Gemini AI or OpenRouter
- **Dual Provider Support**: Choose between Google Gemini API or OpenRouter (free models)
- **Visual Color Palette Manager**: Interactive color picker with preset themes
- **Section Management**: Add, edit, and organize project sections with layout modes
- **Real-time Preview**: See your generated prompt in a terminal-style output
- **Persistent Settings**: Your API keys and preferences are saved locally
- **Multi-language Interface**: Available in English, French, Spanish, German, and Japanese

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Configuration

1. Open the app at `http://localhost:3000`
2. Go to the **Settings** tab (gear icon)
3. Select your AI provider:
   - **Google Gemini**: Get your API key from [ai.google.dev](https://ai.google.dev)
   - **OpenRouter**: Get your API key from [openrouter.ai](https://openrouter.ai) (free models only)
4. Optionally customize the model and interface language

## Usage

1. **Define Your Project**: Enter project name and brief in the Identity tab
2. **Configure AI Generation**: Adjust tech stack preferences in the Specifications tab
3. **Manage Sections**: Add and organize sections in the Structures tab
4. **Generate**: Click the "Auto-Configure" button to generate AI-powered specs
5. **Export**: Copy or download your generated prompt as Markdown

## Supported Models

### Google Gemini
- `gemini-2.5-flash` (default - best price-performance)
- `gemini-2.5-pro` (advanced reasoning)
- `gemini-1.5-flash` (stable)
- `gemini-3.1-pro-preview` (latest flagship)
- `gemini-3-flash-preview` (new)

### OpenRouter
- `openrouter/free` (with reasoning support)

## Tech Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS
- Motion (Framer Motion)
- Google GenAI SDK

## Project Structure

```
src/
├── components/
│   └── SplashScreen.tsx       # Animated loading screen
├── features/
│   └── prompt-builder/
│       ├── components/
│       │   ├── ControlPanel.tsx       # Main settings panel
│       │   ├── SectionManager.tsx     # Section editor
│       │   ├── TerminalOutput.tsx     # Output display
│       │   └── ColorPaletteManager.tsx
│       └── services/
│           ├── aiService.ts           # Google Gemini integration
│           └── openRouterService.ts   # OpenRouter integration
├── App.tsx
├── types.ts
├── translations.ts
└── main.tsx
```

## License

MIT

## Author

**Dream-Pixels-Forge**

---

Built with AI assistance
