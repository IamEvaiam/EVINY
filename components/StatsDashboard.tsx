"use client";

import { useState } from "react";
import type { PlatformKey, PlatformStats } from "@/content/stats";

const fmt = (n: number) => new Intl.NumberFormat("fr-FR", { notation: n >= 10000 ? "compact" : "standard", maximumFractionDigits: 1 }).format(n);
const BLUE = "#1F55A0";

type Props = {
  months: string[];
  platforms: Record<PlatformKey, PlatformStats>;
};

/** Courbe d’une seule série, avec réticule + infobulle au survol et au clavier */
function LineChart({ values, months, label }: { values: number[]; months: string[]; label: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = 240, L = 48, R = 16, T = 16, B = 30;
  const min = Math.min(...values) * 0.95, max = Math.max(...values) * 1.03;
  const x = (i: number) => L + (i * (W - L - R)) / (values.length - 1);
  const y = (v: number) => T + (1 - (v - min) / (max - min)) * (H - T - B);
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const ticks = [min, (min + max) / 2, max];
  const hv = hover ?? values.length - 1;
  return (
    <div style={{ position: "relative" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`${label} : de ${fmt(values[0])} à ${fmt(values[values.length - 1])} sur ${values.length} mois`}
        onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#E3ECF7" />
            <text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#2B3F5F">{fmt(Math.round(t))}</text>
          </g>
        ))}
        {months.map((m, i) => (i % 2 === values.length % 2 ? null :
          <text key={m} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#2B3F5F">{m}</text>
        ))}
        <path d={`${d} L${x(values.length - 1)} ${H - B} L${L} ${H - B} Z`} fill="rgba(31,85,160,.08)" />
        <path d={d} fill="none" stroke={BLUE} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        <line x1={x(hv)} x2={x(hv)} y1={T} y2={H - B} stroke="#9DB8DC" strokeDasharray="3 3" />
        <circle cx={x(hv)} cy={y(values[hv])} r="6" fill={BLUE} stroke="#fff" strokeWidth="2" />
        {values.map((v, i) => (
          <rect key={i} x={x(i) - (W - L - R) / (values.length - 1) / 2} y={T} width={(W - L - R) / (values.length - 1)} height={H - T - B}
            fill="transparent" onMouseEnter={() => setHover(i)} />
        ))}
      </svg>
      <div aria-live="polite" style={{ position: "absolute", top: 4, left: `clamp(60px, ${(x(hv) / W) * 100}%, calc(100% - 110px))`, translate: "-50% 0", pointerEvents: "none", padding: "6px 10px", borderRadius: 10, background: "#10213F", color: "#fff", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>
        {months[hv]} · {fmt(values[hv])}
      </div>
    </div>
  );
}

function BarChart({ values, months, label }: { values: number[]; months: string[]; label: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...values);
  return (
    <div role="img" aria-label={`${label} par mois`} style={{ display: "grid", gridTemplateColumns: `repeat(${values.length}, 1fr)`, gap: 2, alignItems: "end", height: 180, position: "relative" }}
      onMouseLeave={() => setHover(null)}>
      {values.map((v, i) => (
        <div key={i} onMouseEnter={() => setHover(i)} style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 4 }}>
          <div title={`${months[i]} · ${fmt(v)}`} style={{ width: "70%", height: `${(v / max) * 82}%`, borderRadius: "4px 4px 0 0", background: hover === i ? "#123B73" : BLUE, transition: "background .2s" }} />
          <span style={{ fontSize: 10, color: "#2B3F5F" }}>{months[i]}</span>
        </div>
      ))}
      {hover !== null && (
        <div style={{ position: "absolute", top: -6, left: `${((hover + 0.5) / values.length) * 100}%`, translate: "-50% 0", padding: "6px 10px", borderRadius: 10, background: "#10213F", color: "#fff", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", pointerEvents: "none" }}>
          {months[hover]} · {fmt(values[hover])}
        </div>
      )}
    </div>
  );
}

export default function StatsDashboard({ months, platforms }: Props) {
  const keys = Object.keys(platforms) as PlatformKey[];
  const [key, setKey] = useState<PlatformKey>(keys[0]);
  const [table, setTable] = useState(false);
  const p = platforms[key];
  const growth = ((p.followers - p.followersHistory[0]) / p.followersHistory[0]) * 100;

  const kpis = [
    { label: "Abonnés", value: fmt(p.followers) },
    { label: "Vues moyennes / vidéo", value: fmt(p.avgViews) },
    { label: "Taux d’engagement", value: `${p.engagementRate.toLocaleString("fr-FR")} %` },
    { label: "Croissance sur 12 mois", value: `+${growth.toFixed(0)} %` },
  ];

  return (
    <section className="panel" style={{ display: "flex", flexDirection: "column", gap: 22 }} aria-labelledby="t-platform">
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <h2 id="t-platform" className="display" style={{ fontSize: 28, color: "var(--navy)" }}>Par réseau</h2>
        <div role="tablist" aria-label="Réseau" className="tabs">
          {keys.map((k) => (
            <button key={k} type="button" role="tab" aria-selected={k === key} className={`btn ${k === key ? "btn-primary" : "btn-ghost"}`} onClick={() => setKey(k)}>
              {platforms[k].label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
        {kpis.map((k) => (
          <div key={k.label} className="tile" style={{ padding: "18px 16px", borderRadius: 20, background: "var(--sky)" }}>
            <p style={{ fontSize: 34, fontWeight: 700, color: "var(--navy)", lineHeight: 1 }}>{k.value}</p>
            <p style={{ marginTop: 6, fontSize: 12, fontWeight: 700 }} className="muted">{k.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button type="button" className="btn btn-ghost" aria-pressed={table} onClick={() => setTable(!table)}>
          {table ? "Voir les graphiques" : "Voir en tableau"}
        </button>
      </div>

      {table ? (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ textAlign: "left" }}><th style={{ padding: 8 }}>Mois</th><th style={{ padding: 8 }}>Abonnés</th><th style={{ padding: 8 }}>Vues</th></tr></thead>
            <tbody>
              {months.map((m, i) => (
                <tr key={m} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: 8 }}>{m}</td>
                  <td style={{ padding: 8 }}>{p.followersHistory[i]?.toLocaleString("fr-FR")}</td>
                  <td style={{ padding: 8 }}>{p.viewsHistory[i]?.toLocaleString("fr-FR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="row" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))" }}>
          <div>
            <h3 className="display" style={{ fontSize: 16, color: "var(--navy)", marginBottom: 8 }}>Abonnés {p.label}</h3>
            <LineChart key={key} values={p.followersHistory} months={months} label={`Abonnés ${p.label}`} />
          </div>
          <div>
            <h3 className="display" style={{ fontSize: 16, color: "var(--navy)", marginBottom: 18 }}>Vues mensuelles</h3>
            <BarChart key={key} values={p.viewsHistory} months={months} label={`Vues ${p.label}`} />
          </div>
        </div>
      )}
    </section>
  );
}
