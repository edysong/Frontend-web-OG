import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { formatPrice } from "../../data/products";

function CartSidebar({ isOpen, onClose }) {
  const { cart, setCart } = useContext(CartContext);

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div className="oc-overlay" onClick={onClose} />
      )}

      {/* Sidebar */}
      <aside className={`oc-cart${isOpen ? " open" : ""}`} aria-label="Carrito de compras">

        {/* Header */}
        <div className="oc-cart__head">
          <div className="oc-cart__head-title">
            🛒 Carrito
            {cart.length > 0 && (
              <span className="oc-cart__head-count">{cart.length}</span>
            )}
          </div>
          <button className="oc-cart__close" onClick={onClose} aria-label="Cerrar carrito">
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="oc-cart__body">
          {cart.length === 0 ? (
            <div className="oc-cart__empty">
              <span className="oc-cart__empty-icon">🛍️</span>
              <p>Tu carrito está vacío</p>
              <p style={{ fontSize: "0.8rem" }}>
                Agrega productos para comenzar
              </p>
              <button
                className="oc-btn oc-btn--primary oc-btn--sm"
                onClick={onClose}
                style={{ marginTop: "0.5rem" }}
              >
                Ver productos
              </button>
            </div>
          ) : (
            <>
              {cart.map((item, index) => (
                <div key={index} className="oc-cart-item">
                  <div className="oc-cart-item__thumb">
                    {item.emoji || "👓"}
                  </div>
                  <div className="oc-cart-item__info">
                    <p className="oc-cart-item__name">{item.name}</p>
                    <p className="oc-cart-item__cat">
                      {item.categoryLabel || item.category || "Lentes"}
                    </p>
                  </div>
                  <span className="oc-cart-item__price">
                    {formatPrice(item.price)}
                  </span>
                  <button
                    className="oc-cart-item__remove"
                    onClick={() => removeFromCart(index)}
                    aria-label={`Eliminar ${item.name}`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="oc-cart__foot">
            <div className="oc-cart__total-row">
              <span className="oc-cart__total-label">Total a pagar</span>
              <span className="oc-cart__total-value">{formatPrice(total)}</span>
            </div>

            <button className="oc-btn oc-btn--primary oc-btn--full oc-btn--lg">
              Proceder al pago →
            </button>

            <button
              className="oc-btn oc-btn--ghost oc-btn--full"
              onClick={clearCart}
              style={{ marginTop: "0.5rem" }}
            >
              Vaciar carrito
            </button>

            <p className="oc-cart__note">
              🔒 Pago seguro · Envío nacional disponible
            </p>
          </div>
        )}

      </aside>
    </>
  );
}

export default CartSidebar;
