"use client";

import { useState, type FormEvent } from "react";
import type { Site } from "@/content/site";

// Étape 1 : le formulaire ouvre la messagerie avec la demande pré-remplie vers l’adresse de gestion.
// Étape 5 : il enregistrera la demande dans l’espace manager et enverra un email automatique.
export default function ContactForm({ data, email }: { data: Site["contact"]; email: string }) {
  const [univers, setUnivers] = useState<string>(data.univers[0]);
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Collaboration ${univers} — ${f.get("brand") || f.get("name")}`;
    const body = [
      `Nom : ${f.get("name")}`,
      `Marque : ${f.get("brand")}`,
      `Email : ${f.get("email")}`,
      `Univers : ${univers}`,
      `Budget : ${f.get("budget")}`,
      "",
      `${f.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <fieldset style={{ border: 0, margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
        <legend className="eyebrow" style={{ marginBottom: 8 }}>Univers</legend>
        {data.univers.map((u) => (
          <button
            key={u} type="button" aria-pressed={u === univers} onClick={() => setUnivers(u)}
            className={`btn ${u === univers ? "btn-white" : "btn-ghost-light"}`}
          >
            {u}
          </button>
        ))}
      </fieldset>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
        <label className="field">Nom<input name="name" required autoComplete="name" /></label>
        <label className="field">Marque<input name="brand" autoComplete="organization" /></label>
        <label className="field">Email<input name="email" type="email" required autoComplete="email" /></label>
        <label className="field">Budget
          <select name="budget" defaultValue={data.budgets[0]}>
            {data.budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
      </div>
      <label className="field">Votre projet<textarea name="message" rows={4} required /></label>
      <label style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 12, lineHeight: 1.5 }}>
        <input type="checkbox" required style={{ width: 18, height: 18, marginTop: 1 }} />
        J’accepte que mes informations soient utilisées pour répondre à ma demande.
      </label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <button type="submit" className="btn btn-white">Envoyer ma demande</button>
        <a href={`mailto:${email}`} style={{ color: "#fff", fontWeight: 700, fontSize: 13, padding: "12px 0" }}>{email}</a>
      </div>
      {sent && <p role="status" className="form-note">Votre messagerie s’est ouverte avec la demande pré-remplie : il ne reste qu’à l’envoyer.</p>}
    </form>
  );
}
