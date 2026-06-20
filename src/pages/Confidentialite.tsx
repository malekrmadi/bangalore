import "./PageShared.css";
import "./Legal.css";

export default function Confidentialite() {
  return (
    <div>
      <section className="lb-page-hero" style={{ background: "var(--lb-primary)" }}>
        <div className="lb-container lb-page-hero-inner">
          <span className="lb-eyebrow gold">Vie privée</span>
          <h1>Politique de confidentialité</h1>
        </div>
      </section>
      <section className="lb-section lb-legal">
        <div className="lb-container">
          <h2>Données collectées</h2>
          <p>Le restaurant Le Bangalore ne collecte que les données strictement nécessaires aux réservations et demandes via les formulaires du site.</p>

          <h2>Utilisation</h2>
          <p>Les informations transmises sont utilisées uniquement pour répondre à votre demande et ne sont jamais cédées à des tiers.</p>

          <h2>Cookies</h2>
          <p>Le site n'utilise pas de cookies de suivi publicitaire.</p>

          <h2>Vos droits</h2>
          <p>Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Contactez-nous à helena.alam.official@gmail.com.</p>
        </div>
      </section>
    </div>
  );
}
