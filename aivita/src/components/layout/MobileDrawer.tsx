'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';

const DS = {
  primary: '#1B3F7E', accent: '#4F8EF7', accentLight: '#EBF2FF',
  success: '#0E9F6E',
  surface: '#FFFFFF', surfaceAlt: '#F0F4F8',
  border: '#E2E8F0', borderLight: '#EEF2F7',
  text: '#0F172A', textMuted: '#64748B',
  navActive: '#1B3F7E', navActiveBg: '#EBF2FF',
};

const navItems = [
  { key: '/dashboard',        icon: '🏠', label: 'Dashboard' },
  { key: '/symptom-check',    icon: '🔍', label: 'Health Check' },
  { key: '/medicines',        icon: '💊', label: 'Medications' },
  { key: '/records',          icon: '📋', label: 'My Records' },
  { key: '/wellness',         icon: '🧠', label: 'Wellness' },
  { key: '/family',           icon: '👥', label: 'Care Circle' },
  { key: '/emergency',        icon: '🆘', label: 'Emergency SOS' },
  { key: '/health-card',      icon: '🪪', label: 'Health Card' },
  { key: '/settings',         icon: '⚙️', label: 'Settings' },
];

interface MobileDrawerProps {
  onClose: () => void;
}

export default function MobileDrawer({ onClose }: MobileDrawerProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAppStore();
  const initials = (user?.name ?? 'LD').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  const handleNav = (key: string) => { router.push(key); onClose(); };

  return (
    <>
      <style>{`@keyframes slideIn { from { transform: translateX(-100%); } to { transform: none; } }`}</style>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.45)' }} />
      <div style={{
        position: 'fixed', left: 0, top: 0, bottom: 0, width: 260, zIndex: 201,
        background: DS.surface, display: 'flex', flexDirection: 'column',
        animation: 'slideIn 0.22s ease', boxShadow: '4px 0 24px rgba(0,0,0,0.12)',
      }}>
        <div style={{ padding: '18px 16px', borderBottom: `1px solid ${DS.borderLight}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: DS.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>❤️</div>
            <div>
              <p style={{ margin: 0, fontWeight: 800, fontSize: 15, color: DS.text, letterSpacing: 0.5 }}>AIVITA</p>
              <p style={{ margin: 0, fontSize: 9, color: DS.textMuted, letterSpacing: 1, fontWeight: 600, textTransform: 'uppercase' }}>Premium Care</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: DS.textMuted, padding: '4px 6px', borderRadius: 6 }} aria-label="Close menu">✕</button>
        </div>

        <div style={{ margin: '12px 12px 4px', padding: '12px', background: DS.accentLight, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: DS.primary + '22', color: DS.primary, border: `1.5px solid ${DS.primary}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 15, flexShrink: 0 }}>{initials}</div>
          <div>
            <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: DS.text }}>{user?.name ?? 'Lakshmi Devi'}</p>
            <p style={{ margin: 0, fontSize: 11, color: DS.success, fontWeight: 600 }}>● Premium Member</p>
          </div>
        </div>

        <nav style={{ padding: '8px', flex: 1, overflowY: 'auto' }}>
          {navItems.map(item => {
            const active = pathname === item.key || pathname.startsWith(item.key + '/');
            return (
              <button key={item.key} onClick={() => handleNav(item.key)} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 12px', width: '100%', borderRadius: 10,
                background: active ? DS.navActiveBg : 'transparent',
                color: active ? DS.navActive : DS.textMuted,
                border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                fontWeight: active ? 700 : 500, fontSize: 14,
                transition: 'all 0.15s', marginBottom: 2, textAlign: 'left',
              }}>
                <span style={{ fontSize: 19, flexShrink: 0 }}>{item.icon}</span>
                <span style={{ flex: 1 }}>{item.label}</span>
                {active && <span style={{ width: 5, height: 5, borderRadius: 3, background: DS.primary, flexShrink: 0 }} />}
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
