const CartModal = ({ cart, removeFromCart, setIsOpen }) => {
  return (
    <div id="modal-overlay">
      <div id="modal">
        <h2>Your Cart</h2>
        <div id="cart-items-container">
          {cart.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} id="cart-item">
                <div id="product-card-image-wrapper">
                  <img src={item.image} alt={item.title} />
                </div>
                <div>
                  <p>{item.title}</p>
                  <p>${item.price}</p>
                </div>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))
          )}
        </div>
        <button id="close-btn" onClick={() => setIsOpen(false)}>
          Close
        </button>
      </div>
    </div>
  );
};

export default CartModal;
