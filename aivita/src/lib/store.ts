import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateId } from './utils';

// Types
export interface User {
  id: string;
  name: string;
  firstName?: string;
  age: number;
  gender: string;
  bloodGroup: string;
  phone: string;
  email: string;
  avatar?: string;
  language: string;
  conditions: string[];
  allergies: string[];
  emergencyContacts: EmergencyContact[];
  onboardingComplete: boolean;
  wellnessScore?: number;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relation: string;
  isPrimary: boolean;
}

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  times: string[];
  time?: string;
  instruction?: string;
  taken?: boolean;
  missed?: boolean;
  startDate: string;
  endDate?: string;
  instructions: string;
  color: string;
  icon: string;
  active: boolean;
  takenToday: boolean[];
  history: MedicineDose[];
}

export interface MedicineDose {
  id: string;
  medicineId: string;
  scheduledTime: string;
  takenAt?: string;
  skipped: boolean;
  date: string;
}

export interface HealthRecord {
  id: string;
  title: string;
  type: 'report' | 'prescription' | 'scan' | 'lab' | 'discharge' | 'other';
  date: string;
  doctor?: string;
  hospital?: string;
  summary?: string;
  fileUrl?: string;
  fileName?: string;
  tags: string[];
  shared: boolean;
}

export interface MoodEntry {
  id: string;
  date: string;
  mood: number;
  note?: string;
  emotions: string[];
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood?: number;
  isVoice: boolean;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  phone: string;
  email?: string;
  avatar?: string;
  color?: string;
  initials?: string;
  isOnline?: boolean;
  canViewReports: boolean;
  canViewMedicines: boolean;
  canReceiveAlerts: boolean;
  isCaregiver: boolean;
}

export interface SymptomCheck {
  id: string;
  date: string;
  symptoms: string[];
  severity: 'mild' | 'moderate' | 'severe';
  analysis: string;
  recommendation: string;
  seekEmergency: boolean;
}

export interface Notification {
  id: string;
  type: 'medicine' | 'appointment' | 'family' | 'health' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
  actionUrl?: string;
}

// Store
interface AppState {
  // Auth
  isAuthenticated: boolean;
  user: User | null;
  
  // Medicines
  medicines: Medicine[];
  
  // Health Records
  healthRecords: HealthRecord[];
  
  // Mood & Journal
  moodEntries: MoodEntry[];
  journalEntries: JournalEntry[];
  
  // Family
  familyMembers: FamilyMember[];
  
  // Symptom History
  symptomHistory: SymptomCheck[];
  
  // Notifications
  notifications: Notification[];
  
  // UI State
  language: string;
  fontSize: 'normal' | 'large' | 'xlarge';
  highContrast: boolean;
  
  // Actions
  setUser: (user: User) => void;
  updateUser: (updates: Partial<User>) => void;
  setAuthenticated: (val: boolean) => void;
  login: (emailOrPhone: string, password: string) => boolean;
  
  addMedicine: (medicine: Omit<Medicine, 'id' | 'history' | 'takenToday'>) => void;
  updateMedicine: (id: string, updates: Partial<Medicine>) => void;
  deleteMedicine: (id: string) => void;
  markMedicineTaken: (medicineId: string, doseIndex: number) => void;
  
  addHealthRecord: (record: Omit<HealthRecord, 'id'>) => void;
  updateHealthRecord: (id: string, updates: Partial<HealthRecord>) => void;
  deleteHealthRecord: (id: string) => void;
  
  addMoodEntry: (entry: Omit<MoodEntry, 'id'>) => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id'>) => void;
  deleteJournalEntry: (id: string) => void;
  
  addFamilyMember: (member: Omit<FamilyMember, 'id'>) => void;
  updateFamilyMember: (id: string, updates: Partial<FamilyMember>) => void;
  deleteFamilyMember: (id: string) => void;
  
  addSymptomCheck: (check: Omit<SymptomCheck, 'id'>) => void;
  
  addNotification: (notif: Omit<Notification, 'id'>) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  
  setLanguage: (lang: string) => void;
  setFontSize: (size: 'normal' | 'large' | 'xlarge') => void;
  setHighContrast: (val: boolean) => void;
}

