'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChevronRight, Phone, MessageCircle, CalendarDays } from 'lucide-react';
import { format } from 'date-fns';
import AppLayout from '@/components/layout/AppLayout';
import { Card, Badge, StatCard } from '@/components/ui';
import { useAppStore } from '@/store';

const fade = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07 } }),
};

// Demo medicines for display when store is empty
const DEMO_MEDS = [
  { id: 'm1', name: 'Amlodipine',  time: '8:00 AM',  instruction: 'After breakfast', taken: true,  missed: false, color: '#DC2626' },
  { id: 'm2', name: 'Metformin',   time: '8:30 AM',  instruction: 'With breakfast',  taken: true,  missed: false, color: '#F97316' },
  { id: 'm3', name: 'Telmisartan', time: '1:00 PM',  instruction: 'After lunch',     taken: false, missed: true,  color: '#7C3AED' },
  { id: 'm4', name: 'Metformin',   time: '7:00 PM',  instruction: 'With dinner',     taken: false, missed: false, color: '#F97316' },
  { id: 'm5', name: 'Atorvastatin',time: '9:30 PM',  instruction: 'Before bed',      taken: false, missed: false, color: '#0EA5E9' },
];

// Demo family members for display when store is empty
const DEMO_FAMILY = [
  { id: 'f1', name: 'Arjun',  relation: 'Son',      initials: 'Ar', color: '#1B3F7E', isOnline: true  },
  { id: 'f2', name: 'Ananya', relation: 'Daughter', initials: 'An', color: '#7C3AED', isOnline: false },
  { id: 'f3', name: 'Dr. Ravi', relation: 'Cardiologist', initials: 'RD', color: '#0E9F6E', isOnline: false },
];

