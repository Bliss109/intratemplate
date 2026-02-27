// apps/web/lib/services/announcements.service.ts

import type { Announcement, AnnouncementFilters } from '../types/announcements';

// Mock data - will be replaced by real API calls
const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ANN-2026-001',
    title: 'New Remote Work Policy Effective Immediately',
    content: `
      <p>Dear Team,</p>
      <p>We are pleased to announce our updated remote work policy, which takes effect immediately. This new policy provides greater flexibility while maintaining our high standards of collaboration and productivity.</p>
      <h3>Key Changes:</h3>
      <ul>
        <li>Employees may work remotely up to 3 days per week</li>
        <li>Core collaboration hours: 10 AM - 3 PM (your local timezone)</li>
        <li>Monthly in-person team meetings remain mandatory</li>
        <li>Home office equipment stipend increased to KES 50,000 annually</li>
      </ul>
      <p>Please review the full policy document attached and reach out to HR with any questions.</p>
      <p>Best regards,<br>Human Resources Team</p>
    `,
    excerpt: 'Updated remote work policy allows up to 3 days per week remote work with increased home office stipend.',
    author: {
      id: 'USR-001',
      name: 'Sarah Mwangi',
      email: 'sarah.mwangi@intratemplate.com',
      department: 'Human Resources',
      jobTitle: 'HR Director',
      avatar: undefined
    },
    category: 'hr',
    priority: 'critical',
    status: 'published',
    publishedAt: '2026-02-27T09:00:00Z',
    isPinned: true,
    isRead: false,
    attachments: [
      {
        id: 'ATT-001',
        name: 'Remote_Work_Policy_2026.pdf',
        url: '/files/Remote_Work_Policy_2026.pdf',
        size: 245678,
        type: 'application/pdf',
        uploadedAt: '2026-02-27T08:30:00Z'
      }
    ],
    views: 247,
    tags: ['policy', 'remote-work', 'flexible-work']
  },
  {
    id: 'ANN-2026-002',
    title: 'System Maintenance: Core Banking Platform - Saturday Feb 29',
    content: `
      <p>IT Team Update,</p>
      <p>We will be performing critical maintenance on our core banking platform this Saturday, February 29th, from 11:00 PM to 3:00 AM EAT.</p>
      <h3>Impact:</h3>
      <ul>
        <li>All internal banking systems will be offline</li>
        <li>Customer-facing services will remain operational</li>
        <li>VPN access will be temporarily unavailable</li>
        <li>Email and communication tools unaffected</li>
      </ul>
      <h3>What to do:</h3>
      <p>Please ensure all critical transactions are completed by 10:30 PM on Friday. Save your work frequently and log out properly before the maintenance window.</p>
      <p>For urgent support during maintenance, contact the IT helpdesk at ext. 2400.</p>
      <p>Thank you for your cooperation.</p>
    `,
    excerpt: 'Core banking platform maintenance scheduled for Saturday 11 PM - 3 AM. All internal systems will be offline.',
    author: {
      id: 'USR-002',
      name: 'James Odhiambo',
      email: 'james.odhiambo@intratemplate.com',
      department: 'Information Technology',
      jobTitle: 'IT Manager',
      avatar: undefined
    },
    category: 'it',
    priority: 'high',
    status: 'published',
    publishedAt: '2026-02-26T14:30:00Z',
    isPinned: true,
    isRead: false,
    attachments: [],
    views: 189,
    tags: ['maintenance', 'downtime', 'it']
  },
  {
    id: 'ANN-2026-003',
    title: 'Q1 2026 Performance Reviews - Submit by March 15',
    content: `
      <p>Dear Managers and Team Leads,</p>
      <p>It's time for our Q1 performance review cycle. All performance reviews must be submitted through the HR portal by <strong>March 15, 2026</strong>.</p>
      <h3>Review Process:</h3>
      <ol>
        <li>Employees complete self-assessments (Due: March 8)</li>
        <li>Managers complete performance evaluations (Due: March 12)</li>
        <li>Review meetings scheduled (March 13-15)</li>
        <li>Final submissions to HR (March 15)</li>
      </ol>
      <h3>Important Reminders:</h3>
      <ul>
        <li>Use the updated competency framework</li>
        <li>Include specific examples and metrics</li>
        <li>Discuss development goals for Q2</li>
        <li>Salary adjustment recommendations due separately</li>
      </ul>
      <p>Training sessions on the new review system will be held next week. Check your calendar for your assigned session.</p>
    `,
    excerpt: 'Q1 performance reviews due March 15. Self-assessments, manager evaluations, and review meetings scheduled.',
    author: {
      id: 'USR-003',
      name: 'Grace Wanjiru',
      email: 'grace.wanjiru@intratemplate.com',
      department: 'Human Resources',
      jobTitle: 'HR Business Partner',
      avatar: undefined
    },
    category: 'hr',
    priority: 'normal',
    status: 'published',
    publishedAt: '2026-02-25T10:00:00Z',
    isPinned: false,
    isRead: true,
    attachments: [
      {
        id: 'ATT-002',
        name: 'Performance_Review_Template.docx',
        url: '/files/Performance_Review_Template.docx',
        size: 89234,
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        uploadedAt: '2026-02-25T09:45:00Z'
      },
      {
        id: 'ATT-003',
        name: 'Competency_Framework_2026.pdf',
        url: '/files/Competency_Framework_2026.pdf',
        size: 156789,
        type: 'application/pdf',
        uploadedAt: '2026-02-25T09:45:00Z'
      }
    ],
    views: 142,
    tags: ['performance', 'reviews', 'hr']
  },
  {
    id: 'ANN-2026-004',
    title: 'Celebrate Our Team: Promotions & New Hires',
    content: `
      <p>We're excited to share some wonderful news!</p>
      <h3>Promotions:</h3>
      <p>Congratulations to the following team members on their well-deserved promotions:</p>
      <ul>
        <li><strong>Peter Kimani</strong> - Promoted to Senior Financial Analyst</li>
        <li><strong>Lucy Achieng</strong> - Promoted to Team Lead, Customer Success</li>
        <li><strong>David Mutua</strong> - Promoted to Principal Software Engineer</li>
      </ul>
      <h3>New Team Members:</h3>
      <p>Please join us in welcoming our newest colleagues:</p>
      <ul>
        <li><strong>Emily Wambui</strong> - Marketing Manager</li>
        <li><strong>Michael Otieno</strong> - DevOps Engineer</li>
        <li><strong>Jane Njeri</strong> - Business Analyst</li>
      </ul>
      <p>Join us for a welcome lunch this Friday at 12:30 PM in the main cafeteria!</p>
    `,
    excerpt: 'Celebrating team promotions and welcoming new hires. Join us for a welcome lunch this Friday.',
    author: {
      id: 'USR-001',
      name: 'Sarah Mwangi',
      email: 'sarah.mwangi@intratemplate.com',
      department: 'Human Resources',
      jobTitle: 'HR Director',
      avatar: undefined
    },
    category: 'general',
    priority: 'normal',
    status: 'published',
    publishedAt: '2026-02-24T11:00:00Z',
    isPinned: false,
    isRead: true,
    attachments: [],
    views: 298,
    tags: ['team', 'promotions', 'new-hires']
  },
  {
    id: 'ANN-2026-005',
    title: 'Updated Expense Reimbursement Limits',
    content: `
      <p>Dear All,</p>
      <p>Effective March 1, 2026, we are updating our expense reimbursement limits to better reflect current market rates.</p>
      <h3>New Daily Limits:</h3>
      <ul>
        <li>Meals: KES 3,500 (previously KES 3,000)</li>
        <li>Accommodation: KES 15,000 per night (previously KES 12,000)</li>
        <li>Local transport: KES 2,000 (previously KES 1,500)</li>
        <li>Mileage: KES 70/km (previously KES 65/km)</li>
      </ul>
      <h3>Important Notes:</h3>
      <ul>
        <li>All expenses require receipts</li>
        <li>Submit claims within 30 days</li>
        <li>Manager approval required for all claims</li>
        <li>International travel limits remain unchanged</li>
      </ul>
      <p>The updated expense policy is available in the Resources section.</p>
    `,
    excerpt: 'Expense reimbursement limits increased effective March 1. Meals now KES 3,500, accommodation KES 15,000.',
    author: {
      id: 'USR-004',
      name: 'Martin Kamau',
      email: 'martin.kamau@intratemplate.com',
      department: 'Finance',
      jobTitle: 'Finance Manager',
      avatar: undefined
    },
    category: 'finance',
    priority: 'normal',
    status: 'published',
    publishedAt: '2026-02-23T08:30:00Z',
    isPinned: false,
    isRead: false,
    attachments: [
      {
        id: 'ATT-004',
        name: 'Expense_Policy_2026.pdf',
        url: '/files/Expense_Policy_2026.pdf',
        size: 123456,
        type: 'application/pdf',
        uploadedAt: '2026-02-23T08:00:00Z'
      }
    ],
    views: 167,
    tags: ['finance', 'expenses', 'policy']
  },
  {
    id: 'ANN-2026-006',
    title: 'Security Awareness Training - Mandatory for All Staff',
    content: `
      <p>Security Alert,</p>
      <p>In light of recent phishing attempts, all staff must complete mandatory security awareness training by <strong>March 10, 2026</strong>.</p>
      <h3>Training Covers:</h3>
      <ul>
        <li>Identifying phishing emails</li>
        <li>Password best practices</li>
        <li>Social engineering tactics</li>
        <li>Secure data handling</li>
        <li>Incident reporting procedures</li>
      </ul>
      <p>The online training takes approximately 45 minutes. Access it through the Learning Portal.</p>
      <p><strong>Completion is tracked and mandatory.</strong> Failure to complete by the deadline may result in system access restrictions.</p>
      <h3>Recent Threats:</h3>
      <p>We've detected multiple phishing attempts targeting our employees. Please be vigilant and report any suspicious emails to security@intratemplate.com immediately.</p>
    `,
    excerpt: 'Mandatory security awareness training due March 10. All staff must complete online course on phishing and security.',
    author: {
      id: 'USR-002',
      name: 'James Odhiambo',
      email: 'james.odhiambo@intratemplate.com',
      department: 'Information Technology',
      jobTitle: 'IT Manager',
      avatar: undefined
    },
    category: 'it',
    priority: 'high',
    status: 'published',
    publishedAt: '2026-02-22T13:00:00Z',
    isPinned: true,
    isRead: false,
    attachments: [],
    views: 203,
    tags: ['security', 'training', 'mandatory']
  }
];

