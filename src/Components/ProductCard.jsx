import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
const { addToCart } = useCart();

  if (!product) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover"
      />

      <div className="p-5">
        <h3 className="text-lg font-bold">{product.name}</h3>

        <p className="text-red-600 font-semibold mt-2">
          ৳ {product.price}
        </p>
        
        <button 
        onClick={() => addToCart(product)}
        className="w-full mt-4 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;