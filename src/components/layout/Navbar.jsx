import { useState, useContext } from "react";
import { NavLink, Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";

const NAV_LINKS = [
  { to: "/",           label: "Inicio",     exact: true },
  { to: "/services",   label: "Servicios" },
  { to: "/shop",       label: "Monturas" },
  { to: "/lentes",     label: "Lentes" },
  { to: "/membership", label: "Membresías" },
  { to: "/advisor",    label: "Asesores" },
  { to: "/blog",       label: "Blog" },
];

function Navbar({ openCart }) {
  const { cart } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = cart.length;

  const linkClass = ({ isActive }) =>
    `oc-nav__link${isActive ? " active" : ""}`;

  return (
    <>
      <nav className="oc-nav">
        <div className="oc-nav__inner">

          {/* Logo */}
          <Link className="oc-nav__logo" to="/" onClick={() => setMenuOpen(false)}>
            Ópticos<span>Care</span>
          </Link>

          {/* Desktop links */}
          <ul className="oc-nav__links">
            {NAV_LINKS.map(({ to, label, exact }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={exact}
                  className={linkClass}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="oc-nav__actions">
            <button className="oc-btn oc-btn--outline oc-btn--sm">
              Envío Nacional
            </button>

            <button className="oc-btn oc-btn--success oc-btn--sm">
              Especialistas
            </button>

            {/* Cart */}
            <button
              className="oc-cart-btn"
              onClick={openCart}
              aria-label={`Abrir carrito (${totalItems} productos)`}
            >
              🛒
              {totalItems > 0 && (
                <span className="oc-cart-badge" key={totalItems}>
                  {totalItems}
                </span>
              )}
            </button>

            <button className="oc-btn oc-btn--primary oc-btn--sm">
              Ingresar
            </button>

            {/* Hamburger */}
            <button
              className={`oc-hamburger${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menú"
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`oc-nav__mobile${menuOpen ? " open" : ""}`}>
        <ul className="oc-nav__mobile-links">
          {NAV_LINKS.map(({ to, label, exact }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={exact}
                className={linkClass}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="oc-nav__mobile-actions">
          <button className="oc-btn oc-btn--outline oc-btn--sm">
            Envío Nacional
          </button>
          <button className="oc-btn oc-btn--success oc-btn--sm">
            Especialistas
          </button>
          <button className="oc-btn oc-btn--primary oc-btn--sm">
            Ingresar
          </button>
          <button
            className="oc-btn oc-btn--ghost oc-btn--sm"
            onClick={() => { openCart(); setMenuOpen(false); }}
          >
            🛒 Carrito {totalItems > 0 && `(${totalItems})`}
          </button>
        </div>
      </div>
    </>
  );
}

export default Navbar;
