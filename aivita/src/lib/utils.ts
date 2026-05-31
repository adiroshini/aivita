import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(d);
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  if (hour < 21) return 'Good evening';
  return 'Good night';
}

export function getMoodEmoji(mood: number): string {
  if (mood >= 8) return '😊';
  if (mood >= 6) return '🙂';
  if (mood >= 4) return '😐';
  if (mood >= 2) return '😔';
  return '😢';
}

export function getMoodLabel(mood: number): string {
  if (mood >= 8) return 'Great';
  if (mood >= 6) return 'Good';
  if (mood >= 4) return 'Okay';
  if (mood >= 2) return 'Low';
  return 'Struggling';
}

export function getMoodColor(mood: number): string {
  if (mood >= 8) return '#38c9a0';
  if (mood >= 6) return '#4f7ef8';
  if (mood >= 4) return '#f59e0b';
  if (mood >= 2) return '#f97316';
  return '#f05252';
}

export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'hi', label: 'Hindi', native: 'हिंदी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
];

export const SYMPTOM_CHIPS = [
  'Headache', 'Fever', 'Cough', 'Cold', 'Chest Pain',
  'Shortness of Breath', 'Fatigue', 'Nausea', 'Vomiting',
  'Dizziness', 'Back Pain', 'Joint Pain', 'Stomach Pain',
  'Sore Throat', 'Rash', 'Swelling', 'Blurred Vision',
  'Palpitations', 'Weakness', 'Loss of Appetite',
];

export const MEDICINE_FREQUENCIES = [
  { value: 'once_daily', label: 'Once daily' },
  { value: 'twice_daily', label: 'Twice daily' },
  { value: 'thrice_daily', label: 'Three times daily' },
  { value: 'every_4h', label: 'Every 4 hours' },
  { value: 'every_6h', label: 'Every 6 hours' },
  { value: 'every_8h', label: 'Every 8 hours' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'as_needed', label: 'As needed' },
];

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const EMERGENCY_CONTACTS_DEFAULT = [
  { name: 'Emergency Services', phone: '112', type: 'emergency' },
  { name: 'Ambulance', phone: '108', type: 'ambulance' },
  { name: 'Police', phone: '100', type: 'police' },
];
