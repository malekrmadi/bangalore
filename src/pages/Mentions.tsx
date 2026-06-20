import "./PageShared.css";
import "./Legal.css";

export default function Mentions() {
  return (
    <div>
      <section className="lb-page-hero" style={{ background: "var(--lb-primary)" }}>
        <div className="lb-container lb-page-hero-inner">
          <span className="lb-eyebrow gold">Informations</span>
          <h1>Mentions légales</h1>
        </div>
      </section>
      <section className="lb-section lb-legal">
        <div className="lb-container">
          <h2>Éditeur</h2>
          <p>Restaurant Le Bangalore<br/>197 avenue de la Division Leclerc<br/>92290 Châtenay-Malabry<br/>Téléphone : 01 41 28 58 95</p>

          <h2>Hébergement</h2>
          <p>Site hébergé par l'éditeur du site.</p>

          <h2>Propriété intellectuelle</h2>
          <p>L'ensemble des contenus du site (textes, images, logos) est la propriété exclusive du restaurant Le Bangalore. Toute reproduction sans autorisation préalable est interdite.</p>

          <h2>Crédits photos</h2>
          <p>Photographies illustratives — restaurant Le Bangalore.</p>
        </div>
      </section>
    </div>
  );
}
