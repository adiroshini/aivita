'use client';
import { usePathname, useRouter } from 'next/navigation';

const DS = {
  primary: '#1B3F7E', accent: '#4F8EF7', accentLight: '#EBF2FF',
  danger: '#DC2626', dangerLight: '#FEE2E2',
  surface: '#FFFFFF', surfaceAlt: '#F0F4F8',
  border: '#E2E8F0', borderLight: '#EEF2F7',
  text: '#0F172A', textMuted: '#64748B', textLight: '#94A3B8',
  navActive: '#1B3F7E', navActiveBg: '#EBF2FF',
};

const navItems = [
  { key: '/dashboard',     icon: '🏠', label: 'Dashboard' },
  { key: '/symptom-check', icon: '🔍', label: 'Health Check' },
  { key: '/medicines',     icon: '💊', label: 'Medications' },
  { key: '/records',       icon: '📋', label: 'My Records' },
  { key: '/wellness',      icon: '🧠', label: 'Wellness' },
  { key: '/family',        icon: '👥', label: 'Care Circle' },
];

const footerItems = [
  { key: '/emergency',   icon: '🆘', label: 'Emergency SOS' },
  { key: '/health-card', icon: '🪪', label: 'Health Card' },
  { key: '/settings',    icon: '⚙️', label: 'Settings' },
];

function NavItem({ icon, label, active, onClick, collapsed }: {
  icon: string; label: string; active: boolean;
  onClick: () => void; collapsed: boolean;
}) {
  return (
    <button onClick={onClick} title={collapsed ? label : undefined} style={{
      display: 'flex', alignItems: 'center',
      gap: collapsed ? 0 : 10,
      padding: collapsed ? '10px' : '10px 12px',
      justifyContent: collapsed ? 'center' : 'flex-start',
      width: '100%', borderRadius: 10,
      background: active ? DS.navActiveBg : 'transparent',
      color: active ? DS.navActive : DS.textMuted,
      border: 'none', cursor: 'pointer', fontFamily: 'inherit',
      fontWeight: active ? 700 : 500, fontSize: 14,
      transition: 'all 0.15s', position: 'relative',
    }}>
      <span style={{ fontSize: 19, flexShrink: 0 }}>{icon}</span>
      {!collapsed && (
        <span style={{ flex: 1, textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {label}
        </span>
      )}
      {!collapsed && active && (
        <span style={{ width: 5, height: 5, borderRadius: 3, background: DS.primary, flexShrink: 0 }} />
      )}
    </button>
  );
}

export default function Sidebar({ collapsed, onToggleCollapse }: {
  collapsed: boolean; onToggleCollapse: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const width = collapsed ? 64 : 220;

  return (
    <div style={{
      width, minWidth: width, height: '100vh', position: 'fixed', left: 0, top: 0,
      background: DS.surface, borderRight: `1px solid ${DS.border}`,
      display: 'flex', flexDirection: 'column', zIndex: 100,
      transition: 'width 0.2s ease, min-width 0.2s ease',
      overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? '18px 0' : '18px 16px',
        borderBottom: `1px solid ${DS.borderLight}`,
        display: 'flex', alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        gap: 8, flexShrink: 0,
      }}>
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: DS.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>❤️</div>
            <div>
              <p style={{ margin: 0, fontWeight: 800, fontSize: 15, color: DS.text, letterSpacing: 0.5 }}>AIVITA</p>
              <p style={{ margin: 0, fontSize: 9, color: DS.textMuted, letterSpacing: 1, fontWeight: 600, textTransform: 'uppercase' }}>Premium Care</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div style={{ width: 32, height: 32, borderRadius: 10, background: DS.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>❤️</div>
        )}
        {!collapsed && (
          <button onClick={onToggleCollapse} style={{ background: 'none', border: 'none', cursor: 'pointer', color: DS.textMuted, fontSize: 16, padding: 4, borderRadius: 6 }}>◀</button>
        )}
      </div>

      {collapsed && (
        <button onClick={onToggleCollapse} style={{ background: 'none', border: 'none', cursor: 'pointer', color: DS.textMuted, fontSize: 14, padding: '8px 0', width: '100%', display: 'flex', justifyContent: 'center' }}>▶</button>
      )}

      <nav style={{ padding: '12px 8px', flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        {navItems.map(item => (
          <NavItem
            key={item.key}
            icon={item.icon}
            label={item.label}
            active={pathname === item.key || pathname.startsWith(item.key + '/')}
            onClick={() => router.push(item.key)}
            collapsed={collapsed}
          />
        ))}
      </nav>

      <div style={{ padding: '8px', flexShrink: 0, borderTop: `1px solid ${DS.borderLight}` }}>
        {footerItems.map(item => (
          <NavItem
            key={item.key}
            icon={item.icon}
            label={item.label}
            active={pathname === item.key}
            onClick={() => router.push(item.key)}
            collapsed={collapsed}
          />
        ))}
      </div>
    </div>
  );
}
