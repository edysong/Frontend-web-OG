import { Link } from "react-router-dom";

const SERVICES = [
  {
    icon: "🔬", title: "Examen de Optometría Completo",
    desc: "Diagnóstico integral de tu salud visual con tecnología de vanguardia. Incluye agudeza visual, presión intraocular y fondo de ojo.",
    price: "Desde $45.000",
    duration: "45 min",
  },
  {
    icon: "💎", title: "Lentes Formulados a Medida",
    desc: "Fabricamos tus lentes con los materiales más avanzados del mercado, ajustados exactamente a tu fórmula oftálmica.",
    price: "Desde $145.000",
    duration: "5-7 días",
  },
  {
    icon: "🕶️", title: "Asesoría de Monturas",
    desc: "Nuestros especialistas te guían para encontrar la montura perfecta según tu tipo de rostro, estilo y presupuesto.",
    price: "Gratis",
    duration: "30 min",
  },
  {
    icon: "🌞", title: "Gafas de Sol con Fórmula",
    desc: "Combina protección solar de alta calidad con tu corrección visual. Disponible en polarizados y fotocromáticos.",
    price: "Desde $220.000",
    duration: "7-10 días",
  },
  {
    icon: "⚡", title: "Entrega Express",
    desc: "Para casos urgentes, fabricamos tus lentes más simples en 24 horas. Aplican condiciones específicas según la fórmula.",
    price: "+$30.000",
    duration: "24 horas",
  },
  {
    icon: "🔧", title: "Reparación y Ajuste",
    desc: "Ajustamos, soldamos y reparamos tu montura o lente. Servicio rápido mientras esperas en nuestros puntos físicos.",
    price: "Desde $20.000",
    duration: "En el momento",
  },
];

function Services() {
  return (
    <main>
      <section className="oc-page-hero">
        <div className="oc-container">
          <div className="oc-page-hero__icon">🔬</div>
          <h1 className="oc-page-hero__title">Nuestros Servicios</h1>
          <p className="oc-page-hero__sub">
            Atención integral en salud visual con especialistas certificados
          </p>
        </div>
      </section>

      <div className="oc-container" style={{ paddingBottom: "4rem" }}>

        <div className="row g-4">
          {SERVICES.map(({ icon, title, desc, price, duration }) => (
            <div key={title} className="col-md-6 col-lg-4">
              <div className="oc-card" style={{ padding: "1.75rem", height: "100%" }}>
                <div
                  style={{
                    width: 56, height: 56,
                    borderRadius: "var(--radius-md)",
                    background: "var(--primary-light)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.5rem", marginBottom: "1rem",
                  }}
                >
                  {icon}
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                  {title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "var(--mid)", marginBottom: "1rem", lineHeight: 1.65 }}>
                  {desc}
                </p>
                <div style={{ display: "flex", gap: "0.75rem", marginTop: "auto" }}>
                  <span className="oc-badge oc-badge--primary">{price}</span>
                  <span className="oc-badge" style={{ background: "var(--border-light)", color: "var(--mid)" }}>
                    ⏱ {duration}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link to="/advisor" className="oc-btn oc-btn--primary oc-btn--lg">
            Agendar cita gratuita →
          </Link>
        </div>

      </div>
    </main>
  );
}

export default Services;
