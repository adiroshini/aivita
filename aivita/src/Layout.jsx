import { useState, useEffect } from "react";
import { DS, navItems } from "./ds.js";
import { Avatar } from "./components.jsx";

// ── NAV ITEM ──────────────────────────────────────────────────────────────────
function NavItem({ icon, label, active, onClick, collapsed, badge }) {
  return (
    <button onClick={onClick} title={collapsed ? label : undefined} style={{
      display: "flex", alignItems: "center",
      gap: collapsed ? 0 : 10,
      padding: collapsed ? "10px" : "10px 12px",
      justifyContent: collapsed ? "center" : "flex-start",
      width: "100%", borderRadius: 10,
      background: active ? DS.navActiveBg : "transparent",
      color: active ? DS.navActive : DS.textMuted,
      border: "none", cursor: "pointer", fontFamily: "inherit",
      fontWeight: active ? 700 : 500, fontSize: 14,
      transition: "all 0.15s", position: "relative",
    }}>
      <span style={{ fontSize: 19, flexShrink: 0 }}>{icon}</span>
      {!collapsed && <span style={{ flex: 1, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</span>}
      {!collapsed && active && <span style={{ width: 5, height: 5, borderRadius: 3, background: DS.primary, flexShrink: 0 }} />}
      {badge && !collapsed && (
        <span style={{ background: DS.danger, color: "#fff", fontSize: 10, fontWeight: 700, borderRadius: 10, padding: "1px 5px", flexShrink: 0 }}>{badge}</span>
      )}
    </button>
  );
}

// ── SIDEBAR ───────────────────────────────────────────────────────────────────
export function Sidebar({ active, onNav, collapsed, onToggleCollapse }) {
  const width = collapsed ? 64 : 220;

  return (
    <div style={{
      width, minWidth: width, height: "100vh", position: "fixed", left: 0, top: 0,
      background: DS.surface, borderRight: `1px solid ${DS.border}`,
      display: "flex", flexDirection: "column", zIndex: 100,
      transition: "width 0.2s ease, min-width 0.2s ease",
      overflow: "hidden",
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? "18px 0" : "18px 16px",
        borderBottom: `1px solid ${DS.borderLight}`,
        display: "flex", alignItems: "center",
        justifyContent: collapsed ? "center" : "space-between",
        gap: 8, flexShrink: 0,
      }}>
        {!collapsed && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: DS.primary, display: "flex", alignItems: "center", justify: "center", fontSize: 16, flexShrink: 0 }}>❤️</div>
            <div>
              <p style={{ margin: 0, fontWeight: 800, fontSize: 15, color: DS.text, letterSpacing: 0.5 }}>AIVITA</p>
              <p style={{ margin: 0, fontSize: 9, color: DS.textMuted, letterSpacing: 1, fontWeight: 600, textTransform: "uppercase" }}>Premium Care</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div style={{ width: 32, height: 32, borderRadius: 10, background: DS.primary, display: "flex", alignItems: "center", justify: "center", fontSize: 16 }}>❤️</div>
        )}
        {!collapsed && (
          <button onClick={onToggleCollapse} style={{ background: "none", border: "none", cursor: "pointer", color: DS.textMuted, fontSize: 16, padding: 4, borderRadius: 6 }}>◀</button>
        )}
      </div>

      {/* Expand button when collapsed */}
      {collapsed && (
        <button onClick={onToggleCollapse} style={{ background: "none", border: "none", cursor: "pointer", color: DS.textMuted, fontSize: 14, padding: "8px 0", width: "100%", display: "flex", justify: "center" }}>▶</button>
      )}

      {/* Nav */}
      <nav style={{ padding: collapsed ? "12px 8px" : "12px 8px", flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        {navItems.map(item => (
          <NavItem key={item.key} icon={item.icon} label={item.label}
            active={active === item.key} onClick={() => onNav(item.key)}
            collapsed={collapsed} />
        ))}
      </nav>

      {/* Footer nav */}
      <div style={{ padding: "8px", flexShrink: 0, borderTop: `1px solid ${DS.borderLight}` }}>
        <NavItem icon="🆘" label="Emergency SOS" active={active === "emergency"} onClick={() => onNav("emergency")} collapsed={collapsed} />
        <NavItem icon="🪪" label="Health Card" active={active === "health-card"} onClick={() => onNav("health-card")} collapsed={collapsed} />
        <NavItem icon="⚙️" label="Settings" active={active === "settings"} onClick={() => onNav("settings")} collapsed={collapsed} />
      </div>
    </div>
  );
}

// ── TOP BAR ───────────────────────────────────────────────────────────────────
export function TopBar({ isMobile, onMenuToggle, onNav, currentPage, sidebarCollapsed }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const pageTitles = {
    dashboard: "Dashboard", "health-check": "Health Check", medications: "Medications",
    records: "My Records", wellness: "Wellness", "care-circle": "Care Circle",
    emergency: "Emergency SOS", "health-card": "Health Card", settings: "Settings",
  };

  return (
    <div style={{
      background: DS.surface, borderBottom: `1px solid ${DS.border}`,
      padding: "0 16px 0 20px", height: 60,
      display: "flex", alignItems: "center", gap: isMobile ? 10 : 14,
      position: "sticky", top: 0, zIndex: 50,
    }}>
      {/* Hamburger (mobile) */}
      {isMobile && (
        <button onClick={onMenuToggle} style={{
          background: "none", border: "none", cursor: "pointer",
          fontSize: 22, flexShrink: 0, color: DS.text, padding: 4,
        }}>☰</button>
      )}

      {/* Page title (mobile) */}
      {isMobile && (
        <p style={{ margin: 0, fontWeight: 700, fontSize: 16, color: DS.text, flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {pageTitles[currentPage] || "AIVITA"}
        </p>
      )}

      {/* Search (desktop) */}
      {!isMobile && (
        <div style={{
          flex: 1, display: "flex", alignItems: "center", borderRadius: 12,
          background: searchFocused ? DS.surface : DS.surfaceAlt,
          border: `1.5px solid ${searchFocused ? DS.accent : DS.border}`,
          padding: "0 14px", height: 38, gap: 8, transition: "all 0.15s",
        }}>
          <span style={{ fontSize: 14, color: DS.textLight }}>🔍</span>
          <input
            onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}
            placeholder="Search records, doctors, symptoms…"
            style={{ flex: 1, border: "none", background: "transparent", fontSize: 13, outline: "none", fontFamily: "inherit", color: DS.text }}
          />
        </div>
      )}

      {/* Right actions */}
      <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 8 : 10, flexShrink: 0 }}>
        {!isMobile && (
          <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: DS.textMuted, padding: 4 }}>🌐</button>
        )}
        {/* Notifications */}
        <button style={{
          width: 36, height: 36, borderRadius: 18, background: DS.dangerLight,
          border: "none", cursor: "pointer", fontSize: 13, fontWeight: 800,
          color: DS.danger, display: "flex", alignItems: "center", justify: "center", flexShrink: 0,
        }}>2</button>

        {/* Profile */}
        <div style={{ position: "relative" }}>
          <button onClick={() => setProfileOpen(!profileOpen)} style={{
            display: "flex", alignItems: "center",
            gap: isMobile ? 0 : 8, background: "none",
            border: "none", cursor: "pointer", padding: "4px",
            borderRadius: 10,
          }}>
            <Avatar initials="LD" name="Lakshmi Devi" />
            {!isMobile && (
              <div style={{ textAlign: "left" }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: DS.text, whiteSpace: "nowrap" }}>Lakshmi Devi</p>
                <p style={{ margin: 0, fontSize: 10, color: DS.accent }}>Premium Member</p>
              </div>
            )}
            {!isMobile && <span style={{ fontSize: 10, color: DS.textMuted, marginLeft: 2 }}>{profileOpen ? "▲" : "▼"}</span>}
          </button>

          {profileOpen && (
            <div style={{
              position: "fixed", right: 16, top: 68,
              background: DS.surface, borderRadius: 14, border: `1px solid ${DS.border}`,
              boxShadow: "0 10px 32px rgba(0,0,0,0.12)", minWidth: 210, zIndex: 200, padding: 8,
            }} onClick={() => setProfileOpen(false)}>
              <div style={{ padding: "10px 12px 12px", borderBottom: `1px solid ${DS.borderLight}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Avatar initials="LD" name="Lakshmi Devi" size={40} />
                  <div>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: DS.text }}>Lakshmi Devi</p>
                    <p style={{ margin: 0, fontSize: 11, color: DS.textMuted }}>lakshmi.devi@family.in</p>
                    <p style={{ margin: "2px 0 0", fontSize: 10, color: DS.accent, fontWeight: 600 }}>● Premium Member</p>
                  </div>
                </div>
              </div>
              {[
                { label: "👤 My Profile" },
                { label: "🪪 Health Card", nav: "health-card" },
                { label: "⚙️ Settings", nav: "settings" },
              ].map(item => (
                <button key={item.label} onClick={() => item.nav && onNav(item.nav)} style={{
                  width: "100%", padding: "9px 12px", background: "none", border: "none",
                  textAlign: "left", cursor: "pointer", fontSize: 13, color: DS.text,
                  borderRadius: 8, fontFamily: "inherit",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = DS.surfaceAlt}
                  onMouseLeave={e => e.currentTarget.style.background = "none"}
                >{item.label}</button>
              ))}
              <div style={{ borderTop: `1px solid ${DS.borderLight}`, marginTop: 4, paddingTop: 4 }}>
                <button style={{
                  width: "100%", padding: "9px 12px", background: "none", border: "none",
                  textAlign: "left", cursor: "pointer", fontSize: 13, color: DS.danger,
                  borderRadius: 8, fontFamily: "inherit",
                }}>🚪 Sign Out</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── BOTTOM NAV (mobile) ───────────────────────────────────────────────────────
export function BottomNav({ active, onNav }) {
  const mobileItems = [
    { key: "dashboard", icon: "🏠", label: "Home" },
    { key: "health-check", icon: "🔍", label: "Health" },
    { key: "medications", icon: "💊", label: "Meds" },
    { key: "records", icon: "📋", label: "Records" },
    { key: "emergency", icon: "🆘", label: "SOS" },
  ];

  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0,
      height: 64, background: DS.surface,
      borderTop: `1px solid ${DS.border}`,
      display: "flex", alignItems: "center",
      zIndex: 100, boxShadow: "0 -4px 20px rgba(0,0,0,0.06)",
    }}>
      {mobileItems.map(item => (
        <button key={item.key} onClick={() => onNav(item.key)} style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 3, padding: "8px 0", background: "none", border: "none",
          cursor: "pointer", flex: 1, position: "relative",
          color: active === item.key ? DS.primary : DS.textLight,
        }}>
          {active === item.key && (
            <span style={{
              position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
              width: 28, height: 3, background: DS.primary, borderRadius: 2,
            }} />
          )}
          <span style={{
            fontSize: item.key === "emergency" ? 20 : 20,
            filter: item.key === "emergency" ? "none" : undefined,
          }}>{item.icon}</span>
          <span style={{ fontSize: 10, fontWeight: active === item.key ? 700 : 400 }}>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

// ── MOBILE DRAWER ─────────────────────────────────────────────────────────────
export function MobileDrawer({ active, onNav, onClose }) {
  const allItems = [
    ...navItems,
    { key: "emergency", icon: "🆘", label: "Emergency SOS" },
    { key: "health-card", icon: "🪪", label: "Health Card" },
    { key: "settings", icon: "⚙️", label: "Settings" },
  ];

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200 }} onClick={onClose}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)" }} />
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: 260,
        background: DS.surface, borderRight: `1px solid ${DS.border}`,
        display: "flex", flexDirection: "column",
        animation: "slideIn 0.22s ease",
      }} onClick={e => e.stopPropagation()}>
        <style>{`@keyframes slideIn { from { transform: translateX(-100%); } to { transform: none; } }`}</style>
        {/* Logo header */}
        <div style={{ padding: "20px 16px", borderBottom: `1px solid ${DS.borderLight}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: DS.primary, display: "flex", alignItems: "center", justify: "center", fontSize: 16 }}>❤️</div>
            <div>
              <p style={{ margin: 0, fontWeight: 800, fontSize: 15, color: DS.text }}>AIVITA</p>
              <p style={{ margin: 0, fontSize: 9, color: DS.textMuted, letterSpacing: 1, fontWeight: 600, textTransform: "uppercase" }}>Premium Care</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: DS.surfaceAlt, border: "none", cursor: "pointer", width: 28, height: 28, borderRadius: 14, fontSize: 14, color: DS.textMuted, display: "flex", alignItems: "center", justify: "center" }}>✕</button>
        </div>
        {/* User chip */}
        <div style={{ padding: "12px 14px", borderBottom: `1px solid ${DS.borderLight}`, display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar initials="LD" name="Lakshmi Devi" size={38} />
          <div>
            <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: DS.text }}>Lakshmi Devi</p>
            <p style={{ margin: 0, fontSize: 11, color: DS.accent }}>● Premium Member</p>
          </div>
        </div>
        {/* Nav */}
        <nav style={{ flex: 1, padding: "10px 8px", overflowY: "auto" }}>
          {allItems.map(item => (
            <NavItem key={item.key} icon={item.icon} label={item.label}
              active={active === item.key}
              onClick={() => { onNav(item.key); onClose(); }} />
          ))}
        </nav>
      </div>
    </div>
  );
}

