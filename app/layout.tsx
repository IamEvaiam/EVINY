import type { Metadata } from "next";
// Polices hébergées avec le site (aucun appel à Google depuis le navigateur des visiteurs)
import "@fontsource-variable/montserrat";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "@fontsource/mr-dafoe";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { default: `${site.name} — Portfolio créatrice UGC`, template: `%s · ${site.name}` },
  description: `${site.hero.role} · ${site.hero.facets}. Voyage, santé, sportswear et cheveux.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
