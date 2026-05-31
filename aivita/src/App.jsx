import { useState, useEffect } from "react";
import { DS, userData } from "./ds.js";
import { AppLayout } from "./Layout.jsx";
import { Card, Badge, Btn } from "./components.jsx";
import Dashboard from "./Dashboard.jsx";
import Settings from "./Settings.jsx";

// ── CUSTOM HIGH-FIDELITY STUBS ────────────────────────────────────────────────

function SymptomCheckStub() {
  const [symptom, setSymptom] = useState("");
  const [history, setHistory] = useState([
    { date: "May 24", query: "Mild chest tightness", result: "Recommended to schedule routine checkup" }
  ]);
  const [checking, setChecking] = useState(false);
  const [report, setReport] = useState(null);

  const handleCheck = () => {
    if (!symptom) return;
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      setReport("Your symptoms suggest standard seasonal allergies. However, please monitor your temperature and contact your primary Care Circle if tightness increases.");
      setHistory(prev => [{ date: "Today", query: symptom, result: "Standard seasonal allergies warning" }, ...prev]);
    }, 1500);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: DS.text, margin: 0 }}>Symptom Check</h1>
        <p style={{ color: DS.textMuted, fontSize: 14, margin: "5px 0 0" }}>Interactive AI consultation for health assessment</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20 }}>
        <Card style={{ padding: 24 }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 16, fontWeight: 700 }}>How are you feeling today?</h3>
          <textarea
            placeholder="E.g., I have a slight headache and feel a bit dizzy since morning..."
            value={symptom}
            onChange={e => setSymptom(e.target.value)}
            style={{
              width: "100%", height: 100, padding: 14, borderRadius: 12, border: `1.5px solid ${DS.border}`,
              outline: "none", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box", resize: "none"
            }}
          />
          <Btn
            onClick={handleCheck}
            disabled={checking || !symptom}
            style={{ marginTop: 14, width: "100%", justifyContent: "center" }}
            loading={checking}
          >
            Start AI Checkup 🔍
          </Btn>
        </Card>

        {report && (
          <Card style={{ background: DS.accentLight, border: `1px solid ${DS.accent}44` }}>
            <h3 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 700, color: DS.primary }}>AI Assessment Report</h3>
            <p style={{ margin: 0, fontSize: 13, color: DS.text, lineHeight: 1.5 }}>{report}</p>
          </Card>
        )}

        <Card>
          <h3 style={{ margin: "0 0 14px", fontSize: 15, fontWeight: 700 }}>Recent Assessments</h3>
          {history.map((h, i) => (
            <div key={i} style={{ padding: "10px 0", borderBottom: i < history.length - 1 ? `1px solid ${DS.borderLight}` : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{h.query}</span>
                <span style={{ fontSize: 11, color: DS.textMuted }}>{h.date}</span>
              </div>
              <p style={{ margin: 0, fontSize: 12, color: DS.textMuted }}>{h.result}</p>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function MedicationsStub() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: DS.text, margin: 0 }}>Medications</h1>
        <p style={{ color: DS.textMuted, fontSize: 14, margin: "5px 0 0" }}>Daily schedule & dosage timeline</p>
      </div>
      <Card style={{ padding: "20px 24px" }}>
        <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 700 }}>Your Active Reminders</h3>
        <p style={{ fontSize: 14, color: DS.textMuted, margin: 0 }}>Please check the AIVITA page or dashboard for the complete list of daily medications.</p>
      </Card>
    </div>
  );
}

function RecordsStub() {
  const records = [
    { name: "Blood Pressure Log.pdf", date: "May 28, 2026", size: "1.2 MB", category: "Lab Results" },
    { name: "Cardiology Consultation.pdf", date: "May 15, 2026", size: "4.8 MB", category: "Doctor Notes" },
    { name: "Annual Health Plan.pdf", date: "Jan 10, 2026", size: "3.1 MB", category: "Reports" }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: DS.text, margin: 0 }}>Health Records</h1>
        <p style={{ color: DS.textMuted, fontSize: 14, margin: "5px 0 0" }}>Secure vault for your medical files</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {records.map(r => (
          <Card key={r.name} style={{ display: "flex", alignItems: "center", justify: "space-between", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: DS.accentLight, display: "flex", alignItems: "center", justify: "center", fontSize: 20 }}>📄</div>
              <div>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: DS.text }}>{r.name}</p>
                <p style={{ margin: "2px 0 0", fontSize: 11, color: DS.textMuted }}>{r.date} · {r.size} · <Badge>{r.category}</Badge></p>
              </div>
            </div>
            <Btn size="sm" variant="secondary">Download 📥</Btn>
          </Card>
        ))}
      </div>
    </div>
  );
}

