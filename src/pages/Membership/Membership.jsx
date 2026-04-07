import { Link } from "react-router-dom";

const PLANS = [
  {
    name: "Básico",
    price: "Gratis",
    period: "",
    emoji: "🌱",
    color: "var(--border-light)",
    textColor: "var(--dark)",
    features: [
      "1 examen anual",
      "Descuentos en monturas",
      "Atención en puntos físicos",
      "Garantía básica 6 meses",
    ],
    cta: "Registrarme",
    highlight: false,
  },
  {
    name: "Premium",
    price: "$49.900",
    period: "/ mes",
    emoji: "⭐",
    color: "var(--primary)",
    textColor: "#fff",
    features: [
      "Exámenes ilimitados",
      "30% descuento en lentes",
      "Envío express gratuito",
      "Garantía premium 12 meses",
      "Asesoría IA personalizada",
      "Soporte prioritario",
    ],
    cta: "Comenzar Premium",
    highlight: true,
  },
  {
    name: "Familiar",
    price: "$89.900",
    period: "/ mes",
    emoji: "👨‍👩‍👧",
    color: "var(--dark)",
    textColor: "#fff",
    features: [
      "Hasta 4 personas",
      "Todos los beneficios Premium",
      "40% descuento en lentes",
      "Consultas a domicilio",
      "Gerente de cuenta dedicado",
    ],
    cta: "Plan Familiar",
    highlight: false,
  },
];

function Membership() {
  return (
    <main>
      <section className="oc-page-hero">
        <div className="oc-container">
          <div className="oc-page-hero__icon">💎</div>
          <h1 className="oc-page-hero__title">Membresías ÓpticosCare</h1>
          <p className="oc-page-hero__sub">
            Accede a beneficios exclusivos en salud visual para ti y tu familia
          </p>
        </div>
      </section>

      <div className="oc-container" style={{ paddingBottom: "4rem" }}>

        <div className="row g-4 justify-content-center">
          {PLANS.map(({ name, price, period, emoji, color, textColor, features, cta, highlight }) => (
            <div key={name} className="col-md-4">
              <div
                className={highlight ? "oc-membership-highlight" : ""}
                style={{
                  background: color,
                  borderRadius: "var(--radius-xl)",
                  padding: "2rem",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  border: highlight ? "none" : "1px solid var(--border)",
                  boxShadow: highlight ? "var(--shadow-lg)" : "var(--shadow-xs)",
                  transform: highlight ? "scale(1.03)" : "none",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {highlight && (
                  <div
                    style={{
                      position: "absolute",
                      top: 16, right: -28,
                      background: "var(--secondary)",
                      color: "var(--dark)",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      padding: "0.25rem 2.5rem",
                      transform: "rotate(45deg)",
                    }}
                  >
                    MÁS POPULAR
                  </div>
                )}

                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{emoji}</div>
                <h3 style={{ color: textColor, fontSize: "1.2rem", fontWeight: 800, marginBottom: "0.25rem" }}>
                  {name}
                </h3>
                <div style={{ marginBottom: "1.5rem" }}>
                  <span style={{ color: textColor, fontSize: "2rem", fontWeight: 900 }}>{price}</span>
                  <span style={{ color: highlight ? "rgba(255,255,255,.75)" : "var(--mid)", fontSize: "0.875rem" }}>
                    {period}
                  </span>
                </div>

                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem", flex: 1 }}>
                  {features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        padding: "0.4rem 0",
                        fontSize: "0.875rem",
                        color: highlight || name === "Familiar" ? "rgba(255,255,255,.85)" : "var(--dark-3)",
                        borderBottom: `1px solid ${highlight ? "rgba(255,255,255,.1)" : name === "Familiar" ? "rgba(255,255,255,.1)" : "var(--border)"}`,
                      }}
                    >
                      <span style={{ color: highlight ? "#a7f3d0" : "var(--success)", fontWeight: 700 }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  className={`oc-btn oc-btn--full${highlight ? " oc-btn--white" : name === "Familiar" ? " oc-btn--white" : " oc-btn--primary"}`}
                >
                  {cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p style={{ textAlign: "center", marginTop: "2rem", color: "var(--mid)", fontSize: "0.875rem" }}>
          ¿Tienes dudas? <Link to="/advisor" style={{ color: "var(--primary)", fontWeight: 600 }}>Habla con un asesor →</Link>
        </p>

      </div>
    </main>
  );
}

export default Membership;
