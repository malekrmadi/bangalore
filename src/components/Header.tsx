import { NavLink, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Header.css";

const NAV = [
  { to: "/", label: "Accueil", end: true },
  { to: "/restaurant", label: "Le Restaurant" },
  { to: "/menu", label: "Menu" },
  { to: "/galerie", label: "Galerie" },
  { to: "/ateliers", label: "Ateliers" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`lb-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="lb-header-inner lb-container">
        <Link to="/" className="lb-logo" onClick={() => setOpen(false)}>
          <span className="lb-logo-mark">B</span>
          <span className="lb-logo-text">
            <span className="lb-logo-name">Le Bangalore</span>
            <span className="lb-logo-tag">Cuisine indienne</span>
          </span>
        </Link>

        <nav className={`lb-nav ${open ? "is-open" : ""}`}>
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                "lb-nav-link" + (isActive ? " is-active" : "")
              }
            >
              {n.label}
            </NavLink>
          ))}
          <a
            href="tel:0141285895"
            className="lb-btn lb-btn-primary lb-nav-cta"
            onClick={() => setOpen(false)}
          >
            Réserver une table
          </a>
        </nav>

        <button
          className={`lb-burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