function WellnessStub() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: DS.text, margin: 0 }}>Wellness</h1>
        <p style={{ color: DS.textMuted, fontSize: 14, margin: "5px 0 0" }}>Mindfulness, breathing exercises, and articles</p>
      </div>
      <Card style={{ padding: "20px 24px" }}>
        <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 700 }}>Breathing Circle</h3>
        <p style={{ fontSize: 14, color: DS.textMuted, margin: 0 }}>Practice deep breathing cycles and manage daily wellness insights.</p>
      </Card>
    </div>
  );
}

function CareCircleStub() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: DS.text, margin: 0 }}>Care Circle</h1>
        <p style={{ color: DS.textMuted, fontSize: 14, margin: "5px 0 0" }}>Manage your family members and primary carers</p>
      </div>
      <Card style={{ padding: "20px 24px" }}>
        <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 700 }}>Circle Members</h3>
        <p style={{ fontSize: 14, color: DS.textMuted, margin: 0 }}>Connect with children, spouses, and physicians in one secure dashboard.</p>
      </Card>
    </div>
  );
}

function EmergencyStub() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "center", justifyContent: "center", padding: "40px 0" }}>
      <div style={{ width: 120, height: 120, borderRadius: "50%", background: DS.dangerLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, border: `4px solid ${DS.danger}33`, cursor: "pointer", animation: "pulse 2s infinite" }}>🆘</div>
      <style>{`@keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } }`}</style>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: DS.danger, margin: 0 }}>EMERGENCY SOS</h1>
        <p style={{ color: DS.textMuted, fontSize: 14, margin: "5px 0 0" }}>Triggering will instantly call your primary contact and dispatch services.</p>
      </div>
      <Card style={{ width: "100%", maxWidth: 400, marginTop: 20 }}>
        <h3 style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 700 }}>Emergency Contact</h3>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Priya (Daughter)</p>
        <p style={{ margin: "2px 0 0", fontSize: 12, color: DS.textMuted }}>+91 98765 43211 · Primary Contact</p>
      </Card>
    </div>
  );
}

function HealthCardStub() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "center" }}>
      <div style={{ alignSelf: "flex-start" }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: DS.text, margin: 0 }}>Health Card</h1>
        <p style={{ color: DS.textMuted, fontSize: 14, margin: "5px 0 0" }}>Your secure digital healthcare passport</p>
      </div>

      <Card style={{
        width: "100%", maxWidth: 360, background: `linear-gradient(135deg, ${DS.primary}, ${DS.primaryLight})`,
        color: "#ffffff", padding: 24, borderRadius: 20, boxShadow: "0 12px 32px rgba(27,63,126,0.25)"
      }}>
        <div style={{ display: "flex", justify: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, letterSpacing: 0.5 }}>AIVITA</h2>
            <p style={{ margin: 0, fontSize: 10, opacity: 0.8, letterSpacing: 1, textTransform: "uppercase" }}>Health Passport</p>
          </div>
          <span style={{ fontSize: 28 }}>❤️</span>
        </div>

        <p style={{ margin: "0 0 4px", fontSize: 10, opacity: 0.7, textTransform: "uppercase" }}>Card Holder</p>
        <h3 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 700 }}>{userData.name}</h3>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <p style={{ margin: "0 0 2px", fontSize: 10, opacity: 0.7, textTransform: "uppercase" }}>Blood Group</p>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>{userData.bloodGroup}</p>
          </div>
          <div>
            <p style={{ margin: "0 0 2px", fontSize: 10, opacity: 0.7, textTransform: "uppercase" }}>Age / Gender</p>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>{userData.age} / {userData.gender}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ── MAIN ROUTER WIRE ─────────────────────────────────────────────────────────

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const renderContent = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard isMobile={isMobile} onNav={setCurrentPage} />;
      case "settings":
        return <Settings isMobile={isMobile} />;
      case "health-check":
        return <SymptomCheckStub />;
      case "medications":
        return <MedicationsStub />;
      case "records":
        return <RecordsStub />;
      case "wellness":
        return <WellnessStub />;
      case "care-circle":
        return <CareCircleStub />;
      case "emergency":
        return <EmergencyStub />;
      case "health-card":
        return <HealthCardStub />;
      default:
        return <Dashboard isMobile={isMobile} onNav={setCurrentPage} />;
    }
  };

  return (
    <AppLayout currentPage={currentPage} onNav={setCurrentPage}>
      {renderContent()}
    </AppLayout>
  );
}
