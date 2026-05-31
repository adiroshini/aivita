'use client';
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { LANGUAGES } from '@/lib/design';

const DS = {
  primary: '#1B3F7E', accent: '#4F8EF7', accentLight: '#EBF2FF',
  success: '#0E9F6E', successLight: '#DCFCE7',
  warning: '#D97706', warningLight: '#FEF3C7',
  danger: '#DC2626', dangerLight: '#FEE2E2',
  purple: '#7C3AED', purpleLight: '#EDE9FE',
  orange: '#EA580C',
  surface: '#FFFFFF', surfaceAlt: '#F0F4F8',
  border: '#E2E8F0', borderLight: '#EEF2F7',
  text: '#0F172A', textMuted: '#64748B', textLight: '#94A3B8',
};

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn('w-11 h-6 rounded-full relative transition-colors flex-shrink-0', checked ? 'bg-[#1B3F7E]' : 'bg-[#E2E8F0]')}
    >
      <div className={cn('absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all', checked ? 'left-6' : 'left-1')} />
    </button>
  );
}

function Section({ icon, title, children, accent = DS.primary }: {
  icon: string; title: string; children: React.ReactNode; accent?: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-sm">
      <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-[#EEF2F7] bg-[#F0F4F8]">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base" style={{ backgroundColor: accent + '22' }}>
          {icon}
        </div>
        <h3 className="text-sm font-bold text-[#0F172A]">{title}</h3>
      </div>
      <div className="py-1">{children}</div>
    </div>
  );
}

function SettingRow({ icon, label, description, right, onClick, danger = false }: {
  icon?: string; label: string; description?: string;
  right?: React.ReactNode; onClick?: () => void; danger?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 px-5 py-3 border-b border-[#EEF2F7] last:border-0',
        onClick && 'cursor-pointer hover:bg-[#F0F4F8] transition-colors'
      )}
    >
      {icon && <span className="text-lg w-6 text-center flex-shrink-0">{icon}</span>}
      <div className="flex-1 min-w-0">
        <p className={cn('text-sm font-semibold', danger ? 'text-[#DC2626]' : 'text-[#0F172A]')}>{label}</p>
        {description && <p className="text-xs text-[#64748B] mt-0.5">{description}</p>}
      </div>
      {right}
    </div>
  );
}

