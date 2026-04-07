const STEPS = [
  { icon: "📤", title: "Sube tu fórmula",      sub: "Foto o datos manuales de tu receta médica" },
  { icon: "⚡", title: "Análisis con IA",      sub: "Nuestra IA analiza tu prescripción en segundos" },
  { icon: "👓", title: "Recomendaciones",      sub: "Lentes y monturas ideales para ti" },
  { icon: "🛒", title: "Compra directo",        sub: "Finaliza tu pedido online con envío nacional" },
];

function Process() {
  return (
    <section className="oc-section">
      <div className="oc-container">

        <div className="oc-section-header">
          <span className="oc-badge oc-badge--primary" style={{ marginBottom: "0.75rem" }}>
            ¿Cómo funciona?
          </span>
          <h2>Proceso simple y rápido</h2>
          <p>De tu fórmula a tu nuevo par de lentes en 4 pasos</p>
        </div>

        <div className="oc-steps-grid">
          {STEPS.map(({ icon, title, sub }, i) => (
            <div key={title} className="oc-step-card">
              <div className="oc-step-card__number">{i + 1}</div>
              <div className="oc-step-card__icon">{icon}</div>
              <h4 className="oc-step-card__title">{title}</h4>
              <p className="oc-step-card__sub">{sub}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Process;
