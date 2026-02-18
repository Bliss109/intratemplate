// packages/config/industry.presets.ts

import type {
  Department,
  Industry,
  WorkflowConfig,
} from './tenant.types';
import type { WorkNestTheme } from './theme.types';
import {
  BANKING_THEME,
  EDUCATION_THEME,
  HEALTHCARE_THEME,
  TECH_THEME,
} from './theme.types';

export type IndustryThemePresets = Record<Industry, Partial<WorkNestTheme>>;
export interface IndustryPreset {
  departments: Department[];
  workflows: WorkflowConfig[];
}

export type IndustryPresets = Record<Industry, IndustryPreset>;

const DEFAULT_WORKFLOWS: WorkflowConfig[] = [
  {
    id: 'leave-request',
    name: 'Leave Request',
    description: 'Submit and track leave requests.',
    icon: 'FiCalendar',
    path: '/workflows/leave-request',
    enabled: true,
    requiresApproval: true,
    approvalLevels: 1,
    tier: 'free',
  },
  {
    id: 'expense-claim',
    name: 'Expense Claim',
    description: 'Submit reimbursable expenses for approval.',
    icon: 'FiCreditCard',
    path: '/workflows/expense-claim',
    enabled: true,
    requiresApproval: true,
    approvalLevels: 2,
    tier: 'professional',
  },
];

export const INDUSTRY_PRESETS: IndustryPresets = {
  banking: {
    departments: [
      { id: 'ops', name: 'Operations', icon: 'FiBriefcase' },
      { id: 'risk', name: 'Risk & Compliance', icon: 'FiShield' },
      { id: 'retail-banking', name: 'Retail Banking', icon: 'FiUsers' },
      { id: 'finance', name: 'Finance', icon: 'FiPieChart' },
    ],
    workflows: DEFAULT_WORKFLOWS,
  },
  technology: {
    departments: [
      { id: 'engineering', name: 'Engineering', icon: 'FiCode' },
      { id: 'product', name: 'Product', icon: 'FiBox' },
      { id: 'design', name: 'Design', icon: 'FiPenTool' },
      { id: 'people', name: 'People Ops', icon: 'FiHeart' },
    ],
    workflows: DEFAULT_WORKFLOWS,
  },
  healthcare: {
    departments: [],
    workflows: DEFAULT_WORKFLOWS,
  },
  education: {
    departments: [],
    workflows: DEFAULT_WORKFLOWS,
  },
  manufacturing: {
    departments: [],
    workflows: DEFAULT_WORKFLOWS,
  },
  retail: {
    departments: [],
    workflows: DEFAULT_WORKFLOWS,
  },
  government: {
    departments: [],
    workflows: DEFAULT_WORKFLOWS,
  },
  ngo: {
    departments: [],
    workflows: DEFAULT_WORKFLOWS,
  },
  other: {
    departments: [],
    workflows: DEFAULT_WORKFLOWS,
  },
};

export const INDUSTRY_THEME_PRESETS: IndustryThemePresets = {
  banking: BANKING_THEME,
  technology: TECH_THEME,
  healthcare: HEALTHCARE_THEME,
  education: EDUCATION_THEME,
  manufacturing: {
    colors: {
      primary: '#6d4c41',
      primaryDark: '#4e342e',
      primaryLight: '#8d6e63',
      secondary: '#f57c00',
      accent: '#ffca28',
    },
  },
  retail: {
    colors: {
      primary: '#d81b60',
      primaryDark: '#880e4f',
      primaryLight: '#f06292',
      secondary: '#5e35b1',
      accent: '#ff7043',
    },
  },
  government: {
    colors: {
      primary: '#37474f',
      primaryDark: '#263238',
      primaryLight: '#607d8b',
      secondary: '#1565c0',
      accent: '#26a69a',
    },
  },
  ngo: {
    colors: {
      primary: '#2e7d32',
      primaryDark: '#1b5e20',
      primaryLight: '#66bb6a',
      secondary: '#00897b',
      accent: '#9ccc65',
    },
  },
  other: {},
};

export const getThemePresetByIndustry = (
  industry: Industry,
): Partial<WorkNestTheme> => {
  return INDUSTRY_THEME_PRESETS[industry] ?? {};
};
