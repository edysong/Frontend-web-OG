import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function Cart() {

  const { cart, setCart } = useContext(CartContext);

  // ELIMINAR
  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  // TOTAL
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4">Carrito</h2>

      {cart.length === 0 ? (
        <p>No hay productos en el carrito</p>
      ) : (
        <div>

          {/* LISTA */}
          {cart.map((item, index) => (
            <div
              key={index}
              className="d-flex justify-content-between align-items-center p-3 mb-3 bg-white shadow-sm rounded"
            >
              <div>
                <h6 className="mb-1">{item.name}</h6>
                <small>${item.price}</small>
              </div>

              <button
                onClick={() => removeFromCart(index)}
                className="btn btn-danger btn-sm"
              >
                Eliminar
              </button>
            </div>
          ))}

          {/* TOTAL */}
          <div className="mt-4 text-end">
            <h4>Total: ${total}</h4>

            <button className="btn btn-success mt-2">
              Finalizar compra
            </button>
          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;