'use client';
import { useState } from 'react';
import { Upload, Camera, ChevronRight, Volume2, Share2, Download, Plus, ChevronDown, ChevronUp, Globe } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { LANGUAGES } from '@/lib/design';

// ─── Types ────────────────────────────────────────────────────────────────────
type Status = 'normal' | 'high' | 'low' | 'critical';
interface Finding { label: string; value: string; unit: string; range: string; status: Status; explanation: string; }
interface ReportResult {
  title: string; date: string; doctor: string; hospital: string;
  summary: string; simpleSummary: string;
  findings: Finding[]; medicines: { name: string; dosage: string; timing: string; }[];
  recommendations: string[];
}

// ─── Mock report data ─────────────────────────────────────────────────────────
const MOCK_REPORT: ReportResult = {
  title: 'Complete Blood Count & HbA1c',
  date: '28 May 2025',
  doctor: 'Dr. Ramesh Babu',
  hospital: 'Apollo Hospitals, Hyderabad',
  summary: 'Your blood test shows mild anaemia (low haemoglobin) and slightly elevated blood sugar. Blood pressure medicines are working well. Kidney and liver values are normal.',
  simpleSummary: 'Amma, your blood is a little thin — you need more iron-rich foods like spinach and lentils. Your sugar is a bit high, so please take your diabetes tablet regularly and avoid sweets. Everything else looks good! Come back in 4 weeks.',
  findings: [
    { label: 'Haemoglobin', value: '10.8', unit: 'g/dL', range: '12–16', status: 'low', explanation: 'Haemoglobin carries oxygen in your blood. Yours is a little low — this can make you feel tired. Eating spinach, lentils, and dates will help.' },
    { label: 'Blood Sugar (Fasting)', value: '148', unit: 'mg/dL', range: '70–100', status: 'high', explanation: 'This measures sugar in your blood after fasting. 148 is higher than normal. Taking your Metformin tablet regularly and avoiding rice and sweets will bring it down.' },
    { label: 'HbA1c', value: '7.4', unit: '%', range: '< 5.7', status: 'high', explanation: 'This shows your average blood sugar over 3 months. 7.4% means your sugar has been a bit high. Your doctor wants to keep this below 7%.' },
    { label: 'Blood Pressure', value: '128/82', unit: 'mmHg', range: '< 130/80', status: 'normal', explanation: 'Your blood pressure is well controlled — your BP tablets are working! Keep taking them every day.' },
    { label: 'Creatinine', value: '0.9', unit: 'mg/dL', range: '0.5–1.1', status: 'normal', explanation: 'This checks how well your kidneys are working. Your kidneys are healthy — great news!' },
    { label: 'Total Cholesterol', value: '182', unit: 'mg/dL', range: '< 200', status: 'normal', explanation: 'Cholesterol is a fat in your blood. Yours is in the safe range. Keep eating less fried food.' },
  ],
  medicines: [
    { name: 'Ferrous Sulfate', dosage: '325mg — 1 tablet', timing: 'Morning, after breakfast' },
    { name: 'Vitamin C', dosage: '500mg — 1 tablet', timing: 'With iron tablet (helps absorption)' },
    { name: 'Continue Metformin', dosage: '500mg — as prescribed', timing: 'Morning and evening with meals' },
  ],
  recommendations: [
    'Eat iron-rich foods: spinach, lentils, beetroot, dates, jaggery',
    'Avoid tea or coffee within 1 hour of taking iron tablet',
    'Check blood sugar at home every morning before breakfast',
    'Avoid white rice, maida, and sugary drinks',
    'Walk for 20–30 minutes daily after dinner',
    'Follow up with Dr. Ramesh Babu in 4 weeks',
  ],
};

