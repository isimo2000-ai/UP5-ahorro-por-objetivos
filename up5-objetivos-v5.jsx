import { useState, useMemo } from "react";

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Logo = ({ style = {} }) => (
  <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" style={{ height: 70, width: "auto", ...style }}>
    <defs>
      <linearGradient id="cg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#4facfe"/><stop offset="100%" stopColor="#0061ff"/></linearGradient>
      <linearGradient id="ug" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#7c3aed"/><stop offset="100%" stopColor="#2563eb"/></linearGradient>
      <linearGradient id="ag" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#2563eb"/><stop offset="100%" stopColor="#38bdf8"/></linearGradient>
    </defs>
    <rect x="20" y="40" width="120" height="80" rx="10" fill="url(#cg)" transform="rotate(-5 80 80)"/>
    <rect x="20" y="60" width="120" height="15" fill="#0f172a" opacity="0.8" transform="rotate(-5 80 80)"/>
    <rect x="35" y="95" width="20" height="10" rx="2" fill="white" opacity="0.9" transform="rotate(-5 80 80)"/>
    <text x="145" y="115" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="72" fill="#1e293b" letterSpacing="-4">up</text>
    <text x="215" y="105" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="100" fill="url(#ug)" letterSpacing="-4">5</text>
    <path d="M190 120 Q240 140 300 80 L310 95 L315 65 L285 75 L295 85 Q245 130 190 115 Z" fill="url(#ag)"/>
    <ellipse cx="320" cy="115" rx="20" ry="8" fill="#38bdf8"/>
    <path d="M300 115 v10 q0 8 20 8 t20 -8 v-10" fill="#2563eb"/>
    <ellipse cx="320" cy="130" rx="20" ry="8" fill="#38bdf8"/>
    <path d="M300 130 v10 q0 8 20 8 t20 -8 v-10" fill="#2563eb"/>
    <ellipse cx="320" cy="145" rx="20" ry="8" fill="#38bdf8"/>
    <text x="200" y="165" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="bold" fontSize="20" fill="#2563eb" letterSpacing="1">AHORRA CON PROPÓSITO</text>
  </svg>
);

