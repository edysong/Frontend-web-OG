import { useState } from "react";
import AppRouter from "./routes/AppRouter";
import CartSidebar from "./components/cart/CartSidebar";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <AppRouter openCart={() => setIsCartOpen(true)} />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </>
  );
}

export default App;