// ─── Status config ────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<Status, { label: string; bg: string; border: string; text: string; dot: string }> = {
  normal:   { label: 'Normal',   bg: '#E8F5F1', border: '#B8E0D4', text: '#0F6E56', dot: '#0F6E56' },
  high:     { label: 'High',     bg: '#FEF3DC', border: '#F0D090', text: '#BA7517', dot: '#BA7517' },
  low:      { label: 'Low',      bg: '#FEF3DC', border: '#F0D090', text: '#BA7517', dot: '#BA7517' },
  critical: { label: 'Critical', bg: '#FAEAEA', border: '#E8B4B4', text: '#A32D2D', dot: '#A32D2D' },
};

// ─── Step indicator ───────────────────────────────────────────────────────────
function StepIndicator({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex items-center gap-0">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[13px] font-500 transition-all ${
            i === current ? 'bg-[#1A4A8A] text-white' :
            i < current  ? 'bg-[#E8F5F1] text-[#0F6E56]' :
                           'bg-[#F5F4F0] text-[#9B9790]'
          }`}>
            <span className="w-5 h-5 rounded-full flex items-center justify-center text-[12px] font-600"
              style={{ background: i < current ? '#0F6E56' : i === current ? 'rgba(255,255,255,0.25)' : '#E8E6E0',
                       color: i < current ? 'white' : 'inherit' }}>
              {i < current ? '✓' : i + 1}
            </span>
            <span className="hidden sm:inline">{s}</span>
          </div>
          {i < steps.length - 1 && <div className="w-4 h-px bg-[#E8E6E0] mx-1" />}
        </div>
      ))}
    </div>
  );
}

// ─── Upload screen ────────────────────────────────────────────────────────────
function UploadScreen({ onUpload }: { onUpload: (method: 'file' | 'camera') => void }) {
  return (
    <div className="space-y-6 anim-fade-up">
      <div>
        <h1 className="text-[32px] font-500 text-[#1C1C1A] leading-[1.2] mb-2">Understand your report</h1>
        <p className="text-[18px] text-[#6B6963] leading-[1.7]">
          Upload your medical report and AIVITA will explain it in simple words you can understand.
        </p>
      </div>

      {/* Upload options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onUpload('file')}
          className="group flex flex-col items-center gap-4 p-8 bg-white rounded-[20px] border-2 border-dashed border-[#C8D8EE] hover:border-[#1A4A8A] hover:bg-[#EBF1FA] active:scale-[0.97] transition-all h-[160px] justify-center"
          aria-label="Upload a file from your phone"
        >
          <div className="w-16 h-16 rounded-[18px] bg-[#EBF1FA] group-hover:bg-[#1A4A8A] flex items-center justify-center transition-colors">
            <Upload size={28} className="text-[#1A4A8A] group-hover:text-white transition-colors" />
          </div>
          <div className="text-center">
            <p className="text-[18px] font-500 text-[#1C1C1A]">Upload file</p>
            <p className="text-[14px] text-[#9B9790] mt-0.5">PDF, JPG, PNG</p>
          </div>
        </button>

        <button
          onClick={() => onUpload('camera')}
          className="group flex flex-col items-center gap-4 p-8 bg-white rounded-[20px] border-2 border-dashed border-[#C8D8EE] hover:border-[#0F6E56] hover:bg-[#E8F5F1] active:scale-[0.97] transition-all h-[160px] justify-center"
          aria-label="Take a photo of your report"
        >
          <div className="w-16 h-16 rounded-[18px] bg-[#E8F5F1] group-hover:bg-[#0F6E56] flex items-center justify-center transition-colors">
            <Camera size={28} className="text-[#0F6E56] group-hover:text-white transition-colors" />
          </div>
          <div className="text-center">
            <p className="text-[18px] font-500 text-[#1C1C1A]">Take a photo</p>
            <p className="text-[14px] text-[#9B9790] mt-0.5">Use your camera</p>
          </div>
        </button>
      </div>

      {/* What AIVITA does */}
      <div className="bg-white rounded-[20px] border border-[#E8E6E0] p-5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
        <p className="text-[18px] font-500 text-[#1C1C1A] mb-4">What AIVITA will do for you</p>
        <div className="space-y-3.5">
          {[
            { emoji: '🔍', title: 'Read your report', desc: 'Automatically extracts all values and findings' },
            { emoji: '💬', title: 'Explain in simple words', desc: 'No medical jargon — plain language you understand' },
            { emoji: '🌐', title: 'Translate to your language', desc: 'Telugu, Hindi, Tamil and more' },
            { emoji: '💊', title: 'Find your medicines', desc: 'Detects prescribed medicines and adds reminders' },
            { emoji: '🔊', title: 'Read aloud', desc: 'Listen to your report summary' },
          ].map((f) => (
            <div key={f.title} className="flex items-start gap-3.5">
              <span className="text-[24px] flex-shrink-0 mt-0.5">{f.emoji}</span>
              <div>
                <p className="text-[16px] font-500 text-[#1C1C1A]">{f.title}</p>
                <p className="text-[14px] text-[#6B6963] mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Processing screen ────────────────────────────────────────────────────────
function ProcessingScreen() {
  const steps = [
    { label: 'Reading your document', done: true },
    { label: 'Identifying medical values', done: true },
    { label: 'Analysing health parameters', done: true },
    { label: 'Writing simple explanation', done: false },
  ];
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] anim-fade-up">
      <div className="w-24 h-24 rounded-[28px] bg-[#EBF1FA] flex items-center justify-center mb-6 anim-soft-pulse">
        <span className="text-[44px]">🔬</span>
      </div>
      <h2 className="text-[28px] font-500 text-[#1C1C1A] mb-2 text-center">Analysing your report</h2>
      <p className="text-[17px] text-[#6B6963] mb-8 text-center max-w-xs">
        Please wait a moment — AIVITA is reading and understanding your report
      </p>
      <div className="w-full max-w-sm space-y-3">
        {steps.map((step, i) => (
          <div
            key={step.label}
            className={`flex items-center gap-3.5 p-4 rounded-[14px] border transition-all anim-fade-up delay-${(i+1)*100} ${
              step.done ? 'bg-[#E8F5F1] border-[#B8E0D4]' : 'bg-white border-[#E8E6E0]'
            }`}
          >
            <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
              step.done ? 'bg-[#0F6E56]' : 'bg-[#E8E6E0]'
            }`}>
              {step.done ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7L5.5 10L11.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    strokeDasharray="40" strokeDashoffset="0" style={{ animation: 'checkDraw 0.4s ease forwards' }} />
                </svg>
              ) : (
                <div className="w-3 h-3 rounded-full bg-[#9B9790] anim-soft-pulse" />
              )}
            </div>
            <p className={`text-[16px] font-400 ${step.done ? 'text-[#0F6E56]' : 'text-[#6B6963]'}`}>
              {step.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Finding card ─────────────────────────────────────────────────────────────
function FindingCard({ finding }: { finding: Finding }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = STATUS_CONFIG[finding.status];
  return (
    <div className="rounded-[16px] border overflow-hidden" style={{ borderColor: cfg.border, backgroundColor: cfg.bg }}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 text-left"
        aria-expanded={expanded}
        aria-label={`${finding.label}: ${finding.value} ${finding.unit} — ${cfg.label}. Tap to ${expanded ? 'collapse' : 'expand'} explanation.`}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cfg.dot }} aria-hidden="true" />
          <div className="flex-1 min-w-0">
            <p className="text-[17px] font-500 text-[#1C1C1A] truncate">{finding.label}</p>
            <p className="text-[13px] text-[#9B9790]">Normal: {finding.range} {finding.unit}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0 ml-3">
          <div className="text-right">
            <p className="text-[20px] font-600" style={{ color: cfg.text }}>{finding.value}</p>
            <p className="text-[12px]" style={{ color: cfg.text }}>{finding.unit}</p>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[12px] font-600" style={{ backgroundColor: cfg.text + '18', color: cfg.text }}>
            {cfg.label}
          </span>
          {expanded ? <ChevronUp size={16} className="text-[#9B9790]" /> : <ChevronDown size={16} className="text-[#9B9790]" />}
        </div>
      </button>
      {expanded && (
        <div className="px-4 pb-4 pt-0 border-t" style={{ borderColor: cfg.border }}>
          <p className="text-[16px] text-[#1C1C1A] leading-[1.7] mt-3">{finding.explanation}</p>
        </div>
      )}
    </div>
  );
}

