import { Link } from "react-router-dom";

const SERVICES = [
  { icon: "🔬", title: "Examen de Optometría", sub: "Diagnóstico completo de tu salud visual" },
  { icon: "🕶️", title: "Monturas Premium",     sub: "Más de 500 modelos para elegir" },
  { icon: "💎", title: "Lentes Formulados",    sub: "Fabricados con tu fórmula exacta" },
  { icon: "☀️", title: "Gafas de Sol",         sub: "Protección UV400 con estilo" },
  { icon: "⚡", title: "Entrega Express",      sub: "Tu pedido en menos de 48 horas" },
  { icon: "🔧", title: "Reparaciones",         sub: "Ajustes y arreglos en el momento" },
];

function Services() {
  return (
    <section className="oc-section" style={{ background: "var(--border-light)" }}>
      <div className="oc-container">

        <div className="oc-section-header">
          <span className="oc-badge oc-badge--primary" style={{ marginBottom: "0.75rem" }}>
            Lo que ofrecemos
          </span>
          <h2>Nuestros Servicios</h2>
          <p>Cuidamos tu salud visual con la mejor tecnología y atención personalizada</p>
        </div>

        <div className="row g-3">
          {SERVICES.map(({ icon, title, sub }) => (
            <div key={title} className="col-md-4 col-sm-6">
              <div className="oc-service-card">
                <div className="oc-service-card__icon">
                  <span>{icon}</span>
                </div>
                <h4 className="oc-service-card__title">{title}</h4>
                <p className="oc-service-card__sub">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="oc-services-cta-bar"
          style={{
            marginTop: "2.5rem",
            background: "var(--dark)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <h4 style={{ color: "#fff", marginBottom: "0.25rem" }}>
              Agenda tu cita gratuita
            </h4>
            <p style={{ color: "rgba(255,255,255,.65)", fontSize: "0.875rem", margin: 0 }}>
              Sin costo · Diagnóstico completo · Atención inmediata
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <a href="tel:+573001234567" className="oc-btn oc-btn--white">
              📞 Llamar
            </a>
            <Link to="/advisor" className="oc-btn oc-btn--primary">
              Agendar ahora →
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Services;
