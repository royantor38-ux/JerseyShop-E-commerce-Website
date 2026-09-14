import { useEffect, useState } from "react";
import { getProducts } from "../services/ProductService";
import ProductCard from "./ProductCard";

const Featured = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-2">
          Featured Jerseys
        </h2>

        <p className="text-center text-gray-500 mb-10">
          Discover our latest football jerseys.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          ) : (
            <p className="col-span-4 text-center">
              Loading products...
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Featured;