// Service functions
export const announcementsService = {
  /**
   * Get all announcements with optional filtering
   */
  async getAnnouncements(filters?: AnnouncementFilters): Promise<Announcement[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    let filtered = [...MOCK_ANNOUNCEMENTS];

    // Apply filters
    if (filters?.category) {
      filtered = filtered.filter(a => a.category === filters.category);
    }

    if (filters?.priority) {
      filtered = filtered.filter(a => a.priority === filters.priority);
    }

    if (filters?.pinned) {
      filtered = filtered.filter(a => a.isPinned);
    }

    if (filters?.unread) {
      filtered = filtered.filter(a => !a.isRead);
    }

    if (filters?.archived) {
      filtered = filtered.filter(a => a.status === 'archived');
    } else {
      // Default: don't show archived
      filtered = filtered.filter(a => a.status !== 'archived');
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(search) ||
        a.excerpt.toLowerCase().includes(search) ||
        a.content.toLowerCase().includes(search) ||
        a.tags.some(tag => tag.toLowerCase().includes(search))
      );
    }

    // Sort: pinned first, then by date
    return filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });
  },

  /**
   * Get single announcement by ID
   */
  async getAnnouncementById(id: string): Promise<Announcement | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return MOCK_ANNOUNCEMENTS.find(a => a.id === id) || null;
  },

  /**
   * Mark announcement as read
   */
  async markAsRead(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const announcement = MOCK_ANNOUNCEMENTS.find(a => a.id === id);
    if (announcement) {
      announcement.isRead = true;
    }
  },

  /**
   * Mark announcement as unread
   */
  async markAsUnread(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const announcement = MOCK_ANNOUNCEMENTS.find(a => a.id === id);
    if (announcement) {
      announcement.isRead = false;
    }
  },

  /**
   * Toggle pin status
   */
  async togglePin(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const announcement = MOCK_ANNOUNCEMENTS.find(a => a.id === id);
    if (announcement) {
      announcement.isPinned = !announcement.isPinned;
    }
  },

  /**
   * Get announcement statistics
   */
  async getStats() {
    await new Promise(resolve => setTimeout(resolve, 100));
    return {
      total: MOCK_ANNOUNCEMENTS.length,
      unread: MOCK_ANNOUNCEMENTS.filter(a => !a.isRead).length,
      pinned: MOCK_ANNOUNCEMENTS.filter(a => a.isPinned).length,
      thisWeek: MOCK_ANNOUNCEMENTS.filter(a => {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return new Date(a.publishedAt) > weekAgo;
      }).length
    };
  }
};