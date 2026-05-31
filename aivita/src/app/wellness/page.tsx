'use client';
import { useState, useRef } from 'react';
import { X } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';

const EMOTIONS = ['Happy','Calm','Anxious','Sad','Tired','Grateful','Hopeful','Frustrated','Lonely','Loved'];

function getMoodData(s: number) {
  if (s >= 9) return { label: 'Great',      emoji: '😄', color: '#0E9F6E' };
  if (s >= 7) return { label: 'Good',       emoji: '🙂', color: '#4F8EF7' };
  if (s >= 5) return { label: 'Okay',       emoji: '😐', color: '#D97706' };
  if (s >= 3) return { label: 'Low',        emoji: '😔', color: '#EA580C' };
  return       { label: 'Struggling', emoji: '😢', color: '#DC2626' };
}

export default function WellnessPage() {
  const { moodEntries, journalEntries, addMoodEntry, addJournalEntry, deleteJournalEntry } = useAppStore();
  const { success } = useToast();
  const [tab, setTab] = useState<'mood' | 'breathe' | 'journal'>('mood');
  const [showLogMood, setShowLogMood] = useState(false);
  const [score, setScore] = useState(7);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [journalText, setJournalText] = useState('');
  const [breatheActive, setBreatheActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState('inhale');
  const [breathCount, setBreathCount] = useState(0);
  const breathRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const mood = getMoodData(score);
  const latestMood = moodEntries[0];
  const latestMoodData = latestMood ? getMoodData(latestMood.mood) : null;

  const toggleEmotion = (e: string) =>
    setSelectedEmotions(p => p.includes(e) ? p.filter(x => x !== e) : [...p, e]);

  const saveMood = () => {
    addMoodEntry({ date: new Date().toISOString(), mood: score, emotions: selectedEmotions, note });
    success(`Mood logged: ${mood.label}`);
    setShowLogMood(false);
    setScore(7); setSelectedEmotions([]); setNote('');
  };

  const saveJournal = () => {
    if (!journalText.trim()) return;
    addJournalEntry({ date: new Date().toISOString(), title: 'Daily Entry', content: journalText, isVoice: false });
    success('Journal entry saved');
    setJournalText('');
  };

  const startBreathe = () => {
    setBreatheActive(true);
    let count = 0;
    const cycle = () => {
      setBreathPhase('inhale');
      setTimeout(() => setBreathPhase('hold'), 4000);
      setTimeout(() => setBreathPhase('exhale'), 8000);
      count++; setBreathCount(count);
    };
    cycle();
    breathRef.current = setInterval(cycle, 12000);
  };

  const stopBreathe = () => {
    setBreatheActive(false);
    if (breathRef.current) clearInterval(breathRef.current);
    setBreathPhase('inhale');
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-5 page-enter">

        {/* Header */}
        <div className="flex items-start justify-between pt-2">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-[#0F172A]">Mental Wellness</h1>
            <p className="text-sm text-[#64748B] mt-1">Your emotional health companion</p>
          </div>
          <span className="text-3xl">🧠</span>
        </div>

        {/* Mood overview */}
        <div className="rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #5B21B6, #7C3AED, #8B5CF6)' }}>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-purple-200 mb-3">Weekly Mood Average</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{latestMoodData ? latestMoodData.emoji : '😊'}</span>
              <div>
                <p className="text-xl font-bold">{latestMoodData ? latestMoodData.label : 'Not tracked'}</p>
                <p className="text-sm text-purple-200">{latestMood ? `Score: ${latestMood.mood}/10` : 'Log your first mood'}</p>
              </div>
            </div>
            <button
              onClick={() => setShowLogMood(true)}
              className="px-4 py-2 rounded-full bg-white/20 text-white text-sm font-semibold hover:bg-white/30 transition-colors"
            >
              + Log Mood
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#E2E8F0]">
          {[
            { key: 'mood',    label: '😊 Mood Tracker' },
            { key: 'breathe', label: '🌬️ Breathing' },
            { key: 'journal', label: '📔 Journal' },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key as typeof tab)}
              className={cn(
                'flex-1 py-3 text-sm font-medium transition-all border-b-2 -mb-px',
                tab === t.key
                  ? 'border-[#1B3F7E] text-[#1B3F7E] font-semibold'
                  : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Mood tab */}
        {tab === 'mood' && (
          <div>
            {moodEntries.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-10 text-center shadow-sm">
                <span className="text-5xl">😊</span>
                <h3 className="text-base font-bold text-[#0F172A] mt-3">Start tracking your mood</h3>
                <p className="text-sm text-[#64748B] mt-1">Log how you feel each day for insights</p>
                <button
                  onClick={() => setShowLogMood(true)}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors"
                >
                  Log First Mood
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0F172A]">Mood History</h3>
                  <button onClick={() => setShowLogMood(true)} className="text-xs font-semibold text-[#4F8EF7] hover:underline">
                    + Log Today
                  </button>
                </div>
                {moodEntries.map((entry, i) => {
                  const m = getMoodData(entry.mood);
                  return (
                    <div key={i} className="bg-white rounded-2xl border border-[#E2E8F0] p-4 shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{m.emoji}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-sm text-[#0F172A]">{m.label}</p>
                            <span className="text-xs text-[#94A3B8]">{entry.mood}/10</span>
                          </div>
                          <p className="text-xs text-[#94A3B8] mt-0.5">
                            {new Date(entry.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                          </p>
                          {entry.emotions?.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {entry.emotions.map(e => (
                                <span key={e} className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#EDE9FE] text-[#7C3AED]">{e}</span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="mt-3 h-1.5 bg-[#F0F4F8] rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all" style={{ width: `${entry.mood * 10}%`, backgroundColor: m.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Breathing tab */}
        {tab === 'breathe' && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 text-center shadow-sm">
            <h3 className="text-base font-bold text-[#0F172A] mb-1">Box Breathing Exercise</h3>
            <p className="text-sm text-[#64748B] mb-6">4-7-8 breathing technique for relaxation</p>
            <div className={cn(
              'w-32 h-32 rounded-full mx-auto mb-6 flex flex-col items-center justify-center border-4 transition-all duration-500',
              breatheActive
                ? breathPhase === 'inhale' ? 'bg-[#EBF2FF] border-[#4F8EF7]'
                  : breathPhase === 'hold'  ? 'bg-[#DCFCE7] border-[#0E9F6E]'
                  : 'bg-[#EDE9FE] border-[#7C3AED]'
                : 'bg-[#F0F4F8] border-[#E2E8F0]'
            )}>
              <span className="text-3xl">
                {breatheActive ? (breathPhase === 'inhale' ? '⬆️' : breathPhase === 'hold' ? '⏸' : '⬇️') : '🌬️'}
              </span>
              {breatheActive && (
                <p className="text-xs font-bold text-[#1B3F7E] mt-1 capitalize">{breathPhase}</p>
              )}
            </div>
            {breatheActive && <p className="text-sm text-[#64748B] mb-4">Cycle {breathCount}</p>}
            <button
              onClick={breatheActive ? stopBreathe : startBreathe}
              className={cn(
                'px-8 py-3 rounded-xl text-sm font-semibold transition-colors',
                breatheActive
                  ? 'bg-[#FEE2E2] text-[#DC2626] hover:bg-[#FECACA]'
                  : 'bg-[#1B3F7E] text-white hover:bg-[#2952A3]'
              )}
            >
              {breatheActive ? 'Stop Exercise' : 'Start Breathing'}
            </button>
          </div>
        )}

        {/* Journal tab */}
        {tab === 'journal' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
              <h3 className="text-sm font-bold text-[#0F172A] mb-0.5">Daily Journal</h3>
              <p className="text-xs text-[#94A3B8] mb-3">
                {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
              <textarea
                value={journalText}
                onChange={e => setJournalText(e.target.value)}
                placeholder="How are you feeling today? What's on your mind..."
                className="w-full min-h-[120px] px-3.5 py-3 rounded-xl border border-[#E2E8F0] bg-[#F0F4F8] text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#4F8EF7] focus:bg-white transition-all resize-y"
              />
              <button
                onClick={saveJournal}
                className="mt-3 w-full py-3 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors"
              >
                Save Entry
              </button>
            </div>
            {journalEntries.length > 0 && (
              <div className="space-y-3">
                <p className="text-sm font-bold text-[#0F172A]">Past Entries</p>
                {journalEntries.slice(0, 5).map(entry => (
                  <div key={entry.id} className="bg-white rounded-2xl border border-[#E2E8F0] p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-[#0F172A]">{entry.title}</p>
                        <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{entry.content}</p>
                      </div>
                      <button
                        onClick={() => deleteJournalEntry(entry.id)}
                        className="text-[#94A3B8] hover:text-[#DC2626] flex-shrink-0"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* Log Mood Modal */}
      {showLogMood && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/45">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-[#EEF2F7]">
              <h2 className="text-lg font-bold text-[#0F172A]">How are you feeling?</h2>
              <button
                onClick={() => setShowLogMood(false)}
                className="w-8 h-8 rounded-xl bg-[#F0F4F8] flex items-center justify-center text-[#64748B]"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-5 space-y-5">
              <div className="text-center">
                <span className="text-6xl">{mood.emoji}</span>
                <p className="text-xl font-bold text-[#0F172A] mt-2">{mood.label}</p>
                <p className="text-sm text-[#64748B]">{score}/10</p>
              </div>
              <div>
                <input
                  type="range" min={1} max={10} step={1} value={score}
                  onChange={e => setScore(Number(e.target.value))}
                  className="w-full accent-[#1B3F7E]"
                />
                <div className="flex justify-between text-xs text-[#94A3B8] mt-1">
                  <span>😟 Struggling</span><span>😄 Great</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A] mb-2">What emotions are you feeling?</p>
                <div className="flex flex-wrap gap-2">
                  {EMOTIONS.map(e => (
                    <button
                      key={e}
                      onClick={() => toggleEmotion(e)}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-xs font-semibold transition-all',
                        selectedEmotions.includes(e)
                          ? 'bg-[#1B3F7E] text-white'
                          : 'bg-[#F0F4F8] text-[#64748B] hover:bg-[#EBF2FF]'
                      )}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A] mb-2">Add a note (optional)</p>
                <textarea
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="What's on your mind today?"
                  className="w-full min-h-[80px] px-3.5 py-3 rounded-xl border border-[#E2E8F0] bg-[#F0F4F8] text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#4F8EF7] focus:bg-white transition-all resize-y"
                />
              </div>
              <button
                onClick={saveMood}
                className="w-full py-3 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors"
              >
                Save Mood Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
