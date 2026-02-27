'use client';
// apps/web/app/(portal)/dashboard/DashboardClient.tsx

import Link from 'next/link';
import {
  FiBell, FiFileText, FiDownload, FiGitMerge,
  FiUsers, FiZap, FiBriefcase, FiGift,
  FiArrowRight, FiTrendingUp, FiClock,
  FiArrowUp
} from 'react-icons/fi';
import { useTenant } from '@/components/providers/TenantProvider';
import styles from './dashboard.module.css';

// ─── Types ───────────────────────────────────────────────────────────────────

interface StatItem {
  label: string;
  value: number;
  icon: string;
  colorVar: string;
  href: string;
  trend?: string; // e.g. "+2 since yesterday"
}

interface ActivityItem {
  id: number;
  icon: string;
  text: string;
  time: string;
  type: 'document' | 'workflow' | 'announcement' | 'innovation' | 'birthday';
}

interface BirthdayPerson {
  name: string;
  dept: string;
  date: string;
  initials: string;
  colorVar: string; // use CSS module-color vars, not hardcoded hex
}

interface IdeaItem {
  votes: number;
  title: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
// Replace with API calls once backend is ready

const QUICK_STATS: StatItem[] = [
  {
    label: 'Unread Announcements',
    value: 3,
    icon: '📢',
    colorVar: 'var(--wn-module-announcements)',
    href: '/announcements',
    trend: '2 new today',
  },
  {
    label: 'Pending Workflows',
    value: 2,
    icon: '⏳',
    colorVar: 'var(--wn-module-workflows)',
    href: '/workflows/submissions',
    trend: 'Awaiting your action',
  },
  {
    label: 'New Documents',
    value: 8,
    icon: '📄',
    colorVar: 'var(--wn-module-documents)',
    href: '/documents',
    trend: 'Added this week',
  },
  {
    label: 'Open Ideas',
    value: 12,
    icon: '💡',
    colorVar: 'var(--wn-module-innovation)',
    href: '/innovation',
    trend: '3 trending now',
  },
];

const RECENT_ACTIVITY: ActivityItem[] = [
  { id: 1, icon: '📄', text: 'New document uploaded: Q4 2025 Report',    time: '2h ago',     type: 'document'      },
  { id: 2, icon: '✅', text: 'Your leave request was approved',           time: 'Yesterday',  type: 'workflow'      },
  { id: 3, icon: '📢', text: 'Announcement: Remote Work Policy Update',   time: '2 days ago', type: 'announcement'  },
  { id: 4, icon: '💡', text: 'Your idea received 5 new upvotes',          time: '3 days ago', type: 'innovation'    },
  { id: 5, icon: '🎂', text: "It's James Odhiambo's birthday!",           time: 'Today',      type: 'birthday'      },
];

const UPCOMING_BIRTHDAYS: BirthdayPerson[] = [
  { name: 'Sarah Mwangi',    dept: 'Finance', date: 'Today',     initials: 'SM', colorVar: 'var(--wn-module-birthdays)' },
  { name: 'James Odhiambo', dept: 'IT',      date: 'Tomorrow',  initials: 'JO', colorVar: 'var(--wn-module-innovation)' },
  { name: 'Grace Wanjiru',  dept: 'HR',      date: 'In 3 days', initials: 'GW', colorVar: 'var(--wn-module-documents)'  },
];

const TRENDING_IDEAS: IdeaItem[] = [
  { votes: 42, title: 'Mobile banking app with biometric authentication' },
  { votes: 38, title: 'AI-powered customer support chatbot'              },
  { votes: 31, title: 'Paperless branch operations initiative'           },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatCard({ stat }: { stat: StatItem }) {
  return (
    <Link href={stat.href} className={styles.statCard}>
      {/* Colored top rule — derives from module color */}
      <span
        className={styles.statRule}
        style={{ background: stat.colorVar }}
        aria-hidden="true"
      />

      <div
        className={styles.statIcon}
        style={{ background: `color-mix(in srgb, ${stat.colorVar} 12%, transparent)` }}
        aria-hidden="true"
      >
        <span role="img">{stat.icon}</span>
      </div>

      <div className={styles.statBody}>
        <span className={styles.statValue} style={{ color: stat.colorVar }}>
          {stat.value}
        </span>
        <span className={styles.statLabel}>{stat.label}</span>
        {stat.trend && (
          <span className={styles.statTrend}>{stat.trend}</span>
        )}
      </div>

      <FiArrowRight className={styles.statArrow} size={15} aria-hidden="true" />
    </Link>
  );
}

function ActivityRow({ item }: { item: ActivityItem }) {
  return (
    <div className={`${styles.activityItem} ${styles[`activity--${item.type}`]}`}>
      <div className={styles.activityIcon} aria-hidden="true">
        {item.icon}
      </div>
      <div className={styles.activityBody}>
        <p className={styles.activityText}>{item.text}</p>
        <time className={styles.activityTime}>{item.time}</time>
      </div>
    </div>
  );
}

function BirthdayRow({ person }: { person: BirthdayPerson }) {
  const isToday = person.date === 'Today';
  return (
    <div className={`${styles.birthdayItem} ${isToday ? styles['birthdayItem--today'] : ''}`}>
      <div
        className={styles.birthdayAvatar}
        style={{ background: person.colorVar }}
        aria-label={person.name}
      >
        {person.initials}
      </div>
      <div className={styles.birthdayBody}>
        <span className={styles.birthdayName}>{person.name}</span>
        <span className={styles.birthdayDept}>{person.dept}</span>
      </div>
      <div className={styles.birthdayDate} aria-label={`Birthday: ${person.date}`}>
        {isToday ? '🎂' : person.date}
      </div>
    </div>
  );
}

function IdeaRow({ idea, rank }: { idea: IdeaItem; rank: number }) {
  return (
    <div className={styles.ideaItem}>
      <div className={styles.ideaRank} aria-label={`Rank ${rank}`}>
        #{rank}
      </div>
      <p className={styles.ideaTitle}>{idea.title}</p>
      <div className={styles.ideaVotes} aria-label={`${idea.votes} votes`}>
        <FiArrowUp size={11} aria-hidden="true" />
        <strong>{idea.votes}</strong>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function DashboardClient() {
  const { companyName, hasFeature } = useTenant();

  const today = new Date();
  const dayNum       = today.getDate();
  const monthName    = today.toLocaleDateString('en-US', { month: 'long' });
  const weekdayName  = today.toLocaleDateString('en-US', { weekday: 'long' });
  const yearNum      = today.getFullYear();

  const moduleCards = [
    { id: 'announcements', label: 'Announcements', Icon: FiBell,      colorVar: 'var(--wn-module-announcements)', href: '/announcements', desc: 'Company updates & news'        },
    { id: 'documents',     label: 'Documents',     Icon: FiFileText,  colorVar: 'var(--wn-module-documents)',     href: '/documents',     desc: 'Reports, minutes & more'      },
    { id: 'downloads',     label: 'Downloads',     Icon: FiDownload,  colorVar: 'var(--wn-module-documents)',     href: '/downloads',     desc: 'Forms, templates & software'   },
    { id: 'workflows',     label: 'Workflows',     Icon: FiGitMerge,  colorVar: 'var(--wn-module-workflows)',     href: '/workflows',     desc: 'Submit & track requests'       },
    { id: 'directory',     label: 'Directory',     Icon: FiUsers,     colorVar: 'var(--wn-module-directory)',     href: '/directory',     desc: 'Find your colleagues'          },
    { id: 'innovation',    label: 'Innovation',    Icon: FiZap,       colorVar: 'var(--wn-module-innovation)',    href: '/innovation',    desc: 'Share & vote on ideas'         },
    { id: 'jobBoard',      label: 'Job Board',     Icon: FiBriefcase, colorVar: 'var(--wn-module-jobs)',          href: '/jobs',          desc: 'Internal opportunities'        },
    { id: 'birthdays',     label: 'Birthdays',     Icon: FiGift,      colorVar: 'var(--wn-module-birthdays)',     href: '/birthdays',     desc: "Celebrate your team"           },
  ].filter(card => hasFeature(card.id as Parameters<typeof hasFeature>[0]));

  return (
    <main className={styles.dashboard}>

      {/* ── Welcome Banner ───────────────────────────────────────── */}
      <section className={styles.welcomeBanner} aria-label="Welcome">
        <div className={styles.welcomeText}>
          <p className={styles.welcomeGreeting}>{getGreeting()}</p>
          <h1 className={styles.welcomeName}>John Kamau</h1>
          <p className={styles.welcomeSub}>
            Welcome to <strong>{companyName}</strong> — here&apos;s what&apos;s happening today.
          </p>
        </div>

        <div className={styles.welcomeDate} aria-label={`Today is ${weekdayName}, ${monthName} ${dayNum} ${yearNum}`}>
          <span className={styles.dateDow}>{weekdayName}</span>
          <span className={styles.dateDay}>{dayNum}</span>
          <span className={styles.dateMY}>{monthName} {yearNum}</span>
        </div>
      </section>

      {/* ── Quick Stats ───────────────────────────────────────────── */}
      <section aria-label="Quick stats">
        <div className={styles.statsGrid}>
          {QUICK_STATS.map(stat => (
            <StatCard key={stat.href} stat={stat} />
          ))}
        </div>
      </section>

      {/* ── Content Grid ─────────────────────────────────────────── */}
      <div className={styles.contentGrid}>

        {/* Left — Module Cards */}
        <section aria-label="Quick access modules">
          <header className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Quick Access</h2>
          </header>

          <div className={styles.modulesGrid}>
            {moduleCards.map(({ id, label, Icon, colorVar, href, desc }) => (
              <Link
                key={id}
                href={href}
                className={styles.moduleCard}
                aria-label={`Go to ${label} — ${desc}`}
              >
                <div
                  className={styles.moduleIcon}
                  style={{ background: `color-mix(in srgb, ${colorVar} 12%, transparent)` }}
                  aria-hidden="true"
                >
                  <Icon size={22} style={{ color: colorVar }} />
                </div>
                <span className={styles.moduleLabel}>{label}</span>
                <span className={styles.moduleDesc}>{desc}</span>
                <FiArrowRight
                  className={styles.moduleArrow}
                  size={14}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>

        {/* Right — Widgets */}
        <aside className={styles.rightColumn} aria-label="Activity and highlights">

          {/* Recent Activity */}
          <div className={styles.widget}>
            <header className={styles.widgetHeader}>
              <h3 className={styles.widgetTitle}>
                <FiClock size={15} aria-hidden="true" />
                Recent Activity
              </h3>
              <Link href="/activity" className={styles.viewAll}>
                View all
              </Link>
            </header>
            <div className={styles.activityList} role="feed" aria-label="Recent activity">
              {RECENT_ACTIVITY.map(item => (
                <ActivityRow key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Upcoming Birthdays */}
          {hasFeature('birthdays') && (
            <div className={styles.widget}>
              <header className={styles.widgetHeader}>
                <h3 className={styles.widgetTitle}>
                  <FiGift size={15} aria-hidden="true" />
                  Birthdays
                </h3>
                <Link href="/birthdays" className={styles.viewAll}>
                  View all
                </Link>
              </header>
              <div className={styles.birthdayList}>
                {UPCOMING_BIRTHDAYS.map(person => (
                  <BirthdayRow key={person.name} person={person} />
                ))}
              </div>
            </div>
          )}

          {/* Trending Ideas */}
          {hasFeature('innovation') && (
            <div className={styles.widget}>
              <header className={styles.widgetHeader}>
                <h3 className={styles.widgetTitle}>
                  <FiTrendingUp size={15} aria-hidden="true" />
                  Trending Ideas
                </h3>
                <Link href="/innovation" className={styles.viewAll}>
                  View all
                </Link>
              </header>
              <div className={styles.ideaList}>
                {TRENDING_IDEAS.map((idea, i) => (
                  <IdeaRow key={idea.title} idea={idea} rank={i + 1} />
                ))}
              </div>
            </div>
          )}

        </aside>
      </div>
    </main>
  );
}