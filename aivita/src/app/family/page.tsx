'use client';
import { useState } from 'react';
import { Plus, Phone, Trash2, X } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';

const RELATIONS = ['Spouse','Son','Daughter','Parent','Sibling','Grandchild','Caregiver','Friend','Doctor'];
const AVATAR_COLORS = ['#1B3F7E','#7C3AED','#0E9F6E','#F97316','#DB2777'];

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

export default function FamilyPage() {
  const { familyMembers, addFamilyMember, deleteFamilyMember } = useAppStore();
  const { success } = useToast();
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Son');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [perms, setPerms] = useState({ reports: true, meds: true, emergency: true, primary: false });

  const togglePerm = (k: keyof typeof perms) => setPerms(p => ({ ...p, [k]: !p[k] }));

  const handleAdd = () => {
    if (!name.trim() || !phone.trim()) return;
    addFamilyMember({
      name, relation, phone, email,
      canViewReports: perms.reports,
      canViewMedicines: perms.meds,
      canReceiveAlerts: perms.emergency,
      isCaregiver: perms.primary,
    });
    success(`${name} added to your care circle`);
    setShowAdd(false);
    setName(''); setPhone(''); setEmail(''); setRelation('Son');
    setPerms({ reports: true, meds: true, emergency: true, primary: false });
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-5 page-enter">

        {/* Header */}
        <div className="flex items-start justify-between pt-2">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-[#0F172A]">Family Sharing</h1>
            <p className="text-sm text-[#64748B] mt-1">Connect with your care network</p>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors flex-shrink-0"
          >
            <Plus size={16} /> Add
          </button>
        </div>

        {/* Privacy banner */}
        <div className="flex items-start gap-3 p-4 bg-[#EBF2FF] rounded-2xl border border-[#4F8EF7]/20">
          <span className="text-xl mt-0.5">🔒</span>
          <div>
            <p className="text-sm font-bold text-[#1B3F7E]">Privacy Protected</p>
            <p className="text-xs text-[#64748B] mt-0.5">
              You control exactly what each family member can see. They can only view what you allow.
            </p>
          </div>
        </div>

        {/* Members list */}
        {familyMembers.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-12 text-center shadow-sm">
            <span className="text-5xl">👥</span>
            <h3 className="text-base font-bold text-[#0F172A] mt-3">No family members yet</h3>
            <p className="text-sm text-[#64748B] mt-1 max-w-xs mx-auto">
              Add family members so they can monitor your health and receive emergency alerts
            </p>
            <button
              onClick={() => setShowAdd(true)}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors"
            >
              + Add Family Member
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {familyMembers.map((m, i) => {
              const initials = m.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
              const color = AVATAR_COLORS[i % AVATAR_COLORS.length];
              return (
                <div key={m.id} className="bg-white rounded-2xl border border-[#E2E8F0] p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                      style={{ backgroundColor: color + '20', color, border: `1.5px solid ${color}40` }}
                    >
                      {initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-[#0F172A] truncate">{m.name}</p>
                      <p className="text-xs text-[#64748B] mt-0.5">{m.relation}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {m.canViewReports && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#DCFCE7] text-[#0E9F6E]">Reports</span>
                        )}
                        {m.canViewMedicines && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#EBF2FF] text-[#1B3F7E]">Meds</span>
                        )}
                        {m.canReceiveAlerts && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#FEE2E2] text-[#DC2626]">Emergency</span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <a
                        href={`tel:${m.phone}`}
                        className="w-9 h-9 rounded-xl bg-[#DCFCE7] flex items-center justify-center hover:bg-[#0E9F6E] hover:text-white transition-colors"
                      >
                        <Phone size={14} className="text-[#0E9F6E]" />
                      </a>
                      <button
                        onClick={() => { deleteFamilyMember(m.id); success(`${m.name} removed`); }}
                        className="w-9 h-9 rounded-xl bg-[#F0F4F8] flex items-center justify-center hover:bg-[#FEE2E2] transition-colors"
                      >
                        <Trash2 size={14} className="text-[#94A3B8]" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Emergency alerts */}
        <div className="flex items-start gap-3 p-4 bg-[#FEE2E2] rounded-2xl border border-[#DC2626]/20">
          <span className="text-xl mt-0.5">🔔</span>
          <div>
            <p className="text-sm font-bold text-[#DC2626]">Emergency Alerts</p>
            <p className="text-xs text-[#64748B] mt-0.5">
              {familyMembers.filter(m => m.canReceiveAlerts).length === 0
                ? 'No emergency contacts set up yet'
                : `${familyMembers.filter(m => m.canReceiveAlerts).length} contact(s) will be notified`}
            </p>
          </div>
        </div>

      </div>

      {/* Add Family Member Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/45">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-[#EEF2F7]">
              <h2 className="text-lg font-bold text-[#0F172A]">Add Family Member</h2>
              <button
                onClick={() => setShowAdd(false)}
                className="w-8 h-8 rounded-xl bg-[#F0F4F8] flex items-center justify-center text-[#64748B]"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-5 space-y-4">

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Full Name *</label>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Family member's name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F0F4F8] text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#4F8EF7] focus:bg-white transition-all"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Phone Number *</label>
                <input
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="Mobile number"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F0F4F8] text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#4F8EF7] focus:bg-white transition-all"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Email (optional)</label>
                <input
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F0F4F8] text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#4F8EF7] focus:bg-white transition-all"
                />
              </div>

              {/* Relationship */}
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-2">Relationship</label>
                <div className="grid grid-cols-3 gap-2">
                  {RELATIONS.map(r => (
                    <button
                      key={r}
                      onClick={() => setRelation(r)}
                      className={cn(
                        'py-2.5 rounded-xl text-xs font-semibold border-2 transition-all',
                        relation === r
                          ? 'border-[#1B3F7E] bg-[#EBF2FF] text-[#1B3F7E]'
                          : 'border-[#E2E8F0] text-[#64748B] hover:border-[#94A3B8]'
                      )}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Permissions */}
              <div className="bg-[#F0F4F8] rounded-xl p-4">
                <p className="text-xs font-bold text-[#0F172A] mb-3">Access Permissions</p>
                {[
                  { key: 'reports' as const,   label: 'Can view health reports' },
                  { key: 'meds' as const,       label: 'Can view medicine schedule' },
                  { key: 'emergency' as const,  label: 'Receive emergency alerts' },
                  { key: 'primary' as const,    label: 'Is primary caregiver' },
                ].map(p => (
                  <div key={p.key} className="flex items-center justify-between py-2.5 border-b border-[#E2E8F0] last:border-0">
                    <span className="text-sm text-[#0F172A]">{p.label}</span>
                    <Toggle checked={perms[p.key]} onChange={() => togglePerm(p.key)} />
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => setShowAdd(false)}
                  className="flex-1 py-3 rounded-xl border border-[#E2E8F0] text-sm font-semibold text-[#64748B] hover:bg-[#F0F4F8] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAdd}
                  disabled={!name.trim() || !phone.trim()}
                  className="flex-[2] py-3 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors disabled:opacity-50"
                >
                  + Add Member
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
