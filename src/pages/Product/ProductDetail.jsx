import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { getProductById, PRODUCTS, formatPrice } from "../../data/products";
import ProductCard from "../../components/Shop/ProductCard";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart, cart } = useContext(CartContext);

  const product = getProductById(id);
  const inCart = cart.some((item) => item.id === product?.id);

  if (!product) {
    return (
      <div className="oc-container" style={{ padding: "6rem 1.5rem", textAlign: "center" }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🔍</div>
        <h2 style={{ marginBottom: "0.5rem" }}>Producto no encontrado</h2>
        <p style={{ color: "var(--mid)", marginBottom: "1.5rem" }}>
          El producto que buscas no existe o fue removido.
        </p>
        <Link to="/shop" className="oc-btn oc-btn--primary">
          ← Volver a la tienda
        </Link>
      </div>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <main>
      {/* Breadcrumb */}
      <div
        style={{
          background: "var(--white)",
          borderBottom: "1px solid var(--border)",
          padding: "0.75rem 0",
        }}
      >
        <div className="oc-container">
          <nav style={{ fontSize: "0.82rem", color: "var(--mid)", display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <Link to="/" style={{ color: "var(--mid)" }}>Inicio</Link>
            <span>/</span>
            <Link to="/shop" style={{ color: "var(--mid)" }}>Tienda</Link>
            <span>/</span>
            <span style={{ color: "var(--dark)", fontWeight: 500 }}>{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="oc-container" style={{ padding: "2.5rem 1.5rem" }}>

        {/* Main product area */}
        <div className="oc-product-detail">
          <div className="row g-0">

            {/* Gallery */}
            <div className="col-md-5">
              <div className="oc-product-detail__gallery">
                {product.badge && (
                  <span
                    className="oc-badge oc-badge--primary"
                    style={{ position: "absolute", top: "1rem", left: "1rem" }}
                  >
                    {product.badge}
                  </span>
                )}
                <span className="oc-product-detail__emoji">{product.emoji}</span>
              </div>
            </div>

            {/* Info */}
            <div className="col-md-7">
              <div className="oc-product-detail__info">
                <p className="oc-product-detail__category">{product.categoryLabel}</p>

                <h1 className="oc-product-detail__title">{product.name}</h1>

                {/* Stars */}
                <div className="oc-product-detail__stars">
                  <span style={{ color: "#fbbf24", letterSpacing: 2 }}>★★★★★</span>
                  <span>4.9 · 127 reseñas</span>
                  {product.stock ? (
                    <span style={{ color: "var(--success-dark)", fontWeight: 600 }}>
                      ✓ En stock
                    </span>
                  ) : (
                    <span style={{ color: "#dc2626", fontWeight: 600 }}>
                      ✗ Agotado
                    </span>
                  )}
                </div>

                <p className="oc-product-detail__desc">{product.description}</p>

                {/* Price box */}
                <div className="oc-product-detail__price-box">
                  <div className="oc-product-detail__price">
                    {formatPrice(product.price)}
                  </div>
                  <p className="oc-product-detail__price-note">
                    ✓ Envío nacional gratuito · Pago en cuotas disponible
                  </p>
                </div>

                {/* Features */}
                {product.features && (
                  <ul className="oc-product-detail__features">
                    {product.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                )}

                {/* Actions */}
                <div className="oc-product-detail__actions">
                  <button
                    className="oc-btn oc-btn--primary oc-btn--lg"
                    style={{ flex: 1 }}
                    onClick={() => addToCart(product)}
                    disabled={!product.stock || inCart}
                  >
                    {inCart
                      ? "✓ En el carrito"
                      : product.stock
                      ? "Agregar al carrito 🛒"
                      : "Agotado"}
                  </button>
                  <button
                    className="oc-btn oc-btn--ghost oc-btn--lg"
                    style={{ flex: 1 }}
                  >
                    Comprar ahora →
                  </button>
                </div>

                {/* Trust badges */}
                <div
                  style={{
                    display: "flex",
                    gap: "1rem",
                    marginTop: "1.25rem",
                    flexWrap: "wrap",
                  }}
                >
                  {[
                    { icon: "🔒", text: "Pago seguro" },
                    { icon: "🚚", text: "Envío gratis" },
                    { icon: "↩️", text: "30 días devolución" },
                    { icon: "⭐", text: "Garantía 1 año" },
                  ].map(({ icon, text }) => (
                    <div
                      key={text}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        fontSize: "0.78rem",
                        color: "var(--mid)",
                        fontWeight: 500,
                      }}
                    >
                      <span>{icon}</span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Back link */}
        <div style={{ marginTop: "2rem" }}>
          <Link to="/shop" className="oc-btn oc-btn--ghost">
            ← Seguir comprando
          </Link>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section style={{ marginTop: "3.5rem" }}>
            <h2 style={{ marginBottom: "1.5rem" }}>También te puede gustar</h2>
            <div className="oc-products-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

      </div>
    </main>
  );
}

export default ProductDetail;
