import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { articles } from "@/content/articles";
import TopBar from "@/components/TopBar";
import { Pic } from "@/components/Pic";
import { Footer } from "@/components/Home";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return { title: a ? `${a.title} — ${a.subtitle}` : "Article" };
}

export default async function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const others = articles.filter((x) => x.slug !== a.slug);

  return (
    <>
      <TopBar />
      <main className="page" style={{ maxWidth: 980 }}>
        <article className="panel" style={{ display: "flex", flexDirection: "column", gap: 22, padding: "clamp(22px, 4vw, 48px)" }}>
          <Link href="/journal" style={{ fontSize: 13, fontWeight: 700 }}>← Le Journal</Link>
          <p className="eyebrow" style={{ color: "var(--teal-ink)" }}>{a.category} · {a.readingTime} de lecture · {a.date}</p>
          <h1 style={{ display: "flex", flexDirection: "column", lineHeight: 0.92 }}>
            <span className="display grad-text" style={{ fontSize: "clamp(40px, 7vw, 72px)" }}>{a.title}</span>
            <span className="serif" style={{ fontSize: "clamp(30px, 4.6vw, 48px)" }}>{a.subtitle}</span>
          </h1>
          <Pic img={a.cover} ecg={!a.cover} label={a.cover ? undefined : "[Photo de couverture]"} style={{ height: "clamp(240px, 46vw, 460px)", borderRadius: 26 }} />
          <p style={{ fontSize: 19, lineHeight: 1.6, fontWeight: 500 }}>{a.intro}</p>
          {a.sections.map((sec, i) => (
            <section key={i} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <h2 className="display" style={{ fontSize: 22, color: "var(--navy)" }}>{sec.heading}</h2>
              <p className="muted" style={{ fontSize: 16, lineHeight: 1.75 }}>{sec.text}</p>
              {sec.images && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
                  {sec.images.map((im) => <Pic key={im.src} img={im} style={{ height: 260 }} />)}
                </div>
              )}
              {i === 0 && a.quote && (
                <blockquote className="serif" style={{ margin: "10px 0", padding: "18px 24px", borderLeft: "4px solid var(--teal)", fontSize: 28, fontStyle: "italic", color: "var(--blue)" }}>
                  {a.quote}
                </blockquote>
              )}
            </section>
          ))}
          {a.addresses && (
            <aside className="panel-blue" style={{ borderRadius: 22 }}>
              <h2 className="display" style={{ fontSize: 20, marginBottom: 12 }}>Mes adresses</h2>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
                {a.addresses.map((ad, i) => (
                  <li key={i} style={{ padding: 12, borderRadius: 14, background: "rgba(255,255,255,.12)" }}>
                    <span className="eyebrow" style={{ color: "#DCE8F7" }}>{ad.kind}</span>
                    <strong style={{ display: "block", marginTop: 4 }}>{ad.name}</strong>
                  </li>
                ))}
              </ul>
            </aside>
          )}
          <p className="script" style={{ fontSize: 44, lineHeight: 1, color: "var(--navy)" }}>{site.name}</p>
        </article>
        {others.length > 0 && (
          <nav aria-label="À lire aussi" className="panel" style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
            <span className="eyebrow muted">À lire aussi</span>
            {others.map((o) => <Link key={o.slug} href={`/journal/${o.slug}`} className="btn btn-primary">{o.title} — {o.subtitle}</Link>)}
          </nav>
        )}
        <Footer s={site} />
      </main>
    </>
  );
}