// ─── Summary screen ───────────────────────────────────────────────────────────
function SummaryScreen({ report, lang, onLangChange, onReset }: {
  report: ReportResult; lang: string;
  onLangChange: (l: string) => void; onReset: () => void;
}) {
  const [showSimple, setShowSimple] = useState(true);
  const [speaking, setSpeaking] = useState(false);

  return (
    <div className="space-y-5 anim-fade-up">
      {/* Report header */}
      <div className="bg-white rounded-[20px] border border-[#E8E6E0] p-5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-[14px] bg-[#EBF1FA] flex items-center justify-center text-[24px] flex-shrink-0">📋</div>
            <div>
              <p className="text-[20px] font-500 text-[#1C1C1A] leading-tight">{report.title}</p>
              <p className="text-[14px] text-[#9B9790] mt-1">{report.date} · {report.doctor}</p>
              <p className="text-[14px] text-[#9B9790]">{report.hospital}</p>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button className="w-10 h-10 rounded-[10px] bg-[#F5F4F0] flex items-center justify-center text-[#6B6963] hover:bg-[#EBF1FA] hover:text-[#1A4A8A] transition-colors" aria-label="Share report">
              <Share2 size={18} />
            </button>
            <button className="w-10 h-10 rounded-[10px] bg-[#F5F4F0] flex items-center justify-center text-[#6B6963] hover:bg-[#EBF1FA] hover:text-[#1A4A8A] transition-colors" aria-label="Download report">
              <Download size={18} />
            </button>
          </div>
        </div>
        {/* Analysis complete badge */}
        <div className="flex items-center gap-2 mt-4 px-3.5 py-2.5 bg-[#E8F5F1] rounded-[10px] w-fit">
          <span className="w-2 h-2 rounded-full bg-[#0F6E56]" />
          <span className="text-[14px] font-500 text-[#0F6E56]">Analysis complete</span>
        </div>
      </div>

      {/* Language selector */}
      <div>
        <p className="text-[14px] text-[#9B9790] mb-2 flex items-center gap-1.5"><Globe size={14} /> Read in your language</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {LANGUAGES.map((l) => (
            <button key={l.code} onClick={() => onLangChange(l.code)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-[15px] font-500 border transition-all ${
                lang === l.code ? 'bg-[#1A4A8A] text-white border-[#1A4A8A]' : 'bg-white text-[#6B6963] border-[#E8E6E0] hover:border-[#1A4A8A]'
              }`}>
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Simple / detailed toggle */}
      <div className="flex gap-1 bg-[#F5F4F0] p-1 rounded-[14px]">
        {[{ id: true, label: '👴 Simple explanation' }, { id: false, label: '📊 Detailed values' }].map((tab) => (
          <button key={String(tab.id)} onClick={() => setShowSimple(tab.id)}
            className={`flex-1 py-2.5 rounded-[10px] text-[15px] font-500 transition-all ${
              showSimple === tab.id ? 'bg-white text-[#1C1C1A] shadow-[0_1px_4px_rgba(0,0,0,0.08)]' : 'text-[#6B6963]'
            }`}>
            {tab.label}
          </button>
        ))}
      </div>

      {showSimple ? (
        /* Simple summary */
        <div className="bg-[#FEF9EC] rounded-[20px] border border-[#F0D090] p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[18px] font-500 text-[#1C1C1A]">In simple words</p>
            <button onClick={() => setSpeaking(!speaking)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-[14px] font-500 transition-all ${
                speaking ? 'bg-[#1A4A8A] text-white' : 'bg-white text-[#1A4A8A] border border-[#C8D8EE]'
              }`} aria-label={speaking ? 'Stop reading' : 'Read aloud'}>
              <Volume2 size={16} />
              {speaking ? 'Stop' : 'Read aloud'}
            </button>
          </div>
          <p className="text-[18px] text-[#1C1C1A] leading-[1.8]">{report.simpleSummary}</p>
        </div>
      ) : (
        /* Detailed findings */
        <div className="space-y-3">
          <p className="text-[18px] font-500 text-[#1C1C1A]">Test results — tap any row to understand it</p>
          {report.findings.map((f) => <FindingCard key={f.label} finding={f} />)}
          <p className="text-[13px] text-[#9B9790] text-center pt-1">⚠️ This is AI guidance only. Always consult your doctor for diagnosis.</p>
        </div>
      )}

      {/* Medicines */}
      <div className="bg-white rounded-[20px] border border-[#E8E6E0] p-5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[18px] font-500 text-[#1C1C1A]">Medicines prescribed</p>
          <button className="flex items-center gap-1.5 px-3.5 py-2 bg-[#EBF1FA] text-[#1A4A8A] rounded-full text-[14px] font-500 hover:bg-[#1A4A8A] hover:text-white transition-all">
            <Plus size={14} /> Add reminders
          </button>
        </div>
        <div className="space-y-3">
          {report.medicines.map((med) => (
            <div key={med.name} className="flex items-start gap-3.5 p-3.5 bg-[#FEF3DC] rounded-[14px] border border-[#F0D090]">
              <span className="text-[22px] flex-shrink-0">💊</span>
              <div>
                <p className="text-[17px] font-500 text-[#1C1C1A]">{med.name}</p>
                <p className="text-[15px] text-[#6B6963] mt-0.5">{med.dosage}</p>
                <p className="text-[14px] text-[#BA7517] mt-1 font-500">🕐 {med.timing}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-[20px] border border-[#E8E6E0] p-5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
        <p className="text-[18px] font-500 text-[#1C1C1A] mb-4">Doctor&apos;s advice</p>
        <div className="space-y-3">
          {report.recommendations.map((rec, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-[#EBF1FA] flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-[13px] font-600 text-[#1A4A8A]">{i + 1}</span>
              </div>
              <p className="text-[16px] text-[#1C1C1A] leading-[1.6]">{rec}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3 pb-4">
        <button className="h-[52px] rounded-[14px] bg-[#EBF1FA] text-[#1A4A8A] text-[16px] font-500 flex items-center justify-center gap-2 hover:bg-[#1A4A8A] hover:text-white transition-all">
          <Share2 size={18} /> Share with family
        </button>
        <button onClick={onReset} className="h-[52px] rounded-[14px] border-2 border-[#E8E6E0] text-[#6B6963] text-[16px] font-500 flex items-center justify-center gap-2 hover:border-[#1A4A8A] hover:text-[#1A4A8A] transition-all">
          Upload new report
        </button>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function UnderstandReportPage() {
  const [step, setStep] = useState<'upload' | 'processing' | 'result'>('upload');
  const [lang, setLang] = useState('te');

  const handleUpload = (_method: 'file' | 'camera') => {
    setStep('processing');
    setTimeout(() => setStep('result'), 3200);
  };

  const STEPS = ['Upload', 'Analysing', 'Summary'];
  const stepIndex = step === 'upload' ? 0 : step === 'processing' ? 1 : 2;

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-5 page-enter">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-[24px] font-500 text-[#1C1C1A]">Understand Report</h1>
          <StepIndicator steps={STEPS} current={stepIndex} />
        </div>

        {step === 'upload'     && <UploadScreen onUpload={handleUpload} />}
        {step === 'processing' && <ProcessingScreen />}
        {step === 'result'     && (
          <SummaryScreen
            report={MOCK_REPORT}
            lang={lang}
            onLangChange={setLang}
            onReset={() => setStep('upload')}
          />
        )}
      </div>
    </AppLayout>
  );
}
