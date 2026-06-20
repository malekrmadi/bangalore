import ambiance from "@/assets/ambiance.jpg";
import "./PageShared.css";
import "./Contact.css";

export default function Contact() {
  return (
    <div>
      <section className="lb-page-hero" style={{ backgroundImage: `url(${ambiance})` }}>
        <div className="lb-page-hero-overlay" />
        <div className="lb-container lb-page-hero-inner">
          <span className="lb-eyebrow gold">Contact</span>
          <h1>Venez nous rencontrer.</h1>
        </div>
      </section>

      <section className="lb-section">
        <div className="lb-container lb-contact-grid">
          <div className="lb-contact-info">
            <div className="lb-contact-block">
              <span className="lb-eyebrow">Adresse</span>
              <p>197 avenue de la Division Leclerc<br/>92290 Châtenay-Malabry</p>
            </div>
            <div className="lb-contact-block">
              <span className="lb-eyebrow">Téléphone</span>
              <p><a href="tel:0141285895">01 41 28 58 95</a></p>
            </div>
            <div className="lb-contact-block">
              <span className="lb-eyebrow">Mail ateliers</span>
              <p><a href="mailto:helena.alam.official@gmail.com">helena.alam.official@gmail.com</a></p>
            </div>
            <div className="lb-contact-block">
              <span className="lb-eyebrow">Horaires</span>
              <p>
                Lundi · 11h30–15h / 18h30–22h30<br/>
                Mardi · Fermé<br/>
                Mer–Dim · 11h30–15h / 18h30–22h30
              </p>
            </div>
            <div className="lb-contact-block">
              <span className="lb-eyebrow">Réseaux</span>
              <div className="lb-socials">
                <a href="https://instagram.com/lebangalore.restaurant" target="_blank" rel="noopener">Instagram</a>
                <a href="https://tiktok.com/@restaurant.lebangalore" target="_blank" rel="noopener">TikTok</a>
                <a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a>
              </div>
            </div>
            <div className="lb-contact-actions">
              <a href="tel:0141285895" className="lb-btn lb-btn-primary">Appeler</a>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=197+avenue+de+la+Division+Leclerc+92290+Châtenay-Malabry"
                target="_blank" rel="noopener"
                className="lb-btn lb-btn-dark"
              >Itinéraire</a>
            </div>
          </div>

          <div className="lb-contact-map">
            <iframe
              title="Carte Le Bangalore"
              src="https://www.google.com/maps?q=197+avenue+de+la+Division+Leclerc+92290+Ch%C3%A2tenay-Malabry&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
