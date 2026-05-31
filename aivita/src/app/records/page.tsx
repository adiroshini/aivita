'use client';
import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';

const RECORD_TYPES = [
  { key: 'lab',         label: 'Lab Report',        icon: '🔬' },
  { key: 'prescription',label: 'Prescription',       icon: '💊' },
  { key: 'scan',        label: 'Scan/X-Ray',         icon: '🩻' },
  { key: 'labtest',     label: 'Lab Test',            icon: '🧪' },
  { key: 'discharge',   label: 'Discharge Summary',  icon: '🏥' },
  { key: 'other',       label: 'Other',               icon: '📄' },
];

export default function RecordsPage() {
  const { healthRecords, addHealthRecord, deleteHealthRecord } = useAppStore();
  const { success } = useToast();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [recType, setRecType] = useState('lab');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [doctor, setDoctor] = useState('');
  const [hospital, setHospital] = useState('');
  const [summary, setSummary] = useState('');
  const [tags, setTags] = useState('');

  const handleSave = () => {
    if (!title.trim()) return;
    addHealthRecord({
      title, date, doctor, hospital, summary,
      type: recType as 'report' | 'prescription' | 'scan' | 'lab' | 'discharge' | 'other',
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      shared: false,
    });
    success('Record saved!');
    setShowAdd(false);
    setTitle(''); setDoctor(''); setHospital(''); setSummary(''); setTags('');
  };

  const filtered = healthRecords.filter(r => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) ||
      (r.doctor ?? '').toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || r.type === filter.toLowerCase().replace('/', '').replace(' ', '');
    return matchSearch && matchFilter;
  });

  const typeIcon  = (type: string) => RECORD_TYPES.find(r => r.key === type)?.icon  ?? '📄';
  const typeLabel = (type: string) => RECORD_TYPES.find(r => r.key === type)?.label ?? 'Other';

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-5 page-enter">

        {/* Header */}
        <div className="flex items-start justify-between pt-2">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-[#0F172A]">Health Records</h1>
            <p className="text-sm text-[#64748B] mt-1">{healthRecords.length} records stored securely</p>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors flex-shrink-0"
          >
            <Plus size={16} /> Add
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[{ icon: '🔬', label: 'Lab Report' }, { icon: '💊', label: 'Prescription' }, { icon: '🩻', label: 'Scan/X-Ray' }].map(c => (
            <div key={c.label} className="bg-white rounded-2xl border border-[#E2E8F0] p-4 text-center shadow-sm">
              <span className="text-2xl">{c.icon}</span>
              <p className="text-2xl font-bold text-[#0F172A] mt-1">
                {healthRecords.filter(r => r.type === c.label.toLowerCase().replace('/', '').replace(' ', '')).length}
              </p>
              <p className="text-xs text-[#64748B] mt-0.5">{c.label}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]">🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search records, doctors, hospitals..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F0F4F8] text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#4F8EF7] focus:bg-white transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {['All', 'Lab Report', 'Prescription', 'Scan/X-Ray', 'Other'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all',
                filter === f
                  ? 'bg-[#1B3F7E] text-white'
                  : 'bg-[#F0F4F8] text-[#64748B] hover:bg-[#EBF2FF] hover:text-[#1B3F7E]'
              )}
            >
              {f === 'All' ? `All (${healthRecords.length})` : f}
            </button>
          ))}
        </div>

        {/* Records list */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-12 text-center shadow-sm">
            <span className="text-5xl">📁</span>
            <h3 className="text-base font-bold text-[#0F172A] mt-3">No records yet</h3>
            <p className="text-sm text-[#64748B] mt-1">Upload your first health record</p>
            <button
              onClick={() => setShowAdd(true)}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors"
            >
              ⬆️ Upload Record
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(r => (
              <div key={r.id} className="bg-white rounded-2xl border border-[#E2E8F0] p-4 flex items-center gap-3 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#EBF2FF] flex items-center justify-center text-xl flex-shrink-0">
                  {typeIcon(r.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-[#0F172A] truncate">{r.title}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{r.date}{r.doctor ? ` · Dr. ${r.doctor}` : ''}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EBF2FF] text-[#1B3F7E]">
                    {typeLabel(r.type)}
                  </span>
                  <button
                    onClick={() => { deleteHealthRecord(r.id); success('Record deleted'); }}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-[#94A3B8] hover:bg-[#FEE2E2] hover:text-[#DC2626] transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Add Record Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/45">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-[#EEF2F7] sticky top-0 bg-white">
              <h2 className="text-lg font-bold text-[#0F172A]">Add Health Record</h2>
              <button onClick={() => setShowAdd(false)} className="w-8 h-8 rounded-xl bg-[#F0F4F8] flex items-center justify-center text-[#64748B]">
                <X size={16} />
              </button>
            </div>
            <div className="p-5 space-y-4">

              {/* Record type */}
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-2">Record Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {RECORD_TYPES.map(rt => (
                    <button
                      key={rt.key}
                      onClick={() => setRecType(rt.key)}
                      className={cn(
                        'flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all',
                        recType === rt.key ? 'border-[#1B3F7E] bg-[#EBF2FF]' : 'border-[#E2E8F0] hover:border-[#94A3B8]'
                      )}
                    >
                      <span className="text-2xl">{rt.icon}</span>
                      <span className={cn('text-xs font-semibold', recType === rt.key ? 'text-[#1B3F7E]' : 'text-[#64748B]')}>
                        {rt.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Upload area */}
              <div className="border-2 border-dashed border-[#E2E8F0] rounded-xl p-5 text-center bg-[#F0F4F8] cursor-pointer hover:border-[#4F8EF7] transition-colors">
                <span className="text-3xl">⬆️</span>
                <p className="text-sm font-semibold text-[#64748B] mt-2">Upload file or take photo</p>
                <p className="text-xs text-[#94A3B8] mt-1">PDF, JPG, PNG up to 10MB</p>
              </div>

              {/* Fields */}
              {[
                { label: 'Record Title *', value: title,    onChange: setTitle,    placeholder: 'e.g. Blood Test Report - June 2025' },
                { label: 'Doctor Name',    value: doctor,   onChange: setDoctor,   placeholder: 'Dr. Name' },
                { label: 'Hospital/Clinic',value: hospital, onChange: setHospital, placeholder: 'Hospital name' },
                { label: 'Summary',        value: summary,  onChange: setSummary,  placeholder: 'Brief description' },
                { label: 'Tags',           value: tags,     onChange: setTags,     placeholder: 'e.g. diabetes, blood (comma separated)' },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">{f.label}</label>
                  <input
                    value={f.value}
                    onChange={e => f.onChange(e.target.value)}
                    placeholder={f.placeholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F0F4F8] text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#4F8EF7] focus:bg-white transition-all"
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F0F4F8] text-sm outline-none focus:border-[#4F8EF7] transition-all"
                />
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => setShowAdd(false)}
                  className="flex-1 py-3 rounded-xl border border-[#E2E8F0] text-sm font-semibold text-[#64748B] hover:bg-[#F0F4F8] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={!title.trim()}
                  className="flex-[2] py-3 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors disabled:opacity-50"
                >
                  + Save Record
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
