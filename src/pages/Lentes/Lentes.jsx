import { Link } from "react-router-dom";
import { PRODUCTS, formatPrice } from "../../data/products";

const LENS_TYPES = [
  { icon: "💻", title: "Digitales",      sub: "Para uso prolongado frente a pantallas. Filtro de luz azul." },
  { icon: "🔍", title: "Monofocales",    sub: "Corrección de miopía, hipermetropía o astigmatismo." },
  { icon: "🌞", title: "Fotocromáticos", sub: "Se adaptan automáticamente a la luz ambiental." },
  { icon: "✨", title: "Progresivos",    sub: "Tres zonas en un solo lente. Ideal para presbicia." },
  { icon: "😎", title: "Sol formulados", sub: "Protección UV con tu corrección visual incluida." },
  { icon: "🛡️", title: "Alta resistencia", sub: "Recubrimiento antirayones y antirreflejo premium." },
];

const lensProducts = PRODUCTS.filter((p) =>
  ["digital", "monofocal", "foto", "progresivo", "sol"].includes(p.category)
);

function Lentes() {
  return (
    <main>
      <section className="oc-page-hero">
        <div className="oc-container">
          <div className="oc-page-hero__icon">🔍</div>
          <h1 className="oc-page-hero__title">Lentes Formulados</h1>
          <p className="oc-page-hero__sub">
            Fabricados con tu fórmula exacta · Alta definición · Envío nacional
          </p>
        </div>
      </section>

      <div className="oc-container" style={{ paddingBottom: "4rem" }}>

        {/* Types */}
        <div className="oc-section-header">
          <h2>Tipos de lentes</h2>
          <p>Encuentra el lente perfecto para tu condición visual y estilo de vida</p>
        </div>

        <div className="row g-3" style={{ marginBottom: "3rem" }}>
          {LENS_TYPES.map(({ icon, title, sub }) => (
            <div key={title} className="col-md-4 col-sm-6">
              <div className="oc-service-card">
                <div className="oc-service-card__icon"><span>{icon}</span></div>
                <h4 className="oc-service-card__title">{title}</h4>
                <p className="oc-service-card__sub">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Products */}
        <div className="oc-section-header">
          <h2>Catálogo de lentes</h2>
        </div>

        <div className="oc-products-grid">
          {lensProducts.map((p) => (
            <div key={p.id} className="oc-product-card">
              <div className="oc-product-card__image">
                <span className="oc-product-card__image-emoji">{p.emoji}</span>
                {p.badge && (
                  <span className="oc-product-card__badge oc-badge oc-badge--primary">{p.badge}</span>
                )}
              </div>
              <div className="oc-product-card__body">
                <p className="oc-product-card__category">{p.categoryLabel}</p>
                <h3 className="oc-product-card__name">{p.name}</h3>
                <p className="oc-product-card__price">{formatPrice(p.price)} <span>COP</span></p>
                <Link to={`/product/${p.id}`} className="oc-btn oc-btn--primary oc-btn--full">
                  Ver detalles
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}

export default Lentes;
