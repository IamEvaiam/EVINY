import Link from "next/link";
import { site } from "@/content/site";

export default function TopBar() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="script" style={{ fontSize: 34, lineHeight: 1, color: "var(--ink)" }} aria-label={`${site.name} — accueil`}>{site.name}</Link>
        <nav aria-label="Navigation">
          <Link href="/#univers">Univers</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/stats">Stats</Link>
          <Link href="/#contact" className="btn btn-primary" style={{ padding: "0 18px" }}>Collaborer</Link>
        </nav>
      </div>
    </header>
  );
}
