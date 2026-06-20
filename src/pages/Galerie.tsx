import { useState } from "react";
import hero from "@/assets/hero.jpg";
import ambiance from "@/assets/ambiance.jpg";
import samosa from "@/assets/dish-samosa.jpg";
import tandoori from "@/assets/dish-tandoori.jpg";
import biryani from "@/assets/dish-biryani.jpg";
import curry from "@/assets/dish-curry.jpg";
import ateliers from "@/assets/ateliers.jpg";
import "./PageShared.css";
import "./Galerie.css";

type Cat = "Tous" | "Plats" | "Salle" | "Ambiance" | "Ateliers";

const PHOTOS: { src: string; cat: Cat; span?: "tall" | "wide" }[] = [
  { src: hero, cat: "Ambiance", span: "wide" },
  { src: samosa, cat: "Plats", span: "tall" },
  { src: ambiance, cat: "Salle" },
  { src: tandoori, cat: "Plats" },
  { src: biryani, cat: "Plats", span: "tall" },
  { src: ateliers, cat: "Ateliers", span: "wide" },
  { src: curry, cat: "Plats" },
  { src: ambiance, cat: "Ambiance" },
  { src: hero, cat: "Salle", span: "tall" },
  { src: ateliers, cat: "Ateliers" },
];

const CATS: Cat[] = ["Tous", "Plats", "Salle", "Ambiance", "Ateliers"];

export default function Galerie() {
  const [cat, setCat] = useState<Cat>("Tous");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const visible = PHOTOS.filter((p) => cat === "Tous" || p.cat === cat);

  return (
    <div>
      <section className="lb-page-hero" style={{ backgroundImage: `url(${ambiance})` }}>
        <div className="lb-page-hero-overlay" />
        <div className="lb-container lb-page-hero-inner">
          <span className="lb-eyebrow gold">Galerie</span>
          <h1>L'univers du Bangalore<br/>en images.</h1>
        </div>
      </section>

      <section className="lb-section">
        <div className="lb-container">
          <div className="lb-gal-filters">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`lb-gal-filter ${cat === c ? "is-active" : ""}`}
              >{c}</button>
            ))}
          </div>

          <div className="lb-gal-grid">
            {visible.map((p, i) => (
              <button
                key={i}
                className={`lb-gal-item ${p.span || ""}`}
                onClick={() => setLightbox(p.src)}
                style={{ backgroundImage: `url(${p.src})` }}
                aria-label="Agrandir l'image"
              />
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="lb-lightbox" onClick={() => setLightbox(null)}>
          <button className="lb-lightbox-close" onClick={() => setLightbox(null)}>×</button>
          <img src={lightbox} alt="" />
        </div>
      )}
    </div>
  );
}
