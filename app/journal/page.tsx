import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { articles } from "@/content/articles";
import TopBar from "@/components/TopBar";
import { Pic } from "@/components/Pic";
import { Arrow } from "@/components/Icons";
import { Footer } from "@/components/Home";

export const metadata: Metadata = { title: "Journal" };

export default function JournalPage() {
  return (
    <>
      <TopBar />
      <main className="page">
        <h1 className="section-title-light" style={{ marginTop: 14 }}>
          <span className="serif" style={{ fontSize: 64 }}>Le Journal</span>
          <span className="display" style={{ fontSize: 22 }}>carnets de voyage & côté blouse</span>
        </h1>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 18 }}>
          {articles.map((a) => (
            <article key={a.slug} className="panel lift" style={{ display: "flex", flexDirection: "column", gap: 12, padding: 20 }}>
              <Pic img={a.cover} ecg={!a.cover} label={a.cover ? undefined : "[Photo à déposer]"} style={{ height: 230, borderRadius: 22 }} />
              <p className="eyebrow" style={{ color: "var(--teal-ink)" }}>{a.category} · {a.readingTime} · {a.date}</p>
              <h2 style={{ display: "flex", flexDirection: "column", lineHeight: 0.95 }}>
                <span className="display" style={{ fontSize: 28, color: "var(--navy)" }}>{a.title}</span>
                <span className="serif" style={{ fontSize: 24 }}>{a.subtitle}</span>
              </h2>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.6 }}>{a.excerpt}</p>
              <Link href={`/journal/${a.slug}`} className="btn btn-primary" style={{ alignSelf: "flex-start", marginTop: "auto" }}>Lire <Arrow size={14} /></Link>
            </article>
          ))}
        </div>
        <Footer s={site} />
      </main>
    </>
  );
}