export default function DashboardPage() {
  const { user, isAuthenticated, medicines: storeMeds, familyMembers: storeFamily, notifications } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) router.replace('/auth/login');
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) return null;

  const today   = format(new Date(), 'MMMM d, yyyy');
  const firstName = user.firstName ?? user.name.split(' ')[0];

  // Use store meds if available, else demo
  const medicines = storeMeds.length > 0
    ? storeMeds.map(m => ({ ...m, taken: m.takenToday?.[0] ?? false, missed: false, time: m.times?.[0] ?? '', instruction: m.instructions }))
    : DEMO_MEDS;

  const taken  = medicines.filter(m => m.taken).length;
  const total  = medicines.length;
  const missed = medicines.filter(m => m.missed).length;

  // Use store family if available, else demo
  const familyMembers = storeFamily.length > 0
    ? storeFamily.map((m, i) => ({
        ...m,
        initials: m.initials ?? m.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
        color: m.color ?? ['#1B3F7E','#7C3AED','#0E9F6E','#F97316','#DB2777'][i % 5],
        isOnline: m.isOnline ?? false,
      }))
    : DEMO_FAMILY;

  const activityVals = [45, 60, 35, 70, 55, 85, 30];
  const days         = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const maxV         = Math.max(...activityVals);

  const quickActions = [
    { icon: '🔍', label: 'Symptom\nCheck',   href: '/symptom-check', bg: '#EBF2FF', text: '#1B3F7E' },
    { icon: '📋', label: 'My\nRecords',       href: '/records',       bg: '#FFF7ED', text: '#EA580C' },
    { icon: '🧠', label: 'Mental\nWellness',  href: '/wellness',      bg: '#EDE9FE', text: '#7C3AED' },
    { icon: '🆘', label: 'Emergency\nSOS',    href: '/emergency',     bg: '#FEE2E2', text: '#DC2626' },
  ];

  return (
    <AppLayout>
      <div className="flex flex-col gap-5">

        {/* Greeting */}
        <motion.div custom={0} variants={fade} initial="hidden" animate="show" className="pt-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-tight">
            Good Morning, {firstName} 👋
          </h1>
          <p className="text-sm text-[#64748B] mt-1">Your health overview for today, {today}</p>
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-5">

          {/* ── Left column ── */}
          <div className="flex flex-col gap-4">

            {/* Stat cards */}
            <motion.div custom={1} variants={fade} initial="hidden" animate="show"
              className="grid grid-cols-3 gap-3">
              <StatCard icon="❤️" label="Wellness Score" value={user.wellnessScore ?? 94} unit="/100"
                bg="linear-gradient(135deg,#FFF0F0,#FFE4E4)" />
              <StatCard icon="💓" label="Heart Rate" value={72} unit="BPM" sub="↗ Stable"
                bg="linear-gradient(135deg,#F0F8FF,#E0F0FF)" />
              <StatCard icon="🌙" label="Sleep" value="7h 45m" sub="↑ 12% better"
                bg="linear-gradient(135deg,#F5F0FF,#EDE4FF)" />
            </motion.div>

            {/* Activity chart */}
            <motion.div custom={2} variants={fade} initial="hidden" animate="show">
              <Card padding="md">
                <div className="flex items-start justify-between mb-4 gap-2 flex-wrap">
                  <div>
                    <h3 className="font-bold text-[#0F172A] text-sm">Activity Trends</h3>
                    <p className="text-xs text-[#94A3B8] mt-0.5">Physical activity — last 7 days</p>
                  </div>
                  <div className="flex gap-1.5">
                    <Badge color="#1B3F7E" style={{ padding: '3px 12px', fontSize: 12 }}>Week</Badge>
                    <Badge color="#94A3B8" bg="#F0F4F8" style={{ padding: '3px 12px', fontSize: 12 }}>Month</Badge>
                  </div>
                </div>
                <div className="flex items-end gap-1.5 h-20">
                  {activityVals.map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full rounded-md min-h-[4px]"
                        style={{ height: `${(v / maxV) * 100}%`, background: i === 5 ? '#1B3F7E' : '#E2E8F0' }} />
                      <span className="text-[9px] font-medium" style={{ color: i === 5 ? '#1B3F7E' : '#94A3B8' }}>
                        {days[i]}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Quick actions */}
            <motion.div custom={3} variants={fade} initial="hidden" animate="show">
              <p className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-2.5">Quick Access</p>
              <div className="grid grid-cols-4 gap-2.5">
                {quickActions.map((a) => (
                  <Card
                    key={a.href}
                    onClick={() => router.push(a.href)}
                    style={{ background: a.bg, border: 'none' }}
                    className="text-center py-4 px-2 hover:scale-[1.02] cursor-pointer"
                    padding="none"
                  >
                    <div className="text-2xl mb-2">{a.icon}</div>
                    <p className="text-[11px] font-bold whitespace-pre-line leading-tight" style={{ color: a.text }}>
                      {a.label}
                    </p>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Health tip */}
            <motion.div custom={4} variants={fade} initial="hidden" animate="show">
              <Card style={{ background: '#FEF3C7', border: '1px solid rgba(217,119,6,0.2)' }} padding="md">
                <div className="flex gap-3 items-start">
                  <span className="text-xl mt-0.5">💡</span>
                  <div>
                    <p className="font-bold text-sm text-[#D97706]">Health Tip</p>
                    <p className="text-sm text-[#0F172A] mt-0.5">
                      Walking 20–30 minutes daily helps manage blood pressure. Great job on yesterday&apos;s activity!
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* ── Right column ── */}
          <div className="flex flex-col gap-4">

            {/* Meds */}
            <motion.div custom={2} variants={fade} initial="hidden" animate="show">
              <Card padding="md">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm text-[#0F172A]">Today&apos;s Meds</h3>
                  <button onClick={() => router.push('/medicines')} className="text-xs text-[#4F8EF7] font-semibold hover:underline">
                    View All
                  </button>
                </div>

                {/* Progress ring */}
                <div className="flex items-center gap-3 mb-3 p-3 bg-[#EBF2FF] rounded-xl">
                  <div className="relative w-14 h-14 shrink-0">
                    <svg width="56" height="56" viewBox="0 0 56 56">
                      <circle cx="28" cy="28" r="22" fill="none" stroke="#E2E8F0" strokeWidth="5" />
                      <circle cx="28" cy="28" r="22" fill="none" stroke="#1B3F7E" strokeWidth="5"
                        strokeDasharray={`${(taken / Math.max(total, 1)) * 138} 138`}
                        strokeLinecap="round" transform="rotate(-90 28 28)" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[11px] font-extrabold text-[#1B3F7E]">
                        {Math.round((taken / Math.max(total, 1)) * 100)}%
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="font-extrabold text-lg text-[#0F172A]">
                      {taken}<span className="text-sm font-normal text-[#94A3B8]">/{total}</span>
                    </p>
                    <p className="text-xs text-[#64748B]">doses taken</p>
                    {missed > 0 && <p className="text-xs text-[#DC2626] font-semibold">{missed} missed</p>}
                  </div>
                </div>

                {medicines.slice(0, 3).map((med) => (
                  <div key={med.id} className="flex items-center gap-2.5 py-2.5 border-b border-[#EEF2F7] last:border-0">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0"
                      style={{ background: (med.color ?? '#1B3F7E') + '20' }}>💊</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#0F172A] truncate">{med.name}</p>
                      <p className="text-xs text-[#94A3B8]">{med.time} · {med.instruction}</p>
                    </div>
                    {med.taken
                      ? <span className="w-6 h-6 rounded-full bg-[#DCFCE7] flex items-center justify-center text-[#0E9F6E] text-xs shrink-0">✓</span>
                      : <span className="w-6 h-6 rounded-full border-2 border-[#E2E8F0] shrink-0" />
                    }
                  </div>
                ))}

                <button onClick={() => router.push('/medicines')}
                  className="w-full mt-2.5 py-2 bg-[#EBF2FF] rounded-lg text-xs font-bold text-[#1B3F7E] hover:bg-[#dbeafe] transition-colors">
                  + Add Reminder
                </button>
              </Card>
            </motion.div>

            {/* Care circle */}
            <motion.div custom={3} variants={fade} initial="hidden" animate="show">
              <Card padding="md">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm text-[#0F172A]">Care Circle</h3>
                  <Badge color="#1B3F7E" style={{ fontSize: 11 }}>{familyMembers.length} Members</Badge>
                </div>
                {familyMembers.slice(0, 3).map((m) => (
                  <div key={m.id} className="flex items-center gap-2.5 py-2 border-b border-[#EEF2F7] last:border-0">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
                      style={{ background: (m.color ?? '#1B3F7E') + '20', color: m.color ?? '#1B3F7E' }}>
                      {m.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#0F172A] truncate">{m.name}</p>
                      <p className="text-xs" style={{ color: m.isOnline ? '#0E9F6E' : '#94A3B8' }}>
                        {m.isOnline ? '● Active now' : m.relation}
                      </p>
                    </div>
                    <button className="p-1.5 rounded-lg hover:bg-[#F0F4F8] text-[#64748B]">
                      {m.isOnline ? <Phone size={14} /> : <MessageCircle size={14} />}
                    </button>
                  </div>
                ))}
                <button onClick={() => router.push('/family')}
                  className="w-full text-right text-xs font-semibold text-[#4F8EF7] mt-2 hover:underline">
                  View all members →
                </button>
              </Card>
            </motion.div>

            {/* Upcoming appointment */}
            <motion.div custom={4} variants={fade} initial="hidden" animate="show">
              <Card style={{ background: '#DCFCE7', border: '1px solid rgba(14,159,110,0.2)' }} padding="md">
                <div className="flex gap-3 items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#0E9F6E]/20 flex items-center justify-center text-xl shrink-0">🏥</div>
                  <div className="flex-1">
                    <p className="font-bold text-sm text-[#0F172A]">Upcoming Appointment</p>
                    <p className="text-xs text-[#64748B]">Dr. Ravi Shankar · Cardiology</p>
                    <p className="text-xs font-semibold text-[#0E9F6E] mt-0.5 flex items-center gap-1">
                      <CalendarDays size={10} /> June 5, 2026 · 10:00 AM
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
