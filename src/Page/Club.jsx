import { useEffect, useState } from "react";
import { getProducts } from "../services/ProductService";
import ProductCard from "../Components/ProductCard";

const Club = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();

        const clubProducts = data.filter(
          (product) => product.category === "club"
        );

        setProducts(clubProducts);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Club Jerseys
          </h1>

          <p className="text-gray-500 mt-2">
            Discover jerseys from the world's biggest football clubs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>
    </div>
  );
};

export default Club;