'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Heart, ArrowRight, ArrowLeft, User, Phone, Lock, Calendar, Droplets, Eye, EyeOff } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/ui/Toast';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { BLOOD_GROUPS, LANGUAGES } from '@/lib/utils';

const STEPS = ['Personal Info', 'Health Profile', 'Emergency Contact', 'Language & Preferences'];

export default function RegisterPage() {
  const router = useRouter();
  const { setUser } = useAppStore();
  const { success } = useToast();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const [form, setForm] = useState({
    name: '', phone: '', email: '', password: '',
    age: '', gender: 'Male', bloodGroup: 'B+',
    conditions: '', allergies: '',
    emergencyName: '', emergencyPhone: '', emergencyRelation: '',
    language: 'en',
  });

  const update = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleRegister = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setUser({
      id: '1',
      name: form.name,
      age: parseInt(form.age) || 0,
      gender: form.gender,
      bloodGroup: form.bloodGroup,
      phone: form.phone,
      email: form.email,
      language: form.language,
      conditions: form.conditions.split(',').map((s) => s.trim()).filter(Boolean),
      allergies: form.allergies.split(',').map((s) => s.trim()).filter(Boolean),
      emergencyContacts: form.emergencyName ? [{
        id: '1',
        name: form.emergencyName,
        phone: form.emergencyPhone,
        relation: form.emergencyRelation,
        isPrimary: true,
      }] : [],
      onboardingComplete: true,
    });
    success('Account created!', 'Welcome to AIVITA');
    router.push('/dashboard');
    setLoading(false);
  };

  const steps = [
    // Step 0: Personal Info
    <div key="0" className="space-y-4 animate-fade-in">
      <Input label="Full Name" placeholder="Your full name" value={form.name} onChange={(e) => update('name', e.target.value)} icon={<User size={16} />} />
      <Input label="Phone Number" type="tel" placeholder="10-digit mobile number" value={form.phone} onChange={(e) => update('phone', e.target.value)} icon={<Phone size={16} />} />
      <Input label="Email Address" type="email" placeholder="your@email.com" value={form.email} onChange={(e) => update('email', e.target.value)} />
      <Input label="Password" type={showPass ? 'text' : 'password'} placeholder="Create a strong password" value={form.password} onChange={(e) => update('password', e.target.value)} icon={<Lock size={16} />} iconRight={showPass ? <EyeOff size={16} /> : <Eye size={16} />} onIconRightClick={() => setShowPass(!showPass)} />
    </div>,

    // Step 1: Health Profile
    <div key="1" className="space-y-4 animate-fade-in">
      <Input label="Age" type="number" placeholder="Your age" value={form.age} onChange={(e) => update('age', e.target.value)} icon={<Calendar size={16} />} />
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Gender</label>
        <div className="flex gap-3">
          {['Male', 'Female', 'Other'].map((g) => (
            <button key={g} onClick={() => update('gender', g)}
              className={`flex-1 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${form.gender === g ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
              {g}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Blood Group</label>
        <div className="grid grid-cols-4 gap-2">
          {BLOOD_GROUPS.map((bg) => (
            <button key={bg} onClick={() => update('bloodGroup', bg)}
              className={`py-2.5 rounded-xl border-2 text-sm font-bold transition-all ${form.bloodGroup === bg ? 'border-red-400 bg-red-50 text-red-600' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
              {bg}
            </button>
          ))}
        </div>
      </div>
      <Input label="Medical Conditions (optional)" placeholder="e.g. Diabetes, Hypertension" value={form.conditions} onChange={(e) => update('conditions', e.target.value)} hint="Separate multiple conditions with commas" />
      <Input label="Allergies (optional)" placeholder="e.g. Penicillin, Peanuts" value={form.allergies} onChange={(e) => update('allergies', e.target.value)} hint="Separate multiple allergies with commas" />
    </div>,

    // Step 2: Emergency Contact
    <div key="2" className="space-y-4 animate-fade-in">
      <div className="p-4 bg-red-50 rounded-xl border border-red-100">
        <p className="text-sm font-semibold text-red-700 mb-1">Why this matters</p>
        <p className="text-xs text-red-600">In an emergency, AIVITA will instantly notify your emergency contact with your location and health information.</p>
      </div>
      <Input label="Contact Name" placeholder="Emergency contact's name" value={form.emergencyName} onChange={(e) => update('emergencyName', e.target.value)} icon={<User size={16} />} />
      <Input label="Contact Phone" type="tel" placeholder="Their phone number" value={form.emergencyPhone} onChange={(e) => update('emergencyPhone', e.target.value)} icon={<Phone size={16} />} />
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Relationship</label>
        <div className="grid grid-cols-3 gap-2">
          {['Spouse', 'Son', 'Daughter', 'Parent', 'Sibling', 'Friend'].map((r) => (
            <button key={r} onClick={() => update('emergencyRelation', r)}
              className={`py-2.5 rounded-xl border-2 text-sm font-semibold transition-all ${form.emergencyRelation === r ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
              {r}
            </button>
          ))}
        </div>
      </div>
    </div>,

    // Step 3: Language
    <div key="3" className="space-y-4 animate-fade-in">
      <p className="text-sm text-gray-600">Choose your preferred language for the app interface and AI responses.</p>
      <div className="grid grid-cols-2 gap-3">
        {LANGUAGES.map((lang) => (
          <button key={lang.code} onClick={() => update('language', lang.code)}
            className={`p-4 rounded-xl border-2 text-left transition-all ${form.language === lang.code ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
            <p className={`font-bold text-sm ${form.language === lang.code ? 'text-blue-600' : 'text-gray-800'}`}>{lang.native}</p>
            <p className="text-xs text-gray-500">{lang.label}</p>
          </button>
        ))}
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-violet-500 p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Heart size={20} fill="white" />
            </div>
            <span className="text-xl font-black">AIVITA</span>
          </div>
          <h2 className="text-2xl font-black mb-1">Create Account</h2>
          <p className="text-blue-100 text-sm">{STEPS[step]}</p>

          {/* Progress */}
          <div className="flex gap-1.5 mt-4">
            {STEPS.map((_, i) => (
              <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= step ? 'bg-white' : 'bg-white/30'}`} />
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-1">{STEPS[step]}</h3>
            <p className="text-sm text-gray-500">Step {step + 1} of {STEPS.length}</p>
          </div>

          {steps[step]}

          <div className="flex gap-3 mt-6">
            {step > 0 && (
              <Button variant="outline" size="lg" onClick={() => setStep(step - 1)} icon={<ArrowLeft size={18} />}>
                Back
              </Button>
            )}
            {step < STEPS.length - 1 ? (
              <Button variant="primary" size="lg" fullWidth onClick={() => setStep(step + 1)} iconRight={<ArrowRight size={18} />}>
                Continue
              </Button>
            ) : (
              <Button variant="primary" size="lg" fullWidth loading={loading} onClick={handleRegister} iconRight={<ArrowRight size={18} />}>
                Create Account
              </Button>
            )}
          </div>

          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-blue-600 font-bold hover:text-blue-700">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
