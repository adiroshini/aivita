'use client';
import { useState } from 'react';
import { Mic, X, Phone, Search } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';

const COMMON_SYMPTOMS = [
  'Headache','Fever','Cough','Cold','Chest Pain','Shortness of Breath',
  'Fatigue','Nausea','Vomiting','Dizziness','Back Pain','Joint Pain',
  'Stomach Pain','Sore Throat','Rash','Swelling','Blurred Vision',
  'Palpitations','Weakness','Loss of Appetite',
];

export default function SymptomCheckPage() {
  const { addSymptomCheck } = useAppStore();
  const [selected, setSelected] = useState<string[]>([]);
  const [custom, setCustom] = useState('');
  const [severity, setSeverity] = useState('Mild');
  const [duration, setDuration] = useState('Today');
  const [isRecording, setIsRecording] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{ condition: string; confidence: number; advice: string; urgency: string } | null>(null);

  const toggle = (s: string) => setSelected(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s]);
  const addCustom = () => { if (custom.trim()) { toggle(custom.trim()); setCustom(''); } };

  const analyze = async () => {
    if (!selected.length) return;
    setAnalyzing(true);
    await new Promise(r => setTimeout(r, 2000));
    const hasChest = selected.some(s => s.toLowerCase().includes('chest'));
    const res = hasChest
      ? { condition: 'Possible Cardiac Event', confidence: 85, advice: 'Seek immediate medical attention. Call 108 now.', urgency: 'high' }
      : { condition: 'Viral Upper Respiratory Infection', confidence: 78, advice: 'Rest, stay hydrated, monitor temperature. Consult a doctor if symptoms worsen after 3 days.', urgency: 'low' };
    setResult(res);
    setAnalyzing(false);
    addSymptomCheck({ date: new Date().toISOString(), symptoms: selected, severity: severity.toLowerCase() as 'mild' | 'moderate' | 'severe', analysis: res.condition, recommendation: res.advice, seekEmergency: res.urgency === 'high' });
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-5 page-enter">

        {/* Header */}
        <div className="pt-2">
          <h1 className="text-2xl lg:text-3xl font-bold text-[#0F172A]">Symptom Checkup</h1>
          <p className="text-sm text-[#64748B] mt-1">Describe your symptoms for AI-powered guidance</p>
        </div>

        {/* Result */}
        {result && (
          <div className={cn('rounded-2xl p-4 border', result.urgency === 'high' ? 'bg-[#FEE2E2] border-[#DC2626]/30' : 'bg-[#DCFCE7] border-[#0E9F6E]/30')}>
            <div className="flex gap-3">
              <span className="text-2xl">{result.urgency === 'high' ? '🚨' : '✅'}</span>
              <div className="flex-1">
                <p className="font-bold text-[#0F172A]">{result.condition}</p>
                <p className="text-xs text-[#64748B] mt-0.5">{result.confidence}% confidence</p>
                <p className="text-sm text-[#0F172A] mt-2">{result.advice}</p>
                {result.urgency === 'high' && (
                  <a href="tel:108" className="inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-xl bg-[#DC2626] text-white text-sm font-semibold">
                    <Phone size={14} /> Call Ambulance (108)
                  </a>
                )}
              </div>
              <button onClick={() => setResult(null)} className="text-[#94A3B8] hover:text-[#64748B] self-start">
                <X size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Voice input */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-[#0F172A]">Describe with Voice</h3>
            <span className="text-xs font-semibold text-[#4F8EF7]">Tap to speak</span>
          </div>
          <button
            onClick={() => setIsRecording(!isRecording)}
            className={cn(
              'w-full py-6 rounded-xl border-2 border-dashed flex flex-col items-center gap-3 transition-all',
              isRecording ? 'border-[#DC2626] bg-[#FEE2E2]' : 'border-[#E2E8F0] bg-[#F0F4F8] hover:border-[#4F8EF7]'
            )}
          >
            <div className={cn('w-12 h-12 rounded-full flex items-center justify-center', isRecording ? 'bg-[#DC2626]' : 'bg-[#64748B]')}>
              <Mic size={22} className="text-white" />
            </div>
            <p className="text-sm text-[#64748B]">{isRecording ? '🔴 Recording… tap to stop' : 'Tap to describe symptoms by voice'}</p>
          </button>
        </div>

        {/* Selected symptoms */}
        {selected.length > 0 && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
            <p className="text-sm font-bold text-[#0F172A] mb-3">Selected ({selected.length})</p>
            <div className="flex flex-wrap gap-2">
              {selected.map(s => (
                <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#1B3F7E] text-white">
                  {s}
                  <button onClick={() => toggle(s)} className="opacity-70 hover:opacity-100"><X size={11} /></button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Common symptoms */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <h3 className="text-sm font-bold text-[#0F172A] mb-3">Common Symptoms</h3>
          <div className="flex flex-wrap gap-2">
            {COMMON_SYMPTOMS.map(s => (
              <button key={s} onClick={() => toggle(s)} className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
                selected.includes(s) ? 'bg-[#1B3F7E] text-white' : 'bg-[#F0F4F8] text-[#64748B] hover:bg-[#EBF2FF] hover:text-[#1B3F7E]'
              )}>{s}</button>
            ))}
          </div>
        </div>

        {/* Custom symptom */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <h3 className="text-sm font-bold text-[#0F172A] mb-3">Add Custom Symptom</h3>
          <div className="flex gap-2">
            <input
              value={custom} onChange={e => setCustom(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addCustom()}
              placeholder="Describe your symptom..."
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F0F4F8] text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#4F8EF7] focus:bg-white transition-all"
            />
            <button onClick={addCustom} className="px-4 py-2.5 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors">Add</button>
          </div>
        </div>

        {/* Severity */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <h3 className="text-sm font-bold text-[#0F172A] mb-3">How severe are your symptoms?</h3>
          <div className="flex gap-2 mb-4">
            {['Mild', 'Moderate', 'Severe'].map(s => (
              <button key={s} onClick={() => setSeverity(s)} className={cn(
                'flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all',
                severity === s
                  ? s === 'Mild' ? 'border-[#0E9F6E] bg-[#DCFCE7] text-[#0E9F6E]'
                    : s === 'Moderate' ? 'border-[#D97706] bg-[#FEF3C7] text-[#D97706]'
                    : 'border-[#DC2626] bg-[#FEE2E2] text-[#DC2626]'
                  : 'border-[#E2E8F0] text-[#64748B] hover:border-[#94A3B8]'
              )}>{s}</button>
            ))}
          </div>
          <h3 className="text-sm font-bold text-[#0F172A] mb-2">Duration</h3>
          <div className="flex flex-wrap gap-2">
            {['Today', '2-3 days', '1 week', 'More than a week'].map(d => (
              <button key={d} onClick={() => setDuration(d)} className={cn(
                'px-3 py-2 rounded-xl text-xs font-semibold border transition-all',
                duration === d ? 'border-[#4F8EF7] bg-[#EBF2FF] text-[#1B3F7E]' : 'border-[#E2E8F0] text-[#64748B] hover:bg-[#F0F4F8]'
              )}>{d}</button>
            ))}
          </div>
        </div>

        {/* Analyze button */}
        <button
          onClick={analyze}
          disabled={!selected.length || analyzing}
          className="w-full h-12 rounded-xl bg-[#1B3F7E] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#2952A3] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {analyzing ? (
            <span className="flex gap-1.5">{[0,1,2].map(i => <span key={i} className="w-2 h-2 rounded-full bg-white/70 animate-soft-pulse" style={{ animationDelay: `${i*0.2}s` }} />)}</span>
          ) : (
            <><span>🔬</span> Analyze Symptoms</>
          )}
        </button>

      </div>
    </AppLayout>
  );
}
