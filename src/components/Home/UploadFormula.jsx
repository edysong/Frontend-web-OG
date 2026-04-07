import { useState } from "react";

function UploadFormula() {
  const [fields, setFields] = useState({
    esfOD: "", esfOI: "", cilOD: "", cilOI: "", ejeOD: "", ejeOI: "",
  });

  const handleChange = (e) =>
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const INPUTS = [
    { name: "esfOD", placeholder: "Esfera OD" },
    { name: "esfOI", placeholder: "Esfera OI" },
    { name: "cilOD", placeholder: "Cilindro OD" },
    { name: "cilOI", placeholder: "Cilindro OI" },
    { name: "ejeOD", placeholder: "Eje OD" },
    { name: "ejeOI", placeholder: "Eje OI" },
  ];

  return (
    <section className="oc-section" style={{ background: "var(--white)" }}>
      <div className="oc-container">

        <div className="oc-section-header">
          <span className="oc-badge oc-badge--primary" style={{ marginBottom: "0.75rem" }}>
            IA aplicada
          </span>
          <h2>Sube tu Fórmula Oftálmica</h2>
          <p>
            Nuestra IA analizará tu fórmula y te recomendará los lentes ideales
            para tu tipo de visión y estilo de vida
          </p>
        </div>

        <div className="row g-4">

          {/* Upload box */}
          <div className="col-md-6">
            <div
              style={{
                background: "var(--white)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "1.5rem",
              }}
            >
              <h5 style={{ fontWeight: 700, marginBottom: "1rem" }}>
                📎 Subir receta médica
              </h5>

              <div className="oc-upload-box">
                <span className="oc-upload-icon">📄</span>
                <p style={{ fontWeight: 600, color: "var(--dark)", marginBottom: "0.25rem" }}>
                  Arrastra tu archivo aquí
                </p>
                <p style={{ fontSize: "0.8rem", color: "var(--mid)", marginBottom: "1rem" }}>
                  JPG, PNG o PDF · Máx 5MB
                </p>
                <button className="oc-btn oc-btn--outline oc-btn--sm">
                  Seleccionar archivo
                </button>
              </div>

              <div
                style={{
                  marginTop: "1rem",
                  padding: "0.75rem 1rem",
                  background: "var(--primary-light)",
                  borderRadius: "var(--radius-md)",
                  fontSize: "0.8rem",
                  color: "var(--primary)",
                  display: "flex",
                  gap: "0.5rem",
                }}
              >
                <span>🔒</span>
                <span>Tus datos están protegidos. No compartimos información médica.</span>
              </div>
            </div>
          </div>

          {/* Manual form */}
          <div className="col-md-6">
            <div
              style={{
                background: "var(--white)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "1.5rem",
              }}
            >
              <h5 style={{ fontWeight: 700, marginBottom: "1rem" }}>
                ✍️ Ingresar manualmente
              </h5>

              <div className="row g-2">
                {INPUTS.map(({ name, placeholder }) => (
                  <div key={name} className="col-6">
                    <input
                      className="oc-form-input"
                      name={name}
                      placeholder={placeholder}
                      value={fields[name]}
                      onChange={handleChange}
                      type="number"
                      step="0.25"
                    />
                  </div>
                ))}
              </div>

              <button className="oc-btn oc-btn--success oc-btn--full" style={{ marginTop: "1rem" }}>
                ⚡ Analizar con IA
              </button>

              <p
                style={{
                  fontSize: "0.75rem",
                  color: "var(--mid)",
                  textAlign: "center",
                  marginTop: "0.75rem",
                }}
              >
                Resultado en menos de 5 segundos
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default UploadFormula;
