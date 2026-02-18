'use client';
// apps/web/components/providers/TenantProvider.tsx

import { createContext, useContext, type ReactNode } from 'react';
import type { TenantConfig } from '@worknest/config';
import { buildNavigation } from '@worknest/config';

interface TenantContextValue {
  tenant: TenantConfig;
  nav: ReturnType<typeof buildNavigation>;
  // Convenience helpers
  companyName: string;
  tier: TenantConfig['tier'];
  hasFeature: (feature: keyof TenantConfig['features']) => boolean;
  formatCurrency: (amount: number) => string;
}

const TenantContext = createContext<TenantContextValue | null>(null);

interface TenantProviderProps {
  tenant: TenantConfig;
  children: ReactNode;
}

export function TenantProvider({ tenant, children }: TenantProviderProps) {
  const nav = buildNavigation(tenant.features);

  const hasFeature = (
    feature: keyof TenantConfig['features']
  ): boolean => {
    return Boolean(tenant.features[feature]);
  };

  const formatCurrency = (amount: number): string => {
    const { code, locale } = tenant.currency;
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: code,
      minimumFractionDigits: 0
    }).format(amount);
  };

  const value: TenantContextValue = {
    tenant,
    nav,
    companyName: tenant.company.name,
    tier: tenant.tier,
    hasFeature,
    formatCurrency
  };

  return (
    <TenantContext.Provider value={value}>
      {children}
    </TenantContext.Provider>
  );
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function useTenant(): TenantContextValue {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error('useTenant must be used within TenantProvider');
  }
  return context;
}

export function useFeature(
  feature: keyof TenantConfig['features']
): boolean {
  const { hasFeature } = useTenant();
  return hasFeature(feature);
}

export function useTheme() {
  const { tenant } = useTenant();
  return tenant.theme;
}

export function useCurrency() {
  const { formatCurrency, tenant } = useTenant();
  return {
    format: formatCurrency,
    code: tenant.currency.code,
    symbol: tenant.currency.symbol
  };
}