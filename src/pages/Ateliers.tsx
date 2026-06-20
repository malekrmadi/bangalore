import ateliersImg from "@/assets/ateliers.jpg";
import "./PageShared.css";
import "./Ateliers.css";

const STEPS = [
  { n: "01", t: "Accueil & présentation", d: "Échanges autour des épices et du menu du jour." },
  { n: "02", t: "Atelier guidé", d: "Préparation pas à pas de 2 à 3 recettes indiennes." },
  { n: "03", t: "Dégustation", d: "On passe à table : on déguste, on partage, on discute." },
];

const INCLUDED = [
  "Atelier guidé en petit comité",
  "Dégustation complète sur place",
  "Fiche recette à emporter",
  "Photo souvenir de votre atelier",
];

export default function Ateliers() {
  return (
    <div>
      <section className="lb-page-hero" style={{ backgroundImage: `url(${ateliersImg})` }}>
        <div className="lb-page-hero-overlay" />
        <div className="lb-container lb-page-hero-inner">
          <span className="lb-eyebrow gold">L'expérience signature</span>
          <h1>Ateliers de cuisine<br/>du mardi.</h1>
        </div>
      </section>

      <section className="lb-section lb-at-intro">
        <div className="lb-container lb-at-intro-grid">
          <div>
            <span className="lb-eyebrow">Présentation</span>
            <h2>Bien plus qu'un cours,<br/>une expérience immersive.</h2>
            <div className="lb-divider" />
            <p>
              Chaque mardi, Le Bangalore ouvre sa cuisine. En petit groupe de 5 à 10
              personnes, plongez dans les gestes, les épices et les secrets d'une
              cuisine indienne authentique — guidés pas à pas par notre équipe,
              dans un esprit convivial et chaleureux.
            </p>
            <p>
              Un moment unique pour découvrir, apprendre et savourer, que vous
              soyez curieux débutant ou passionné averti.
            </p>
          </div>
          <div className="lb-at-facts">
            <div><strong>5 → 10</strong><span>Personnes par session</span></div>
            <div><strong>2</strong><span>Sessions le mardi</span></div>
            <div><strong>3</strong><span>Recettes préparées</span></div>
            <div><strong>2h30</strong><span>Atelier + dégustation</span></div>
          </div>
        </div>
      </section>

      <section className="lb-section lb-at-steps">
        <div className="lb-container">
          <div className="lb-section-head center">
            <span className="lb-eyebrow gold">Déroulement</span>
            <h2>Trois temps pour un voyage gourmand.</h2>
          </div>
          <div className="lb-steps">
            {STEPS.map((s) => (
              <div key={s.n} className="lb-step">
                <div className="lb-step-num">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lb-section lb-at-incl">
        <div className="lb-container lb-at-incl-grid">
          <div>
            <span className="lb-eyebrow">Inclus dans l'atelier</span>
            <h2>Tout ce qu'il faut pour profiter,<br/>rien à prévoir.</h2>
          </div>
          <ul className="lb-incl-list">
            {INCLUDED.map((i) => (
              <li key={i}><span>✓</span> {i}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lb-at-cta">
        <div className="lb-container lb-at-cta-inner">
          <span className="lb-eyebrow gold">Réservation</span>
          <h2>Réservez votre place<br/>pour le prochain mardi.</h2>
          <p>Les ateliers se réservent exclusivement par mail. Précisez la date souhaitée et le nombre de participants — nous revenons vers vous très vite.</p>
          <a href="mailto:helena.alam.official@gmail.com?subject=Réservation atelier cuisine" className="lb-btn lb-btn-primary lb-btn-xl">
            helena.alam.official@gmail.com
          </a>
        </div>
      </section>
    </div>
  );
}
