import { useState } from "react";

const ADVISORS = [
  {
    name: "Dra. Camila Restrepo",
    role: "Optómetra · 8 años exp.",
    emoji: "👩‍⚕️",
    speciality: "Salud visual pediátrica",
    city: "Bogotá",
    rating: 4.9,
    reviews: 127,
    available: true,
  },
  {
    name: "Dr. Alejandro Mora",
    role: "Oftalmólogo · 12 años exp.",
    emoji: "👨‍⚕️",
    speciality: "Cirugía refractiva",
    city: "Medellín",
    rating: 5.0,
    reviews: 89,
    available: true,
  },
  {
    name: "Dra. Valentina Cruz",
    role: "Optómetra · 5 años exp.",
    emoji: "👩‍⚕️",
    speciality: "Lentes de contacto",
    city: "Cali",
    rating: 4.8,
    reviews: 64,
    available: false,
  },
  {
    name: "Dr. Ricardo Herrera",
    role: "Oftalmólogo · 15 años exp.",
    emoji: "👨‍⚕️",
    speciality: "Glaucoma y retina",
    city: "Barranquilla",
    rating: 4.9,
    reviews: 201,
    available: true,
  },
];

const CITIES = ["Todas", "Bogotá", "Medellín", "Cali", "Barranquilla"];

function Advisors() {
  const [city, setCity] = useState("Todas");
  const [formSent, setFormSent] = useState(false);

  const filtered = city === "Todas"
    ? ADVISORS
    : ADVISORS.filter((a) => a.city === city);

  return (
    <main>
      <section className="oc-page-hero">
        <div className="oc-container">
          <div className="oc-page-hero__icon">👨‍⚕️</div>
          <h1 className="oc-page-hero__title">Nuestros Especialistas</h1>
          <p className="oc-page-hero__sub">
            Equipo certificado de optómetras y oftalmólogos con cobertura nacional
          </p>
        </div>
      </section>

      <div className="oc-container" style={{ paddingBottom: "4rem" }}>

        {/* City filter */}
        <div className="oc-filters" style={{ marginBottom: "2rem" }}>
          {CITIES.map((c) => (
            <button
              key={c}
              className={`oc-filter-btn${city === c ? " active" : ""}`}
              onClick={() => setCity(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Advisors grid */}
        <div className="row g-4" style={{ marginBottom: "3.5rem" }}>
          {filtered.map(({ name, role, emoji, speciality, city: advisorCity, rating, reviews, available }) => (
            <div key={name} className="col-md-6 col-lg-3">
              <div className="oc-card" style={{ padding: "1.5rem", textAlign: "center" }}>
                <div
                  style={{
                    width: 72, height: 72,
                    borderRadius: "50%",
                    background: "var(--primary-light)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "2rem",
                    margin: "0 auto 1rem",
                    border: `3px solid ${available ? "var(--success)" : "var(--border)"}`,
                  }}
                >
                  {emoji}
                </div>

                <h4 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.2rem" }}>
                  {name}
                </h4>
                <p style={{ fontSize: "0.78rem", color: "var(--mid)", marginBottom: "0.5rem" }}>
                  {role}
                </p>

                <span className="oc-badge oc-badge--primary" style={{ marginBottom: "0.75rem", fontSize: "0.72rem" }}>
                  {speciality}
                </span>

                <div style={{ fontSize: "0.78rem", color: "var(--mid)", marginBottom: "0.25rem" }}>
                  📍 {advisorCity}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--mid)", marginBottom: "1rem" }}>
                  ⭐ {rating} · {reviews} reseñas
                </div>

                <div
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: available ? "var(--success-dark)" : "var(--mid)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {available ? "● Disponible" : "○ No disponible"}
                </div>

                <button
                  className="oc-btn oc-btn--primary oc-btn--full oc-btn--sm"
                  disabled={!available}
                >
                  {available ? "Agendar cita" : "Sin disponibilidad"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Contact form */}
        <div
          style={{
            background: "var(--white)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-xl)",
            padding: "2.5rem",
            maxWidth: 560,
            margin: "0 auto",
          }}
        >
          <h2 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: "0.5rem", textAlign: "center" }}>
            ¿Prefieres que te contactemos?
          </h2>
          <p style={{ textAlign: "center", color: "var(--mid)", marginBottom: "1.5rem", fontSize: "0.875rem" }}>
            Déjanos tus datos y un asesor te escribirá en menos de 2 horas
          </p>

          {formSent ? (
            <div style={{ textAlign: "center", padding: "1.5rem" }}>
              <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>✅</div>
              <h4 style={{ color: "var(--success-dark)" }}>¡Mensaje enviado!</h4>
              <p style={{ color: "var(--mid)", fontSize: "0.875rem" }}>
                Un especialista te contactará pronto.
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <input className="oc-form-input" placeholder="Tu nombre completo" />
              <input className="oc-form-input" type="tel" placeholder="WhatsApp o teléfono" />
              <input className="oc-form-input" type="email" placeholder="Correo electrónico" />
              <textarea
                className="oc-form-input"
                placeholder="¿En qué podemos ayudarte?"
                rows={3}
                style={{ resize: "vertical" }}
              />
              <button
                className="oc-btn oc-btn--primary oc-btn--full oc-btn--lg"
                onClick={() => setFormSent(true)}
              >
                Enviar solicitud →
              </button>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}

export default Advisors;
