// packages/config/navigation.config.ts

import type { TenantFeatures } from './features.types';

export interface NavChild {
  id: string;
  label: string;
  path: string;
  icon: string;
  feature?: keyof TenantFeatures;
  badge?: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path?: string;
  feature?: keyof TenantFeatures;
  children?: NavChild[];
  section?: string; // Groups nav items visually
}

export const buildNavigation = (features: TenantFeatures): NavItem[] => {
  const resourcesChildren: NavChild[] = [
    {
      id: 'documents',
      label: 'Documents',
      path: '/documents',
      icon: 'FiFileText',
      feature: 'documents'
    },
    {
      id: 'downloads',
      label: 'Downloads',
      path: '/downloads',
      icon: 'FiDownload',
      feature: 'downloads'
    }
  ];

  const staffChildren: NavChild[] = [
    {
      id: 'directory',
      label: 'Directory',
      path: '/directory',
      icon: 'FiBook',
      feature: 'directory'
    },
    {
      id: 'birthdays',
      label: 'Birthdays',
      path: '/birthdays',
      icon: 'FiGift',
      feature: 'birthdays'
    },
    {
      id: 'announcements',
      label: 'Announcements',
      path: '/announcements',
      icon: 'FiBell',
      feature: 'announcements'
    },
    {
      id: 'jobs',
      label: 'Job Board',
      path: '/jobs',
      icon: 'FiBriefcase',
      feature: 'jobBoard'
    }
  ];

  const navigation: NavItem[] = [
    // MAIN
    {
      id: 'home',
      label: 'Dashboard',
      icon: 'FiHome',
      path: '/dashboard',
      section: 'main'
    },

    // RESOURCES
    {
      id: 'resources',
      label: 'Resources',
      icon: 'FiFolder',
      section: 'resources',
      children: resourcesChildren.filter(child =>
        !child.feature || features[child.feature]
      )
    },

    // WORKFLOWS
    {
      id: 'workflows',
      label: 'Workflows',
      icon: 'FiGitMerge',
      section: 'work',
      feature: 'workflows',
      children: [
        {
          id: 'my-submissions',
          label: 'My Submissions',
          path: '/workflows/submissions',
          icon: 'FiInbox'
        },
        {
          id: 'new-request',
          label: 'New Request',
          path: '/workflows',
          icon: 'FiPlusCircle'
        }
      ]
    },

    // STAFF CORNER
    {
      id: 'staff',
      label: 'Staff Corner',
      icon: 'FiUsers',
      section: 'people',
      children: staffChildren.filter(child =>
        !child.feature || features[child.feature]
      )
    },

    // INNOVATION
    ...(features.innovation ? [{
      id: 'innovation',
      label: 'Innovation Hub',
      icon: 'FiZap',
      path: '/innovation',
      section: 'engage',
      feature: 'innovation' as keyof TenantFeatures
    }] : [])

  ];

  return navigation.filter(item =>
    !item.feature || features[item.feature]
  );
};