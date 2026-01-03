import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import ProductList from "./components/ProductList.jsx";
import CartModal from "./components/CartModal.jsx";

function App() {
  const [cart, setCart] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      alert("Item already added to the cart");
    } else {
      setCart([...cart, product]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <>
      <Navbar cartCount={cart.length} setIsOpen={setIsOpen} />
      <ProductList addToCart={addToCart} />
      {isOpen && (
        <CartModal
          cart={cart}
          removeFromCart={removeFromCart}
          setIsOpen={setIsOpen}
        />
      )}
    </>
  );
}

export default App;
