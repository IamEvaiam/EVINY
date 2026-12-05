import type { Metadata } from "next";
import TopBar from "@/components/TopBar";
import Espace from "@/components/Espace";

export const metadata: Metadata = { title: "Espace membre", robots: { index: false } };

// Espace membre : Eviny (créatrice) et Blooe Society (manager).
// La connexion se fait dans le navigateur ; les données sont protégées par les règles Supabase.
export default function EspacePage() {
  return (
    <>
      <TopBar />
      <main className="page" style={{ minHeight: "75vh", justifyContent: "center" }}>
        <Espace />
      </main>
    </>
  );
}
