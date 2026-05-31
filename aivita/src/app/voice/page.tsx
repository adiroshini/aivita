'use client';
import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Send, Volume2, VolumeX, Globe, ChevronDown, Sparkles, Heart } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useAppStore } from '@/lib/store';
import { LANGUAGES, cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: string;
}

const QUICK_PROMPTS = [
  'What medicines should I take today?',
  'Explain my blood pressure reading',
  'I have a headache, what should I do?',
  'Remind me about my evening medicines',
  'What are the side effects of Metformin?',
  'How can I improve my sleep?',
];

const AI_RESPONSES: Record<string, string> = {
  default: "I'm here to help you with your health questions. I can explain medical terms, remind you about medicines, analyze symptoms, and provide health guidance. What would you like to know?",
  medicine: "Based on your profile, you have 2 medicines scheduled today: Metformin 500mg (morning & evening) and Amlodipine 5mg (morning). Have you taken your morning doses yet?",
  headache: "I understand you have a headache. Here are some gentle suggestions: 1) Drink a glass of water — dehydration is a common cause. 2) Rest in a quiet, dark room. 3) Apply a cold or warm compress to your forehead. 4) If the headache is severe or accompanied by fever, please consult your doctor. Would you like me to check if any of your current medicines can help?",
  bp: "Blood pressure readings: Normal is below 120/80 mmHg. Your recent reading of 120/80 is in the normal range — that's great! The top number (systolic) measures pressure when your heart beats, and the bottom number (diastolic) measures pressure between beats. Keep monitoring regularly and maintain a low-salt diet.",
  sleep: "For better sleep, try these evidence-based tips: 1) Keep a consistent sleep schedule. 2) Avoid screens 1 hour before bed. 3) Keep your bedroom cool and dark. 4) Try the 4-7-8 breathing exercise in the Wellness section. 5) Avoid caffeine after 2 PM. Would you like me to set a bedtime reminder?",
};

function getAIResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('medicine') || lower.includes('tablet') || lower.includes('dose')) return AI_RESPONSES.medicine;
  if (lower.includes('headache') || lower.includes('head')) return AI_RESPONSES.headache;
  if (lower.includes('blood pressure') || lower.includes('bp')) return AI_RESPONSES.bp;
  if (lower.includes('sleep') || lower.includes('insomnia')) return AI_RESPONSES.sleep;
  return AI_RESPONSES.default;
}

export default function VoicePage() {
  const { language, setLanguage } = useAppStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      text: "Hello! I'm AIVITA, your AI health companion. I'm here to help you understand your health, manage medicines, and answer any health questions. How can I help you today?",
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showLang, setShowLang] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 1500 + Math.random() * 1000));

    const response = getAIResponse(text);
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      text: response,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-8rem)] max-w-2xl mx-auto page-enter">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg">
              <Sparkles size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-gray-900">AIVITA Assistant</h1>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-gray-500 font-medium">Online · AI Powered</span>
              </div>
            </div>
          </div>

          {/* Language selector */}
          <div className="relative">
            <button
              onClick={() => setShowLang(!showLang)}
              className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-all"
            >
              <Globe size={15} />
              {currentLang.native}
              <ChevronDown size={14} />
            </button>
            {showLang && (
              <div className="absolute right-0 top-full mt-2 w-44 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-10 animate-slide-down">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => { setLanguage(lang.code); setShowLang(false); }}
                    className={cn(
                      'w-full text-left px-4 py-2.5 text-sm transition-colors',
                      language === lang.code ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700 hover:bg-gray-50'
                    )}
                  >
                    <span className="font-semibold">{lang.native}</span>
                    <span className="text-gray-400 ml-2 text-xs">{lang.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn('flex gap-3 animate-fade-in', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}
            >
              {msg.role === 'assistant' && (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Heart size={16} className="text-white" fill="white" />
                </div>
              )}
              <div className={cn(
                'max-w-[80%] rounded-2xl px-4 py-3 shadow-sm',
                msg.role === 'user'
                  ? 'bg-gradient-to-br from-blue-500 to-violet-500 text-white rounded-tr-sm'
                  : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'
              )}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p className={cn('text-xs mt-1.5', msg.role === 'user' ? 'text-blue-100' : 'text-gray-400')}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-3 animate-fade-in">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0">
                <Heart size={16} className="text-white" fill="white" />
              </div>
              <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1.5 items-center h-5">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => sendMessage(prompt)}
              className="flex-shrink-0 px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs font-semibold text-gray-600 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-all shadow-sm"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-2 flex items-end gap-2">
          <button
            onClick={() => setIsListening(!isListening)}
            className={cn(
              'p-3 rounded-xl transition-all flex-shrink-0',
              isListening ? 'bg-red-100 text-red-500 animate-pulse' : 'bg-gray-100 text-gray-500 hover:bg-blue-50 hover:text-blue-500'
            )}
          >
            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
          </button>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
            placeholder="Ask me anything about your health..."
            rows={1}
            className="flex-1 resize-none outline-none text-sm text-gray-800 placeholder:text-gray-400 py-2.5 px-1 max-h-32 font-medium"
            style={{ minHeight: '40px' }}
          />
          <button
            onClick={() => setIsSpeaking(!isSpeaking)}
            className={cn(
              'p-3 rounded-xl transition-all flex-shrink-0',
              isSpeaking ? 'bg-blue-100 text-blue-500' : 'bg-gray-100 text-gray-500 hover:bg-blue-50 hover:text-blue-500'
            )}
          >
            {isSpeaking ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim()}
            className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 text-white shadow-sm hover:shadow-md transition-all disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </AppLayout>
  );
}