const SVGIcon = ({ path, size = 20, color = "currentColor", fill = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? color : "none"}
    stroke={fill ? "none" : color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={path} />
  </svg>
);
const PolyIcon = ({ points, size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points={points} />
  </svg>
);

const icons = {
  shield:    "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10",
  shieldChk: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10",
  lock:      "M3 11h18v11H3z M7 11V7a5 5 0 0 1 10 0v4",
  zap:       "M13 2 3 14 12 14 11 22 21 10 12 10 13 2",
  settings:  "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
  rocket:    "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z M9 12H4s.55-3.03 2-5c1.62-2.2 5-3 5-3 M12 15v5s3.03-.55 5-2c2.2-1.62 3-5 3-5",
  arrow:     "M5 12h14 M12 5l7 7-7 7",
  check:     "M20 6 9 17 4 12",
  card:      "M1 4h22v16H1z M1 10h22",
  percent:   "M19 5 5 19 M6.5 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z M17.5 15a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  gift:      "M20 12v10H4V12 M2 7h20v5H2z M12 22V7 M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z",
  bank:      "M2 9h20 M2 9l10-5 10 5 M4 9v10 M8 9v10 M12 9v10 M16 9v10 M20 9v10 M2 19h20",
  trendUp:   "M22 7 13.5 15.5 8.5 10.5 2 17",
  piggy:     "M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8.5 3.3 1.3 4.5l-1.1 1.7c-.7 1 0 2.3 1.2 2.3H6a1 1 0 001 1h3a1 1 0 001-1v-1h2v1a1 1 0 001 1h3a1 1 0 001-1h.5a1 1 0 001-1v-2.3c.7-1 1.1-2.2 1.2-3.5C22 9.5 23 7 19 5z",
  help:      "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3 M12 17h.01",
  globe:     "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20z M2 12h20",
  star:      "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const GOALS = [
  { id:"viaje",    emoji:"✈️", label:"Viaje",    desc:"Maldivas, Japón, Nueva York...",   amount:3500  },
  { id:"casa",     emoji:"🏠", label:"Casa",     desc:"Entrada del piso, reforma...",      amount:25000 },
  { id:"coche",    emoji:"🚗", label:"Coche",    desc:"Nuevo o de segunda mano",           amount:12000 },
  { id:"estudios", emoji:"🎓", label:"Estudios", desc:"Máster, idiomas, oposiciones...",   amount:6000  },
  { id:"bebe",     emoji:"👶", label:"Bebé",     desc:"Fondo para el futuro",              amount:10000 },
  { id:"sueno",    emoji:"⭐", label:"Mi sueño", desc:"Tú decides qué importa",            amount:5000  },
];

const SOURCES = [
  { id:"redondeo", icon:"card",    label:"Redondeo con tarjeta",  tag:"MÁS POPULAR",  tagBg:"#2563eb", desc:"Cada compra con tarjeta se redondea al euro siguiente. Sin esfuerzo, sin notarlo.", est:"~40-80€/mes",     border:"#93c5fd", bg:"#eff6ff", text:"#1d4ed8" },
  { id:"nomina",   icon:"percent", label:"% de tu nómina",        tag:"AUTOMÁTICO",   tagBg:"#059669", desc:"Elige qué % de tu salario va directo a tu objetivo el día que cobras.",           est:"~50-200€/mes",    border:"#6ee7b7", bg:"#f0fdf4", text:"#047857" },
  { id:"bonus",    icon:"gift",    label:"Bonus y devoluciones",  tag:"EXTRAS",       tagBg:"#7c3aed", desc:"Pagas extra, devolución de Hacienda, regalos... van directo a tu objetivo.",      est:"Variable",        border:"#c4b5fd", bg:"#f5f3ff", text:"#6d28d9" },
  { id:"fijo",     icon:"piggy",   label:"Aportación fija",       tag:"TÚ DECIDES",   tagBg:"#d97706", desc:"Fija tú el importe: 20€, 50€, 200€... lo que encaje en tu presupuesto.",         est:"Lo que quieras",  border:"#fcd34d", bg:"#fffbeb", text:"#b45309" },
];

const FAQS = [
  { q:"¿Qué es una cuenta de ahorro que genera intereses y por qué es segura?", a:"Es una cuenta bancaria que te paga por el dinero que tienes guardado. A diferencia de los fondos de inversión, el capital está garantizado hasta 100.000€ por el Fondo de Garantía de Depósitos. Tu dinero no está en mercados: genera una rentabilidad fija y puedes retirarlo cuando quieras, sin plazos ni penalizaciones." },
  { q:"¿Puedo tener varios objetivos al mismo tiempo?", a:"Sí. Puedes crear tantos objetivos como quieras —el viaje de verano, la entrada del piso y el fondo de emergencias— cada uno con su propio bote y sus propias fuentes de ahorro activas. Cada euro sabe exactamente a dónde va." },
  { q:"¿Qué pasa si un mes no puedo aportar?", a:"Nada. El ahorro por objetivos de up5 es 100% flexible. Puedes pausar cualquier fuente de ahorro desde la app en cualquier momento, sin penalizaciones ni compromisos mínimos." },
  { q:"¿Cómo funciona el salto a la inversión?", a:"Una vez que tengas un colchón estable, up5 te propone trasladar parte a fondos de fondos diversificados gestionados por gestoras como Vanguard o BlackRock. Es completamente opcional y siempre mantendrás total liquidez en tu parte de ahorro." },
  { q:"¿Cuánto cuesta el servicio?", a:"El ahorro por objetivos es completamente gratuito: sin cuota de alta, sin mantenimiento, sin comisiones ocultas. Solo si decides dar el salto a los fondos de inversión hay una comisión transparente que verás antes de aceptar." },
];

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────
const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: `2px solid ${open ? "#bfdbfe" : "#f1f5f9"}`, borderRadius: 24, overflow: "hidden", marginBottom: 12, background: open ? "#f0f7ff" : "white", transition: "all 0.3s" }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", padding: "24px 28px", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, background: "none", border: "none", cursor: "pointer" }}>
        <span style={{ fontWeight: 800, fontSize: 16, color: open ? "#1d4ed8" : "#0f172a", flex: 1 }}>{q}</span>
        <div style={{ width: 36, height: 36, borderRadius: 12, background: open ? "#2563eb" : "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transform: open ? "rotate(180deg)" : "none", transition: "all 0.3s" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={open ? "white" : "#64748b"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 9l-7 7-7-7"/></svg>
        </div>
      </button>
      {open && <div style={{ padding: "0 28px 24px", color: "#475569", lineHeight: 1.7, fontSize: 15, fontWeight: 500 }}>{a}</div>}
    </div>
  );
};

const SavingsCalculator = () => {
  const [goal, setGoal] = useState(3500);
  const [months, setMonths] = useState(18);
  const [active, setActive] = useState({ redondeo:true, nomina:false, bonus:false, fijo:false });
  const [nominaSalary, setNominaSalary] = useState(1800);
  const [nominaPct, setNominaPct] = useState(5);
  const [fixedAmt, setFixedAmt] = useState(50);

  const monthly = useMemo(() => {
    let t = 0;
    if (active.redondeo) t += 60;
    if (active.nomina) t += (nominaSalary * nominaPct) / 100;
    if (active.bonus) t += 50;
    if (active.fijo) t += fixedAmt;
    return t;
  }, [active, nominaSalary, nominaPct, fixedAmt]);

  const accumulated = Math.min(monthly * months, goal);
  const progress = goal > 0 ? Math.min(accumulated / goal, 1) : 0;
  const monthsNeeded = monthly > 0 ? Math.ceil(goal / monthly) : null;
  const interest = ((goal * 0.025 * months) / 12).toFixed(0);

  return (
    <div style={{ background: "white", borderRadius: 40, padding: "40px 36px", boxShadow: "0 20px 60px rgba(0,0,0,0.08)", border: "1px solid #f1f5f9" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
        {/* LEFT */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 10 }}>🎯 Importe de tu objetivo</div>
            <div style={{ position: "relative" }}>
              <input type="number" value={goal} onChange={e => setGoal(Number(e.target.value))}
                style={{ width: "100%", background: "#f8fafc", border: "2px solid transparent", borderRadius: 16, padding: "16px 56px 16px 20px", fontSize: 36, fontWeight: 900, color: "#0f172a", outline: "none", boxSizing: "border-box" }}
                onFocus={e => e.target.style.borderColor = "#2563eb"} onBlur={e => e.target.style.borderColor = "transparent"} />
              <span style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", fontSize: 28, fontWeight: 900, color: "#cbd5e1" }}>€</span>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 10 }}>⏱ Plazo objetivo: <span style={{ color: "#2563eb" }}>{months} meses</span></div>
            <input type="range" min={3} max={60} value={months} onChange={e => setMonths(Number(e.target.value))}
              style={{ width: "100%", accentColor: "#2563eb" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", fontWeight: 700, marginTop: 4 }}>
              <span>3 meses</span><span>5 años</span>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12 }}>💡 Activa tus fuentes de ahorro</div>
            {SOURCES.map(s => (
              <div key={s.id}>
                <button onClick={() => setActive(p => ({ ...p, [s.id]: !p[s.id] }))}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 16, border: `2px solid ${active[s.id] ? s.border : "#f1f5f9"}`, background: active[s.id] ? s.bg : "white", cursor: "pointer", textAlign: "left", marginBottom: 8, transition: "all 0.2s" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: active[s.id] ? s.bg : "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <SVGIcon path={icons[s.icon]} size={16} color={active[s.id] ? s.text : "#94a3b8"} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 13, color: active[s.id] ? "#0f172a" : "#64748b" }}>{s.label}</div>
                    <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>{s.est}</div>
                  </div>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${active[s.id] ? "#2563eb" : "#cbd5e1"}`, background: active[s.id] ? "#2563eb" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {active[s.id] && <SVGIcon path={icons.check} size={10} color="white" />}
                  </div>
                </button>
                {s.id === "nomina" && active.nomina && (
                  <div style={{ marginLeft: 16, marginBottom: 8, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    {[["Salario neto","€",nominaSalary,setNominaSalary],["Porcentaje","%",nominaPct,setNominaPct]].map(([lbl,unit,val,fn])=>(
                      <div key={lbl}>
                        <div style={{ fontSize: 9, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", marginBottom: 4 }}>{lbl}</div>
                        <div style={{ display: "flex", border: "1px solid #e2e8f0", borderRadius: 10, overflow: "hidden" }}>
                          <input type="number" value={val} onChange={e=>fn(Number(e.target.value))} style={{ flex: 1, padding: "6px 8px", fontSize: 13, fontWeight: 700, border: "none", outline: "none", width: 0 }}/>
                          <span style={{ padding: "6px 8px", fontSize: 12, color: "#94a3b8", background: "#f8fafc", fontWeight: 700 }}>{unit}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {s.id === "fijo" && active.fijo && (
                  <div style={{ marginLeft: 16, marginBottom: 8, maxWidth: 200 }}>
                    <div style={{ fontSize: 9, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", marginBottom: 4 }}>Importe mensual</div>
                    <div style={{ display: "flex", border: "1px solid #e2e8f0", borderRadius: 10, overflow: "hidden" }}>
                      <input type="number" value={fixedAmt} onChange={e=>setFixedAmt(Number(e.target.value))} style={{ flex: 1, padding: "6px 8px", fontSize: 13, fontWeight: 700, border: "none", outline: "none" }}/>
                      <span style={{ padding: "6px 10px", fontSize: 12, color: "#94a3b8", background: "#f8fafc", fontWeight: 700 }}>€/mes</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "linear-gradient(135deg,#1a1c2e,#2a2d4b)", borderRadius: 28, padding: "28px 28px 24px", color: "white" }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 6 }}>Ahorro mensual estimado</div>
            <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1 }}>{monthly.toFixed(0)}<span style={{ fontSize: 28, color: "#64748b" }}>€</span></div>
            <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>combinando tus fuentes activas</div>
          </div>

          <div style={{ background: "#f8fafc", borderRadius: 24, padding: "20px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase" }}>Progreso a los {months} meses</span>
              <span style={{ fontSize: 13, fontWeight: 900, color: "#2563eb" }}>{(progress*100).toFixed(0)}%</span>
            </div>
            <div style={{ height: 12, background: "#e2e8f0", borderRadius: 8, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progress*100}%`, borderRadius: 8, background: progress >= 1 ? "linear-gradient(90deg,#10b981,#059669)" : "linear-gradient(90deg,#2563eb,#7c3aed)", transition: "width 0.6s" }}/>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", fontWeight: 700, marginTop: 6 }}>
              <span>{accumulated.toLocaleString("es-ES",{maximumFractionDigits:0})}€</span>
              <span>{goal.toLocaleString("es-ES")}€</span>
            </div>
          </div>

          {monthly > 0 ? (
            progress >= 1 ? (
              <div style={{ background: "#f0fdf4", border: "2px solid #6ee7b7", borderRadius: 24, padding: "20px 24px", textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 6 }}>🎉</div>
                <div style={{ fontWeight: 900, fontSize: 18, color: "#047857" }}>¡Objetivo alcanzado antes de plazo!</div>
                <div style={{ fontSize: 13, color: "#059669", fontWeight: 700, marginTop: 4 }}>Lo conseguirías en solo {monthsNeeded} meses</div>
              </div>
            ) : (
              <div style={{ background: "#eff6ff", border: "2px solid #bfdbfe", borderRadius: 24, padding: "20px 24px" }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: "#60a5fa", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 4 }}>A este ritmo lo consigues en</div>
                <div style={{ fontSize: 32, fontWeight: 900, color: "#1d4ed8" }}>{monthsNeeded} meses</div>
                {monthsNeeded > months && <div style={{ fontSize: 12, color: "#3b82f6", fontWeight: 700, marginTop: 6 }}>Activa más fuentes para llegar antes 🚀</div>}
              </div>
            )
          ) : (
            <div style={{ background: "#f8fafc", border: "2px dashed #e2e8f0", borderRadius: 24, padding: "24px", textAlign: "center", color: "#94a3b8", fontWeight: 600 }}>
              Activa al menos una fuente para ver tu proyección
            </div>
          )}

          <div style={{ background: "linear-gradient(135deg,#fffbeb,#fff7ed)", border: "1px solid #fcd34d", borderRadius: 20, padding: "16px 20px", display: "flex", gap: 12, alignItems: "flex-start" }}>
            <SVGIcon path={icons.zap} size={18} color="#f59e0b" />
            <div>
              <div style={{ fontSize: 10, fontWeight: 800, color: "#b45309", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Con cuenta de ahorro al 2,5% de interés anual</div>
              <div style={{ fontSize: 13, color: "#78350f", fontWeight: 600 }}>Tu ahorro generaría <strong>+{interest}€</strong> en intereses mientras espera</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PerformanceChart = ({ data, hoverIndex, setHoverIndex }) => {
  const W=1000,H=400,P=60,MAX=8000,MIN=0;
  const gx = i => P+(i/(data.length-1))*(W-2*P);
  const gy = v => H-P-((v-MIN)/(MAX-MIN))*(H-2*P);
  const gp = k => data.map((d,i)=>`${i===0?"M":"L"} ${gx(i)} ${gy(d[k])}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width:"100%", height:"100%", overflow:"visible" }}
      onMouseMove={e=>{ const r=e.currentTarget.getBoundingClientRect(); const x=((e.clientX-r.left)/r.width)*W; const idx=Math.round(((x-P)/(W-2*P))*(data.length-1)); if(idx>=0&&idx<data.length) setHoverIndex(idx); }}
      onMouseLeave={()=>setHoverIndex(null)}>
      {[0,2000,4000,6000,8000].map(v=>(
        <g key={v}>
          <line x1={P} y1={gy(v)} x2={W-P} y2={gy(v)} stroke="white" strokeWidth="1" strokeDasharray="4,4" opacity="0.1"/>
          <text x={P-10} y={gy(v)+5} textAnchor="end" fill="#64748b" fontSize="14" fontWeight="700">{v}€</text>
        </g>
      ))}
      {data.map((d,i)=><text key={i} x={gx(i)} y={H-P+28} textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="900">{d.year}</text>)}
      {hoverIndex!==null && <line x1={gx(hoverIndex)} y1={P} x2={gx(hoverIndex)} y2={H-P} stroke="white" strokeWidth="2" strokeDasharray="4,4" opacity="0.2"/>}
      <path d={gp("corriente")} fill="none" stroke="#64748b" strokeWidth="3" strokeDasharray="6,6" opacity="0.5"/>
      <path d={gp("conservador")} fill="none" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d={gp("moderado")} fill="none" stroke="#10b981" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d={gp("decidido")} fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      {data.map((d,i)=>(
        <g key={i}>
          {[["corriente","#64748b"],["conservador","#2563eb"],["moderado","#10b981"],["decidido","#f59e0b"]].map(([k,c])=>(
            <circle key={k} cx={gx(i)} cy={gy(d[k])} r={hoverIndex===i?6:4} fill={c} opacity={k==="corriente"?(hoverIndex===i?1:0.5):1}/>
          ))}
        </g>
      ))}
    </svg>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("home");
  const [activeGoal, setActiveGoal] = useState("viaje");
  const [hoverIndex, setHoverIndex] = useState(null);

  const chartData = useMemo(()=>[
    {year:"2020",corriente:5000,conservador:5000,moderado:5000,decidido:5000},
    {year:"2021",corriente:5000,conservador:5350,moderado:5500,decidido:5900},
    {year:"2022",corriente:5000,conservador:5200,moderado:5100,decidido:4950},
    {year:"2023",corriente:5000,conservador:5550,moderado:5900,decidido:6300},
    {year:"2024",corriente:5000,conservador:5750,moderado:6250,decidido:6950},
    {year:"2025",corriente:5000,conservador:5797,moderado:6382,decidido:7011},
  ],[]);

  const navigateTo = v => { setView(v); window.scrollTo({top:0,behavior:"smooth"}); };
  const scrollTo = id => {
    if (view !== "home") { setView("home"); setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"}),100); }
    else document.getElementById(id)?.scrollIntoView({behavior:"smooth"});
  };

  const selectedGoal = GOALS.find(g=>g.id===activeGoal);
  const currentHover = hoverIndex!==null ? chartData[hoverIndex] : chartData[chartData.length-1];

  const S = {
    // shared style helpers
    sectionTitle: { fontSize: 13, fontWeight: 800, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.2em", display: "block", marginBottom: 16 },
    h2: { fontSize: "clamp(28px,4vw,52px)", fontWeight: 900, color: "#0f172a", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 16 },
    lead: { fontSize: 18, color: "#64748b", lineHeight: 1.7, fontWeight: 500, maxWidth: 640 },
  };

  return (
    <div style={{ minHeight:"100vh", background:"white", fontFamily:"'Inter',system-ui,sans-serif" }}>
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-14px) rotate(1deg)} }
        .float { animation: float 6s ease-in-out infinite; }
        .src-card { transition: transform 0.25s, box-shadow 0.25s; }
        .src-card:hover { transform: translateY(-6px); box-shadow: 0 24px 48px -8px rgba(0,0,0,0.13) !important; }
        .btn-primary { transition: background 0.2s, transform 0.2s, box-shadow 0.2s; }
        .btn-primary:hover { background: #1d4ed8 !important; transform: translateY(-2px); }
        .btn-dark:hover { background: #1e293b !important; }
        .goal-pill { transition: all 0.2s; }
        .goal-pill:hover { transform: scale(1.05); }
        input[type=range] { height: 6px; border-radius: 4px; }
        * { box-sizing: border-box; }
      `}</style>

      {/* ══ NAV ══════════════════════════════════════════════════════════════ */}
      <nav style={{ position:"fixed", width:"100%", zIndex:50, background:"rgba(255,255,255,0.92)", backdropFilter:"blur(16px)", borderBottom:"1px solid #f1f5f9" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 32px", display:"flex", justifyContent:"space-between", alignItems:"center", height:80 }}>
          <div onClick={()=>navigateTo("home")} style={{ cursor:"pointer", display:"flex", alignItems:"center" }}>
            <Logo />
          </div>
          {/* Nav links - always visible, no breakpoints */}
          <div style={{ display:"flex", alignItems:"center", gap:28 }}>
            {[["como-funciona","Cómo funciona"],["fuentes","Fuentes"],["calculadora","Calculadora"],["inversion","Inversión"]].map(([id,label])=>(
              <button key={id} onClick={()=>scrollTo(id)}
                style={{ fontSize:13, fontWeight:600, color:"#64748b", background:"none", border:"none", cursor:"pointer", padding:0, whiteSpace:"nowrap" }}
                onMouseEnter={e=>e.target.style.color="#2563eb"} onMouseLeave={e=>e.target.style.color="#64748b"}>
                {label}
              </button>
            ))}
            <button onClick={()=>navigateTo("early-access")} className="btn-dark"
              style={{ background:"#0f172a", color:"white", padding:"10px 22px", borderRadius:14, fontWeight:900, fontSize:13, border:"none", cursor:"pointer", whiteSpace:"nowrap" }}>
              Crear mi objetivo
            </button>
          </div>
        </div>
      </nav>

      <main>
        {view === "home" && (
          <>
            {/* ══ HERO ═════════════════════════════════════════════════════ */}
            <section style={{ paddingTop:120, paddingBottom:80, background:"radial-gradient(ellipse 80% 50% at 50% -10%,rgba(37,99,235,0.08) 0%,transparent 70%)", position:"relative", overflow:"hidden" }}>
              {/* dot pattern */}
              <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(#2563eb 0.5px,transparent 0.5px)", backgroundSize:"28px 28px", opacity:0.4, pointerEvents:"none" }}/>
              <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 32px", position:"relative", display:"grid", gridTemplateColumns:"1fr 380px", gap:60, alignItems:"center" }}>
                <div>
                  {/* Badge */}
                  <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"6px 18px", borderRadius:999, background:"#eff6ff", border:"1px solid #dbeafe", color:"#3b82f6", fontSize:13, fontWeight:700, marginBottom:28 }}>
                    <span style={{ width:8, height:8, borderRadius:"50%", background:"#3b82f6", display:"inline-block" }}/>
                    El ahorro que sí llega a donde tú quieres
                  </div>

                  <h1 style={{ fontSize:"clamp(40px,5vw,72px)", fontWeight:900, color:"#1a1f36", letterSpacing:"-0.03em", lineHeight:1.05, marginBottom:24 }}>
                    Pon nombre a tu<br/>próximo{" "}
                    <span style={{ background:"linear-gradient(135deg,#2563eb 0%,#7c3aed 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                      objetivo.
                    </span>
                  </h1>

                  <p style={{ ...S.lead, marginBottom:28 }}>
                    UP5 te ayuda a alcanzar tu meta ahorrando a través de tus compras, tu nómina o tus ingresos extras. Todo en tu cuenta de ahorro personal, generando intereses. Segura y disponible siempre.
                  </p>

                  {/* Goal pills */}
                  <div style={{ display:"flex", flexWrap:"wrap", gap:10, marginBottom:28 }}>
                    {GOALS.map(g=>(
                      <button key={g.id} onClick={()=>setActiveGoal(g.id)} className="goal-pill"
                        style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 18px", borderRadius:16, fontSize:13, fontWeight:700, cursor:"pointer", border:`2px solid ${activeGoal===g.id?"#2563eb":"#e2e8f0"}`, background:activeGoal===g.id?"#2563eb":"white", color:activeGoal===g.id?"white":"#475569", boxShadow:activeGoal===g.id?"0 8px 24px rgba(37,99,235,0.25)":"none" }}>
                        {g.emoji} {g.label}
                      </button>
                    ))}
                  </div>

                  <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
                    <button onClick={()=>navigateTo("early-access")} className="btn-primary"
                      style={{ background:"#2563eb", color:"white", padding:"16px 32px", borderRadius:18, fontSize:17, fontWeight:700, border:"none", cursor:"pointer", boxShadow:"0 12px 32px rgba(37,99,235,0.3)" }}>
                      Crear mi objetivo (gratis)
                    </button>
                    <button onClick={()=>scrollTo("como-funciona")}
                      style={{ background:"white", color:"#334155", border:"2px solid #e2e8f0", padding:"16px 32px", borderRadius:18, fontSize:17, fontWeight:700, cursor:"pointer" }}
                      onMouseEnter={e=>e.currentTarget.style.background="#f8fafc"} onMouseLeave={e=>e.currentTarget.style.background="white"}>
                      Ver cómo funciona
                    </button>
                  </div>
                </div>

                {/* Floating card mockup */}
                <div style={{ display:"flex", justifyContent:"center" }}>
                  <div className="float" style={{ background:"linear-gradient(135deg,#1a1c2e,#252844)", borderRadius:40, padding:28, width:"100%", maxWidth:320, boxShadow:"0 40px 80px rgba(0,0,0,0.3)", border:"1px solid rgba(255,255,255,0.1)" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
                      <div>
                        <div style={{ fontSize:10, fontWeight:800, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.15em", marginBottom:4 }}>Mi objetivo</div>
                        <div style={{ fontSize:22, fontWeight:900, color:"white" }}>{selectedGoal?.label}</div>
                        <div style={{ fontSize:12, color:"#64748b", marginTop:2 }}>{selectedGoal?.desc}</div>
                      </div>
                      <span style={{ fontSize:36 }}>{selectedGoal?.emoji}</span>
                    </div>
                    <div style={{ marginBottom:20 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"#64748b", fontWeight:600, marginBottom:6 }}>
                        <span>Acumulado</span>
                        <span style={{ color:"white" }}>{Math.round((selectedGoal?.amount||0)*0.43).toLocaleString("es-ES")}€ / {(selectedGoal?.amount||0).toLocaleString("es-ES")}€</span>
                      </div>
                      <div style={{ height:10, background:"rgba(255,255,255,0.1)", borderRadius:6, overflow:"hidden" }}>
                        <div style={{ height:"100%", width:"43%", borderRadius:6, background:"linear-gradient(90deg,#3b82f6,#7c3aed)" }}/>
                      </div>
                      <div style={{ textAlign:"right", fontSize:11, color:"#60a5fa", fontWeight:900, marginTop:4 }}>43% completado</div>
                    </div>
                    {[["Redondeo tarjeta","#60a5fa","+62€"],["5% de nómina","#34d399","+90€"],["Aportación fija","#fb923c","+50€"]].map(([lbl,c,v])=>(
                      <div key={lbl} style={{ display:"flex", justifyContent:"space-between", background:"rgba(255,255,255,0.05)", borderRadius:14, padding:"10px 14px", marginBottom:6 }}>
                        <span style={{ fontSize:12, color:"#cbd5e1", fontWeight:600 }}>{lbl}</span>
                        <span style={{ fontSize:12, color:c, fontWeight:900 }}>{v}/mes</span>
                      </div>
                    ))}
                    <div style={{ display:"flex", justifyContent:"space-between", background:"rgba(255,255,255,0.12)", borderRadius:14, padding:"10px 14px", marginTop:4 }}>
                      <span style={{ fontSize:12, color:"white", fontWeight:800 }}>Total mensual</span>
                      <span style={{ fontSize:12, color:"white", fontWeight:900 }}>202€</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ══ STATS STRIP ══════════════════════════════════════════════ */}
            <div style={{ background:"#f8fafc", borderTop:"1px solid #f1f5f9", borderBottom:"1px solid #f1f5f9", padding:"28px 32px" }}>
              <div style={{ maxWidth:1280, margin:"0 auto", display:"flex", flexWrap:"wrap", justifyContent:"center", gap:48 }}>
                {[["1.840€","Media ahorrada por usuario"],["11 meses","Tiempo para el primer objetivo"],["100%","Disponibilidad del dinero"],["0€","Comisiones de ahorro"]].map(([v,l])=>(
                  <div key={l} style={{ textAlign:"center" }}>
                    <div style={{ fontSize:28, fontWeight:900, color:"#1a1f36" }}>{v}</div>
                    <div style={{ fontSize:11, fontWeight:700, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.12em", marginTop:4 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ══ GOAL SELECTOR ════════════════════════════════════════════ */}
            <section id="objetivos" style={{ padding:"80px 32px", background:"white" }}>
              <div style={{ maxWidth:1280, margin:"0 auto" }}>
                <div style={{ textAlign:"center", marginBottom:56 }}>
                  <span style={S.sectionTitle}>ELIGE TU META</span>
                  <h2 style={{ ...S.h2, margin:"0 auto 16px" }}>¿Para qué quieres ahorrar?</h2>
                  <p style={{ ...S.lead, margin:"0 auto" }}>Dale nombre a tu dinero. Un objetivo concreto es un objetivo que se cumple. Puedes tener varios a la vez.</p>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:16, marginBottom:32 }}>
                  {GOALS.map(g=>(
                    <button key={g.id} onClick={()=>setActiveGoal(g.id)} className="goal-pill"
                      style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:10, padding:"20px 12px", borderRadius:24, border:`2px solid ${activeGoal===g.id?"#3b82f6":"#f1f5f9"}`, background:activeGoal===g.id?"#eff6ff":"white", cursor:"pointer", boxShadow:activeGoal===g.id?"0 8px 24px rgba(37,99,235,0.15)":"none" }}>
                      <span style={{ fontSize:32 }}>{g.emoji}</span>
                      <span style={{ fontSize:12, fontWeight:800, color:activeGoal===g.id?"#1d4ed8":"#475569" }}>{g.label}</span>
                    </button>
                  ))}
                </div>
                {selectedGoal && (
                  <div style={{ background:"linear-gradient(135deg,#eff6ff,#f5f3ff)", border:"1px solid #dbeafe", borderRadius:28, padding:32, textAlign:"center", maxWidth:560, margin:"0 auto" }}>
                    <div style={{ fontSize:48, marginBottom:12 }}>{selectedGoal.emoji}</div>
                    <div style={{ fontSize:22, fontWeight:900, color:"#0f172a", marginBottom:6 }}>{selectedGoal.label}</div>
                    <div style={{ fontSize:14, color:"#64748b", marginBottom:20 }}>{selectedGoal.desc}</div>
                    <div style={{ display:"flex", justifyContent:"center", gap:32 }}>
                      <div>
                        <div style={{ fontSize:28, fontWeight:900, color:"#1d4ed8" }}>{selectedGoal.amount.toLocaleString("es-ES")}€</div>
                        <div style={{ fontSize:10, fontWeight:800, color:"#94a3b8", textTransform:"uppercase" }}>Importe típico</div>
                      </div>
                      <div style={{ width:1, background:"#dbeafe" }}/>
                      <div>
                        <div style={{ fontSize:28, fontWeight:900, color:"#6d28d9" }}>~{Math.ceil(selectedGoal.amount/130)} meses</div>
                        <div style={{ fontSize:10, fontWeight:800, color:"#94a3b8", textTransform:"uppercase" }}>Ahorrando 130€/mes</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* ══ SOURCES ══════════════════════════════════════════════════ */}
            <section id="fuentes" style={{ padding:"80px 32px", background:"#f8fafc" }}>
              <div style={{ maxWidth:1280, margin:"0 auto" }}>
                <div style={{ textAlign:"center", marginBottom:56 }}>
                  <span style={S.sectionTitle}>TÚ ELIGES DE DÓNDE</span>
                  <h2 style={{ ...S.h2, margin:"0 auto 16px" }}>Cuatro formas de alimentar tu objetivo</h2>
                  <p style={{ ...S.lead, margin:"0 auto" }}>Combina las que encajen con tu vida. Actívalas o desactívalas cuando quieras. Sin compromiso mínimo.</p>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
                  {SOURCES.map(s=>(
                    <div key={s.id} className="src-card" style={{ background:"white", borderRadius:36, padding:28, border:`2px solid ${s.border}`, boxShadow:"0 4px 20px rgba(0,0,0,0.05)" }}>
                      <div style={{ display:"inline-flex", alignItems:"center", padding:"4px 12px", borderRadius:999, background:s.tagBg, color:"white", fontSize:10, fontWeight:800, marginBottom:20, letterSpacing:"0.08em" }}>{s.tag}</div>
                      <div style={{ width:52, height:52, background:s.bg, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16 }}>
                        <SVGIcon path={icons[s.icon]} size={24} color={s.text} />
                      </div>
                      <div style={{ fontSize:17, fontWeight:900, color:"#0f172a", marginBottom:10 }}>{s.label}</div>
                      <p style={{ fontSize:13, color:"#64748b", lineHeight:1.6, marginBottom:20 }}>{s.desc}</p>
                      <div style={{ background:s.bg, borderRadius:14, padding:"10px 16px" }}>
                        <div style={{ fontSize:10, fontWeight:800, color:"#94a3b8", textTransform:"uppercase", marginBottom:3 }}>Aportación estimada</div>
                        <div style={{ fontSize:17, fontWeight:900, color:s.text }}>{s.est}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ background:"white", borderRadius:24, padding:"24px 32px", border:"1px solid #f1f5f9", maxWidth:700, margin:"32px auto 0", textAlign:"center" }}>
                  <p style={{ fontSize:16, color:"#475569" }}><strong style={{ color:"#0f172a" }}>Combina al menos 2 fuentes.</strong> Cuando el ahorro es automático y multifuente, deja de depender de tu fuerza de voluntad.</p>
                </div>
              </div>
            </section>

            {/* ══ HOW IT WORKS ═════════════════════════════════════════════ */}
            <section id="como-funciona" style={{ padding:"80px 32px", background:"white" }}>
              <div style={{ maxWidth:1280, margin:"0 auto" }}>
                <div style={{ textAlign:"center", marginBottom:64 }}>
                  <span style={S.sectionTitle}>PROCESO PASO A PASO</span>
                  <h2 style={{ ...S.h2, margin:"0 auto 16px" }}>Empieza en 3 pasos</h2>
                  <p style={{ ...S.lead, margin:"0 auto" }}>En 5 minutos tienes tu primer objetivo configurado y el dinero moviéndose solo.</p>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:48, marginBottom:48 }}>
                  {[
                    { n:1, emoji:"⭐", title:"Fija tu objetivo", desc:"Dale nombre, importe y fecha. Maldivas, la entrada del piso, tu fondo de emergencia... lo que sea real para ti." },
                    { n:2, emoji:"💳", title:"Activa tus fuentes", desc:"Elige de dónde viene el ahorro: redondeo de compras, % de nómina, bonus o un importe fijo. Combina las que quieras." },
                    { n:3, emoji:"🏦", title:"El dinero trabaja solo", desc:"Todo va a tu cuenta de ahorro que genera intereses, a tu nombre. Con disponibilidad total. Tú solo miras cómo avanza la barra." },
                  ].map(s=>(
                    <div key={s.n} style={{ display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center" }}>
                      <div style={{ position:"relative", marginBottom:32 }}>
                        <div style={{ width:100, height:100, background:"white", borderRadius:32, boxShadow:"0 12px 40px rgba(0,0,0,0.1)", border:"1px solid #f1f5f9", display:"flex", alignItems:"center", justifyContent:"center", fontSize:40 }}>
                          {s.emoji}
                        </div>
                        <div style={{ position:"absolute", top:-12, right:-12, width:40, height:40, background:"#2563eb", color:"white", borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:18, boxShadow:"0 4px 12px rgba(37,99,235,0.4)" }}>{s.n}</div>
                      </div>
                      <div style={{ fontSize:20, fontWeight:900, color:"#0f172a", marginBottom:12 }}>{s.title}</div>
                      <p style={{ fontSize:14, color:"#64748b", lineHeight:1.7 }}>{s.desc}</p>
                    </div>
                  ))}
                </div>
                <div style={{ display:"flex", justifyContent:"center" }}>
                  <button onClick={()=>navigateTo("early-access")} className="btn-primary"
                    style={{ background:"#2563eb", color:"white", padding:"18px 48px", borderRadius:20, fontSize:20, fontWeight:700, border:"none", cursor:"pointer", boxShadow:"0 12px 32px rgba(37,99,235,0.3)" }}>
                    Crear mi objetivo ahora
                  </button>
                </div>
              </div>
            </section>

            {/* ══ CALCULATOR ═══════════════════════════════════════════════ */}
            <section id="calculadora" style={{ padding:"80px 32px", background:"#f8fafc" }}>
              <div style={{ maxWidth:1280, margin:"0 auto" }}>
                <div style={{ textAlign:"center", marginBottom:48 }}>
                  <span style={S.sectionTitle}>PRUÉBALO TÚ MISMO</span>
                  <h2 style={{ ...S.h2, margin:"0 auto 16px" }}>Calcula cuándo llegas</h2>
                  <p style={{ ...S.lead, margin:"0 auto" }}>Pon el importe de tu objetivo, activa fuentes y ve en tiempo real cuándo lo consigues.</p>
                </div>
                <SavingsCalculator />
              </div>
            </section>

            {/* ══ SECURITY ═════════════════════════════════════════════════ */}
            <section id="seguridad" style={{ padding:"80px 32px", background:"#1a1c2e", color:"white" }}>
              <div style={{ maxWidth:1280, margin:"0 auto" }}>
                <div style={{ textAlign:"center", marginBottom:56 }}>
                  <h2 style={{ ...S.h2, color:"white", margin:"0 auto 16px" }}>Tu dinero, seguro y siempre disponible</h2>
                  <p style={{ ...S.lead, color:"#94a3b8", margin:"0 auto" }}>Cuenta de ahorro que genera intereses. Capital garantizado. Liquidez total.</p>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20, marginBottom:40 }}>
                  {[
                    { icon:"shieldChk", color:"#60a5fa", badge:"GARANTÍA",    title:"Capital garantizado",   desc:"Cuenta bancaria protegida por el Fondo de Garantía de Depósitos hasta 100.000€. Tu dinero no está en mercados." },
                    { icon:"lock",      color:"#34d399", badge:"LIQUIDEZ",    title:"100% disponible",       desc:"Sin plazos ni permanencias. Tu dinero está en tu cuenta en 24-48h cuando lo pidas. Sin penalizaciones." },
                    { icon:"percent",   color:"#a78bfa", badge:"RENTABILIDAD",title:"Tu ahorro genera intereses",     desc:"Tu ahorro genera intereses desde el primer euro. Un depósito seguro que trabaja para ti." },
                    { icon:"settings",  color:"#fb923c", badge:"FLEXIBLE",    title:"Tú mandas",             desc:"Pausa fuentes, cambia importes, transfiere entre objetivos o retira cuando quieras." },
                  ].map(c=>(
                    <div key={c.badge} style={{ background:"#2a2d4b", borderRadius:32, padding:32, border:"1px solid rgba(255,255,255,0.05)" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
                        <div style={{ background:"rgba(255,255,255,0.08)", borderRadius:12, padding:10 }}>
                          <SVGIcon path={icons[c.icon]} size={24} color={c.color} />
                        </div>
                        <span style={{ fontSize:10, fontWeight:800, color:"#64748b", background:"rgba(255,255,255,0.05)", padding:"4px 10px", borderRadius:999, letterSpacing:"0.1em" }}>{c.badge}</span>
                      </div>
                      <div style={{ fontSize:18, fontWeight:900, marginBottom:10 }}>{c.title}</div>
                      <p style={{ fontSize:13, color:"#94a3b8", lineHeight:1.6 }}>{c.desc}</p>
                    </div>
                  ))}
                </div>
                <div style={{ background:"#252844", borderRadius:32, padding:"36px 40px", border:"1px solid rgba(255,255,255,0.07)", maxWidth:720, margin:"0 auto" }}>
                  <div style={{ fontSize:20, fontWeight:900, textAlign:"center", marginBottom:24 }}>Seguridad bancaria de verdad</div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                    {["Cifrado bancario AES-256","Regulados bajo normativa europea (PSD2)","Custodia independiente de activos","Sin acceso de escritura a tus cuentas","Verificación en 2 pasos en cada movimiento","Auditorías de seguridad trimestrales"].map(item=>(
                      <div key={item} style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                        <SVGIcon path={icons.check} size={16} color="#34d399" />
                        <span style={{ fontSize:13, color:"#cbd5e1", fontWeight:500 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ══ INVESTMENT BRIDGE ════════════════════════════════════════ */}
            <section id="inversion" style={{ padding:"80px 32px", background:"#1a1c2e", color:"white", borderTop:"1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ maxWidth:1280, margin:"0 auto" }}>
                <div style={{ textAlign:"center", marginBottom:48 }}>
                  <h2 style={{ ...S.h2, color:"white", margin:"0 auto 16px" }}>Empieza seguro, crece a tu ritmo</h2>
                  <p style={{ ...S.lead, color:"#94a3b8", margin:"0 auto 48px" }}>Cuando te sientas preparado, UP5 te da la opción de dar el siguiente paso: invertir en fondos de las mejores gestoras del mundo. Siempre a tu ritmo.</p>
                </div>

                {/* 2-phase visual */}
                <div style={{ maxWidth:560, margin:"0 auto 56px", display:"flex", flexDirection:"column", gap:0 }}>
                  <div style={{ background:"linear-gradient(135deg,#2563eb,#1d4ed8)", borderRadius:28, padding:"28px 32px", boxShadow:"0 12px 40px rgba(37,99,235,0.3)" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:14 }}>
                      <div style={{ background:"rgba(255,255,255,0.2)", borderRadius:12, padding:8 }}><SVGIcon path={icons.piggy} size={20} color="white"/></div>
                      <div>
                        <div style={{ fontSize:10, fontWeight:800, opacity:0.7, textTransform:"uppercase", letterSpacing:"0.12em" }}>FASE 1 — AHORA</div>
                        <div style={{ fontSize:18, fontWeight:900 }}>Ahorro por objetivos</div>
                      </div>
                      <div style={{ marginLeft:"auto", background:"rgba(255,255,255,0.2)", borderRadius:999, padding:"4px 12px", fontSize:11, fontWeight:800 }}>DISPONIBLE</div>
                    </div>
                    <p style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginBottom:14 }}>Cuenta que genera intereses · Capital garantizado · Total disponibilidad</p>
                    <div style={{ display:"flex", gap:8 }}>
                      {["Redondeo","% Nómina","Bonus","Fijo"].map(t=><span key={t} style={{ background:"rgba(255,255,255,0.15)", borderRadius:10, padding:"6px 12px", fontSize:11, fontWeight:800 }}>{t}</span>)}
                    </div>
                  </div>
                  <div style={{ display:"flex", justifyContent:"center", padding:"8px 0" }}>
                    <div style={{ width:2, height:24, background:"linear-gradient(#3b82f6,#8b5cf6)" }}/>
                  </div>
                  <div style={{ background:"linear-gradient(135deg,#7c3aed,#6d28d9)", borderRadius:28, padding:"28px 32px", opacity:0.88, boxShadow:"0 12px 40px rgba(124,58,237,0.25)" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:14 }}>
                      <div style={{ background:"rgba(255,255,255,0.2)", borderRadius:12, padding:8 }}><SVGIcon path={icons.trendUp} size={20} color="white"/></div>
                      <div>
                        <div style={{ fontSize:10, fontWeight:800, opacity:0.7, textTransform:"uppercase", letterSpacing:"0.12em" }}>FASE 2 — OPCIONAL</div>
                        <div style={{ fontSize:18, fontWeight:900 }}>Inversión en fondos</div>
                      </div>
                    </div>
                    <p style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginBottom:14 }}>Fondos de fondos · Vanguard · BlackRock · Perfiles a medida</p>
                    <div style={{ display:"flex", gap:8 }}>
                      {["Conservador","Moderado","Decidido"].map(t=><span key={t} style={{ background:"rgba(255,255,255,0.15)", borderRadius:10, padding:"6px 12px", fontSize:11, fontWeight:800 }}>{t}</span>)}
                    </div>
                  </div>
                </div>

                {/* Performance chart */}
                <div style={{ background:"rgba(30,33,58,0.5)", borderRadius:48, padding:"48px", border:"1px solid rgba(255,255,255,0.05)" }}>
                  <p style={{ fontSize:12, fontWeight:800, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.18em", textAlign:"center", marginBottom:12 }}>Evolución histórica de 5.000€ — Ciclo 2020-2025</p>
                  <div style={{ background:"rgba(37,99,235,0.15)", border:"1px solid rgba(96,165,250,0.3)", borderRadius:14, padding:"10px 20px", textAlign:"center", marginBottom:28, maxWidth:560, margin:"0 auto 28px" }}>
                    <span style={{ fontSize:13, color:"#93c5fd", fontWeight:700 }}>💡 Esto es la <strong style={{color:"white"}}>Fase 2 opcional</strong> — empieza sin riesgo en el ahorro y da este paso solo cuando quieras</span>
                  </div>
                  <div style={{ height:400, marginBottom:40, position:"relative" }}>
                    <PerformanceChart data={chartData} hoverIndex={hoverIndex} setHoverIndex={setHoverIndex}/>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:32 }}>
                    {[
                      { label:"CUENTA CORRIENTE", value:"5.000€", sub:"Sin cambios", bg:"#2d3154", tc:"#94a3b8" },
                      { label:"CONSERVADOR", value:`${currentHover.conservador.toLocaleString()}€`, sub:`+${(currentHover.conservador-5000).toLocaleString()}€`, bg:"white", tc:"#2563eb" },
                      { label:"MODERADO", value:`${currentHover.moderado.toLocaleString()}€`, sub:`+${(currentHover.moderado-5000).toLocaleString()}€`, bg:"#ecfdf5", tc:"#059669" },
                      { label:"DECIDIDO", value:`${currentHover.decidido.toLocaleString()}€`, sub:`+${(currentHover.decidido-5000).toLocaleString()}€`, bg:"#fff7ed", tc:"#d97706" },
                    ].map(c=>(
                      <div key={c.label} style={{ background:c.bg, borderRadius:24, padding:"24px 20px", textAlign:"center" }}>
                        <div style={{ fontSize:9, fontWeight:800, color:c.tc, textTransform:"uppercase", letterSpacing:"0.15em", marginBottom:8, opacity:0.7 }}>{c.label}</div>
                        <div style={{ fontSize:24, fontWeight:900, color:c.tc }}>{c.value}</div>
                        <div style={{ fontSize:11, fontWeight:700, color:c.tc, opacity:0.8, marginTop:4 }}>{c.sub}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display:"flex", justifyContent:"center" }}>
                    <button onClick={()=>navigateTo("early-access")} className="btn-primary"
                      style={{ background:"#2563eb", color:"white", padding:"16px 40px", borderRadius:18, fontSize:18, fontWeight:700, border:"none", cursor:"pointer", boxShadow:"0 12px 32px rgba(37,99,235,0.3)" }}>
                      Empezar por el ahorro
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* ══ FAQ ══════════════════════════════════════════════════════ */}
            <section style={{ padding:"80px 32px", background:"#f8fafc" }}>
              <div style={{ maxWidth:760, margin:"0 auto" }}>
                <div style={{ textAlign:"center", marginBottom:48 }}>
                  <h2 style={{ ...S.h2, margin:"0 auto 8px" }}>Preguntas frecuentes</h2>
                  <p style={{ fontSize:17, color:"#64748b", fontWeight:500 }}>Sin letra pequeña, sin sorpresas.</p>
                </div>
                {FAQS.map((f,i)=><FaqItem key={i} q={f.q} a={f.a}/>)}
              </div>
            </section>

            {/* ══ FINAL CTA ════════════════════════════════════════════════ */}
            <section style={{ padding:"80px 32px", background:"#1a1c2e", color:"white", textAlign:"center" }}>
              <div style={{ maxWidth:760, margin:"0 auto" }}>
                <div style={{ fontSize:56, marginBottom:24 }}>🎯</div>
                <h2 style={{ ...S.h2, color:"white", margin:"0 auto 16px" }}>Tu próximo objetivo te está esperando</h2>
                <p style={{ ...S.lead, color:"#94a3b8", margin:"0 auto 40px" }}>No necesitas disciplina. No necesitas acordarte. Solo ponle nombre a lo que quieres y deja que up5 lo construya por ti.</p>
                <button onClick={()=>navigateTo("early-access")} className="btn-primary"
                  style={{ background:"#2563eb", color:"white", padding:"20px 52px", borderRadius:20, fontSize:20, fontWeight:700, border:"none", cursor:"pointer", boxShadow:"0 16px 40px rgba(37,99,235,0.35)", display:"inline-flex", alignItems:"center", gap:12 }}>
                  Crear mi objetivo gratis
                  <SVGIcon path={icons.arrow} size={22} color="white"/>
                </button>
                <p style={{ fontSize:13, color:"#475569", fontWeight:600, marginTop:16 }}>Sin compromiso · Gratis para el ahorro · En 5 minutos</p>
              </div>
            </section>
          </>
        )}

        {/* ══ EARLY ACCESS ═════════════════════════════════════════════════ */}
        {view === "early-access" && (
          <section style={{ minHeight:"90vh", paddingTop:120, paddingBottom:80, display:"flex", alignItems:"center", justifyContent:"center", padding:"120px 24px 80px", background:"radial-gradient(ellipse 80% 50% at 50% -10%,rgba(37,99,235,0.07) 0%,transparent 70%)" }}>
            <div style={{ maxWidth:700, width:"100%" }}>
              <div style={{ background:"white", borderRadius:48, padding:64, boxShadow:"0 40px 80px rgba(0,0,0,0.1)", border:"1px solid #f1f5f9", textAlign:"center", position:"relative", overflow:"hidden" }}>
                <div style={{ position:"absolute", top:0, left:0, width:"100%", height:4, background:"linear-gradient(90deg,#2563eb,#7c3aed)" }}/>
                <div style={{ width:80, height:80, background:"#eff6ff", borderRadius:24, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 28px" }}>
                  <SVGIcon path={icons.rocket} size={40} color="#2563eb"/>
                </div>
                <h1 style={{ fontSize:"clamp(28px,4vw,44px)", fontWeight:900, color:"#0f172a", marginBottom:16, letterSpacing:"-0.03em" }}>Acceso anticipado al ahorro por objetivos</h1>
                <p style={{ fontSize:18, color:"#475569", lineHeight:1.7, maxWidth:500, margin:"0 auto 40px" }}>
                  Estamos probando la plataforma con un grupo reducido. Regístrate para tener acceso prioritario y ayudarnos a mejorar el producto.
                </p>
                <a href="https://99labseurope.typeform.com/to/da8e6kyu"
                  style={{ display:"inline-flex", alignItems:"center", gap:16, background:"#2563eb", color:"white", padding:"20px 48px", borderRadius:24, fontSize:22, fontWeight:900, textDecoration:"none", boxShadow:"0 16px 40px rgba(37,99,235,0.35)", marginBottom:24 }}>
                  Unirme ahora <SVGIcon path={icons.arrow} size={24} color="white"/>
                </a>
                <p style={{ fontSize:14, color:"#64748b", fontWeight:600, fontStyle:"italic", marginBottom:20 }}>Sin compromiso. Solo unos datos para darte acceso prioritario.</p>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:20, marginBottom:6 }}>🔒</div>
                  <p style={{ fontSize:12, color:"#94a3b8", fontWeight:600 }}>No se vinculará ninguna cuenta sin tu consentimiento explícito.</p>
                </div>
                <button onClick={()=>navigateTo("home")}
                  style={{ display:"block", margin:"24px auto 0", background:"none", border:"none", color:"#94a3b8", fontSize:12, fontWeight:700, cursor:"pointer", textTransform:"uppercase", letterSpacing:"0.12em" }}
                  onMouseEnter={e=>e.target.style.color="#0f172a"} onMouseLeave={e=>e.target.style.color="#94a3b8"}>
                  Volver al inicio
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ══ FOOTER ═══════════════════════════════════════════════════════════ */}
      <footer style={{ background:"#020617", color:"#94a3b8", padding:"64px 32px 32px", borderTop:"1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:48, marginBottom:48 }}>
            <div>
              <Logo style={{ marginBottom:20 }}/>
              <p style={{ fontSize:15, color:"#64748b", lineHeight:1.6, maxWidth:280 }}>Pon nombre a tus sueños. Deja que el dinero llegue solo.</p>
            </div>
            {[
              { title:"Producto", links:[["como-funciona","Cómo funciona"],["fuentes","Fuentes de ahorro"],["calculadora","Calculadora"],["inversion","Inversión"]] },
              { title:"Seguridad", links:[["seguridad","Tu dinero seguro"]] },
              { title:"Contacto", links:[] },
            ].map(col=>(
              <div key={col.title}>
                <div style={{ color:"white", fontWeight:900, fontSize:12, textTransform:"uppercase", letterSpacing:"0.15em", marginBottom:20 }}>{col.title}</div>
                <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                  {col.links.map(([id,label])=>(
                    <button key={id} onClick={()=>scrollTo(id)} style={{ background:"none", border:"none", color:"#64748b", fontSize:13, fontWeight:600, cursor:"pointer", textAlign:"left", padding:0 }}
                      onMouseEnter={e=>e.target.style.color="#60a5fa"} onMouseLeave={e=>e.target.style.color="#64748b"}>{label}</button>
                  ))}
                  {col.title==="Contacto" && <a href="mailto:hola@up5.es" style={{ color:"#64748b", fontSize:13, fontWeight:600, textDecoration:"none" }}>hola@up5.es</a>}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop:"1px solid rgba(255,255,255,0.05)", paddingTop:24, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
            <span style={{ fontSize:10, fontWeight:800, textTransform:"uppercase", letterSpacing:"0.15em", color:"#1e293b" }}>© 2025 UP5 TECHNOLOGIES · TODOS LOS DERECHOS RESERVADOS</span>
            <div style={{ display:"flex", gap:24 }}>
              {["MADRID, ESPAÑA","ESTADO: FASE BETA"].map(t=><span key={t} style={{ fontSize:10, fontWeight:800, textTransform:"uppercase", letterSpacing:"0.12em", color:"#1e293b" }}>{t}</span>)}
              <span style={{ fontSize:10, fontWeight:800, textTransform:"uppercase", letterSpacing:"0.12em", color:"#3b82f6" }}>LISTA DE ESPERA ABIERTA</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
