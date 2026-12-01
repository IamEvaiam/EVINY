"use client";

import { useState } from "react";
import type { Site } from "@/content/site";
import { Pic } from "./Pic";
import { Play } from "./Icons";

export default function Videography({ data }: { data: Site["videography"] }) {
  const [active, setActive] = useState(0);
  const cat = data.categories[active];
  return (
    <section aria-labelledby="t-video" className="panel" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <h2 id="t-video" className="display" style={{ fontSize: 30, color: "var(--navy)" }}>{data.title}</h2>
        <div role="tablist" aria-label="Catégories de vidéos" className="tabs">
          {data.categories.map((c, i) => (
            <button
              key={c.key} type="button" role="tab" aria-selected={i === active}
              className={`btn ${i === active ? "btn-primary" : "btn-ghost"}`} onClick={() => setActive(i)}
            >
              {c.key}
            </button>
          ))}
        </div>
      </div>
      <p className="serif" style={{ fontSize: 22, fontStyle: "italic", color: "var(--blue-mid)" }}>{cat.title}</p>
      <div role="tabpanel" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: 12 }}>
        {cat.items.map((it, i) => (
          <figure key={`${cat.key}-${i}`} className="tile" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Pic img={it.img} style={{ aspectRatio: "9 / 16" }} ecg={!it.img && cat.key === "Santé"}>
              <span style={{ position: "absolute", left: "50%", top: "50%", width: 40, height: 40, margin: "-20px 0 0 -20px", borderRadius: "50%", background: "rgba(255,255,255,.9)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--navy)" }}>
                <Play />
              </span>
            </Pic>
            <figcaption style={{ fontSize: 11, fontWeight: 700, textAlign: "center" }}>{it.client}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
