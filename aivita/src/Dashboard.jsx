import { DS, userData, initialMeds } from "./ds.js";
import { Card, Badge, Btn, StatCard } from "./components.jsx";

export default function Dashboard({ isMobile, onNav }) {
  const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const vals = [45, 60, 35, 70, 55, 85, 30];
  const maxV = Math.max(...vals);

  const taken = initialMeds.filter(m => m.taken).length;
  const total = initialMeds.length;

  const quickActions = [
    { icon: "🔍", label: "Symptom\nCheck", nav: "health-check", color: DS.accentLight, textColor: DS.primary },
    { icon: "📋", label: "My\nRecords", nav: "records", color: "#FFF0E6", textColor: DS.orange },
    { icon: "🧠", label: "Mental\nWellness", nav: "wellness", color: DS.purpleLight, textColor: DS.purple },
    { icon: "🆘", label: "Emergency\nSOS", nav: "emergency", color: DS.dangerLight, textColor: DS.danger },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? 16 : 20 }}>
      {/* Greeting */}
      <div style={{ padding: isMobile ? "20px 0 4px" : "24px 0 4px" }}>
        <h1 style={{ fontSize: isMobile ? 22 : 28, fontWeight: 800, color: DS.text, margin: 0, lineHeight: 1.2 }}>
          Good Morning, {userData.firstName} 👋
        </h1>
        <p style={{ color: DS.textMuted, fontSize: 14, margin: "5px 0 0" }}>Here is your health overview for today, May 29.</p>
      </div>

      {/* Main grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 320px",
        gap: isMobile ? 16 : 20,
      }}>
        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Stat cards */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: isMobile ? 10 : 12,
          }}>
            <StatCard
              icon="❤️" label="Wellness Score"
              value={userData.wellnessScore} unit="/100"
              bg="linear-gradient(135deg, #FFF0F0, #FFE4E4)"
            />
            <StatCard
              icon="💓" label="Heart Rate"
              value={userData.heartRate} unit="BPM"
              sub="↗ Stable"
              bg="linear-gradient(135deg, #F0F8FF, #E0F0FF)"
            />
            <StatCard
              icon="🌙" label="Sleep Quality"
              value={userData.sleepHours}
              sub={`↑ ${userData.sleepIncrease}% better`}
              bg="linear-gradient(135deg, #F5F0FF, #EDE4FF)"
            />
          </div>

          {/* Activity chart */}
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, gap: 10, flexWrap: "wrap" }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: DS.text }}>Activity Trends</h3>
                <p style={{ margin: "3px 0 0", fontSize: 12, color: DS.textMuted }}>Physical activity over the last 7 days</p>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Badge color={DS.primary} style={{ padding: "4px 12px", fontSize: 12 }}>Week</Badge>
                <Badge color={DS.textMuted} bg={DS.surfaceAlt} style={{ padding: "4px 12px", fontSize: 12 }}>Month</Badge>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 90 }}>
              {vals.map((v, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                  <div style={{
                    width: "100%", borderRadius: 6, minHeight: 4,
                    height: `${(v / maxV) * 100}%`,
                    background: i === 5 ? DS.primary : i === 6 ? DS.danger + "55" : DS.border,
                    transition: "height 0.3s",
                  }} />
                  <span style={{
                    fontSize: 9, fontWeight: i === 5 ? 700 : 400,
                    color: i === 5 ? DS.primary : DS.textLight,
                  }}>{days[i]}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick actions */}
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: 14, fontWeight: 700, color: DS.text }}>Quick Access</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
              {quickActions.map(a => (
                <Card key={a.label} style={{ padding: "14px 10px", textAlign: "center", background: a.color, cursor: "pointer", border: "none" }} onClick={() => onNav(a.nav)}>
                  <span style={{ fontSize: isMobile ? 22 : 26 }}>{a.icon}</span>
                  <p style={{ margin: "8px 0 0", fontSize: isMobile ? 10 : 12, fontWeight: 700, color: a.textColor, lineHeight: 1.3, whiteSpace: "pre-line" }}>{a.label}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Health alerts */}
          <Card style={{ background: DS.warningLight, border: `1px solid ${DS.warning}33` }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ fontSize: 20, marginTop: 1 }}>💡</span>
              <div>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: DS.warning }}>Health Tip for Today</p>
                <p style={{ margin: "3px 0 0", fontSize: 13, color: DS.text }}>Walking 20–30 minutes daily can help manage your blood pressure. Great work on yesterday's activity!</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Meds today */}
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: DS.text }}>Today's Meds</h3>
              <button onClick={() => onNav("medications")} style={{ fontSize: 13, color: DS.accent, background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>View All →</button>
            </div>

            {/* Progress ring */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14, padding: "10px 14px", background: DS.accentLight, borderRadius: 12 }}>
              <div style={{ position: "relative", width: 54, height: 54, flexShrink: 0 }}>
                <svg width="54" height="54" viewBox="0 0 54 54">
                  <circle cx="27" cy="27" r="21" fill="none" stroke={DS.border} strokeWidth="5" />
                  <circle cx="27" cy="27" r="21" fill="none" stroke={DS.primary} strokeWidth="5"
                    strokeDasharray={`${(taken / total) * 132} 132`}
                    strokeLinecap="round" transform="rotate(-90 27 27)" />
                </svg>
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: DS.primary }}>{Math.round((taken / total) * 100)}%</span>
                </div>
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 800, fontSize: 18, color: DS.text }}>{taken}/{total}</p>
                <p style={{ margin: "1px 0 0", fontSize: 12, color: DS.textMuted }}>doses taken today</p>
              </div>
            </div>

            {initialMeds.slice(0, 3).map(med => (
              <div key={med.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: `1px solid ${DS.borderLight}` }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: med.color + "20", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>💊</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: DS.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{med.name}</p>
                  <p style={{ margin: "1px 0 0", fontSize: 11, color: DS.textMuted }}>{med.time} · {med.instruction}</p>
                </div>
                {med.taken
                  ? <div style={{ width: 22, height: 22, borderRadius: 11, background: DS.successLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: DS.success, flexShrink: 0 }}>✓</div>
                  : <div style={{ width: 22, height: 22, borderRadius: 11, border: `2px solid ${DS.border}`, flexShrink: 0 }} />}
              </div>
            ))}
            <button onClick={() => onNav("medications")} style={{ width: "100%", padding: "10px", marginTop: 8, background: DS.accentLight, border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, color: DS.primary, cursor: "pointer" }}>+ Add Reminder</button>
          </Card>

          {/* Care Circle */}
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: DS.text }}>Care Circle</h3>
              <Badge color={DS.primary}>4 Members</Badge>
            </div>
            {[
              { initials: "Ar", name: "Arjun", role: "Son", sub: "● Active now", subColor: DS.success, icon: "📞" },
              { initials: "An", name: "Ananya", role: "Daughter", sub: "Daughter", subColor: DS.textMuted, icon: "💬" },
              { initials: "RD", name: "Dr. Ravi", role: "Cardiologist", sub: "Healthcare", subColor: DS.accent, icon: "📅" },
            ].map(m => (
              <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${DS.borderLight}` }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: DS.primary + "22", color: DS.primary, border: `1.5px solid ${DS.primary}44`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 11, flexShrink: 0 }}>{m.initials}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: DS.text }}>{m.name} <span style={{ fontWeight: 400, color: DS.textMuted }}>({m.role})</span></p>
                  <p style={{ margin: "1px 0 0", fontSize: 11, color: m.subColor }}>{m.sub}</p>
                </div>
                <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 16 }}>{m.icon}</button>
              </div>
            ))}
            <button onClick={() => onNav("care-circle")} style={{ width: "100%", padding: "8px", marginTop: 8, background: "none", border: "none", fontSize: 13, fontWeight: 600, color: DS.primary, cursor: "pointer", textAlign: "right" }}>View all members →</button>
          </Card>

          {/* Upcoming appointment */}
          <Card style={{ background: DS.successLight, border: `1px solid ${DS.success}33` }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: DS.success + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🏥</div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: DS.text }}>Upcoming Appointment</p>
                <p style={{ margin: "2px 0 0", fontSize: 12, color: DS.textMuted }}>Dr. Ravi Shankar · Cardiology</p>
                <p style={{ margin: "3px 0 0", fontSize: 12, fontWeight: 600, color: DS.success }}>📅 June 5, 2026 · 10:00 AM</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