export default function SettingsPage() {
  const { user, language, setLanguage, fontSize, setFontSize, highContrast, setHighContrast } = useAppStore();
  const [notifs, setNotifs] = useState({ meds: true, appointments: true, family: true, healthTips: false, updates: false });
  const [biometric, setBiometric] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [saved, setSaved] = useState(false);

  const toggleNotif = (k: keyof typeof notifs) => setNotifs(p => ({ ...p, [k]: !p[k] }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-5 page-enter">

        {/* Header */}
        <div className="pt-2">
          <h1 className="text-2xl lg:text-3xl font-bold text-[#0F172A]">Settings</h1>
          <p className="text-sm text-[#64748B] mt-1">Customize your AIVITA experience</p>
        </div>

        {/* Profile card */}
        <div className="rounded-2xl overflow-hidden shadow-sm" style={{ background: 'linear-gradient(135deg, #0F2550, #1B3F7E, #2952A3)' }}>
          <div className="p-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/25 flex items-center justify-center text-2xl font-extrabold text-white flex-shrink-0">
                {(user?.name ?? 'L').charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-lg font-extrabold text-white truncate">{user?.name ?? 'Lakshmi Devi'}</p>
                <p className="text-sm text-white/70 truncate">{user?.email ?? 'lakshmi.devi@family.in'}</p>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-white/20 text-white">● Active</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-white/20 text-white">{user?.bloodGroup ?? 'O+'}</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-white/20 text-white">Age {user?.age ?? 68}</span>
                </div>
              </div>
              <button className="px-3 py-2 rounded-xl bg-white/20 border border-white/30 text-white text-xs font-semibold hover:bg-white/30 transition-colors flex-shrink-0">
                Edit ✏️
              </button>
            </div>
          </div>
          <div className="px-5 py-3 bg-white/10 flex gap-5 flex-wrap">
            {[
              { label: 'Conditions', value: (user?.conditions ?? ['Hypertension', 'Type 2 Diabetes']).join(', '), icon: '🏥' },
              { label: 'Allergies',  value: (user?.allergies ?? ['Sulfa drugs']).join(', '),                       icon: '⚠️' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="text-sm">{item.icon}</span>
                <div>
                  <p className="text-[10px] text-white/60 font-semibold uppercase tracking-wide">{item.label}</p>
                  <p className="text-xs font-semibold text-white">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Language */}
        <Section icon="🌐" title="Language" accent={DS.accent}>
          <div className="p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {LANGUAGES.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={cn(
                    'p-3 rounded-xl border-2 text-left transition-all',
                    language === lang.code ? 'border-[#1B3F7E] bg-[#EBF2FF]' : 'border-[#E2E8F0] hover:border-[#94A3B8]'
                  )}
                >
                  <p className={cn('text-sm font-bold', language === lang.code ? 'text-[#1B3F7E]' : 'text-[#0F172A]')}>
                    {lang.label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </Section>

        {/* Accessibility */}
        <Section icon="♿" title="Accessibility" accent={DS.purple}>
          <div className="px-5 py-3 border-b border-[#EEF2F7]">
            <p className="text-xs font-semibold text-[#0F172A] mb-2">Text Size</p>
            <div className="flex gap-2">
              {(['normal', 'large', 'xlarge'] as const).map(size => (
                <button
                  key={size}
                  onClick={() => setFontSize(size)}
                  className={cn(
                    'flex-1 py-2.5 rounded-xl border-2 text-xs font-semibold transition-all capitalize',
                    fontSize === size ? 'border-[#7C3AED] bg-[#EDE9FE] text-[#7C3AED]' : 'border-[#E2E8F0] text-[#64748B] hover:border-[#94A3B8]'
                  )}
                >
                  {size === 'xlarge' ? 'X-Large' : size.charAt(0).toUpperCase() + size.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <SettingRow icon="🔲" label="High Contrast" description="Improve visibility for low vision"
            right={<Toggle checked={highContrast} onChange={setHighContrast} />} />
        </Section>

        {/* Notifications */}
        <Section icon="🔔" title="Notifications" accent={DS.warning}>
          {[
            { key: 'meds' as const,         label: 'Medicine Reminders',    desc: 'Daily dose alerts',              icon: '💊' },
            { key: 'appointments' as const, label: 'Appointments',           desc: 'Doctor visit reminders',         icon: '📅' },
            { key: 'family' as const,       label: 'Family Alerts',          desc: 'Updates from family members',    icon: '👨‍👩‍👧' },
            { key: 'healthTips' as const,   label: 'Health Tips',            desc: 'Daily wellness insights',        icon: '💡' },
            { key: 'updates' as const,      label: 'Product Updates',        desc: 'New features and offers',        icon: '📦' },
          ].map(item => (
            <SettingRow key={item.key} icon={item.icon} label={item.label} description={item.desc}
              right={<Toggle checked={notifs[item.key]} onChange={() => toggleNotif(item.key)} />} />
          ))}
        </Section>

        {/* Privacy & Security */}
        <Section icon="🔒" title="Privacy & Security" accent={DS.success}>
          <SettingRow icon="🔑" label="Change Password" description="Update your account password"
            right={<ChevronRight size={16} className="text-[#94A3B8]" />} onClick={() => {}} />
          <SettingRow icon="👆" label="Biometric Login" description="Use fingerprint or face ID"
            right={<Toggle checked={biometric} onChange={setBiometric} />} />
          <SettingRow icon="🛡️" label="Two-Factor Authentication" description="Extra layer of security"
            right={<Toggle checked={twoFactor} onChange={setTwoFactor} />} />
          <SettingRow icon="🗂️" label="Data Privacy" description="Manage your health data"
            right={<ChevronRight size={16} className="text-[#94A3B8]" />} onClick={() => {}} />
        </Section>

        {/* Data & Storage */}
        <Section icon="📦" title="Data & Storage" accent={DS.orange}>
          <SettingRow icon="☁️" label="Backup to Cloud" description="Last backup: Today, 14:30"
            right={<ChevronRight size={16} className="text-[#94A3B8]" />} onClick={() => {}} />
          <SettingRow icon="📤" label="Export Health Data" description="Download your records as PDF"
            right={<ChevronRight size={16} className="text-[#94A3B8]" />} onClick={() => {}} />
          <SettingRow icon="🗑️" label="Clear Cache" description="Free up storage space"
            right={<ChevronRight size={16} className="text-[#94A3B8]" />} onClick={() => {}} />
        </Section>

        {/* About */}
        <Section icon="ℹ️" title="About" accent={DS.primary}>
          <div className="flex items-center gap-4 px-5 py-4 border-b border-[#EEF2F7]">
            <div className="w-12 h-12 rounded-xl bg-[#1B3F7E] flex items-center justify-center text-2xl flex-shrink-0">❤️</div>
            <div>
              <p className="font-extrabold text-base text-[#0F172A]">AIVITA</p>
              <p className="text-xs text-[#64748B] mt-0.5">Version 1.0.0 · AI Healthcare Assistant</p>
            </div>
          </div>
          <div className="flex gap-0 px-5 py-3">
            {['Privacy Policy', 'Terms of Service', 'Support'].map((link, i) => (
              <button key={link} className={cn(
                'text-xs text-[#4F8EF7] font-semibold py-1',
                i < 2 ? 'pr-3 mr-3 border-r border-[#E2E8F0]' : ''
              )}>{link}</button>
            ))}
          </div>
        </Section>

        {/* Save + Sign out */}
        <div className="flex flex-col gap-3 pb-4">
          <button
            onClick={handleSave}
            className={cn(
              'w-full py-3.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2',
              saved ? 'bg-[#0E9F6E] text-white' : 'bg-[#1B3F7E] text-white hover:bg-[#2952A3]'
            )}
          >
            {saved ? '✓ Saved!' : '💾 Save Changes'}
          </button>
          <button className="w-full py-3.5 rounded-xl bg-[#FEE2E2] border border-[#DC2626]/20 text-[#DC2626] text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#FECACA] transition-colors">
            🚪 Sign Out
          </button>
        </div>

      </div>
    </AppLayout>
  );
}
