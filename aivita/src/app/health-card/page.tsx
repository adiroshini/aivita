'use client';
import { useState } from 'react';
import { Phone } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';

const DEMO = { name: 'Lakshmi Devi', age: 68, gender: 'Female', bloodGroup: 'O+', conditions: ['Hypertension', 'Type 2 Diabetes'], allergies: ['Sulfa drugs'] };
const MEDS = [{ name: 'Amlodipine', dose: '5mg' }, { name: 'Metformin', dose: '500mg' }, { name: 'Telmisartan', dose: '40mg' }, { name: 'Atorvastatin', dose: '10mg' }];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
      className={cn('w-11 h-6 rounded-full relative transition-colors flex-shrink-0', checked ? 'bg-[#1B3F7E]' : 'bg-[#E2E8F0]')}>
      <div className={cn('absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all', checked ? 'left-6' : 'left-1')} />
    </button>
  );
}

// Simple QR pattern
function QRCode() {
  const pattern = [[1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],[1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],[1,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1],[1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1],[1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],[1,0,1,1,0,1,1,1,0,0,1,0,1,0,1,1,0],[0,1,0,0,1,0,0,1,1,0,0,1,0,1,0,0,1],[1,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,0,0,1,1,0,1,0,1,1,0],[1,0,0,0,0,0,1,0,1,0,0,1,0,1,0,0,1],[1,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1],[1,0,1,1,1,0,1,0,1,0,0,0,0,0,0,0,0],[1,0,0,0,0,0,1,0,0,1,1,0,1,0,1,1,0],[1,1,1,1,1,1,1,0,1,0,0,1,0,1,0,0,1]];
  return (
    <div className="inline-block bg-white p-3 rounded-xl border border-[#E2E8F0]">
      {pattern.map((row, ri) => (
        <div key={ri} className="flex">
          {row.map((c, ci) => <div key={ci} style={{ width: 10, height: 10, background: c ? '#000' : '#fff' }} />)}
        </div>
      ))}
    </div>
  );
}

export default function HealthCardPage() {
  const { user } = useAppStore();
  const { success } = useToast();
  const [lockScreen, setLockScreen] = useState(true);

  const name = user?.name ?? DEMO.name;
  const age = user?.age ?? DEMO.age;
  const gender = user?.gender ?? DEMO.gender;
  const bloodGroup = user?.bloodGroup ?? DEMO.bloodGroup;
  const conditions = user?.conditions ?? DEMO.conditions;
  const allergies = user?.allergies ?? DEMO.allergies;
  const emergencyContacts = user?.emergencyContacts ?? [];

  return (
    <AppLayout>
      <div className="space-y-6 page-enter max-w-2xl mx-auto">
        <div className="flex items-start justify-between pt-2">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-[#0F172A]">Health Card</h1>
            <p className="text-sm text-[#64748B] mt-1">Emergency medical profile</p>
          </div>
          <button className="px-4 py-2.5 rounded-xl border-2 border-[#1B3F7E] text-[#1B3F7E] text-sm font-semibold hover:bg-[#EBF2FF] transition-colors">✏️ Edit</button>
        </div>

        {/* The Card */}
        <div className="rounded-2xl p-6 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e3a8a, #3730a3, #7c3aed)' }}>
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/8 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-10 w-24 h-24 rounded-full bg-white/6 translate-y-1/2" />
          <div className="relative">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <span className="text-base">❤️</span>
                <span className="text-sm font-black tracking-wider">AIVITA</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DC2626]">
                <span className="text-xs">⚠️</span>
                <span className="text-xs font-bold">EMERGENCY</span>
              </div>
            </div>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-white/25 flex items-center justify-center text-2xl font-black flex-shrink-0">{name.charAt(0)}</div>
              <div>
                <h2 className="text-2xl font-black">{name}</h2>
                <p className="text-sm text-white/75 mt-0.5">{age} years · {gender}</p>
                <p className="text-sm font-semibold text-white/90 mt-0.5">🩸 {bloodGroup}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-white/60 uppercase tracking-wider mb-1">Conditions</p>
                <p className="text-sm font-bold">{conditions.join(', ')}</p>
              </div>
              <div>
                <p className="text-[10px] text-white/60 uppercase tracking-wider mb-1">Allergies</p>
                <p className="text-sm font-bold">{allergies.join(', ')}</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-white/20 text-center">
              <p className="text-xs text-white/60">Emergency contacts below ↓</p>
            </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#F0F4F8] flex items-center justify-center text-xl flex-shrink-0">📱</div>
            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">Emergency QR Code</h3>
              <p className="text-xs text-[#64748B] mt-0.5">Scan to access emergency medical information instantly</p>
            </div>
          </div>
          <div className="flex justify-center mb-4"><QRCode /></div>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => success('Health card downloaded!')} className="py-2.5 rounded-xl border border-[#E2E8F0] text-sm font-semibold text-[#1B3F7E] flex items-center justify-center gap-2 hover:bg-[#EBF2FF] transition-colors">⬇️ Download</button>
            <button onClick={() => success('Health card link copied!')} className="py-2.5 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#2952A3] transition-colors">🔗 Share</button>
          </div>
        </div>

        {/* Lock Screen */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔒</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-[#0F172A]">Lock Screen Access</p>
              <p className="text-xs text-[#64748B] mt-0.5">Emergency responders can access your health card even when your phone is locked</p>
            </div>
            <Toggle checked={lockScreen} onChange={setLockScreen} />
          </div>
        </div>

        {/* Medical Details */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <h3 className="text-sm font-bold text-[#0F172A] mb-4">Medical Details</h3>
          {[
            { label: 'Blood Group', value: bloodGroup, icon: '🩸' },
            { label: 'Age', value: `${age} years`, icon: '👤' },
            { label: 'Conditions', value: conditions.join(', '), icon: '🏥' },
            { label: 'Allergies', value: allergies.join(', '), icon: '⚠️' },
            { label: 'Current Medicines', value: MEDS.map(m => m.name).join(', '), icon: '💊' },
          ].map(item => (
            <div key={item.label} className="flex gap-3 py-3 border-b border-[#F0F4F8] last:border-0">
              <span className="text-lg flex-shrink-0 mt-0.5">{item.icon}</span>
              <div>
                <p className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wide">{item.label}</p>
                <p className="text-sm font-semibold text-[#0F172A] mt-0.5">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Contacts */}
        {emergencyContacts.length > 0 && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
            <h3 className="text-sm font-bold text-[#0F172A] mb-4">Emergency Contacts</h3>
            {emergencyContacts.map(c => (
              <div key={c.id} className="flex items-center gap-3 py-3 border-b border-[#F0F4F8] last:border-0">
                <div className="w-10 h-10 rounded-xl bg-[#EBF2FF] flex items-center justify-center font-bold text-sm text-[#1B3F7E] flex-shrink-0">{c.name.charAt(0)}</div>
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
        )}

      </div>
    </AppLayout>
  );
}
