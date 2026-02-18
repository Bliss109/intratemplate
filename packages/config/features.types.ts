// packages/config/features.types.ts

import type { TenantTier } from './tenant.types';

export interface TenantFeatures {
  // CORE - all tiers
  announcements: boolean;
  documents: boolean;
  downloads: boolean;
  directory: boolean;
  workflows: boolean;
  profile: boolean;
  settings: boolean;

  // PROFESSIONAL+
  innovation: boolean;
  jobBoard: boolean;
  birthdays: boolean;
  advancedWorkflows: boolean;
  customBranding: boolean;
  removeBranding: boolean;
  customSubdomain: boolean;

  // ENTERPRISE only
  sso: boolean;
  customDomain: boolean;
  apiAccess: boolean;
  whiteLabel: boolean;
  analytics: boolean;
  dedicatedSupport: boolean;
  auditLogs: boolean;
  dataExport: boolean;
}

// Feature matrix per tier
export const TIER_FEATURES: Record<TenantTier, TenantFeatures> = {
  free: {
    // Core
    announcements: true,
    documents: true,
    downloads: true,
    directory: true,
    workflows: true,
    profile: true,
    settings: true,
    // Professional
    innovation: false,
    jobBoard: false,
    birthdays: false,
    advancedWorkflows: false,
    customBranding: false,
    removeBranding: false,
    customSubdomain: false,
    // Enterprise
    sso: false,
    customDomain: false,
    apiAccess: false,
    whiteLabel: false,
    analytics: false,
    dedicatedSupport: false,
    auditLogs: false,
    dataExport: false
  },

  professional: {
    // Core
    announcements: true,
    documents: true,
    downloads: true,
    directory: true,
    workflows: true,
    profile: true,
    settings: true,
    // Professional
    innovation: true,
    jobBoard: true,
    birthdays: true,
    advancedWorkflows: true,
    customBranding: true,
    removeBranding: true,
    customSubdomain: true,
    // Enterprise
    sso: false,
    customDomain: false,
    apiAccess: false,
    whiteLabel: false,
    analytics: false,
    dedicatedSupport: false,
    auditLogs: false,
    dataExport: false
  },

  enterprise: {
    // Core
    announcements: true,
    documents: true,
    downloads: true,
    directory: true,
    workflows: true,
    profile: true,
    settings: true,
    // Professional
    innovation: true,
    jobBoard: true,
    birthdays: true,
    advancedWorkflows: true,
    customBranding: true,
    removeBranding: true,
    customSubdomain: true,
    // Enterprise
    sso: true,
    customDomain: true,
    apiAccess: true,
    whiteLabel: true,
    analytics: true,
    dedicatedSupport: true,
    auditLogs: true,
    dataExport: true
  }
};

// Helper to check if feature is available for tier
export const isFeatureAvailable = (
  feature: keyof TenantFeatures,
  tier: TenantTier
): boolean => {
  return TIER_FEATURES[tier][feature];
};

// Get minimum tier required for feature
export const getMinimumTier = (
  feature: keyof TenantFeatures
): TenantTier => {
  if (TIER_FEATURES.free[feature]) return 'free';
  if (TIER_FEATURES.professional[feature]) return 'professional';
  return 'enterprise';
};