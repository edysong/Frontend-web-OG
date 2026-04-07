import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="oc-footer">
      <div className="oc-container">

        <div className="oc-footer__grid">

          {/* Brand */}
          <div>
            <Link to="/" className="oc-footer__logo">
              Ópticos<span>Care</span>
            </Link>
            <p className="oc-footer__desc">
              Red nacional de especialistas en salud visual. Exámenes, monturas y
              lentes de alta calidad con cobertura en 32 departamentos de Colombia.
            </p>
            <div className="oc-footer__socials">
              <a href="#" className="oc-footer__social-btn" aria-label="Instagram">📷</a>
              <a href="#" className="oc-footer__social-btn" aria-label="Facebook">📘</a>
              <a href="#" className="oc-footer__social-btn" aria-label="WhatsApp">💬</a>
              <a href="#" className="oc-footer__social-btn" aria-label="YouTube">▶️</a>
            </div>
          </div>

          {/* Productos */}
          <div>
            <p className="oc-footer__heading">Productos</p>
            <ul className="oc-footer__links">
              <li><Link to="/shop">Monturas</Link></li>
              <li><Link to="/lentes">Lentes Formulados</Link></li>
              <li><Link to="/shop">Fotocromáticos</Link></li>
              <li><Link to="/shop">Lentes de Sol</Link></li>
              <li><Link to="/shop">Progresivos</Link></li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <p className="oc-footer__heading">Empresa</p>
            <ul className="oc-footer__links">
              <li><Link to="/services">Servicios</Link></li>
              <li><Link to="/advisor">Asesores</Link></li>
              <li><Link to="/membership">Membresías</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><a href="#">Trabaja con nosotros</a></li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <p className="oc-footer__heading">Contacto</p>
            <ul className="oc-footer__links">
              <li><a href="mailto:info@opticoscare.com">info@opticoscare.com</a></li>
              <li><a href="tel:+573001234567">+57 300 123 4567</a></li>
              <li><a href="#">Bogotá, Colombia</a></li>
              <li style={{ marginTop: "0.75rem" }}>
                <a href="#" style={{ color: "rgba(255,255,255,.9)", fontWeight: 600 }}>
                  Lun–Sáb 8am–7pm
                </a>
              </li>
            </ul>
          </div>

        </div>

        <hr className="oc-footer__divider" />

        <div className="oc-footer__bottom">
          <span>© 2026 ÓpticosCare — Todos los derechos reservados</span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="#" style={{ color: "inherit" }}>Privacidad</a>
            <a href="#" style={{ color: "inherit" }}>Términos</a>
            <a href="#" style={{ color: "inherit" }}>Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
