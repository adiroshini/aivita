'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart, Eye, EyeOff, Phone, ArrowRight, Shield, Clock, Users } from 'lucide-react';
import { useAppStore } from '@/store';
import { Btn, Input, cn } from '@/components/ui';

const features = [
  { icon: Shield, label: 'Secure Health Records',  desc: 'Bank-grade encryption for your medical data' },
  { icon: Clock,  label: 'Medication Reminders',   desc: 'Never miss a dose with smart alerts' },
  { icon: Users,  label: 'Family Sharing',          desc: 'Keep your loved ones informed and connected' },
];

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAppStore();

  const [tab, setTab]           = useState<'email' | 'phone'>('email');
  const [email, setEmail]       = useState('');
  const [phone, setPhone]       = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp]           = useState('');
  const [showPwd, setShowPwd]   = useState(false);
  const [otpSent, setOtpSent]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  const handleSubmit = async () => {
    setError('');
    if (tab === 'email' && (!email || !password)) { setError('Please enter email and password'); return; }
    if (tab === 'phone' && (!phone)) { setError('Please enter phone number'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    if (tab === 'email') {
      const ok = login(email, password);
      if (ok) router.push('/dashboard');
      else setError('Invalid email or password');
    } else {
      if (!otpSent) { setOtpSent(true); setLoading(false); return; }
      if (otp.length < 4) { setError('Enter the OTP'); setLoading(false); return; }
      login(phone, otp);
      router.push('/dashboard');
    }
    setLoading(false);
  };

  const demoLogin = () => {
    login('demo@aivita.in', 'demo123');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex">

      {/* ── Left panel — desktop only ── */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[40%] flex-col justify-between p-12 bg-gradient-to-br from-[#0F2550] via-[#1B3F7E] to-[#2952A3] relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute bottom-10 -right-16 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute top-1/2 left-1/4 w-40 h-40 rounded-full bg-white/5" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <Heart size={20} className="text-white" />
            </div>
            <div>
              <p className="font-extrabold text-xl text-white tracking-wide">AIVITA</p>
              <p className="text-[10px] text-white/60 uppercase tracking-[0.2em] font-semibold">AI Healthcare</p>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h1 className="text-4xl font-extrabold text-white leading-tight mb-3">
              Your health,<br />smarter.
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              AI-powered health management designed for seniors and their families.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 space-y-4">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex items-start gap-3 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15"
            >
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <f.icon size={16} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-sm text-white">{f.label}</p>
                <p className="text-xs text-white/65 mt-0.5">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Right panel — login form ── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[420px]"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-2xl bg-[#1B3F7E] flex items-center justify-center">
              <Heart size={18} className="text-white" />
            </div>
            <p className="font-extrabold text-xl text-[#0F172A]">AIVITA</p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Welcome back 👋</h2>
            <p className="text-[#64748B] text-sm mt-1.5">Sign in to your health dashboard</p>
          </div>

          {/* Tab selector */}
          <div className="flex gap-1 p-1 bg-[#F0F4F8] rounded-xl mb-6">
            {(['email', 'phone'] as const).map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setOtpSent(false); setError(''); }}
                className={cn(
                  'flex-1 py-2 rounded-lg text-sm font-semibold transition-all',
                  tab === t ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#64748B] hover:text-[#0F172A]',
                )}
              >
                {t === 'email' ? '📧 Email' : '📱 Phone'}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {tab === 'email' ? (
              <>
                <Input
                  label="Email address"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-[#0F172A]">
                    Password <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPwd ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                      className="w-full px-3 py-2.5 pr-10 rounded-[10px] border border-[#E2E8F0] text-sm bg-white outline-none focus:border-[#4F8EF7] focus:ring-2 focus:ring-[#4F8EF7]/20 transition-all placeholder:text-[#94A3B8]"
                    />
                    <button
                      onClick={() => setShowPwd((p) => !p)}
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B]"
                    >
                      {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <button className="text-xs text-[#4F8EF7] font-medium text-right hover:underline mt-0.5">
                    Forgot password?
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-[#0F172A]">
                    Phone number <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-1.5 px-3 rounded-[10px] border border-[#E2E8F0] bg-[#F0F4F8] text-sm text-[#64748B] shrink-0">
                      <span>🇮🇳</span> <span>+91</span>
                    </div>
                    <input
                      type="tel"
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="flex-1 px-3 py-2.5 rounded-[10px] border border-[#E2E8F0] text-sm bg-white outline-none focus:border-[#4F8EF7] focus:ring-2 focus:ring-[#4F8EF7]/20 transition-all placeholder:text-[#94A3B8]"
                    />
                  </div>
                </div>
                {otpSent && (
                  <div>
                    <Input
                      label="Enter OTP"
                      type="text"
                      placeholder="• • • •"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                    />
                    <button className="text-xs text-[#4F8EF7] font-medium hover:underline mt-1">
                      Resend OTP
                    </button>
                  </div>
                )}
              </>
            )}

            {error && (
              <div className="px-3 py-2.5 rounded-xl bg-[#FEE2E2] border border-[#DC2626]/20">
                <p className="text-xs text-[#DC2626] font-medium">⚠️ {error}</p>
              </div>
            )}

            <Btn
              onClick={handleSubmit}
              loading={loading}
              size="lg"
              className="w-full mt-1"
            >
              {!loading && <ArrowRight size={16} />}
              {tab === 'phone' && !otpSent ? 'Send OTP' : 'Sign In'}
            </Btn>

            <div className="relative flex items-center gap-3">
              <div className="flex-1 h-px bg-[#E2E8F0]" />
              <span className="text-xs text-[#94A3B8] font-medium">or</span>
              <div className="flex-1 h-px bg-[#E2E8F0]" />
            </div>

            <Btn variant="outline" size="lg" className="w-full" onClick={demoLogin}>
              🚀 Continue with Demo Account
            </Btn>
          </div>

          <p className="text-xs text-[#94A3B8] text-center mt-6 leading-relaxed">
            By signing in, you agree to our{' '}
            <span className="text-[#4F8EF7] cursor-pointer hover:underline">Terms of Service</span> and{' '}
            <span className="text-[#4F8EF7] cursor-pointer hover:underline">Privacy Policy</span>.
            Your health data is encrypted and secure.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
