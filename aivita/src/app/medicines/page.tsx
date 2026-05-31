// Medication Reminder implementation from provided code
"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";

const DS = {
  primary: "#1B3F7E", accent: "#4F8EF7", accentLight: "#EBF2FF", success: "#0E9F6E", successLight: "#DCFCE7", warning: "#D97706", warningLight: "#FEF3C7", danger: "#DC2626", dangerLight: "#FEE2E2", bg: "#F5F7FA", surface: "#FFFFFF", surfaceAlt: "#F0F4F8", border: "#E2E8F0", borderLight: "#EEF2F7", text: "#0F172A", textMuted: "#64748B", textLight: "#94A3B8"
};
const initialMeds = [
  { id: 1, name: "Amlodipine", type: "Calcium channel blocker", dose: "5mg", tablet: "1 tablet", time: "8:00 AM", instruction: "After breakfast", taken: true, missed: false, color: "#DC2626", period: "morning" },
  { id: 2, name: "Metformin", type: "Diabetes medicine", dose: "500mg", tablet: "1 tablet", time: "8:30 AM", instruction: "With breakfast", taken: true, missed: false, color: "#F97316", period: "morning" },
  { id: 3, name: "Telmisartan", type: "Blood pressure tablet", dose: "40mg", tablet: "1 tablet", time: "1:00 PM", instruction: "After lunch", taken: false, missed: true, color: "#8B5CF6", period: "afternoon" },
  { id: 4, name: "Metformin", type: "Diabetes medicine", dose: "500mg", tablet: "1 tablet", time: "7:00 PM", instruction: "With dinner", taken: false, missed: false, color: "#F97316", period: "evening" },
  { id: 5, name: "Atorvastatin", type: "Cholesterol medicine", dose: "10mg", tablet: "1 tablet", time: "9:30 PM", instruction: "Before bed", taken: false, missed: false, color: "#0EA5E9", period: "night" },
];
const periods = [
  { key: "morning", label: "Morning", time: "6AM – 12PM", icon: "🌅" },
  { key: "afternoon", label: "Afternoon", time: "12PM – 5PM", icon: "☀️" },
  { key: "evening", label: "Evening", time: "5PM – 8PM", icon: "🌆" },
  { key: "night", label: "Night", time: "8PM – 12AM", icon: "🌙" },
];

