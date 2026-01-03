const ProductCard = ({ product, addToCart }) => {
  return (
    <div id="product-card">
      <div id="product-card-image-wrapper">
        <img src={product.image} alt={product.title} />
      </div>
      <h2>{product.title}</h2>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
