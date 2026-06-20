import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="lb-footer">
      <div className="lb-container lb-footer-grid">
        <div>
          <div className="lb-footer-brand">
            <span className="lb-footer-mark">B</span>
            <div>
              <div className="lb-footer-name">Le Bangalore</div>
              <div className="lb-footer-tag">Cuisine indienne authentique</div>
            </div>
          </div>
          <p className="lb-footer-about">
            Depuis 17 ans, une cuisine généreuse et familiale au cœur de Châtenay-Malabry.
          </p>
        </div>

        <div>
          <h4 className="lb-footer-title">Navigation</h4>
          <ul className="lb-footer-list">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/restaurant">Le Restaurant</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/galerie">Galerie</Link></li>
            <li><Link to="/ateliers">Ateliers</Link></li>
            <li><Link to="/privatisation">Privatisation</Link></li>
            <li><Link to="/avis">Avis clients</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="lb-footer-title">Nous trouver</h4>
          <ul className="lb-footer-list">
            <li>197 avenue de la Division Leclerc</li>
            <li>92290 Châtenay-Malabry</li>
            <li><a href="tel:0141285895">01 41 28 58 95</a></li>
            <li><a href="mailto:helena.alam.official@gmail.com">helena.alam.official@gmail.com</a></li>
          </ul>
        </div>

        <div>
          <h4 className="lb-footer-title">Suivez-nous</h4>
          <ul className="lb-footer-list">
            <li><a href="https://instagram.com/lebangalore.restaurant" target="_blank" rel="noopener">Instagram</a></li>
            <li><a href="https://tiktok.com/@restaurant.lebangalore" target="_blank" rel="noopener">TikTok</a></li>
            <li><a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a></li>
          </ul>
          <h4 className="lb-footer-title" style={{ marginTop: 24 }}>Horaires</h4>
          <ul className="lb-footer-list small">
            <li>Lun · 11h30–15h / 18h30–22h30</li>
            <li>Mar · Fermé (ateliers)</li>
            <li>Mer–Dim · 11h30–15h / 18h30–22h30</li>
          </ul>
        </div>
      </div>

      <div className="lb-footer-bottom">
        <div className="lb-container lb-footer-legal">
          <span>© {new Date().getFullYear()} Le Bangalore — Tous droits réservés</span>
          <span>
            <Link to="/mentions-legales">Mentions légales</Link>
            <span className="dot">·</span>
            <Link to="/confidentialite">Politique de confidentialité</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
