// ── AIVITA DESIGN SYSTEM ─────────────────────────────────────────────────────
export const DS = {
  primary: "#1B3F7E", primaryLight: "#2952A3", primaryDark: "#0F2550",
  accent: "#4F8EF7", accentLight: "#EBF2FF",
  success: "#0E9F6E", successLight: "#DCFCE7",
  warning: "#D97706", warningLight: "#FEF3C7",
  danger: "#DC2626", dangerLight: "#FEE2E2",
  purple: "#7C3AED", purpleLight: "#EDE9FE",
  orange: "#EA580C", orangeLight: "#FFF0E6",
  bg: "#F5F7FA", surface: "#FFFFFF", surfaceAlt: "#F0F4F8",
  border: "#E2E8F0", borderLight: "#EEF2F7",
  text: "#0F172A", textMuted: "#64748B", textLight: "#94A3B8",
  navActive: "#1B3F7E", navActiveBg: "#EBF2FF",
};

export const userData = {
  name: "Lakshmi Devi", firstName: "Lakshmi", email: "lakshmi.devi@family.in",
  plan: "Premium Member", initials: "LD",
  wellnessScore: 94, heartRate: 72, sleepHours: "7h 45m", sleepIncrease: 12,
  age: 68, gender: "Female", bloodGroup: "O+",
  conditions: ["Hypertension", "Type 2 Diabetes"],
  allergies: ["Sulfa drugs"],
};

export const initialMeds = [
  { id: 1, name: "Amlodipine", type: "Calcium channel blocker", dose: "5mg", tablet: "1 tablet", time: "8:00 AM", instruction: "After breakfast", taken: true, missed: false, color: "#DC2626", period: "morning" },
  { id: 2, name: "Metformin", type: "Diabetes medicine", dose: "500mg", tablet: "1 tablet", time: "8:30 AM", instruction: "With breakfast", taken: true, missed: false, color: "#F97316", period: "morning" },
  { id: 3, name: "Telmisartan", type: "Blood pressure tablet", dose: "40mg", tablet: "1 tablet", time: "1:00 PM", instruction: "After lunch", taken: false, missed: true, color: "#8B5CF6", period: "afternoon" },
  { id: 4, name: "Metformin", type: "Diabetes medicine", dose: "500mg", tablet: "1 tablet", time: "7:00 PM", instruction: "With dinner", taken: false, missed: false, color: "#F97316", period: "evening" },
  { id: 5, name: "Atorvastatin", type: "Cholesterol medicine", dose: "10mg", tablet: "1 tablet", time: "9:30 PM", instruction: "Before bed", taken: false, missed: false, color: "#0EA5E9", period: "night" },
];

export const navItems = [
  { key: "dashboard", icon: "🏠", label: "Dashboard" },
  { key: "health-check", icon: "🔍", label: "Health Check" },
  { key: "medications", icon: "💊", label: "Medications" },
  { key: "records", icon: "📋", label: "My Records" },
  { key: "wellness", icon: "🧠", label: "Wellness" },
  { key: "care-circle", icon: "👥", label: "Care Circle" },
];
