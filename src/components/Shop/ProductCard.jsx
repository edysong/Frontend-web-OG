import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { formatPrice } from "../../data/products";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="oc-product-card">

      {/* Image area */}
      <div className="oc-product-card__image">
        <span className="oc-product-card__image-emoji">{product.emoji || "👓"}</span>
        {product.badge && (
          <span className="oc-product-card__badge oc-badge oc-badge--primary">
            {product.badge}
          </span>
        )}
        {!product.stock && (
          <span
            className="oc-product-card__badge oc-badge"
            style={{ background: "#fee2e2", color: "#b91c1c" }}
          >
            Agotado
          </span>
        )}
      </div>

      {/* Body */}
      <div className="oc-product-card__body">
        <p className="oc-product-card__category">{product.categoryLabel || product.category}</p>
        <h3 className="oc-product-card__name">{product.name}</h3>
        <p className="oc-product-card__desc">
          {product.description
            ? product.description.slice(0, 72) + "…"
            : "Lentes de alta calidad para tu salud visual."}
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
            disabled={!product.stock}
          >
            {product.stock ? "Agregar 🛒" : "Agotado"}
          </button>
        </div>
      </div>

    </div>
  );
}

export default ProductCard;
