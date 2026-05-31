// AIVITA Design System tokens — single source of truth

export const COLORS = {
  bluePrimary: '#1A4A8A',
  blueLight: '#EBF1FA',
  blueMid: '#2D5FA0',
  coral: '#E8623A',
  coralLight: '#FDF0EB',
  bg: '#FAFAF8',
  surface: '#FFFFFF',
  border: '#E8E6E0',
  borderLight: '#F0EEE8',
  textPrimary: '#1C1C1A',
  textSecondary: '#6B6963',
  textMuted: '#9B9790',
  success: '#0F6E56',
  successLight: '#E8F5F1',
  warning: '#BA7517',
  warningLight: '#FEF3DC',
  danger: '#A32D2D',
  dangerLight: '#FAEAEA',
} as const;

// Lakshmi Devi — demo patient
export const DEMO_USER = {
  name: 'Lakshmi Devi',
  firstName: 'Lakshmi',
  age: 68,
  gender: 'Female',
  bloodGroup: 'O+',
  phone: '9876543210',
  email: 'lakshmi.devi@family.in',
  language: 'te',
  conditions: ['Hypertension', 'Type 2 Diabetes'],
  allergies: ['Sulfa drugs'],
  doctor: 'Dr. Ramesh Babu',
  hospital: 'Apollo Hospitals, Hyderabad',
  emergencyContacts: [
    { id: '1', name: 'Priya (Daughter)', phone: '9876543211', relation: 'Daughter', isPrimary: true },
    { id: '2', name: 'Suresh (Son)', phone: '9876543212', relation: 'Son', isPrimary: false },
  ],
} as const;

// Today's medicine schedule for Lakshmi
export const TODAY_MEDICINES = [
  {
    id: 'm1',
    name: 'Amlodipine',
    generic: 'Calcium channel blocker',
    dosage: '5mg — 1 tablet',
    slot: 'morning',
    time: '8:00 AM',
    instructions: 'After breakfast',
    taken: true,
    color: '#1A4A8A',
    icon: '💊',
  },
  {
    id: 'm2',
    name: 'Metformin',
    generic: 'Diabetes medicine',
    dosage: '500mg — 1 tablet',
    slot: 'morning',
    time: '8:30 AM',
    instructions: 'With breakfast',
    taken: true,
    color: '#0F6E56',
    icon: '💊',
  },
  {
    id: 'm3',
    name: 'Telmisartan',
    generic: 'Blood pressure tablet',
    dosage: '40mg — 1 tablet',
    slot: 'afternoon',
    time: '1:00 PM',
    instructions: 'After lunch',
    taken: false,
    color: '#BA7517',
    icon: '💊',
  },
  {
    id: 'm4',
    name: 'Metformin',
    generic: 'Diabetes medicine',
    dosage: '500mg — 1 tablet',
    slot: 'evening',
    time: '7:00 PM',
    instructions: 'With dinner',
    taken: false,
    color: '#0F6E56',
    icon: '💊',
  },
  {
    id: 'm5',
    name: 'Atorvastatin',
    generic: 'Cholesterol medicine',
    dosage: '10mg — 1 tablet',
    slot: 'night',
    time: '9:30 PM',
    instructions: 'Before bed',
    taken: false,
    color: '#7C3AED',
    icon: '💊',
  },
] as const;

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी', short: 'HI' },
  { code: 'te', label: 'తెలుగు', short: 'TE' },
  { code: 'ta', label: 'தமிழ்', short: 'TA' },
  { code: 'kn', label: 'ಕನ್ನಡ', short: 'KN' },
] as const;

export const GREETINGS: Record<string, string> = {
  en: 'Good morning',
  hi: 'सुप्रभात',
  te: 'శుభోదయం',
  ta: 'காலை வணக்கம்',
  kn: 'ಶುಭೋದಯ',
};

export const SLOT_CONFIG = {
  morning:   { label: 'Morning',   emoji: '🌅', time: '6 AM – 12 PM',  bg: '#FEF9EC', dot: '#F59E0B' },
  afternoon: { label: 'Afternoon', emoji: '☀️', time: '12 PM – 5 PM', bg: '#FFF7F0', dot: '#E8623A' },
  evening:   { label: 'Evening',   emoji: '🌆', time: '5 PM – 8 PM',  bg: '#F0F4FF', dot: '#1A4A8A' },
  night:     { label: 'Night',     emoji: '🌙', time: '8 PM – 12 AM', bg: '#F5F0FF', dot: '#7C3AED' },
} as const;
