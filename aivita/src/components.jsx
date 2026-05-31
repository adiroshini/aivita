import { useState } from "react";
import { DS } from "./ds.js";

// ── CARD ─────────────────────────────────────────────────────────────────────
export function Card({ children, style, onClick, className, ...props }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      className={className}
      onMouseEnter={() => onClick && setHovered(true)}
      onMouseLeave={() => onClick && setHovered(false)}
      style={{
        background: DS.surface,
        borderRadius: 16,
        border: `1px solid ${DS.border}`,
        padding: "16px 20px",
        boxShadow: hovered ? "0 8px 24px rgba(0, 0, 0, 0.08)" : "0 4px 12px rgba(0, 0, 0, 0.03)",
        transform: hovered ? "translateY(-2px)" : "none",
        transition: "all 0.2s ease-out",
        cursor: onClick ? "pointer" : "default",
        position: "relative",
        ...style
      }}
      {...props}
    >
      {children}
    </div>
  );
}

// ── BTN ──────────────────────────────────────────────────────────────────────
export function Btn({ children, variant = "primary", size = "md", onClick, style, icon, className, ...props }) {
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);

  // Background and text colors based on variant
  let bg = DS.primary;
  let fg = "#ffffff";
  let border = "none";

  if (variant === "primary") {
    bg = `linear-gradient(135deg, ${DS.primary}, ${DS.primaryLight})`;
    fg = "#ffffff";
  } else if (variant === "secondary") {
    bg = DS.accentLight;
    fg = DS.primary;
  } else if (variant === "success") {
    bg = DS.successLight;
    fg = DS.success;
  } else if (variant === "successSolid") {
    bg = DS.success;
    fg = "#ffffff";
  } else if (variant === "danger") {
    bg = DS.dangerLight;
    fg = DS.danger;
    border = `1px solid ${DS.danger}33`;
  } else if (variant === "dangerSolid") {
    bg = DS.danger;
    fg = "#ffffff";
  } else if (variant === "ghost") {
    bg = "transparent";
    fg = DS.textMuted;
  }

  const sizes = {
    sm: { padding: "8px 14px", fontSize: 13, borderRadius: 10 },
    md: { padding: "11px 18px", fontSize: 14, borderRadius: 12 },
    lg: { padding: "13px 22px", fontSize: 15, borderRadius: 14 },
  };

  const selectedSize = sizes[size] || sizes.md;

  return (
    <button
      onClick={onClick}
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        background: bg,
        color: fg,
        border,
        fontWeight: 700,
        cursor: "pointer",
        fontFamily: "inherit",
        outline: "none",
        boxShadow: hovered ? "0 4px 12px rgba(0,0,0,0.1)" : "none",
        transform: active ? "scale(0.97)" : hovered ? "translateY(-1px)" : "none",
        transition: "all 0.15s ease",
        ...selectedSize,
        ...style
      }}
      {...props}
    >
      {icon && <span style={{ fontSize: 16 }}>{icon}</span>}
      {children}
    </button>
  );
}

// ── BADGE ────────────────────────────────────────────────────────────────────
export function Badge({ children, style, color, bg, className }) {
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "3px 8px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 700,
        color: color || DS.text,
        background: bg || (color ? color + "15" : DS.surfaceAlt),
        whiteSpace: "nowrap",
        ...style
      }}
    >
      {children}
    </span>
  );
}

// ── TOGGLE ───────────────────────────────────────────────────────────────────
export function Toggle({ checked, value, onChange }) {
  const isChecked = checked !== undefined ? checked : value;
  return (
    <button
      onClick={() => onChange && onChange(!isChecked)}
      style={{
        width: 44,
        height: 24,
        borderRadius: 12,
        background: isChecked ? DS.primary : DS.border,
        border: "none",
        cursor: "pointer",
        position: "relative",
        padding: 0,
        transition: "background-color 0.2s ease",
      }}
    >
      <div
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "#ffffff",
          position: "absolute",
          top: 3,
          left: isChecked ? 23 : 3,
          boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
          transition: "left 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)",
        }}
      />
    </button>
  );
}

// ── STAT CARD ────────────────────────────────────────────────────────────────
export function StatCard({ icon, label, value, unit, sub, bg, style }) {
  return (
    <Card style={{ background: bg, border: "none", padding: "14px 16px", ...style }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
      </div>
      <div style={{ marginTop: 8 }}>
        <p style={{ margin: 0, fontSize: 10, color: DS.textMuted, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</p>
        <div style={{ display: "flex", alignItems: "baseline", gap: 2, marginTop: 2 }}>
          <span style={{ fontSize: 18, fontWeight: 800, color: DS.text }}>{value}</span>
          {unit && <span style={{ fontSize: 11, color: DS.textMuted, fontWeight: 600 }}>{unit}</span>}
        </div>
        {sub && <p style={{ margin: "4px 0 0", fontSize: 10, color: DS.primary, fontWeight: 600 }}>{sub}</p>}
      </div>
    </Card>
  );
}

// ── AVATAR ───────────────────────────────────────────────────────────────────
export function Avatar({ initials, name, size = 34 }) {
  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: DS.primary + "22",
      color: DS.primary,
      border: `1.5px solid ${DS.primary}44`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 700,
      fontSize: size > 40 ? 14 : 12,
      flexShrink: 0
    }}>
      {initials || (name ? name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U")}
    </div>
  );
}

// ── INPUT ────────────────────────────────────────────────────────────────────
export function Input({ placeholder, value, onChange, type = "text", style, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: "100%",
        padding: "10px 14px",
        borderRadius: 12,
        background: DS.surface,
        border: `1.5px solid ${focused ? DS.accent : DS.border}`,
        fontSize: 14,
        fontFamily: "inherit",
        color: DS.text,
        outline: "none",
        boxShadow: focused ? `0 0 0 3px ${DS.accent}15` : "none",
        transition: "all 0.15s ease",
        boxSizing: "border-box",
        ...style
      }}
      {...props}
    />
  );
}

// ── MODAL ────────────────────────────────────────────────────────────────────
export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(15, 23, 42, 0.3)", backdropFilter: "blur(4px)" }} onClick={onClose} />
      <Card style={{ position: "relative", zIndex: 1001, width: "100%", maxWidth: 480, padding: 24, boxShadow: "0 20px 48px rgba(0,0,0,0.15)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: DS.text }}>{title}</h3>
          <button onClick={onClose} style={{ background: DS.surfaceAlt, border: "none", width: 28, height: 28, borderRadius: 14, cursor: "pointer", display: "flex", alignItems: "center", justify: "center", color: DS.textMuted }}>✕</button>
        </div>
        {children}
      </Card>
    </div>
  );
}

// ── SECTION HEADER ───────────────────────────────────────────────────────────
export function SectionHeader({ icon, title, action }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {icon && <span style={{ fontSize: 18 }}>{icon}</span>}
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: DS.text }}>{title}</h3>
      </div>
      {action}
    </div>
  );
}
