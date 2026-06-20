import { useState } from "react";
import "./PageShared.css";
import "./Menu.css";

type Item = { name: string; desc?: string; price: string };
type Category = { name: string; items: Item[] };

const MENU: Category[] = [
  {
    name: "Entrées",
    items: [
      { name: "Samossas (x2)", desc: "Légumes ou viande, sauce menthe et tamarin", price: "6,50 €" },
      { name: "Pakoras de légumes", desc: "Beignets dorés aux épices", price: "6,90 €" },
      { name: "Soupe Mulligatawny", desc: "Lentilles, poulet, épices douces", price: "7,50 €" },
      { name: "Assortiment d'entrées", desc: "Sélection chef pour 2 personnes", price: "14,90 €" },
    ],
  },
  {
    name: "Grillades du Tandoor",
    items: [
      { name: "Poulet tandoori", desc: "Mariné 24h, cuit au four d'argile", price: "16,90 €" },
      { name: "Agneau tikka", desc: "Brochettes marinées, épices fraîches", price: "19,50 €" },
      { name: "Mixed grill", desc: "Assortiment de grillades tandoori", price: "22,90 €" },
    ],
  },
  {
    name: "Naans & Pains",
    items: [
      { name: "Naan nature", price: "3,50 €" },
      { name: "Naan fromage", desc: "Garni de fromage fondant", price: "5,50 €" },
      { name: "Naan ail & coriandre", price: "4,90 €" },
      { name: "Cheese garlic naan", price: "5,90 €" },
    ],
  },
  {
    name: "Viandes",
    items: [
      { name: "Butter chicken", desc: "Crème, tomate, fenugrec", price: "16,90 €" },
      { name: "Agneau rogan josh", desc: "Curry traditionnel du Cachemire", price: "18,50 €" },
      { name: "Poulet madras", desc: "Curry relevé du sud", price: "16,50 €" },
      { name: "Bœuf vindaloo", desc: "Épicé, légèrement aigre-doux", price: "17,90 €" },
    ],
  },
  {
    name: "Poissons & Crevettes",
    items: [
      { name: "Crevettes masala", desc: "Crème de tomate et épices", price: "19,90 €" },
      { name: "Poisson kerala", desc: "Lait de coco, curry leaves", price: "18,90 €" },
    ],
  },
  {
    name: "Végétariens",
    items: [
      { name: "Palak paneer", desc: "Fromage indien et épinards", price: "14,50 €" },
      { name: "Dal makhani", desc: "Lentilles noires, beurre, crème", price: "13,90 €" },
      { name: "Channa masala", desc: "Pois chiches épicés", price: "13,50 €" },
      { name: "Aloo gobi", desc: "Pommes de terre & chou-fleur", price: "13,50 €" },
    ],
  },
  {
    name: "Accompagnements",
    items: [
      { name: "Riz basmati", price: "4,50 €" },
      { name: "Riz pilaf safrané", price: "5,50 €" },
      { name: "Raita concombre menthe", price: "3,90 €" },
    ],
  },
  {
    name: "Birianis",
    items: [
      { name: "Biriani poulet", desc: "Riz basmati safrané, oignons frits", price: "17,90 €" },
      { name: "Biriani agneau", price: "19,90 €" },
      { name: "Biriani légumes", price: "15,90 €" },
    ],
  },
  {
    name: "Desserts",
    items: [
      { name: "Kulfi à la mangue", desc: "Glace traditionnelle indienne", price: "6,50 €" },
      { name: "Gulab jamun", desc: "Beignets au sirop de cardamome", price: "6,90 €" },
      { name: "Kheer", desc: "Riz au lait, cardamome, pistache", price: "6,50 €" },
    ],
  },
  {
    name: "Menus & Formules",
    items: [
      { name: "Menu Découverte", desc: "Entrée + plat + naan + dessert", price: "29,90 €" },
      { name: "Menu Bangalore", desc: "3 entrées + 2 plats + naans + 2 desserts (2 pers.)", price: "62,00 €" },
      { name: "Formule midi semaine", desc: "Plat + naan + boisson", price: "16,90 €" },
    ],
  },
];

export default function Menu() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div>
      <section className="lb-page-hero" style={{ backgroundImage: "linear-gradient(135deg, var(--lb-primary), var(--lb-primary-dark))" }}>
        <div className="lb-page-hero-overlay" style={{ background: "transparent" }} />
        <div className="lb-container lb-page-hero-inner">
          <span className="lb-eyebrow gold">La carte</span>
          <h1>Menu</h1>
          <p className="lb-menu-sub">Une carte généreuse, inspirée des grandes régions de l'Inde.</p>
        </div>
      </section>

      <section className="lb-section lb-menu">
        <div className="lb-container">
          <div className="lb-menu-actions">
            <a href="#" className="lb-btn lb-btn-primary" onClick={(e) => { e.preventDefault(); alert("Le PDF du menu sera prochainement disponible."); }}>
              ↓ Télécharger le menu PDF
            </a>
          </div>

          <div className="lb-menu-list">
            {MENU.map((cat, i) => {
              const open = openIdx === i;
              return (
                <article key={cat.name} className={`lb-menu-cat ${open ? "is-open" : ""}`}>
                  <button className="lb-menu-cat-head" onClick={() => setOpenIdx(open ? null : i)}>
                    <h3>{cat.name}</h3>
                    <span className="lb-menu-toggle">{open ? "−" : "+"}</span>
                  </button>
                  <div className="lb-menu-cat-body">
                    {cat.items.map((it) => (
                      <div key={it.name} className="lb-menu-item">
                        <div className="lb-menu-item-info">
                          <h4>{it.name}</h4>
                          {it.desc && <p>{it.desc}</p>}
                        </div>
                        <span className="lb-menu-dots" />
                        <span className="lb-menu-price">{it.price}</span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
