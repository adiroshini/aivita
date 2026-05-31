import { useState } from "react";
import { DS, userData } from "./ds.js";
import { Card, Badge, Toggle, Btn } from "./components.jsx";

// ── SETTINGS SECTION WRAPPER ──────────────────────────────────────────────────
function Section({ icon, title, children, accent = DS.primary }) {
  return (
    <Card style={{ padding: 0, overflow: "hidden", marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", borderBottom: `1px solid ${DS.borderLight}`, background: DS.surfaceAlt }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: accent + "22", display: "flex", alignItems: "center", justify: "center", fontSize: 16 }}>{icon}</div>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: DS.text }}>{title}</h3>
      </div>
      <div style={{ padding: "8px 0" }}>{children}</div>
    </Card>
  );
}

function SettingRow({ icon, label, description, right, onClick, danger = false }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "12px 18px", cursor: onClick ? "pointer" : "default",
        transition: "background 0.1s",
        borderBottom: `1px solid ${DS.borderLight}`,
      }}
      onMouseEnter={onClick ? e => e.currentTarget.style.background = DS.surfaceAlt : undefined}
      onMouseLeave={onClick ? e => e.currentTarget.style.background = "transparent" : undefined}
    >
      {icon && <span style={{ fontSize: 18, flexShrink: 0, width: 22, textAlign: "center" }}>{icon}</span>}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: danger ? DS.danger : DS.text }}>{label}</p>
        {description && <p style={{ margin: "2px 0 0", fontSize: 12, color: DS.textMuted, lineHeight: 1.4 }}>{description}</p>}
      </div>
      {right}
    </div>
  );
}

function ChevronRight() {
  return <span style={{ color: DS.textLight, fontSize: 14, flexShrink: 0 }}>›</span>;
}

// ── LANGUAGE OPTIONS ──────────────────────────────────────────────────────────
const languages = [
  { code: "en", label: "English", native: "English" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "hi", label: "Hindi", native: "हिंदी" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "mr", label: "Marathi", native: "मराठी" },
];