// ── APP LAYOUT ────────────────────────────────────────────────────────────────
export function AppLayout({ children, currentPage, onNav }) {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      setIsTablet(w >= 768 && w < 1024);
      if (w >= 768 && w < 1100) setSidebarCollapsed(true);
      else if (w >= 1100) setSidebarCollapsed(false);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const sidebarWidth = sidebarCollapsed ? 64 : 220;

  return (
    <div style={{ fontFamily: "'Segoe UI', 'Inter', system-ui, sans-serif", background: DS.bg, minHeight: "100vh" }}>
      {/* Sidebar — desktop only */}
      {!isMobile && (
        <Sidebar
          active={currentPage} onNav={onNav}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(p => !p)}
        />
      )}

      {/* Mobile drawer */}
      {isMobile && mobileMenuOpen && (
        <MobileDrawer active={currentPage} onNav={onNav} onClose={() => setMobileMenuOpen(false)} />
      )}

      {/* Main content area */}
      <div style={{
        marginLeft: isMobile ? 0 : sidebarWidth,
        paddingBottom: isMobile ? 72 : 0,
        transition: "margin-left 0.2s ease",
        minHeight: "100vh", display: "flex", flexDirection: "column",
      }}>
        <TopBar
          isMobile={isMobile}
          onMenuToggle={() => setMobileMenuOpen(p => !p)}
          onNav={onNav}
          currentPage={currentPage}
          sidebarCollapsed={sidebarCollapsed}
        />

        <main style={{
          flex: 1,
          maxWidth: isMobile ? "100%" : 1160,
          width: "100%",
          margin: "0 auto",
          padding: isMobile ? "0 16px 24px" : isTablet ? "0 24px 40px" : "0 32px 48px",
          boxSizing: "border-box",
        }}>
          {children}
        </main>
      </div>

      {/* Bottom nav — mobile only */}
      {isMobile && <BottomNav active={currentPage} onNav={onNav} />}
    </div>
  );
}
