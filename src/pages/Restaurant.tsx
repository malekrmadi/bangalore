import ambiance from "@/assets/ambiance.jpg";
import hero from "@/assets/hero.jpg";
import ateliers from "@/assets/ateliers.jpg";
import "./PageShared.css";
import "./Restaurant.css";

const BLOCKS = [
  {
    eyebrow: "Notre histoire",
    title: "17 ans au service d'une cuisine partagée.",
    text: `Depuis 17 ans, Le Bangalore fait voyager ses invités au cœur de l'Inde, avec une cuisine généreuse et familiale, pensée pour être partagée. Ici, on vient autant pour bien manger que pour vivre un moment chaleureux, comme chez des amis.`,
    img: hero,
  },
  {
    eyebrow: "Notre philosophie",
    title: "La tradition, sans formalité.",
    text: `Notre philosophie est simple : respecter les traditions indiennes tout en les rendant accessibles à tous, dans un esprit de convivialité et de partage. Chaque plat est préparé avec sincérité, générosité et constance dans le goût.`,
    img: ambiance,
  },
  {
    eyebrow: "Inspiration culinaire",
    title: "Des recettes venues de toute l'Inde.",
    text: `La carte du Bangalore puise son inspiration dans les grandes régions de l'Inde, en mêlant recettes familiales, spécialités tandoori et currys emblématiques, adaptés aux palais curieux comme aux amateurs avertis.`,
    img: ateliers,
  },
];

export default function Restaurant() {
  return (
    <div>
      {/* Page hero */}
      <section
        className="lb-page-hero"
        style={{ backgroundImage: `url(${ambiance})` }}
      >
        <div className="lb-page-hero-overlay" />
        <div className="lb-container lb-page-hero-inner">
          <span className="lb-eyebrow gold">Le restaurant</span>
          <h1>Une maison indienne,<br/>chaleureuse et raffinée.</h1>
        </div>
      </section>

      {BLOCKS.map((b, i) => (
        <section key={b.title} className={`lb-story ${i % 2 ? "reverse" : ""}`}>
          <div className="lb-container lb-story-grid">
            <div
              className="lb-story-img"
              style={{ backgroundImage: `url(${b.img})` }}
            />
            <div className="lb-story-text">
              <span className="lb-eyebrow">{b.eyebrow}</span>
              <h2>{b.title}</h2>
              <div className="lb-divider" />
              <p>{b.text}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="lb-section lb-engage">
        <div className="lb-container lb-engage-grid">
          <div className="lb-engage-card">
            <span className="lb-eyebrow">Ambiance</span>
            <h3>Une atmosphère apaisante.</h3>
            <p>
              L'ambiance se veut chaleureuse, colorée et dépaysante, avec une lumière
              douce, des parfums d'épices et une atmosphère conviviale, confortable
              et apaisante.
            </p>
          </div>
          <div className="lb-engage-card dark">
            <span className="lb-eyebrow gold">Engagement qualité</span>
            <h3>Des produits choisis,<br/>un accueil sincère.</h3>
            <p>
              Le Bangalore s'engage à travailler des produits sélectionnés avec soin,
              des épices authentiques et des préparations faites maison. L'accueil
              est au cœur de l'expérience, avec une équipe attentive, souriante
              et disponible.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
