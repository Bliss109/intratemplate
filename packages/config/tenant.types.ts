// packages/config/tenant.types.ts

import type { TenantFeatures } from './features.types';
import type { WorkNestTheme } from './theme.types';

export type TenantTier = 'free' | 'professional' | 'enterprise';

export type Industry =
  | 'banking'
  | 'technology'
  | 'healthcare'
  | 'education'
  | 'manufacturing'
  | 'retail'
  | 'government'
  | 'ngo'
  | 'other';

export interface CurrencyConfig {
  code: string;       // USD, KES, GBP, EUR
  symbol: string;     // $, KES, £, €
  locale: string;     // en-US, sw-KE, en-GB
  position: 'before' | 'after';
}

export interface Department {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  headName?: string;
  headEmail?: string;
  description?: string;
}

export interface WorkflowConfig {
  id: string;
  name: string;
  description: string;
  icon: string;
  path: string;
  enabled: boolean;
  requiresApproval: boolean;
  approvalLevels: number;
  tier: TenantTier;  // minimum tier required
}

export interface ContactConfig {
  support: string;
  hr: string;
  it: string;
  finance: string;
  documents?: string;
  whistleblowing?: string;
}

export interface TenantConfig {
  // Identity
  id: string;
  slug: string;
  tier: TenantTier;
  isActive: boolean;
  createdAt: string;

  // Company
  company: {
    name: string;
    shortName: string;
    tagline?: string;
    logoUrl?: string;
    faviconUrl?: string;
    industry: Industry;
    country: string;
    timezone: string;
    locale: string;
    employeeCount?: number;
  };

  // Domain
  subdomain: string;
  customDomain?: string;

  // Branding (Professional+)
  theme: WorkNestTheme;

  // Features
  features: TenantFeatures;

  // Currency
  currency: CurrencyConfig;

  // Contact
  contact: ContactConfig;

  // Structure
  departments: Department[];
  workflows: WorkflowConfig[];
}

// Default free tier config used as base
export const DEFAULT_TENANT_CONFIG: Partial<TenantConfig> = {
  tier: 'free',
  isActive: true,
  currency: {
    code: 'USD',
    symbol: '$',
    locale: 'en-US',
    position: 'before'
  },
  contact: {
    support: 'support@worknest.com',
    hr: 'hr@yourcompany.com',
    it: 'it@yourcompany.com',
    finance: 'finance@yourcompany.com'
  }
};