'use client';
import { useState, useRef } from 'react';
import { Phone } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/ui/Toast';


const DS = {
  primary: "#1B3F7E", accent: "#4F8EF7", accentLight: "#EBF2FF", success: "#0E9F6E", successLight: "#DCFCE7", warning: "#D97706", warningLight: "#FEF3C7", danger: "#DC2626", dangerLight: "#FEE2E2", bg: "#F5F7FA", surface: "#FFFFFF", surfaceAlt: "#F0F4F8", border: "#E2E8F0", borderLight: "#EEF2F7", text: "#0F172A", textMuted: "#64748B", textLight: "#94A3B8"
};
const EMERGENCY_NUMBERS = [
  { num: "112", label: "National Emergency", icon: "🚨", bg: "bg-[#DC2626]" },
  { num: "102", label: "Ambulance", icon: "🚑", bg: "bg-[#1B3F7E]" },
  { num: "100", label: "Police", icon: "🚓", bg: "bg-[#4F8EF7]" },
  { num: "1091", label: "Women Helpline", icon: "👩‍🦰", bg: "bg-[#7C3AED]" },
];
const FIRST_AID = [
  { title: "CPR", desc: "Cardiopulmonary resuscitation for cardiac arrest", icon: "❤️" },
  { title: "Bleeding", desc: "Apply pressure to stop bleeding", icon: "🩸" },
  { title: "Burns", desc: "Cool burn under water for 10+ min", icon: "🔥" },
  { title: "Fractures", desc: "Immobilize and seek help", icon: "🦴" },
];

export default function EmergencyPage() {
  const { user } = useAppStore();
  const { success } = useToast();
  const [sosTriggered, setSosTriggered] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const triggerSOS = () => {
    setCountdown(5);
    timerRef.current = setInterval(() => {
      setCountdown(p => {
        if (p === null || p <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setSosTriggered(true);
          success('SOS Sent! Emergency contacts notified.');
          return null;
        }
        return p - 1;
      });
    }, 1000);
  };

  const cancelSOS = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCountdown(null);
    setSosTriggered(false);
  };

  const emergencyContacts = user?.emergencyContacts ?? [
    { id: '1', name: 'Priya (Daughter)', phone: '9876543211', relation: 'Daughter', isPrimary: true },
    { id: '2', name: 'Suresh (Son)', phone: '9876543212', relation: 'Son', isPrimary: false },
  ];

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-5 page-enter">

        {/* Header */}
        <div className="pt-2">
          <h1 className="text-2xl lg:text-3xl font-bold text-[#0F172A]">Emergency SOS</h1>
          <p className="text-sm text-[#64748B] mt-1">Instant emergency assistance</p>
        </div>

        {/* SOS Card */}
        <div className="rounded-2xl p-7 text-white text-center relative overflow-hidden" style={{ background: sosTriggered ? '#7F1D1D' : 'linear-gradient(135deg, #DC2626, #B91C1C, #991B1B)' }}>
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4 text-3xl">⚠️</div>
            <h2 className="text-2xl font-bold mb-2">Emergency SOS</h2>
            <p className="text-sm text-white/75 mb-5">Press to alert emergency contacts and share your location</p>
            {countdown !== null ? (
              <div>
                <div className="text-5xl font-black mb-2">{countdown}</div>
                <p className="text-sm text-white/80 mb-4">Sending SOS in {countdown}s…</p>
                <button onClick={cancelSOS} className="px-8 py-3 rounded-xl bg-white/20 border-2 border-white/40 text-white text-sm font-bold hover:bg-white/30 transition-colors">Cancel</button>
              </div>
            ) : sosTriggered ? (
              <div>
                <p className="text-xl font-black text-red-200 mb-2">✓ SOS SENT</p>
                <p className="text-sm text-white/80 mb-4">Emergency contacts have been notified</p>
                <button onClick={cancelSOS} className="px-8 py-3 rounded-xl bg-white/15 border border-white/30 text-white text-sm font-semibold hover:bg-white/25 transition-colors">Dismiss</button>
              </div>
            ) : (
              <div>
                <button onClick={triggerSOS} className="w-full py-4 rounded-xl bg-white text-[#DC2626] text-base font-black flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
                  🚨 SEND SOS ALERT
                </button>
                <p className="text-xs text-white/60 mt-2">Will notify {emergencyContacts.length} emergency contacts</p>
              </div>
            )}
          </div>
        </div>

        {/* Emergency Numbers */}
        <div>
          <h3 className="text-sm font-bold text-[#0F172A] mb-3">Emergency Numbers</h3>
          <div className="grid grid-cols-2 gap-3">
            {EMERGENCY_NUMBERS.map(n => (
              <a key={n.num} href={`tel:${n.num}`} className={`flex items-center gap-3 p-4 rounded-2xl text-white ${n.bg} hover:opacity-90 transition-opacity`}>
                <span className="text-2xl">{n.icon}</span>
                <div>
                  <p className="text-xl font-black leading-none">{n.num}</p>
                  <p className="text-xs text-white/80 mt-0.5">{n.label}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-[#0F172A]">My Emergency Contacts</h3>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EBF2FF] text-[#1B3F7E]">{emergencyContacts.length} contacts</span>
          </div>
          {emergencyContacts.map(c => (
            <div key={c.id} className="flex items-center gap-3 py-3 border-b border-[#F0F4F8] last:border-0">
              <div className="w-10 h-10 rounded-xl bg-[#EBF2FF] flex items-center justify-center font-bold text-sm text-[#1B3F7E] flex-shrink-0">
                {c.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-[#0F172A] truncate">{c.name}</p>
                <p className="text-xs text-[#64748B]">{c.relation}</p>
              </div>
              <a href={`tel:${c.phone}`} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#DCFCE7] text-[#0E9F6E] text-xs font-bold hover:bg-[#0E9F6E] hover:text-white transition-colors">
                <Phone size={12} /> Call
              </a>
            </div>
          ))}
        </div>

        {/* First Aid */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <h3 className="text-sm font-bold text-[#0F172A] mb-4">Emergency First Aid</h3>
          {FIRST_AID.map(item => (
            <div key={item.title} className="flex gap-3 py-3 border-b border-[#F0F4F8] last:border-0">
              <span className="text-2xl flex-shrink-0">{item.icon}</span>
              <div>
                <p className="font-bold text-sm text-[#0F172A]">{item.title}</p>
                <p className="text-xs text-[#64748B] mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </AppLayout>
  );
}
