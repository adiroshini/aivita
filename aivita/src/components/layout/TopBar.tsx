'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { LANGUAGES } from '@/lib/design';

const DS = {
  primary: '#1B3F7E', primaryLight: '#2952A3', primaryDark: '#0F2550',
  accent: '#4F8EF7', accentLight: '#EBF2FF',
  success: '#0E9F6E', successLight: '#DCFCE7',
  warning: '#D97706', warningLight: '#FEF3C7',
  danger: '#DC2626', dangerLight: '#FEE2E2',
  purple: '#7C3AED', purpleLight: '#EDE9FE',
  orange: '#EA580C', orangeLight: '#FFF0E6',
  bg: '#F5F7FA', surface: '#FFFFFF', surfaceAlt: '#F0F4F8',
  border: '#E2E8F0', borderLight: '#EEF2F7',
  text: '#0F172A', textMuted: '#64748B', textLight: '#94A3B8',
  navActive: '#1B3F7E', navActiveBg: '#EBF2FF',
};

const PAGE_TITLES: Record<string, string> = {
  '/dashboard':         'Dashboard',
  '/symptom-check':     'Health Check',
  '/medicines':         'Medications',
  '/records':           'My Records',
  '/wellness':          'Wellness',
  '/family':            'Care Circle',
  '/emergency':         'Emergency SOS',
  '/health-card':       'Health Card',
  '/settings':          'Settings',
  '/profile':           'My Profile',
  '/understand-report': 'Understand Report',
  '/voice':             'Voice Assistant',
};

interface TopBarProps {
  isMobile: boolean;
  onMenuToggle: () => void;
  sidebarCollapsed: boolean;
}

