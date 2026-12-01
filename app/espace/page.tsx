import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import TopBar from "@/components/TopBar";

export const metadata: Metadata = { title: "Espace membre", robots: { index: false } };

// Étape 2 : connexion (Eviny / manager) avec Supabase, puis l’éditeur « Modifier le site ».
export default function EspacePage() {
  return (
    <>
      <TopBar />
      <main className="page" style={{ maxWidth: 560, minHeight: "70vh", justifyContent: "center" }}>
        <section className="panel" style={{ display: "flex", flexDirection: "column", gap: 14, textAlign: "center", alignItems: "center" }}>
          <p className="script" style={{ fontSize: 52, lineHeight: 1, color: "var(--navy)" }}>{site.name}</p>
          <h1 className="display" style={{ fontSize: 24, color: "var(--navy)" }}>Espace membre</h1>
          <p className="muted" style={{ lineHeight: 1.6 }}>La connexion pour Eviny et sa manager arrive à la prochaine étape : dépôt des vidéos et photos, modification de tous les textes, demandes de collaboration et stats.</p>
          <Link href="/" className="btn btn-primary">Retour au site</Link>
        </section>
      </main>
    </>
  );
}
