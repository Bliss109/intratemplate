// apps/web/lib/tenant.ts
import type { TenantConfig } from '@worknest/config';
import { TIER_FEATURES } from '@worknest/config';
import { INDUSTRY_PRESETS } from '@worknest/config';
import { DEFAULT_THEME, generateCSSVariables } from '@worknest/config';

// ─── Mock tenant configs for development ─────────────────────────────────────
// In production these come from the API / database

const MOCK_TENANTS: Record<string, TenantConfig> = {
  // Banking demo tenant
  'creditabank': {
    id: 'tenant_001',
    slug: 'creditabank',
    tier: 'enterprise',
    isActive: true,
    createdAt: '2024-01-01',
    company: {
      name: 'ABC Bank',
      shortName: 'ABC',
      tagline: 'Your Trusted Financial Partner',
      industry: 'banking',
      country: 'Kenya',
      timezone: 'Africa/Nairobi',
      locale: 'en-KE',
      employeeCount: 500
    },
    subdomain: 'abcbank',
    theme: {
      ...DEFAULT_THEME,
      colors: {
        primary: '#1565c0',
        primaryDark: '#0d47a1',
        primaryLight: '#5e92f3',
        secondary: '#00897b',
        accent: '#ffd600'
      },
      branding: {
        companyName: 'ABC Bank',
        showPoweredBy: false
      }
    },
    features: TIER_FEATURES.enterprise,
    currency: {
      code: 'KES',
      symbol: 'KES',
      locale: 'sw-KE',
      position: 'before'
    },
    contact: {
      support: 'support@abcbank.co.ke',
      hr: 'hr@abcbank.co.ke',
      it: 'it@abcbank.co.ke',
      finance: 'finance@abcbank.co.ke',
      documents: 'documents@abcbank.co.ke'
    },
    departments: INDUSTRY_PRESETS.banking.departments,
    workflows: INDUSTRY_PRESETS.banking.workflows
  },

  // Tech company demo tenant
  'techco': {
    id: 'tenant_002',
    slug: 'techco',
    tier: 'professional',
    isActive: true,
    createdAt: '2024-01-01',
    company: {
      name: 'TechCo Inc.',
      shortName: 'TechCo',
      tagline: 'Building the Future',
      industry: 'technology',
      country: 'United States',
      timezone: 'America/New_York',
      locale: 'en-US',
      employeeCount: 150
    },
    subdomain: 'techco',
    theme: {
      ...DEFAULT_THEME,
      colors: {
        primary: '#6200ea',
        primaryDark: '#4a148c',
        primaryLight: '#9d46ff',
        secondary: '#00bfa5',
        accent: '#ff6d00'
      },
      branding: {
        companyName: 'TechCo Inc.',
        showPoweredBy: true
      }
    },
    features: TIER_FEATURES.professional,
    currency: {
      code: 'USD',
      symbol: '$',
      locale: 'en-US',
      position: 'before'
    },
    contact: {
      support: 'support@techco.com',
      hr: 'people@techco.com',
      it: 'it@techco.com',
      finance: 'finance@techco.com'
    },
    departments: INDUSTRY_PRESETS.technology.departments,
    workflows: INDUSTRY_PRESETS.technology.workflows
  },

  // Generic free tier demo
  'demo': {
    id: 'tenant_demo',
    slug: 'demo',
    tier: 'free',
    isActive: true,
    createdAt: '2024-01-01',
    company: {
      name: 'Acme Corporation',
      shortName: 'Acme',
      tagline: 'Your Company Tagline Here',
      industry: 'other',
      country: 'United States',
      timezone: 'America/New_York',
      locale: 'en-US'
    },
    subdomain: 'demo',
    theme: {
      ...DEFAULT_THEME,
      branding: {
        companyName: 'Acme Corporation',
        showPoweredBy: true
      }
    },
    features: TIER_FEATURES.free,
    currency: {
      code: 'USD',
      symbol: '$',
      locale: 'en-US',
      position: 'before'
    },
    contact: {
      support: 'support@worknest.com',
      hr: 'hr@acme.com',
      it: 'it@acme.com',
      finance: 'finance@acme.com'
    },
    departments: [],
    workflows: INDUSTRY_PRESETS.other.workflows
  }
};

// ─── Tenant Resolution ────────────────────────────────────────────────────────

/**
 * Fetch tenant config by slug
 * In production: API call to /api/tenants/:slug
 */
export async function getTenantConfig(
  slug: string
): Promise<TenantConfig | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));

  // Development: use mock data
  if (process.env.NODE_ENV === 'development') {
    return MOCK_TENANTS[slug] || MOCK_TENANTS['demo'];
  }

  // Production: fetch from API
  try {
    type NextRequestInit = RequestInit & {
      next?: {
        revalidate?: number;
      };
    };

    const requestInit: NextRequestInit = {
      next: { revalidate: 300 },
    };

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/tenants/${slug}`,
      requestInit // Cache for 5 minutes
    );

    if (!response.ok) return null;
    return response.json();
  } catch {
    return null;
  }
}

/**
 * Get tenant from request headers (set by middleware)
 */
export function getTenantSlugFromHeaders(
  headers: Headers
): string {
  return headers.get('x-tenant-slug') ||
    process.env.NEXT_PUBLIC_DEFAULT_TENANT ||
    'demo';
}

// ─── Theme Injection ──────────────────────────────────────────────────────────

/**
 * Generate inline style tag with CSS variables for tenant theme
 * Used in root layout for SSR theme injection
 */
export function generateThemeStyle(config: TenantConfig): string {
  return generateCSSVariables(config.theme);
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function formatCurrency(
  amount: number,
  config: TenantConfig
): string {
  const { code, locale } = config.currency;

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: code,
    minimumFractionDigits: 0
  }).format(amount);
}

export function formatDate(
  dateString: string,
  config: TenantConfig
): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(config.company.locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}