// ── MAIN SETTINGS PAGE ────────────────────────────────────────────────────────
export default function Settings({ isMobile }) {
  const [language, setLanguage] = useState("en");
  const [textSize, setTextSize] = useState("Normal");
  const [highContrast, setHighContrast] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState(false);

  const [notifs, setNotifications] = useState({
    meds: true, appointments: true, family: true, healthTips: false, updates: false,
  });
  const toggleNotif = (k) => setNotifications(p => ({ ...p, [k]: !p[k] }));

  const [biometric, setBiometric] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  const [saved, setSaved] = useState(false);
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? 16 : 20 }}>
      {/* Header */}
      <div style={{ padding: isMobile ? "20px 0 4px" : "24px 0 4px" }}>
        <h1 style={{ fontSize: isMobile ? 22 : 26, fontWeight: 700, color: DS.text, margin: 0 }}>Settings</h1>
        <p style={{ color: DS.textMuted, fontSize: 14, margin: "5px 0 0" }}>Customize your AIVITA experience</p>
      </div>

      {/* Profile card */}
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{
          background: `linear-gradient(135deg, ${DS.primary}, ${DS.purple})`,
          padding: "20px 18px 24px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 58, height: 58, borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: "#fff", flexShrink: 0 }}>L</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#fff" }}>{userData.name}</p>
              <p style={{ margin: "2px 0 0", fontSize: 13, color: "rgba(255,255,255,0.75)" }}>{userData.email}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 5 }}>
                <Badge style={{ background: "rgba(255,255,255,0.22)", color: "#fff", fontSize: 10 }}>● Active</Badge>
                <Badge style={{ background: "rgba(255,255,255,0.22)", color: "#fff", fontSize: 10 }}>{userData.bloodGroup}</Badge>
                <Badge style={{ background: "rgba(255,255,255,0.22)", color: "#fff", fontSize: 10 }}>Age {userData.age}</Badge>
              </div>
            </div>
            <button style={{ padding: "8px 14px", borderRadius: 10, background: "rgba(255,255,255,0.22)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Edit ✏️</button>
          </div>
        </div>
        <div style={{ padding: "10px 18px 12px", background: DS.surface }}>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {[
              { label: "Conditions", value: userData.conditions.join(", "), icon: "🏥" },
              { label: "Allergies", value: userData.allergies.join(", "), icon: "⚠️" },
              { label: "Plan", value: userData.plan, icon: "⭐" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 14 }}>{item.icon}</span>
                <div>
                  <p style={{ margin: 0, fontSize: 10, color: DS.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{item.label}</p>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: DS.text }}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Language */}
      <Section icon="🌐" title="Language" accent={DS.accent}>
        <div style={{ padding: "12px 18px" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
            gap: 8,
          }}>
            {languages.map(lang => (
              <button key={lang.code} onClick={() => setLanguage(lang.code)} style={{
                padding: "11px 12px", borderRadius: 12, cursor: "pointer",
                fontFamily: "inherit", textAlign: "left",
                border: `2px solid ${language === lang.code ? DS.primary : DS.border}`,
                background: language === lang.code ? DS.accentLight : DS.surface,
                transition: "all 0.15s",
              }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: language === lang.code ? DS.primary : DS.text }}>{lang.native}</p>
                <p style={{ margin: "2px 0 0", fontSize: 11, color: DS.textMuted }}>{lang.label}</p>
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* Accessibility */}
      <Section icon="♿" title="Accessibility" accent={DS.purple}>
        <div style={{ padding: "8px 0" }}>
          {/* Text size */}
          <div style={{ padding: "10px 18px 14px", borderBottom: `1px solid ${DS.borderLight}` }}>
            <p style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: DS.text }}>Text Size</p>
            <div style={{ display: "flex", gap: 8 }}>
              {["Normal", "Large", "X-Large"].map(size => (
                <button key={size} onClick={() => setTextSize(size)} style={{
                  flex: 1, padding: "10px", borderRadius: 12, cursor: "pointer",
                  fontFamily: "inherit", fontWeight: 600,
                  border: `2px solid ${textSize === size ? DS.purple : DS.border}`,
                  background: textSize === size ? DS.purpleLight : DS.surface,
                  color: textSize === size ? DS.purple : DS.textMuted,
                  fontSize: size === "Normal" ? 13 : size === "Large" ? 15 : 17,
                  transition: "all 0.15s",
                }}>{size}</button>
              ))}
            </div>
          </div>
          <SettingRow icon="🔲" label="High Contrast" description="Improve visibility for low vision" right={<Toggle checked={highContrast} onChange={setHighContrast} />} />
          <SettingRow icon="🔊" label="Voice Feedback" description="Read UI elements aloud" right={<Toggle checked={voiceFeedback} onChange={setVoiceFeedback} />} />
        </div>
      </Section>

      {/* Notifications */}
      <Section icon="🔔" title="Notifications" accent={DS.warning}>
        {[
          { key: "meds", label: "Medicine Reminders", desc: "Daily dose alerts", icon: "💊" },
          { key: "appointments", label: "Appointments", desc: "Doctor visit reminders", icon: "📅" },
          { key: "family", label: "Family Alerts", desc: "Updates from family members", icon: "👥" },
          { key: "healthTips", label: "Health Tips", desc: "Daily wellness insights", icon: "💡" },
          { key: "updates", label: "Product Updates", desc: "New features and offers", icon: "📦" },
        ].map(item => (
          <SettingRow key={item.key} icon={item.icon} label={item.label} description={item.desc}
            right={<Toggle checked={notifs[item.key]} onChange={() => toggleNotif(item.key)} />}
          />
        ))}
      </Section>

      {/* Privacy & Security */}
      <Section icon="🔒" title="Privacy & Security" accent={DS.success}>
        <SettingRow icon="🔑" label="Change Password" description="Update your account password" right={<ChevronRight />} onClick={() => {}} />
        <SettingRow icon="👆" label="Biometric Login" description="Use fingerprint or face ID" right={<Toggle checked={biometric} onChange={setBiometric} />} />
        <SettingRow icon="🛡️" label="Two-Factor Authentication" description="Extra layer of security" right={<Toggle checked={twoFactor} onChange={setTwoFactor} />} />
        <SettingRow icon="🗂️" label="Data Privacy" description="Manage your health data" right={<ChevronRight />} onClick={() => {}} />
        <SettingRow icon="👤" label="Account Settings" description="Manage account preferences" right={<ChevronRight />} onClick={() => {}} />
      </Section>

      {/* Data management */}
      <Section icon="📦" title="Data & Storage" accent={DS.orange}>
        <SettingRow icon="☁️" label="Backup to Cloud" description="Last backup: Today, 14:30" right={<ChevronRight />} onClick={() => {}} />
        <SettingRow icon="📤" label="Export Health Data" description="Download your records as PDF" right={<ChevronRight />} onClick={() => {}} />
        <SettingRow icon="🗑️" label="Clear Cache" description="Free up storage space" right={<ChevronRight />} onClick={() => {}} />
      </Section>

      {/* About */}
      <Section icon="ℹ️" title="About" accent={DS.primary}>
        <div style={{ padding: "16px 18px", display: "flex", alignItems: "center", gap: 14, borderBottom: `1px solid ${DS.borderLight}` }}>
          <div style={{ width: 46, height: 46, borderRadius: 12, background: DS.primary, display: "flex", alignItems: "center", justify: "center", fontSize: 22 }}>❤️</div>
          <div>
            <p style={{ margin: 0, fontWeight: 800, fontSize: 16, color: DS.text }}>AIVITA</p>
            <p style={{ margin: "2px 0 0", fontSize: 12, color: DS.textMuted }}>Version 1.0.0 · AI Healthcare Assistant</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 0, padding: "8px 18px 10px" }}>
          {["Privacy Policy", "Terms of Service", "Support"].map((link, i) => (
            <button key={link} style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: 12, color: DS.accent, fontWeight: 600, padding: "4px 0",
              paddingRight: 12,
              borderRight: i < 2 ? `1px solid ${DS.border}` : "none",
              marginRight: i < 2 ? 12 : 0,
            }}>{link}</button>
          ))}
        </div>
      </Section>

      {/* Save + sign out */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 8 }}>
        <Btn size="lg" onClick={handleSave}
          variant={saved ? "successSolid" : "primary"}
          style={{ width: "100%", justifyContent: "center", borderRadius: 14 }}
          icon={saved ? "✓" : "💾"}
        >
          {saved ? "Saved!" : "Save Changes"}
        </Btn>

        <button style={{
          width: "100%", padding: "13px", borderRadius: 14,
          background: DS.dangerLight, border: `1px solid ${DS.danger}33`,
          color: DS.danger, fontSize: 14, fontWeight: 700,
          cursor: "pointer", fontFamily: "inherit",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          🚪 Sign Out
        </button>
      </div>
    </div>
  );
}
