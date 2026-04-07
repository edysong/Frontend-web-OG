import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { PRODUCTS, formatPrice } from "../../data/products";

function Recommendations() {
  const { addToCart } = useContext(CartContext);

  const featured = PRODUCTS.slice(0, 3);

  return (
    <section className="oc-section" style={{ background: "var(--border-light)" }}>
      <div className="oc-container">

        <div className="oc-section-header">
          <span className="oc-badge oc-badge--primary" style={{ marginBottom: "0.75rem" }}>
            Inteligencia Artificial
          </span>
          <h2>Recomendaciones Inteligentes</h2>
          <p>Selección personalizada basada en tu fórmula y tipo de rostro</p>
        </div>

        <div className="oc-products-grid">
          {featured.map((product) => (
            <div key={product.id} className="oc-product-card">
              <div className="oc-product-card__image">
                <span className="oc-product-card__image-emoji">{product.emoji}</span>
                {product.badge && (
                  <span className="oc-product-card__badge oc-badge oc-badge--primary">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="oc-product-card__body">
                <p className="oc-product-card__category">{product.categoryLabel}</p>
                <h3 className="oc-product-card__name">{product.name}</h3>
                <p className="oc-product-card__desc">
                  {product.description.slice(0, 72)}…
                </p>
                <p className="oc-product-card__price">
                  {formatPrice(product.price)}
                  <span> COP</span>
                </p>
                <div className="oc-product-card__actions">
                  <Link
                    to={`/product/${product.id}`}
                    className="oc-btn oc-btn--outline"
                    style={{ flex: 1 }}
                  >
                    Ver más
                  </Link>
                  <button
                    className="oc-btn oc-btn--primary"
                    style={{ flex: 1 }}
                    onClick={() => addToCart(product)}
                  >
                    Comprar 🛒
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link to="/shop" className="oc-btn oc-btn--outline oc-btn--lg">
            Ver todos los productos →
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Recommendations;
