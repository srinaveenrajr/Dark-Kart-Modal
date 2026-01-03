import { useEffect, useState } from "react";
import ProductCard from "./ProductCard.jsx";

const ProductList = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchdata();
  }, []);

  const fetchdata = async () => {
    setLoading(true);
    try {
      const data = await fetch("https://fakestoreapi.com/products");
      const json = await data.json();
      setProducts(json);
    } catch (e) {
      console.error("Failed to load products", e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div id="product-list">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="product-card-skeleton">
            <div className="skeleton skeleton-img" />
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-price" />
            <div className="skeleton skeleton-button" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div id="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  );
};

export default ProductList;
