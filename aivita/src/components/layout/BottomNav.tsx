'use client';
import { usePathname, useRouter } from 'next/navigation';

const DS = {
  primary: '#1B3F7E', danger: '#DC2626',
  surface: '#FFFFFF', border: '#E2E8F0', textLight: '#94A3B8',
};

const navItems = [
  { key: '/dashboard',     icon: '🏠', label: 'Home' },
  { key: '/symptom-check', icon: '🔍', label: 'Health' },
  { key: '/medicines',     icon: '💊', label: 'Meds' },
  { key: '/records',       icon: '📋', label: 'Records' },
  { key: '/emergency',     icon: '🆘', label: 'SOS', isSOS: true },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      height: 64, background: DS.surface,
      borderTop: `1px solid ${DS.border}`,
      boxShadow: '0 -4px 20px rgba(0,0,0,0.06)',
      display: 'flex', alignItems: 'center',
      zIndex: 100, paddingBottom: 'env(safe-area-inset-bottom)',
    }}>
      {navItems.map((item) => {
        const active = pathname === item.key || pathname.startsWith(item.key + '/');
        const color = (item as { isSOS?: boolean }).isSOS ? DS.danger : (active ? DS.primary : DS.textLight);
        return (
          <button key={item.key} onClick={() => router.push(item.key)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            padding: '8px 0', flex: 1, background: 'none', border: 'none',
            cursor: 'pointer', color, fontFamily: 'inherit', position: 'relative',
          }}>
            {active && !(item as { isSOS?: boolean }).isSOS && (
              <span style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 28, height: 3, background: DS.primary, borderRadius: 2 }} />
            )}
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <span style={{ fontSize: 10, fontWeight: active || (item as { isSOS?: boolean }).isSOS ? 700 : 400 }}>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
