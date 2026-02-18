// packages/config/theme.types.ts

export interface ColorPalette {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  accent: string;
}

export interface ModuleColors {
  innovation: string;
  jobs: string;
  announcements: string;
  documents: string;
  workflows: string;
  birthdays: string;
  directory: string;
}

export interface SurfaceColors {
  background: string;
  surface: string;
  surfaceHover: string;
  border: string;
  borderLight: string;
}

export interface TextColors {
  primary: string;
  secondary: string;
  hint: string;
  inverse: string;
}

export interface StatusColors {
  success: string;
  warning: string;
  error: string;
  info: string;
}

export interface TypographyConfig {
  fontFamily: string;
  fontSize: string;
}

export interface BrandingConfig {
  logoUrl?: string;
  faviconUrl?: string;
  companyName: string;
  showPoweredBy: boolean;  // false for enterprise
}

export interface WorkNestTheme {
  colors: ColorPalette;
  modules: ModuleColors;
  surfaces: SurfaceColors;
  text: TextColors;
  status: StatusColors;
  typography: TypographyConfig;
  branding: BrandingConfig;
  borderRadius: string;
  borderRadiusLarge: string;
}

// Default WorkNest theme
export const DEFAULT_THEME: WorkNestTheme = {
  colors: {
    primary: '#2196f3',
    primaryDark: '#1976d2',
    primaryLight: '#64b5f6',
    secondary: '#ff9800',
    accent: '#00bcd4'
  },
  modules: {
    innovation: '#9c27b0',
    jobs: '#2196f3',
    announcements: '#f44336',
    documents: '#4caf50',
    workflows: '#ff9800',
    birthdays: '#e91e63',
    directory: '#607d8b'
  },
  surfaces: {
    background: '#f5f5f5',
    surface: '#ffffff',
    surfaceHover: '#fafafa',
    border: '#e0e0e0',
    borderLight: '#f0f0f0'
  },
  text: {
    primary: '#333333',
    secondary: '#666666',
    hint: '#999999',
    inverse: '#ffffff'
  },
  status: {
    success: '#4caf50',
    warning: '#ff9800',
    error: '#f44336',
    info: '#2196f3'
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontSize: '16px'
  },
  branding: {
    companyName: 'WorkNest',
    showPoweredBy: true
  },
  borderRadius: '8px',
  borderRadiusLarge: '12px'
};

// Banking theme preset
export const BANKING_THEME: Partial<WorkNestTheme> = {
  colors: {
    primary: '#1565c0',
    primaryDark: '#0d47a1',
    primaryLight: '#5e92f3',
    secondary: '#00897b',
    accent: '#ffd600'
  }
};

// Technology theme preset
export const TECH_THEME: Partial<WorkNestTheme> = {
  colors: {
    primary: '#6200ea',
    primaryDark: '#4a148c',
    primaryLight: '#9d46ff',
    secondary: '#00bfa5',
    accent: '#ff6d00'
  }
};

// Healthcare theme preset
export const HEALTHCARE_THEME: Partial<WorkNestTheme> = {
  colors: {
    primary: '#00695c',
    primaryDark: '#004d40',
    primaryLight: '#48a999',
    secondary: '#0277bd',
    accent: '#c62828'
  }
};

// Education theme preset
export const EDUCATION_THEME: Partial<WorkNestTheme> = {
  colors: {
    primary: '#283593',
    primaryDark: '#1a237e',
    primaryLight: '#5c6bc0',
    secondary: '#558b2f',
    accent: '#f57f17'
  }
};

// Generates CSS variable string from theme
export const generateCSSVariables = (theme: WorkNestTheme): string => {
  return `
    --wn-primary: ${theme.colors.primary};
    --wn-primary-dark: ${theme.colors.primaryDark};
    --wn-primary-light: ${theme.colors.primaryLight};
    --wn-secondary: ${theme.colors.secondary};
    --wn-accent: ${theme.colors.accent};

    --wn-module-innovation: ${theme.modules.innovation};
    --wn-module-jobs: ${theme.modules.jobs};
    --wn-module-announcements: ${theme.modules.announcements};
    --wn-module-documents: ${theme.modules.documents};
    --wn-module-workflows: ${theme.modules.workflows};
    --wn-module-birthdays: ${theme.modules.birthdays};
    --wn-module-directory: ${theme.modules.directory};

    --wn-bg: ${theme.surfaces.background};
    --wn-surface: ${theme.surfaces.surface};
    --wn-surface-hover: ${theme.surfaces.surfaceHover};
    --wn-border: ${theme.surfaces.border};
    --wn-border-light: ${theme.surfaces.borderLight};

    --wn-text-primary: ${theme.text.primary};
    --wn-text-secondary: ${theme.text.secondary};
    --wn-text-hint: ${theme.text.hint};
    --wn-text-inverse: ${theme.text.inverse};

    --wn-success: ${theme.status.success};
    --wn-warning: ${theme.status.warning};
    --wn-error: ${theme.status.error};
    --wn-info: ${theme.status.info};

    --wn-font: ${theme.typography.fontFamily};
    --wn-font-size: ${theme.typography.fontSize};
    --wn-radius: ${theme.borderRadius};
    --wn-radius-lg: ${theme.borderRadiusLarge};

    --wn-shadow: 0 2px 8px rgba(0,0,0,0.08);
    --wn-shadow-lg: 0 4px 16px rgba(0,0,0,0.12);
    --wn-shadow-xl: 0 8px 32px rgba(0,0,0,0.16);
  `;
};