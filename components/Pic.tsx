import type { CSSProperties, ReactNode } from "react";
import type { Img } from "@/content/site";
import { Ecg } from "./Icons";

/** Photo arrondie, ou emplacement rayé tant que la photo n’est pas déposée */
export function Pic({ img, label, style, className = "", ecg, children }: {
  img: Img | null; label?: string; style?: CSSProperties; className?: string; ecg?: boolean; children?: ReactNode;
}) {
  return (
    <div className={`round ${img ? "" : "placeholder"} ${className}`} style={{ position: "relative", ...style }}>
      {img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="photo" src={img.src} alt={img.alt} loading="lazy" style={img.pos ? { objectPosition: img.pos } : undefined} />
      ) : (
        <>
          {ecg && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><Ecg /></div>}
          {label && <span className="placeholder-label">{label}</span>}
        </>
      )}
      {children}
    </div>
  );
}

export function Polaroid({ img, style, className = "" }: { img: Img | null; style?: CSSProperties; className?: string }) {
  return (
    <div className={`polaroid abs ${className}`} style={style}>
      {img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img.src} alt={img.alt} loading="lazy" style={img.pos ? { objectPosition: img.pos } : undefined} />
      ) : (
        <div className="placeholder" style={{ width: "100%", height: "100%" }} />
      )}
    </div>
  );
}
