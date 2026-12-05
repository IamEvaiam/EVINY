"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { changePassword, getMyProfile, getSession, isConfigured, listProfiles, signIn, signOut, type Profile, type Session } from "@/lib/auth";
import { User } from "./Icons";

type State =
  | { step: "loading" }
  | { step: "login"; error?: string }
  | { step: "password"; session: Session; profile: Profile; error?: string }
  | { step: "noaccess"; session: Session }
  | { step: "ready"; session: Session; profile: Profile; team: Profile[] };

const roleLabel = { manager: "Manager · Blooe Society", creatrice: "Créatrice" } as const;

// Ce que chaque rôle trouvera dans son espace. « soon » = arrive à une prochaine étape.
const sections = {
  manager: [
    { title: "Modifier le site", text: "Tous les textes, photos, tarifs et stats du site.", soon: "Étape 3" },
    { title: "Contenus d’Eviny", text: "Valider et publier les vidéos et photos qu’elle dépose.", soon: "Étape 4" },
    { title: "Demandes de collab", text: "Les messages des marques reçus via le formulaire et par email.", soon: "Étape 5" },
    { title: "Stats", text: "Instagram, TikTok et YouTube mis à jour automatiquement.", soon: "Étape 6" },
  ],
  creatrice: [
    { title: "Déposer mes contenus", text: "Envoyer mes vidéos et photos pour le portfolio.", soon: "Étape 4" },
    { title: "Modifier mes textes", text: "Ma bio, mes univers, mes articles du Journal.", soon: "Étape 3" },
    { title: "Mes stats", text: "Mes chiffres à jour, prêts à partager aux marques.", soon: "Étape 6" },
  ],
};

