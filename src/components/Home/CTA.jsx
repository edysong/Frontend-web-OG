import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="oc-section">
      <div className="oc-container">
        <div className="oc-cta">
          <h2 className="oc-cta__title">
            Completa tu experiencia visual con IA
          </h2>
          <p className="oc-cta__sub">
            Sube tu fórmula y descubre lentes personalizados según tu
            prescripción y estilo de vida. Gratis y en segundos.
          </p>
          <div className="oc-cta__actions">
            <Link to="/shop" className="oc-btn oc-btn--white oc-btn--lg">
              Explorar catálogo →
            </Link>
            <Link to="/services" className="oc-btn oc-btn--lg" style={{ background: "rgba(255,255,255,.15)", color: "#fff", borderColor: "rgba(255,255,255,.4)" }}>
              Ver servicios
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