const MEDICINE_COLORS = ['#4f7ef8', '#38c9a0', '#f59e0b', '#f05252', '#7c5cbf', '#ec4899', '#06b6d4'];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      medicines: [],
      healthRecords: [],
      moodEntries: [],
      journalEntries: [],
      familyMembers: [],
      symptomHistory: [],
      notifications: [
        {
          id: '1',
          type: 'medicine',
          title: 'Medicine Reminder',
          message: 'Time to take your morning medicines',
          time: new Date().toISOString(),
          read: false,
        },
        {
          id: '2',
          type: 'health',
          title: 'Health Tip',
          message: 'Stay hydrated! Drink at least 8 glasses of water today.',
          time: new Date(Date.now() - 3600000).toISOString(),
          read: false,
        },
      ],
      language: 'en',
      fontSize: 'normal',
      highContrast: false,

      setUser: (user) => set({ user, isAuthenticated: true }),
      updateUser: (updates) => set((s) => ({ user: s.user ? { ...s.user, ...updates } : null })),
      setAuthenticated: (val) => set({ isAuthenticated: val }),
      login: (emailOrPhone, password) => {
        // Demo credentials — always succeed for demo account
        const isDemoEmail = emailOrPhone === 'demo@aivita.in' || emailOrPhone === 'lakshmi.devi@family.in';
        const isDemoPhone = /^\d{10}$/.test(emailOrPhone.replace(/\s/g, ''));
        if (isDemoEmail || isDemoPhone || password === 'demo123') {
          const demoUser: User = {
            id: '1',
            name: 'Lakshmi Devi',
            firstName: 'Lakshmi',
            age: 68,
            gender: 'Female',
            bloodGroup: 'O+',
            phone: '9876543210',
            email: 'lakshmi.devi@family.in',
            language: 'en',
            conditions: ['Hypertension', 'Type 2 Diabetes'],
            allergies: ['Sulfa drugs'],
            emergencyContacts: [
              { id: '1', name: 'Priya (Daughter)', phone: '9876543211', relation: 'Daughter', isPrimary: true },
              { id: '2', name: 'Suresh (Son)', phone: '9876543212', relation: 'Son', isPrimary: false },
            ],
            onboardingComplete: true,
            wellnessScore: 94,
          };
          set({ user: demoUser, isAuthenticated: true });
          return true;
        }
        return false;
      },

      addMedicine: (medicine) => set((s) => ({
        medicines: [...s.medicines, {
          ...medicine,
          id: generateId(),
          history: [],
          takenToday: new Array(medicine.times.length).fill(false),
          color: MEDICINE_COLORS[s.medicines.length % MEDICINE_COLORS.length],
        }],
      })),
      updateMedicine: (id, updates) => set((s) => ({
        medicines: s.medicines.map((m) => m.id === id ? { ...m, ...updates } : m),
      })),
      deleteMedicine: (id) => set((s) => ({ medicines: s.medicines.filter((m) => m.id !== id) })),
      markMedicineTaken: (medicineId, doseIndex) => set((s) => ({
        medicines: s.medicines.map((m) => {
          if (m.id !== medicineId) return m;
          const takenToday = [...m.takenToday];
          takenToday[doseIndex] = true;
          return { ...m, takenToday };
        }),
      })),

      addHealthRecord: (record) => set((s) => ({
        healthRecords: [{ ...record, id: generateId() }, ...s.healthRecords],
      })),
      updateHealthRecord: (id, updates) => set((s) => ({
        healthRecords: s.healthRecords.map((r) => r.id === id ? { ...r, ...updates } : r),
      })),
      deleteHealthRecord: (id) => set((s) => ({
        healthRecords: s.healthRecords.filter((r) => r.id !== id),
      })),

      addMoodEntry: (entry) => set((s) => ({
        moodEntries: [{ ...entry, id: generateId() }, ...s.moodEntries],
      })),
      addJournalEntry: (entry) => set((s) => ({
        journalEntries: [{ ...entry, id: generateId() }, ...s.journalEntries],
      })),
      deleteJournalEntry: (id) => set((s) => ({
        journalEntries: s.journalEntries.filter((j) => j.id !== id),
      })),

      addFamilyMember: (member) => set((s) => ({
        familyMembers: [...s.familyMembers, { ...member, id: generateId() }],
      })),
      updateFamilyMember: (id, updates) => set((s) => ({
        familyMembers: s.familyMembers.map((m) => m.id === id ? { ...m, ...updates } : m),
      })),
      deleteFamilyMember: (id) => set((s) => ({
        familyMembers: s.familyMembers.filter((m) => m.id !== id),
      })),

      addSymptomCheck: (check) => set((s) => ({
        symptomHistory: [{ ...check, id: generateId() }, ...s.symptomHistory],
      })),

      addNotification: (notif) => set((s) => ({
        notifications: [{ ...notif, id: generateId() }, ...s.notifications],
      })),
      markNotificationRead: (id) => set((s) => ({
        notifications: s.notifications.map((n) => n.id === id ? { ...n, read: true } : n),
      })),
      clearAllNotifications: () => set((s) => ({
        notifications: s.notifications.map((n) => ({ ...n, read: true })),
      })),

      setLanguage: (lang) => set({ language: lang }),
      setFontSize: (size) => set({ fontSize: size }),
      setHighContrast: (val) => set({ highContrast: val }),
    }),
    {
      name: 'aivita-storage',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        medicines: state.medicines,
        healthRecords: state.healthRecords,
        moodEntries: state.moodEntries,
        journalEntries: state.journalEntries,
        familyMembers: state.familyMembers,
        symptomHistory: state.symptomHistory,
        language: state.language,
        fontSize: state.fontSize,
        highContrast: state.highContrast,
      }),
    }
  )
);