export default function TopBar({ isMobile, onMenuToggle, sidebarCollapsed }: TopBarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, notifications, language, setLanguage } = useAppStore();
  const [profileOpen, setProfileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const unread = notifications.filter((n) => !n.read).length;
  const initials = (user?.name ?? 'LD').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  const pageTitle = PAGE_TITLES[pathname] ??
    Object.entries(PAGE_TITLES).find(([k]) => pathname.startsWith(k + '/'))?.[1] ??
    'AIVITA';

  if (isMobile) {
    return (
      <div style={{
        background: DS.surface, borderBottom: `1px solid ${DS.border}`,
        padding: '0 16px', height: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 50, flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={onMenuToggle} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 22, color: DS.text, padding: '4px 6px', borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }} aria-label="Open menu">☰</button>
          <span style={{ fontWeight: 700, fontSize: 16, color: DS.text }}>{pageTitle}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button style={{
            width: 36, height: 36, borderRadius: 18,
            background: unread > 0 ? DS.dangerLight : DS.surfaceAlt,
            border: 'none', cursor: 'pointer', fontSize: 14,
            fontWeight: 700, color: DS.danger,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{unread > 0 ? unread : '🔔'}</button>
          <div onClick={() => router.push('/profile')} style={{
            width: 36, height: 36, borderRadius: 18,
            background: DS.primary + '22', color: DS.primary,
            border: `1.5px solid ${DS.primary}44`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>{initials}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div style={{
        background: DS.surface, borderBottom: `1px solid ${DS.border}`,
        padding: '0 20px', height: 60,
        display: 'flex', alignItems: 'center', gap: 12,
        position: 'sticky', top: 0, zIndex: 50, flexShrink: 0,
      }}>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center',
          background: searchFocused ? DS.surface : DS.surfaceAlt,
          borderRadius: 10, padding: '0 14px', height: 36, gap: 8,
          border: `1px solid ${searchFocused ? DS.accent : DS.border}`,
          transition: 'border-color 0.15s, background 0.15s',
        }}>
          <span style={{ fontSize: 14, color: DS.textLight }}>🔍</span>
          <input type="text" placeholder="Search records, doctors, or symptoms..."
            onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 13, color: DS.text, fontFamily: 'inherit' }} />
        </div>

        <div style={{ position: 'relative' }}>
          <button onClick={() => { setLangOpen(!langOpen); setProfileOpen(false); }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, padding: '4px 8px', borderRadius: 8 }}
            aria-label="Change language">🌐</button>
          {langOpen && (
            <div style={{
              position: 'absolute', right: 0, top: '100%', marginTop: 4,
              background: DS.surface, borderRadius: 12, border: `1px solid ${DS.border}`,
              boxShadow: '0 8px 24px rgba(0,0,0,0.1)', minWidth: 160, zIndex: 200, padding: 8,
            }}>
              {LANGUAGES.map((lang) => (
                <button key={lang.code} onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                  style={{
                    width: '100%', padding: '9px 12px',
                    background: language === lang.code ? DS.accentLight : 'none',
                    border: 'none', textAlign: 'left', cursor: 'pointer', fontSize: 13,
                    color: language === lang.code ? DS.primary : DS.text,
                    fontWeight: language === lang.code ? 700 : 400,
                    borderRadius: 8, fontFamily: 'inherit',
                  }}>{lang.label}</button>
              ))}
            </div>
          )}
        </div>

        <button style={{
          width: 36, height: 36, borderRadius: 18,
          background: unread > 0 ? DS.dangerLight : DS.surfaceAlt,
          border: 'none', cursor: 'pointer', fontSize: 14,
          fontWeight: 700, color: DS.danger,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{unread > 0 ? unread : '🔔'}</button>

        <div style={{ position: 'relative' }}>
          <button onClick={() => { setProfileOpen(!profileOpen); setLangOpen(false); }}
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', cursor: 'pointer', padding: '4px 6px', borderRadius: 8 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 16,
              background: DS.primary + '22', color: DS.primary,
              border: `1.5px solid ${DS.primary}44`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: 13,
            }}>{initials}</div>
            <div style={{ textAlign: 'left' }}>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: DS.text }}>{user?.name ?? 'Lakshmi Devi'}</p>
              <p style={{ margin: 0, fontSize: 10, color: DS.accent }}>Premium Member</p>
            </div>
            <span style={{ fontSize: 10, color: DS.textMuted }}>{profileOpen ? '▲' : '▼'}</span>
          </button>
          {profileOpen && (
            <div style={{
              position: 'fixed', right: 16, top: 68,
              background: DS.surface, borderRadius: 12, border: `1px solid ${DS.border}`,
              boxShadow: '0 8px 24px rgba(0,0,0,0.1)', minWidth: 200, zIndex: 200, padding: 8,
            }} onClick={() => setProfileOpen(false)}>
              <div style={{ padding: '8px 12px 10px', borderBottom: `1px solid ${DS.borderLight}` }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: DS.text }}>{user?.name ?? 'Lakshmi Devi'}</p>
                <p style={{ margin: 0, fontSize: 12, color: DS.textMuted }}>{user?.email ?? ''}</p>
                <p style={{ margin: '4px 0 0', fontSize: 11, color: DS.accent, fontWeight: 600 }}>Premium Plan</p>
              </div>
              {[{ href: '/profile', label: 'My Profile' }, { href: '/health-card', label: 'Health Card' }, { href: '/settings', label: 'Settings' }].map((item) => (
                <button key={item.href} onClick={() => router.push(item.href)}
                  style={{ display: 'block', width: '100%', padding: '9px 12px', fontSize: 13, color: DS.text, borderRadius: 8, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
                  {item.label}
                </button>
              ))}
              <div style={{ borderTop: `1px solid ${DS.borderLight}`, marginTop: 4 }}>
                <button onClick={() => router.push('/auth/login')}
                  style={{ display: 'block', width: '100%', padding: '9px 12px', fontSize: 13, color: DS.danger, borderRadius: 8, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {(profileOpen || langOpen) && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 190 }}
          onClick={() => { setProfileOpen(false); setLangOpen(false); }} />
      )}
    </>
  );
}
