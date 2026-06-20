import "./PageShared.css";
import "./Avis.css";

const REVIEWS = [
  { name: "Sophie L.", date: "Octobre 2025", stars: 5, text: "Une cuisine authentique, des saveurs incroyables et un accueil chaleureux. Le butter chicken était divin." },
  { name: "Marc D.", date: "Septembre 2025", stars: 5, text: "Le meilleur indien de la région. Cadre raffiné, service attentif. On y retourne sans hésiter." },
  { name: "Émilie R.", date: "Septembre 2025", stars: 5, text: "J'ai fait l'atelier du mardi : un moment inoubliable. Helena est passionnée et généreuse." },
  { name: "Karim B.", date: "Août 2025", stars: 5, text: "Biriani d'agneau extraordinaire. Les épices sont parfaitement dosées. Bravo à toute l'équipe." },
  { name: "Anaïs P.", date: "Août 2025", stars: 4, text: "Très bonne adresse pour découvrir la cuisine indienne. Ambiance feutrée et chaleureuse." },
  { name: "Julien M.", date: "Juillet 2025", stars: 5, text: "Naans au fromage à tomber. Service rapide même un samedi soir. Une vraie pépite." },
];

const stars = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);

export default function Avis() {
  return (
    <div>
      <section className="lb-page-hero" style={{ background: "linear-gradient(135deg, var(--lb-primary), var(--lb-primary-dark))" }}>
        <div className="lb-page-hero-overlay" style={{ background: "transparent" }} />
        <div className="lb-container lb-page-hero-inner">
          <span className="lb-eyebrow gold">Avis clients</span>
          <h1>Ils ont voyagé<br/>avec nous.</h1>
        </div>
      </section>

      <section className="lb-section">
        <div className="lb-container">
          <div className="lb-avis-summary">
            <div className="lb-avis-score">
              <strong>4.9</strong>
              <span className="lb-avis-stars">★★★★★</span>
              <span className="lb-avis-count">Basé sur plus de 400 avis</span>
            </div>
          </div>
          <div className="lb-avis-grid">
            {REVIEWS.map((r) => (
              <article key={r.name + r.date} className="lb-avis-card">
                <span className="lb-avis-stars-card">{stars(r.stars)}</span>
                <p>“{r.text}”</p>
                <footer>
                  <strong>{r.name}</strong>
                  <span>{r.date}</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