export default function MedicinesPage() {
  const [meds, setMeds] = useState(initialMeds);
  const [tab, setTab] = useState("today");
  const taken = meds.filter(m => m.taken).length;
  const total = meds.length;
  const toggleTaken = (id: number) => setMeds(p => p.map(m => m.id === id ? { ...m, taken: !m.taken, missed: false } : m));

  return (
    <AppLayout>
      <div style={{ maxWidth: 700, margin: "0 auto", padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 700, color: DS.text, margin: 0 }}>Medicine Reminder</h1>
            <p style={{ color: DS.success, fontSize: 13, margin: "4px 0 0", fontWeight: 600 }}>{taken === total ? "You're all caught up today!" : `${total - taken} medicines remaining`}</p>
          </div>
          <button style={{ padding: "10px 20px", borderRadius: 10, background: DS.primary, color: "#fff", fontWeight: 600, border: "none", fontSize: 14, cursor: "pointer" }}>+ Add</button>
        </div>
        <div style={{ background: "linear-gradient(135deg, #EBF2FF, #F0F4FF)", borderRadius: 16, border: `1px solid ${DS.border}`, padding: 20, marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ margin: 0, fontSize: 13, color: DS.textMuted, fontWeight: 600 }}>Today's progress</p>
              <p style={{ margin: "4px 0 0", fontSize: 32, fontWeight: 800, color: DS.text }}>{taken}<span style={{ fontSize: 18, color: DS.textLight, fontWeight: 400 }}>/ {total}</span></p>
              <p style={{ margin: "4px 0 8px", fontSize: 12, color: DS.textMuted }}>doses taken</p>
              <div style={{ display: "flex", gap: 12 }}>
                <span style={{ fontSize: 12, color: DS.success, fontWeight: 600 }}>{taken} taken</span>
                <span style={{ fontSize: 12, color: DS.warning, fontWeight: 600 }}>0 due now</span>
                <span style={{ fontSize: 12, color: DS.textMuted, fontWeight: 600 }}>{total - taken} upcoming</span>
              </div>
            </div>
            <div style={{ position: "relative", width: 72, height: 72 }}>
              <svg width="72" height="72" viewBox="0 0 72 72">
                <circle cx="36" cy="36" r="29" fill="none" stroke={DS.border} strokeWidth="6" />
                <circle cx="36" cy="36" r="29" fill="none" stroke={DS.primary} strokeWidth="6" strokeDasharray={`${(taken / total) * 182} 182`} strokeLinecap="round" transform="rotate(-90 36 36)" />
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: DS.primary }}>{Math.round((taken / total) * 100)}%</span>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", borderBottom: `2px solid ${DS.border}` }}>
          {[{ key: "today", label: "Today's schedule" }, { key: "all", label: "All medicines" }].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{ flex: 1, padding: "12px", background: "none", border: "none", fontFamily: "inherit", fontSize: 14, fontWeight: tab === t.key ? 700 : 400, cursor: "pointer", color: tab === t.key ? DS.primary : DS.textMuted, borderBottom: `2px solid ${tab === t.key ? DS.primary : "transparent"}`, marginBottom: -2 }}>{t.label}</button>
          ))}
        </div>
        {tab === "today" ? periods.map(period => {
          const pMeds = meds.filter(m => m.period === period.key);
          if (!pMeds.length) return null;
          const allDone = pMeds.every(m => m.taken);
          return (
            <div key={period.key} style={{ marginTop: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span style={{ fontSize: 18 }}>{period.icon}</span>
                <span style={{ fontWeight: 700, fontSize: 14, color: DS.text }}>{period.label}</span>
                <span style={{ fontSize: 12, color: DS.textMuted }}>{period.time}</span>
                {allDone && <span style={{ marginLeft: "auto", background: DS.successLight, color: DS.success, fontSize: 12, fontWeight: 600, borderRadius: 20, padding: "2px 10px" }}>✓ All done</span>}
              </div>
              {pMeds.map(med => (
                <div key={med.id} style={{ background: med.taken ? "#F0FDF4" : med.missed ? "#FFF7F7" : DS.surface, border: `1px solid ${med.taken ? DS.success + "44" : med.missed ? DS.danger + "33" : DS.border}`, borderRadius: 12, padding: "14px 16px", marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 68, paddingTop: 2 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: DS.textMuted }}>{med.time}</span>
                      <div style={{ width: 10, height: 10, borderRadius: 5, background: med.taken ? DS.success : med.missed ? DS.danger : DS.textLight }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: DS.text, textDecoration: med.taken ? "line-through" : "none" }}>{med.name}</p>
                        {med.taken && <span style={{ background: DS.successLight, color: DS.success, fontSize: 12, fontWeight: 600, borderRadius: 20, padding: "2px 10px" }}>Taken</span>}
                        {med.missed && <span style={{ background: DS.dangerLight, color: DS.danger, fontSize: 12, fontWeight: 600, borderRadius: 20, padding: "2px 10px" }}>Missed</span>}
                        {!med.taken && !med.missed && <span style={{ background: DS.surfaceAlt, color: DS.textMuted, fontSize: 12, fontWeight: 600, borderRadius: 20, padding: "2px 10px" }}>Upcoming</span>}
                      </div>
                      <p style={{ margin: "2px 0 4px", fontSize: 12, color: DS.textMuted }}>{med.type}</p>
                      <p style={{ margin: 0, fontSize: 12, color: DS.textMuted }}>💊 {med.dose} — {med.tablet} &nbsp; 📋 {med.instruction}</p>
                    </div>
                  </div>
                  <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                    <button onClick={() => toggleTaken(med.id)} style={{ flex: 1, padding: "9px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", border: "none", background: med.taken ? DS.success : DS.primary, color: "#fff" }}>{med.taken ? "✓ Done! Medicine taken" : "✓ Mark as taken"}</button>
                    <button style={{ width: 40, height: 40, borderRadius: 10, border: `1px solid ${DS.border}`, background: DS.surfaceAlt, cursor: "pointer", fontSize: 16 }}>ℹ️</button>
                  </div>
                </div>
              ))}
            </div>
          );
        }) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
            {meds.map(med => (
              <div key={med.id} style={{ borderRadius: 12, border: `1px solid ${DS.border}`, padding: "14px 16px", background: DS.surface }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: med.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>💊</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: DS.text }}>{med.name}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 12, color: DS.textMuted }}>{med.dose} · {med.instruction}</p>
                  </div>
                  <span style={{ background: med.taken ? DS.successLight : DS.surfaceAlt, color: med.taken ? DS.success : DS.textMuted, fontSize: 12, fontWeight: 600, borderRadius: 20, padding: "2px 10px" }}>{med.taken ? "Taken" : "Scheduled"}</span>
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={{ background: DS.accentLight, border: `1px solid ${DS.accent}33`, borderRadius: 12, padding: "14px 16px", marginTop: 24 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ fontSize: 20 }}>🔔</span>
            <div>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: DS.primary }}>Reminders are on</p>
              <p style={{ margin: "2px 0 0", fontSize: 12, color: DS.textMuted }}>AIVITA will remind you before each dose. Make sure notifications are allowed.</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
