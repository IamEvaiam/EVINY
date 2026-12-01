import type { Metadata } from "next";
import { site } from "@/content/site";
import TopBar from "@/components/TopBar";
import { Footer } from "@/components/Home";

export const metadata: Metadata = { title: "Mentions légales" };

// À compléter avant la mise en ligne (éditeur, hébergeur, données personnelles).
export default function LegalPage() {
  const blocks = [
    { h: "Éditeur du site", t: `[Nom et prénom ou raison sociale], [adresse], [SIRET si micro-entreprise]. Contact : ${site.email}.` },
    { h: "Hébergement", t: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis." },
    { h: "Propriété intellectuelle", t: `Les photos, vidéos et textes de ce site appartiennent à ${site.name}. Toute reproduction sans autorisation est interdite.` },
    { h: "Données personnelles", t: `Les informations envoyées via le formulaire de contact servent uniquement à répondre aux demandes de collaboration. Elles ne sont ni revendues ni cédées. Vous pouvez demander leur suppression à ${site.email}.` },
  ];
  return (
    <>
      <TopBar />
      <main className="page" style={{ maxWidth: 860 }}>
        <article className="panel" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <h1 className="serif" style={{ fontSize: 52 }}>Mentions légales</h1>
          {blocks.map((b) => (
            <section key={b.h}>
              <h2 className="display" style={{ fontSize: 18, color: "var(--navy)", marginBottom: 6 }}>{b.h}</h2>
              <p className="muted" style={{ lineHeight: 1.7 }}>{b.t}</p>
            </section>
          ))}
        </article>
        <Footer s={site} />
      </main>
    </>
  );
}
