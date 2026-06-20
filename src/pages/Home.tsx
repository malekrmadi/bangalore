import { Link } from "react-router-dom";
import heroImg from "@/assets/hero.jpg";
import samosa from "@/assets/dish-samosa.jpg";
import tandoori from "@/assets/dish-tandoori.jpg";
import biryani from "@/assets/dish-biryani.jpg";
import curry from "@/assets/dish-curry.jpg";
import ambiance from "@/assets/ambiance.jpg";
import ateliersImg from "@/assets/ateliers.jpg";
import "./Home.css";

const DISHES = [
  { img: samosa, name: "Samossas croustillants", tag: "Entrée signature" },
  { img: tandoori, name: "Tandoori savoureux", tag: "Grillade au four d'argile" },
  { img: biryani, name: "Biriani parfumé", tag: "Riz basmati & épices" },
  { img: curry, name: "Currys généreux", tag: "Tradition familiale" },
];

export default function Home() {
  return (
    <div className="lb-home">
      {/* HERO */}
      <section className="lb-hero">
        <div
          className="lb-hero-bg"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        <div className="lb-hero-overlay" />
        <div className="lb-container lb-hero-inner lb-fade">
          <span className="lb-hero-eyebrow">Restaurant indien · Châtenay-Malabry</span>
          <h1 className="lb-hero-title">Le Bangalore</h1>
          <p className="lb-hero-sub">Cuisine authentique indienne</p>
          <div className="lb-hero-cta">
            <Link to="/menu" className="lb-btn lb-btn-primary">Voir le menu</Link>
            <a href="tel:0141285895" className="lb-btn lb-btn-ghost">Réserver une table</a>
          </div>
          <div className="lb-hero-meta">
            <span>★ ★ ★ ★ ★</span>
            <span className="dot">·</span>
            <span>17 ans d'authenticité</span>
            <span className="dot">·</span>
            <span>Ateliers chaque mardi</span>
          </div>
        </div>
        <div className="lb-hero-scroll"><span /></div>
      </section>

      {/* PRESENTATION */}
      <section className="lb-section lb-presentation">
        <div className="lb-container lb-grid-2">
          <div>
            <span className="lb-eyebrow">Bienvenue</span>
            <h2>Un voyage gourmand<br/>au cœur de l'Inde.</h2>
            <div className="lb-divider" />
          </div>
          <p className="lb-lead">
            Depuis dix-sept ans, Le Bangalore fait voyager ses invités au cœur de l'Inde
            à travers une cuisine généreuse, familiale et authentique. Dans un cadre
            chaleureux et raffiné, le restaurant propose une expérience conviviale,
            gourmande et dépaysante, pensée pour faire de chaque repas un vrai moment
            de partage.
          </p>
        </div>
      </section>

      {/* SPECIALITES */}
      <section className="lb-section lb-specialites">
        <div className="lb-container">
          <div className="lb-section-head">
            <span className="lb-eyebrow">Nos spécialités</span>
            <h2>La richesse de la gastronomie indienne.</h2>
            <p className="lb-section-intro">
              Le Bangalore vous invite à découvrir toute la richesse de la gastronomie
              indienne à travers ses samossas croustillants, ses grillades tandoori
              savoureuses, ses birianis parfumés et ses currys généreux. Entre naans
              gourmands, spécialités végétariennes et douceurs comme le kulfi ou le
              gulab jamun, chaque plat promet un véritable voyage en saveurs.
            </p>
          </div>
          <div className="lb-dishes">
            {DISHES.map((d) => (
              <article key={d.name} className="lb-dish">
                <div className="lb-dish-img" style={{ backgroundImage: `url(${d.img})` }} />
                <div className="lb-dish-body">
                  <span className="lb-dish-tag">{d.tag}</span>
                  <h3>{d.name}</h3>
                </div>
              </article>
            ))}
          </div>
          <div className="lb-center">
            <Link to="/menu" className="lb-btn lb-btn-dark">Découvrir la carte complète</Link>
          </div>
        </div>
      </section>

      {/* AMBIANCE */}
      <section className="lb-ambiance">
        <div className="lb-container lb-ambiance-grid">
          <div className="lb-ambiance-text">
            <span className="lb-eyebrow">L'ambiance</span>
            <h2>Une atmosphère chaleureuse,<br/>colorée et dépaysante.</h2>
            <div className="lb-divider" />
            <p>
              Lumière douce, parfums d'épices, accueil attentif — chaque détail invite
              au voyage. Le Bangalore se vit comme une parenthèse confortable et
              raffinée, où l'on partage bien plus qu'un repas.
            </p>
            <Link to="/galerie" className="lb-btn lb-btn-primary">Voir la galerie</Link>
          </div>
          <div className="lb-ambiance-img" style={{ backgroundImage: `url(${ambiance})` }} />
        </div>
      </section>

      {/* ATELIERS — section premium */}
      <section className="lb-ateliers-feat">
        <div
          className="lb-ateliers-bg"
          style={{ backgroundImage: `url(${ateliersImg})` }}
        />
        <div className="lb-ateliers-overlay" />
        <div className="lb-container lb-ateliers-inner">
          <span className="lb-eyebrow gold">L'expérience signature</span>
          <h2 className="lb-ateliers-title">
            Les ateliers de cuisine<br/>du <em>mardi</em>.
          </h2>
          <p className="lb-ateliers-intro">
            Chaque mardi, Le Bangalore ouvre sa cuisine. En petit groupe de 5 à 10
            personnes, plongez dans les gestes, les épices et les secrets d'une
            cuisine indienne authentique — guidés pas à pas, jusqu'à la dégustation.
          </p>
          <ul className="lb-ateliers-points">
            <li><span>•</span> Petits groupes intimistes</li>
            <li><span>•</span> 2 à 3 recettes préparées ensemble</li>
            <li><span>•</span> Dégustation et fiche recette incluses</li>
          </ul>
          <Link to="/ateliers" className="lb-btn lb-btn-primary">Découvrir les ateliers</Link>
        </div>
      </section>

      {/* RESERVATION */}
      <section className="lb-section lb-reserve">
        <div className="lb-container">
          <div className="lb-section-head center">
            <span className="lb-eyebrow">Réservations</span>
            <h2>Trois façons de profiter du Bangalore.</h2>
          </div>
          <div className="lb-cards-3">
            <div className="lb-rcard">
              <div className="lb-rcard-num">01</div>
              <h3>Réserver une table</h3>
              <p>Sur place, en salle, dans une ambiance chaleureuse.</p>
              <div className="lb-rcard-info">
                <a href="tel:0141285895">01 41 28 58 95</a>
              </div>
              <a
                href="https://www.google.com/search?q=Le+Bangalore+Ch%C3%A2tenay-Malabry"
                target="_blank" rel="noopener"
                className="lb-btn lb-btn-primary"
              >Réserver via Google</a>
            </div>
            <div className="lb-rcard featured">
              <div className="lb-rcard-num">02</div>
              <h3>Click &amp; Collect</h3>
              <p>Commandez par téléphone et venez récupérer votre repas.</p>
              <div className="lb-rcard-info">
                <a href="tel:0141285895">01 41 28 58 95</a>
              </div>
              <a href="tel:0141285895" className="lb-btn lb-btn-primary">Appeler maintenant</a>
            </div>
            <div className="lb-rcard">
              <div className="lb-rcard-num">03</div>
              <h3>Atelier cuisine</h3>
              <p>Réservez votre place pour l'atelier du mardi par mail.</p>
              <div className="lb-rcard-info">
                <a href="mailto:helena.alam.official@gmail.com">helena.alam.official@gmail.com</a>
              </div>
              <a href="mailto:helena.alam.official@gmail.com" className="lb-btn lb-btn-primary">Envoyer un mail</a>
            </div>
          </div>
        </div>
      </section>

      {/* INFOS */}
      <section className="lb-infos">
        <div className="lb-container lb-infos-grid">
          <div>
            <span className="lb-eyebrow">Adresse</span>
            <p>197 avenue de la Division Leclerc<br/>92290 Châtenay-Malabry</p>
          </div>
          <div>
            <span className="lb-eyebrow">Téléphone</span>
            <p><a href="tel:0141285895">01 41 28 58 95</a></p>
          </div>
          <div>
            <span className="lb-eyebrow">Horaires</span>
            <p>
              Lundi · 11h30–15h / 18h30–22h30<br/>
              Mardi · Fermé<br/>
              Mer–Dim · 11h30–15h / 18h30–22h30
            </p>
          </div>
          <div>
            <span className="lb-eyebrow">Services</span>
            <p>Sur place · À emporter · Click &amp; Collect<br/>Livraison · Ateliers cuisine</p>
          </div>
        </div>
      </section>
    </div>
  );
}
