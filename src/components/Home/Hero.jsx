import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="oc-hero">
      <div className="oc-container">
        <div className="row align-items-center g-5">

          {/* Left */}
          <div className="col-lg-6">
            <div className="oc-hero__badge">
              Certificados · 5 Años de Excelencia · Cobertura Nacional
            </div>

            <h1 className="oc-hero__title">
              Red Nacional de<br />
              <em>Especialistas</em><br />
              en Salud Visual
            </h1>

            <p className="oc-hero__sub">
              Convenios profesionales en todo el país para tu tranquilidad.
              Exámenes, monturas y lentes de alta calidad con tecnología de vanguardia.
            </p>

            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <Link to="/shop" className="oc-btn oc-btn--primary oc-btn--lg">
                Ver catálogo →
              </Link>
              <Link to="/services" className="oc-btn oc-btn--ghost oc-btn--lg">
                Nuestros servicios
              </Link>
            </div>

            <div className="oc-hero__tags">
              <span className="oc-hero__tag">📍 32 departamentos</span>
              <span className="oc-hero__tag">👨‍⚕️ +150 especialistas</span>
              <span className="oc-hero__tag">✓ Atención garantizada</span>
              <span className="oc-hero__tag">🚚 Envío nacional</span>
            </div>
          </div>

          {/* Right */}
          <div className="col-lg-6 oc-hero__visual-col">
            <div style={{ position: "relative", maxWidth: 400, margin: "0 auto" }}>
              <div className="oc-hero__card">
                <span className="oc-hero__card-icon">👁️</span>

                <h4 style={{ fontWeight: 800, marginBottom: "0.25rem" }}>
                  ÓpticosCare
                </h4>
                <p style={{ color: "var(--mid)", fontSize: "0.875rem", marginBottom: "1rem" }}>
                  Tu salud visual en manos expertas
                </p>

                {/* Mini stats */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "0.75rem",
                    marginBottom: "1rem",
                  }}
                >
                  {[
                    { value: "5+", label: "Años" },
                    { value: "3.5K+", label: "Pacientes" },
                    { value: "98%", label: "Satisfacción" },
                    { value: "32", label: "Dptos." },
                  ].map(({ value, label }) => (
                    <div
                      key={label}
                      style={{
                        background: "var(--light)",
                        borderRadius: "var(--radius-md)",
                        padding: "0.75rem",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--primary)" }}>
                        {value}
                      </div>
                      <div style={{ fontSize: "0.72rem", color: "var(--mid)" }}>{label}</div>
                    </div>
                  ))}
                </div>

                <div className="oc-hero__card-badge">
                  <span className="oc-badge oc-badge--primary">5 años</span>
                  <span className="oc-badge oc-badge--success">Certificados</span>
                  <span className="oc-badge oc-badge--yellow">Top Colombia</span>
                </div>
              </div>

              {/* Floating chips */}
              <div className="oc-hero__float oc-hero__float--1">
                ✨ Tecnología IA
              </div>
              <div className="oc-hero__float oc-hero__float--2">
                🚚 Envío gratis
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