export default function Espace() {
  const [state, setState] = useState<State>({ step: "loading" });
  const [busy, setBusy] = useState(false);

  async function load(session: Session | null) {
    if (!session) return setState({ step: "login" });
    try {
      const profile = await getMyProfile(session);
      if (!profile) return setState({ step: "noaccess", session });
      if (profile.must_change_password) return setState({ step: "password", session, profile });
      const team = profile.role === "manager" ? await listProfiles(session) : [profile];
      setState({ step: "ready", session, profile, team });
    } catch {
      setState({ step: "login", error: "Ta session a expiré, reconnecte-toi." });
    }
  }

  useEffect(() => {
    if (!isConfigured()) return;
    let alive = true;
    getSession().then((s) => { if (alive) load(s); });
    return () => { alive = false; };
  }, []);

  async function onLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    try {
      const s = await signIn(String(f.get("email")), String(f.get("password")));
      await load(s);
    } catch {
      setState({ step: "login", error: "Email ou mot de passe incorrect." });
    } finally {
      setBusy(false);
    }
  }

  async function onPassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.step !== "password") return;
    const f = new FormData(e.currentTarget);
    const p1 = String(f.get("p1")), p2 = String(f.get("p2"));
    if (p1.length < 10) return setState({ ...state, error: "10 caractères minimum." });
    if (p1 !== p2) return setState({ ...state, error: "Les deux mots de passe ne sont pas identiques." });
    setBusy(true);
    try {
      await changePassword(state.session, p1);
      await load(state.session);
    } catch (err) {
      setState({ ...state, error: err instanceof Error && /weak|short|pwned/i.test(err.message) ? "Mot de passe trop simple, choisis-en un autre." : "Le changement n’a pas marché, réessaie." });
    } finally {
      setBusy(false);
    }
  }

  async function onLogout() {
    const s = state.step === "ready" || state.step === "password" || state.step === "noaccess" ? state.session : null;
    await signOut(s);
    setState({ step: "login" });
  }

  if (!isConfigured()) {
    return <Card title="Espace membre"><p className="muted">La connexion n’est pas encore configurée sur ce site.</p></Card>;
  }

  if (state.step === "loading") {
    return <Card title="Espace membre"><p className="muted" role="status">Chargement…</p></Card>;
  }

  if (state.step === "login") {
    return (
      <Card title="Connexion">
        <form onSubmit={onLogin} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Field label="Email" name="email" type="email" autoComplete="email" />
          <Field label="Mot de passe" name="password" type="password" autoComplete="current-password" />
          {state.error && <p role="alert" style={{ color: "#9A3B3B", fontSize: 14, fontWeight: 600 }}>{state.error}</p>}
          <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? "Connexion…" : "Se connecter"}</button>
          <p className="muted" style={{ fontSize: 13, lineHeight: 1.5 }}>Mot de passe oublié ? Demande à ta manager de le réinitialiser.</p>
        </form>
      </Card>
    );
  }

  if (state.step === "password") {
    return (
      <Card title={`Bienvenue ${state.profile.display_name}`}>
        <p className="muted" style={{ lineHeight: 1.6 }}>Pour ta première connexion, choisis ton propre mot de passe (10 caractères minimum).</p>
        <form onSubmit={onPassword} style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
          <Field label="Nouveau mot de passe" name="p1" type="password" autoComplete="new-password" />
          <Field label="Confirme-le" name="p2" type="password" autoComplete="new-password" />
          {state.error && <p role="alert" style={{ color: "#9A3B3B", fontSize: 14, fontWeight: 600 }}>{state.error}</p>}
          <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? "Enregistrement…" : "Enregistrer"}</button>
        </form>
      </Card>
    );
  }

  if (state.step === "noaccess") {
    return (
      <Card title="Accès non activé">
        <p className="muted" style={{ lineHeight: 1.6 }}>Ce compte n’a pas encore d’accès à l’espace membre. Contacte Blooe Society.</p>
        <button type="button" className="btn btn-ghost" onClick={onLogout} style={{ marginTop: 12 }}>Se déconnecter</button>
      </Card>
    );
  }

  const { profile, team } = state;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, width: "100%" }}>
      <section className="panel-blue" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div>
          <p className="eyebrow" style={{ color: "#DCE8F7" }}>{roleLabel[profile.role]}</p>
          <h1 className="serif" style={{ fontSize: 48, lineHeight: 1.05, marginTop: 6 }}>Bonjour {profile.display_name}</h1>
          <p style={{ marginTop: 6, fontSize: 14, color: "#DCE8F7" }}>{profile.email}</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link href="/" className="btn btn-white">Voir le site</Link>
          <button type="button" className="btn btn-ghost-light" onClick={onLogout}>Se déconnecter</button>
        </div>
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
        {sections[profile.role].map((s) => (
          <article key={s.title} className="panel" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 8 }}>
            <span className="stamp" style={{ alignSelf: "flex-start", color: "#127C86", fontSize: 10, padding: "4px 10px" }}>Bientôt · {s.soon}</span>
            <h2 className="display" style={{ fontSize: 20, color: "var(--navy)" }}>{s.title}</h2>
            <p className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>{s.text}</p>
          </article>
        ))}
      </div>

      {profile.role === "manager" && (
        <section className="panel" aria-labelledby="t-team">
          <h2 id="t-team" className="display" style={{ fontSize: 20, color: "var(--navy)", marginBottom: 12 }}>Comptes</h2>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
            {team.map((m) => (
              <li key={m.id} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, padding: "12px 14px", borderRadius: 14, background: "var(--sky)", fontSize: 14 }}>
                <span><strong>{m.display_name}</strong> · {m.email}</span>
                <span style={{ fontWeight: 700, color: "var(--blue)" }}>{roleLabel[m.role]}{m.must_change_password ? " · 1re connexion en attente" : ""}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="panel" style={{ width: "100%", maxWidth: 460, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span className="member-link" style={{ position: "static" }}><User /></span>
        <h1 className="display" style={{ fontSize: 24, color: "var(--navy)" }}>{title}</h1>
      </div>
      {children}
    </section>
  );
}

function Field({ label, name, type, autoComplete }: { label: string; name: string; type: string; autoComplete: string }) {
  return (
    <label className="field" style={{ color: "var(--ink)" }}>
      {label}
      <input name={name} type={type} required autoComplete={autoComplete} style={{ border: "1px solid var(--line)" }} />
    </label>
  );
}
