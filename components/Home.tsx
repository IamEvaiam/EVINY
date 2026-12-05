/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Site } from "@/content/site";
import type { Article } from "@/content/articles";
import { Pic, Polaroid } from "./Pic";
import { Arrow, Instagram, Mail, Plane, Pulse, TikTok, User, YouTube, Ecg } from "./Icons";
import Videography from "./Videography";
import ContactForm from "./ContactForm";

const stampColors = ["#1F55A0", "#127C86", "#123B73", "#2F6CB5"];

export function SocialLinks({ s, light = false }: { s: Site; light?: boolean }) {
  const items = [
    { key: "tiktok", label: "TikTok", Icon: TikTok, url: s.socials.tiktok.url },
    { key: "instagram", label: "Instagram", Icon: Instagram, url: s.socials.instagram.url },
    { key: "youtube", label: "YouTube", Icon: YouTube, url: s.socials.youtube.url },
  ];
  return (
    <div style={{ display: "flex", gap: 10 }}>
      {items.map(({ key, label, Icon, url }) => (
        <a key={key} href={url || "#contact"} aria-label={label} className="icon-btn"
          style={light ? { background: "#fff", color: "var(--navy)" } : undefined}
          {...(url ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          <Icon />
        </a>
      ))}
    </div>
  );
}

/* ---------- HERO ---------- */
export function Hero({ s }: { s: Site }) {
  const h = s.hero;
  return (
    <section className="hero" aria-labelledby="t-hero">
      <Link href="/espace" aria-label="Espace membre" className="member-link"><User /></Link>
      <div className="hero-text">
        <h1 id="t-hero" className="hero-title">
          <span className="serif">{h.titleTop}</span>
          <span className="display grad-text">{h.titleBottom}</span>
        </h1>
        <Pulse />
        <p className="hero-tagline">{h.tagline}</p>
        <div>
          <p className="display" style={{ fontSize: 20, color: "var(--navy)" }}>{h.role}</p>
          <p style={{ marginTop: 4, fontSize: 14, fontWeight: 600 }} className="muted">{h.facets}</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {h.stamps.map((st, i) => (
            <span key={st} className="stamp" style={{ color: stampColors[i % 4], rotate: `${i % 2 ? 2 : -2}deg` }}>{st}</span>
          ))}
        </div>
        <SocialLinks s={s} />
        <nav aria-label="Navigation principale" className="hero-nav">
          <a href="#univers">Univers</a>
          <a href="#cases">Case studies</a>
          <a href="#temoignages">Témoignages</a>
          <a href="#services">Services</a>
          <Link href="/stats">Stats</Link>
          <Link href="/journal">Journal</Link>
          <a href="#contact">Contact</a>
        </nav>
      </div>

      <div className="hero-visual" style={{ background: "linear-gradient(180deg,#EEF4FB,#DCE8F7)" }}>
        <Polaroid img={h.polaroids[0]} className="bob" style={{ zIndex: 2, width: 200, height: 220, right: 40, top: 26, rotate: "5deg" }} />
        <Polaroid img={h.polaroids[1]} className="bob-2" style={{ zIndex: 2, width: 190, height: 200, right: 10, top: 250, rotate: "-4deg" }} />
        <Polaroid img={h.polaroids[2]} className="bob" style={{ zIndex: 2, width: 170, height: 210, right: 60, bottom: 18, rotate: "6deg" }} />
        {/* Les photos détourées restent toujours devant les polaroïds */}
        <div style={{ position: "absolute", inset: 0, zIndex: 4 }}>
          {h.slides.map((sl, i) => (
            <img key={sl.src} className="slide" src={sl.src} alt={i === 0 ? sl.alt : ""} aria-hidden={i === 0 ? undefined : true}
              style={{ height: `min(${sl.height}px, 92%)`, animationDelay: `${i * 4}s` }} fetchPriority={i === 0 ? "high" : "auto"} />
          ))}
        </div>
        <svg className="float hero-stamp" viewBox="0 0 120 120" width="118" height="118" aria-hidden="true" style={{ position: "absolute", zIndex: 5, left: 14, bottom: 66, rotate: "-12deg" }}>
          <circle cx="60" cy="60" r="54" fill="none" stroke="#2BB3C0" strokeWidth="3" strokeDasharray="6 5" />
          <circle cx="60" cy="60" r="42" fill="none" stroke="#2BB3C0" strokeWidth="1.5" />
          <text x="60" y="55" textAnchor="middle" fontFamily="Montserrat Variable, Montserrat, sans-serif" fontWeight="800" fontSize="13" fill="#127C86" letterSpacing="1">{s.name.toUpperCase()}</text>
          <text x="60" y="72" textAnchor="middle" fontFamily="Montserrat Variable, Montserrat, sans-serif" fontWeight="700" fontSize="9" fill="#127C86" letterSpacing="1">UGC · 2026</text>
        </svg>
        <div aria-hidden="true" className="dots" style={{ position: "absolute", zIndex: 6, left: "50%", bottom: 16, translate: "-50% 0" }}>
          {h.slides.map((sl, i) => <span key={sl.src} className="dot" style={{ animationDelay: `${i * 4}s` }} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------- ABOUT + FOLLOW ---------- */
export function AboutFollow({ s }: { s: Site }) {
  const ph = (n: string, alt: string) => ({ src: `/images/${n}.jpg`, alt });
  return (
    <div className="row">
      <section aria-labelledby="t-about" className="panel split">
        <div style={{ position: "relative", height: 330 }}>
          <Pic img={ph("t8", "Eviny en jaune sur une barque bleue")} style={{ position: "absolute", left: 0, top: 0, width: 150, height: 170 }} />
          <Pic img={ph("t3", "Eviny devant un panneau de plage")} style={{ position: "absolute", right: 0, top: 30, width: 130, height: 180 }} />
          <Polaroid img={ph("t5", "Eviny rit dans l’eau turquoise")} style={{ zIndex: 3, left: 46, top: 110, width: 150, height: 150, rotate: "-6deg" }} />
          <Pic img={ph("t9", "Tableaux colorés exposés à l’ombre des arbres")} style={{ position: "absolute", left: 4, bottom: 0, width: 120, height: 90 }} />
          <Pic img={ph("t6", "Eviny dans une eau turquoise")} style={{ position: "absolute", right: 10, bottom: 0, width: 130, height: 110 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 id="t-about" style={{ display: "flex", flexDirection: "column", lineHeight: 0.95 }}>
            <span className="serif" style={{ fontSize: 46 }}>{s.about.titleTop}</span>
            <span className="display grad-text" style={{ fontSize: 44 }}>{s.about.titleBottom}</span>
          </h2>
          {s.about.paragraphs.map((p, i) => <p key={i} className="muted" style={{ fontSize: 14, lineHeight: 1.65, fontWeight: 500 }}>{p}</p>)}
        </div>
      </section>

      <section aria-labelledby="t-follow" className="panel-blue split">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h2 id="t-follow" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", lineHeight: 0.92 }}>
            <span className="display" style={{ fontSize: 30 }}>{s.follow.line1}</span>
            <span className="serif" style={{ fontSize: 52, fontStyle: "italic" }}>{s.follow.line2}</span>
            <span className="display" style={{ fontSize: 16, marginTop: 6 }}>{s.follow.line3}</span>
          </h2>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: 14, fontWeight: 600 }}>
            <li style={{ display: "flex", alignItems: "center", gap: 10 }}><TikTok size={18} />TikTok · {s.socials.tiktok.handle}</li>
            <li style={{ display: "flex", alignItems: "center", gap: 10 }}><Instagram size={18} />Instagram · {s.socials.instagram.handle}</li>
            <li style={{ display: "flex", alignItems: "center", gap: 10 }}><YouTube size={18} />YouTube · {s.socials.youtube.handle}</li>
          </ul>
          <div>
            <p style={{ fontSize: 20, fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}><Mail size={18} />Email</p>
            <a href={`mailto:${s.email}`} style={{ fontSize: 14, fontWeight: 500, color: "#DCE8F7" }}>{s.email}</a>
          </div>
          <p className="script" style={{ fontSize: 46, lineHeight: 1 }}>{s.name}</p>
        </div>
        <div style={{ position: "relative", height: 320 }}>
          <Pic img={ph("t11", "Eviny sur le pont d’un bateau, chemise rayée bleue")} style={{ position: "absolute", left: 0, top: 0, width: "60%", height: "64%" }} />
          <Pic img={ph("t2", "Eviny tenant un mât de drapeau au bord de la plage")} style={{ position: "absolute", right: 0, top: "18%", width: "46%", height: "50%" }} />
          <Polaroid img={ph("t4", "Eviny sur une plage de sable blanc")} style={{ zIndex: 3, left: "18%", bottom: 0, width: "46%", height: "44%", rotate: "4deg" }} />
          <div className="float" style={{ position: "absolute", right: 4, bottom: 30 }}><Plane width={74} color="#fff" /></div>
        </div>
      </section>
    </div>
  );
}

/* ---------- STATS BAND ---------- */
export function StatsBand({ s }: { s: Site }) {
  return (
    <Link href="/stats" className="stats-band">
      {s.statsBand.map((st) => (
        <div key={st.label}>
          <p className="value">{st.value}</p>
          <p className="label">{st.label}</p>
        </div>
      ))}
      <p style={{ fontSize: 13, fontWeight: 800, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
        Voir toutes les stats <Arrow size={14} />
      </p>
    </Link>
  );
}

/* ---------- UNIVERS ---------- */
export function Univers({ s }: { s: Site }) {
  const u = s.univers;
  const stampStyle = { alignSelf: "flex-start", padding: "6px 12px", borderRadius: 999, background: "var(--sky)", color: "var(--blue)", fontSize: 11, fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase" } as const;
  return (
    <section id="univers" aria-labelledby="t-univers" style={{ display: "flex", flexDirection: "column", gap: 18, scrollMarginTop: 20 }}>
      <h2 id="t-univers" className="section-title-light" style={{ marginTop: 6 }}>
        <span className="display" style={{ fontSize: 42 }}>{u.title}</span>
        <span className="serif" style={{ fontSize: 30, fontStyle: "italic" }}>{u.subtitle}</span>
      </h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
        <article className="panel split lift" style={{ flex: "1 1 100%" }}>
          <div style={{ position: "relative", height: 300 }}>
            <Pic img={{ src: "/images/t4.jpg", alt: "Eviny sur une plage, mer turquoise et bateaux" }} style={{ position: "absolute", left: 0, top: 0, width: "64%", height: "100%", borderRadius: "160px 160px 22px 22px" }} />
            <Polaroid img={{ src: "/images/t10.jpg", alt: "Baobab géant" }} style={{ right: 0, top: 20, width: "44%", height: "46%", rotate: "6deg" }} />
            <Polaroid img={{ src: "/images/t5.jpg", alt: "Baignade souriante" }} style={{ right: 10, bottom: 0, width: "40%", height: "40%", rotate: "-5deg" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={stampStyle}>{u.main.stamp}</span>
            <h3 style={{ display: "flex", flexDirection: "column", lineHeight: 0.95 }}>
              <span className="display grad-text" style={{ fontSize: 40 }}>{u.main.title}</span>
              <span className="serif" style={{ fontSize: 26 }}>{u.main.subtitle}</span>
            </h3>
            <p className="muted" style={{ fontSize: 14, lineHeight: 1.6, fontWeight: 500 }}>{u.main.text}</p>
            <p style={{ fontSize: 12, fontWeight: 700, color: "var(--blue)" }}>{u.main.formats}</p>
          </div>
        </article>
        {u.others.map((o) => (
          <article key={o.key} className="panel lift" style={{ flex: "1 1 260px", padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
            <Pic img={o.img} label={o.img ? undefined : "[Photo en blouse]"} ecg={!o.img} style={{ height: 150, borderRadius: 22 }} />
            <span style={stampStyle}>{o.stamp}</span>
            <h3 className="display" style={{ fontSize: 24, color: "var(--navy)" }}>{o.title}</h3>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.55, fontWeight: 500 }}>{o.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- CASE STUDY + VIDEOGRAPHY ---------- */
export function CasesVideo({ s }: { s: Site }) {
  const c = s.caseStudies[0];
  return (
    <div className="row">
      <section id="cases" aria-labelledby="t-case" className="panel split" style={{ scrollMarginTop: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, textAlign: "right" }}>
          <p className="eyebrow" style={{ color: "var(--teal-ink)" }}>Case study</p>
          <h2 id="t-case" style={{ display: "flex", flexDirection: "column", lineHeight: 0.95 }}>
            <span className="display" style={{ fontSize: 38, color: "var(--blue)" }}>{c.brand}</span>
            <span className="serif" style={{ fontSize: 30 }}>{c.sector}</span>
          </h2>
          <p className="muted" style={{ fontSize: 14, lineHeight: 1.6, fontWeight: 500 }}>{c.text}</p>
          <p style={{ marginTop: 4, fontSize: 13, lineHeight: 1.5, fontWeight: 800, textTransform: "uppercase" }}>
            {c.results.map((r) => <span key={r} style={{ display: "block" }}>{r}</span>)}
          </p>
        </div>
        <div style={{ position: "relative", height: 320 }}>
          <Pic img={null} style={{ position: "absolute", left: 0, top: 0, width: "62%", height: "70%" }} />
          <Polaroid img={null} style={{ right: 0, top: 10, width: "40%", height: "34%", rotate: "5deg" }} />
          <Pic img={null} label="[Photos de la campagne]" style={{ position: "absolute", right: 4, bottom: 0, width: "46%", height: "50%" }} />
        </div>
      </section>
      <Videography data={s.videography} />
    </div>
  );
}

/* ---------- SERVICES + TÉMOIGNAGES ---------- */
export function ServicesTestimonials({ s }: { s: Site }) {
  const rot = ["6deg", "-5deg", "5deg"];
  return (
    <div className="row">
      <section id="services" aria-labelledby="t-services" className="panel" style={{ display: "flex", flexDirection: "column", gap: 18, scrollMarginTop: 20 }}>
        <h2 id="t-services" className="display" style={{ fontSize: 30, color: "var(--navy)", textAlign: "center" }}>{s.services.title}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 16 }}>
          {s.services.items.map((it, i) => (
            <article key={it.title} className="lift" style={{ display: "flex", flexDirection: "column", gap: 10, padding: 16, borderRadius: 22, background: "var(--sky)" }}>
              <div style={{ position: "relative", height: 120 }}>
                <Pic img={it.imgs[0]} style={{ position: "absolute", left: 0, top: 0, width: "70%", height: "100%" }} />
                <Polaroid img={it.imgs[1]} style={{ right: 0, top: 14, width: "46%", height: "70%", padding: "5px 5px 16px", rotate: rot[i % 3] }} />
              </div>
              <h3 className="display" style={{ fontSize: 17, color: "var(--navy)" }}>{it.title}</h3>
              <p className="muted" style={{ fontSize: 13, lineHeight: 1.5, fontWeight: 500 }}>{it.text}</p>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, lineHeight: 1.6, fontWeight: 600 }}>
                {it.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <p style={{ marginTop: "auto", fontSize: 13, fontWeight: 800, color: "var(--blue)" }}>{it.price}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="temoignages" aria-labelledby="t-temo" className="panel-blue" style={{ display: "flex", flexDirection: "column", gap: 18, scrollMarginTop: 20 }}>
        <h2 id="t-temo" className="display" style={{ fontSize: 30, textAlign: "center" }}>{s.testimonials.title}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16 }}>
          {s.testimonials.items.map((t, i) => (
            <figure key={i} className="tile" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Pic img={t.img} style={{ aspectRatio: "4 / 5" }} />
              <blockquote style={{ fontSize: 13, lineHeight: 1.55, color: "#EAF1FA" }}>« {t.quote} »</blockquote>
              <figcaption style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase" }}>{t.client}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ---------- PHOTOS + CARNETS ---------- */
export function SnapshotCarnets({ s, articles }: { s: Site; articles: Article[] }) {
  return (
    <div className="row">
      <section aria-labelledby="t-snap" className="panel-blue" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <h2 id="t-snap" style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 0.9 }}>
          <span className="display" style={{ fontSize: 40 }}>{s.snapshot.titleTop}</span>
          <span className="serif" style={{ fontSize: 46, fontStyle: "italic" }}>{s.snapshot.titleBottom}</span>
        </h2>
        <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {s.snapshot.grid.map((g) => <Pic key={g.src + g.alt} img={g} className="tile" style={{ aspectRatio: "1" }} />)}
          <Polaroid img={s.snapshot.featured} style={{ zIndex: 3, left: "50%", top: "50%", width: "38%", height: "46%", translate: "-50% -50%", rotate: "-5deg" }} />
        </div>
      </section>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {articles.slice(0, 2).map((a, i) => {
          const blue = i % 2 === 0;
          return (
            <article key={a.slug} className={`${blue ? "panel-blue" : "panel"} split lift`} style={{ flex: 1 }}>
              <div style={{ position: "relative", height: 240, order: blue ? 0 : 1 }}>
                <Pic img={a.cover} ecg={!a.cover} label={a.cover ? undefined : "[Photo en blouse]"}
                  style={{ position: "absolute", top: 0, height: "100%", width: "58%", ...(blue ? { left: 0 } : { right: 0 }) }} />
                {blue ? (
                  <>
                    <Polaroid img={a.sections[0]?.images?.[0] ?? null} style={{ right: 0, top: 12, width: "46%", height: "52%", rotate: "5deg" }} />
                    <Polaroid img={a.sections[0]?.images?.[1] ?? null} style={{ right: 16, bottom: 0, width: "40%", height: "42%", rotate: "-6deg" }} />
                  </>
                ) : (
                  <Polaroid img={{ src: "/images/photo-p1.jpg", alt: "Eviny souriante en studio" }} style={{ left: 0, top: 12, width: "46%", height: "52%", rotate: "-5deg" }} />
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, textAlign: blue ? "left" : "right" }}>
                <p className="eyebrow" style={{ color: blue ? "#DCE8F7" : "var(--teal-ink)" }}>{a.category} · Journal</p>
                <h3 style={{ display: "flex", flexDirection: "column", lineHeight: 0.95 }}>
                  <span className="display" style={{ fontSize: 28, color: blue ? "#fff" : "var(--teal-ink)" }}>{a.title}</span>
                  <span className="serif" style={{ fontSize: 26 }}>{a.subtitle}</span>
                </h3>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: blue ? "#EAF1FA" : "var(--ink-2)" }}>{a.excerpt}</p>
                <Link href={`/journal/${a.slug}`} className={`btn ${blue ? "btn-white" : "btn-primary"}`} style={{ alignSelf: blue ? "flex-start" : "flex-end" }}>
                  {blue ? "Lire le carnet" : "Lire l’article"} <Arrow size={14} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- CONTACT ---------- */
export function Contact({ s }: { s: Site }) {
  const c = s.contact;
  return (
    <section id="contact" aria-labelledby="t-contact" className="panel" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 28, scrollMarginTop: 20 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <h2 id="t-contact" style={{ display: "flex", flexDirection: "column", lineHeight: 0.9 }}>
          <span className="serif" style={{ fontSize: 58 }}>{c.titleTop}</span>
          <span className="display grad-text" style={{ fontSize: 62 }}>{c.titleBottom}</span>
        </h2>
        <p className="muted" style={{ fontSize: 15, lineHeight: 1.6, fontWeight: 500 }}>{c.text}</p>
        <p style={{ fontSize: 13, fontWeight: 800, textTransform: "uppercase", color: "var(--blue)" }}>Email</p>
        <a href={`mailto:${s.email}`} style={{ marginTop: -8, fontSize: 17, fontWeight: 700, color: "var(--ink)" }}>{s.email}</a>
        <SocialLinks s={s} />
        <Pic img={c.photo} style={{ width: "100%", maxWidth: 380, height: 200 }} />
      </div>
      <div className="panel-blue">
        <ContactForm data={c} email={s.email} />
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
export function Footer({ s }: { s: Site }) {
  return (
    <footer className="footer">
      <p className="script" style={{ fontSize: 40, lineHeight: 1, color: "#fff" }}>{s.name}</p>
      <nav aria-label="Pied de page">
        <Link href="/">Accueil</Link>
        <Link href="/journal">Journal</Link>
        <Link href="/stats">Stats</Link>
        <Link href="/#contact">Contact</Link>
        <Link href="/mentions-legales">Mentions légales</Link>
      </nav>
      <p style={{ fontSize: 12, lineHeight: 1.6 }}>
        © {s.year} {s.name} · {s.hero.role}
        <br />
        Management : <a href={`mailto:${s.email}`} style={{ padding: 0, fontWeight: 700 }}>{s.management}</a>
      </p>
    </footer>
  );
}

export { Ecg };
