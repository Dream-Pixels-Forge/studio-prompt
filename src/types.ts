export interface Section {
  id: number;
  title: string;
  description: string;
  layoutMode?: string;
}

export interface CustomColors {
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export interface AppSettings {
  apiKey: string;
  provider: 'google' | 'openrouter';
  model: string;
  language: string;
}

export interface ProjectConfig {
  projectName: string;
  projectBrief: string;
  techStack: string;
  uiLibrary: string;
  scrollytelling: string;
  threeDimensions: string;
  aesthetic: string;
  logicLevel: string;
  typographyPairing: string;
  colorTheme: string;
  customColors: CustomColors;
  microInteractions: string;
  stateManagement: string;
  backendStack: string;
  security: string;
  deployment: string;
  packageManager: string;
  sections: Section[];
}
