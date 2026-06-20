import { useState } from "react";
import ambiance from "@/assets/ambiance.jpg";
import "./PageShared.css";
import "./Privatisation.css";

const TYPES = ["Anniversaire", "Événement d'entreprise", "Repas de groupe", "Privatisation totale", "Autre"];

export default function Privatisation() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <section className="lb-page-hero" style={{ backgroundImage: `url(${ambiance})` }}>
        <div className="lb-page-hero-overlay" />
        <div className="lb-container lb-page-hero-inner">
          <span className="lb-eyebrow gold">Privatisation & événements</span>
          <h1>Vivez Le Bangalore<br/>en exclusivité.</h1>
        </div>
      </section>

      <section className="lb-section">
        <div className="lb-container lb-priv-grid">
          <div>
            <span className="lb-eyebrow">L'expérience</span>
            <h2>Un cadre raffiné<br/>pour vos moments d'exception.</h2>
            <div className="lb-divider" />
            <p>
              Anniversaires, repas de famille, séminaires ou soirées d'entreprise :
              Le Bangalore se transforme pour accueillir vos événements dans une
              atmosphère intime et chaleureuse.
            </p>
            <p>
              Menus personnalisés, accompagnement sur-mesure et capacité jusqu'à
              60 convives — nous construisons ensemble une soirée à votre image.
            </p>
            <ul className="lb-priv-list">
              <li>✓ Menus à composer avec le chef</li>
              <li>✓ Privatisation totale ou partielle</li>
              <li>✓ Service dédié</li>
              <li>✓ Décoration personnalisable</li>
            </ul>
          </div>

          <form
            className="lb-priv-form"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const params = new URLSearchParams();
              params.set("subject", `Demande privatisation — ${fd.get("type")}`);
              params.set(
                "body",
                `Nom : ${fd.get("nom")}\nTéléphone : ${fd.get("tel")}\nDate souhaitée : ${fd.get("date")}\nNombre de personnes : ${fd.get("pers")}\nType : ${fd.get("type")}\n\nMessage :\n${fd.get("msg")}`
              );
              window.location.href = `mailto:helena.alam.official@gmail.com?${params.toString()}`;
              setSent(true);
            }}
          >
            <h3>Demande de devis</h3>
            <div className="lb-form-row">
              <label>Nom et prénom<input name="nom" required /></label>
              <label>Téléphone<input name="tel" type="tel" required /></label>
            </div>
            <div className="lb-form-row">
              <label>Email<input name="email" type="email" required /></label>
              <label>Date souhaitée<input name="date" type="date" /></label>
            </div>
            <div className="lb-form-row">
              <label>Nombre de personnes<input name="pers" type="number" min={1} required /></label>
              <label>Type d'événement
                <select name="type" required defaultValue="">
                  <option value="" disabled>Choisir…</option>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>
            <label>Votre message
              <textarea name="msg" rows={5} placeholder="Précisez vos envies, contraintes alimentaires, etc." />
            </label>
            <button type="submit" className="lb-btn lb-btn-primary">Envoyer ma demande</button>
            {sent && <p className="lb-form-ok">Votre client mail va s'ouvrir avec votre demande pré-remplie.</p>}
          </form>
        </div>
      </section>
    </div>
  );
}
