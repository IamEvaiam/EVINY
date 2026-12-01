import type { Metadata } from "next";
import { site } from "@/content/site";
import { stats } from "@/content/stats";
import TopBar from "@/components/TopBar";
import StatsDashboard from "@/components/StatsDashboard";
import { Footer } from "@/components/Home";

export const metadata: Metadata = { title: "Stats" };

const fmt = (n: number) => new Intl.NumberFormat("fr-FR", { notation: "compact", maximumFractionDigits: 1 }).format(n);

export default function StatsPage() {
  const all = Object.values(stats.platforms);
  const total = all.reduce((a, p) => a + p.followers, 0);
  const views = all.reduce((a, p) => a + p.viewsHistory[p.viewsHistory.length - 1], 0);

  return (
    <>
      <TopBar />
      <main className="page">
        <section className="panel-blue" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 24, alignItems: "flex-end" }}>
          <div>
            <h1 style={{ display: "flex", flexDirection: "column", lineHeight: 0.9 }}>
              <span className="serif" style={{ fontSize: 64 }}>Mes stats</span>
              <span className="display" style={{ fontSize: 26 }}>en un coup d’œil</span>
            </h1>
            <p style={{ marginTop: 12, fontSize: 13, color: "#DCE8F7" }}>
              Mis à jour : {stats.lastUpdate}
              {stats.isExample && <span className="stamp" style={{ marginLeft: 10, padding: "4px 10px", fontSize: 10, color: "#fff" }}>Données d’exemple</span>}
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 28 }}>
            <div><p style={{ fontSize: 52, fontWeight: 700, lineHeight: 1 }}>{fmt(total)}</p><p style={{ fontSize: 12, fontWeight: 700 }}>abonnés au total</p></div>
            <div><p style={{ fontSize: 52, fontWeight: 700, lineHeight: 1 }}>{fmt(views)}</p><p style={{ fontSize: 12, fontWeight: 700 }}>vues le mois dernier</p></div>
            <div><p style={{ fontSize: 52, fontWeight: 700, lineHeight: 1 }}>{stats.audience.women} %</p><p style={{ fontSize: 12, fontWeight: 700 }}>audience féminine</p></div>
          </div>
        </section>

        <StatsDashboard months={stats.months} platforms={stats.platforms} />

        <div className="row">
          <section className="panel" aria-labelledby="t-audience">
            <h2 id="t-audience" className="display" style={{ fontSize: 24, color: "var(--navy)", marginBottom: 18 }}>Audience</h2>
            <div className="split" style={{ alignItems: "start" }}>
              {[{ t: "Âge", rows: stats.audience.ages }, { t: "Pays", rows: stats.audience.countries }].map((g) => (
                <div key={g.t} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <h3 className="eyebrow muted">{g.t}</h3>
                  {g.rows.map((r) => (
                    <div key={r.label + r.value}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700 }}><span>{r.label}</span><span>{r.value} %</span></div>
                      <div style={{ marginTop: 4, height: 10, borderRadius: 999, background: "var(--sky)" }}>
                        <div style={{ width: `${r.value}%`, height: "100%", borderRadius: 999, background: "var(--blue)" }} />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
          <section className="panel-blue" aria-labelledby="t-top">
            <h2 id="t-top" className="display" style={{ fontSize: 24, marginBottom: 18 }}>Top contenus</h2>
            <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {stats.topContents.map((c, i) => (
                <li key={i} className="tile" style={{ display: "flex", alignItems: "center", gap: 14, padding: 14, borderRadius: 18, background: "rgba(255,255,255,.12)" }}>
                  <span className="serif" style={{ fontSize: 34, width: 30 }}>{i + 1}</span>
                  <span style={{ flex: 1 }}><strong style={{ display: "block" }}>{c.title}</strong><span style={{ fontSize: 12, color: "#DCE8F7" }}>{c.meta}</span></span>
                  <strong>{c.views}</strong>
                </li>
              ))}
            </ol>
            <a href={`mailto:${site.email}?subject=Demande%20de%20media%20kit`} className="btn btn-white" style={{ marginTop: 18 }}>Demander le media kit</a>
          </section>
        </div>
        <Footer s={site} />
      </main>
    </>
  );
}
