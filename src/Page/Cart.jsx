import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const Cart = () => {
    const { cart, removeFromCart, updateQuantity } = useCart();

    const totalPrice = cart.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    );

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Your Cart is Empty
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Add some jerseys to your cart.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 py-12">
            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-3xl font-bold text-gray-900 mb-8">
                    Shopping Cart
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-2 space-y-4">

                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white rounded-xl shadow-md p-5 flex items-center gap-5"
                            >

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-28 h-28 object-cover rounded-lg"
                                />

                                <div className="flex-1">

                                    <h2 className="text-lg font-bold text-gray-800">
                                        {item.name}
                                    </h2>

                                    <p className="text-red-600 font-semibold mt-2">
                                        ৳ {item.price}
                                    </p>

                                    <div className="flex items-center gap-3 mt-3">

                                        <button
                                            onClick={() =>
                                                updateQuantity(item.id, item.quantity - 1)
                                            }
                                            className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                                        >
                                            <FaMinus size={12} />
                                        </button>

                                        <span className="font-semibold">
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() =>
                                                updateQuantity(item.id, item.quantity + 1)
                                            }
                                            className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                                        >
                                            <FaPlus size={12} />
                                        </button>

                                    </div>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-600 hover:text-red-800"
                                >
                                    <FaTrash />
                                </button>

                            </div>
                        ))}

                    </div>

                    <div className="bg-white rounded-xl shadow-md p-6 h-fit">

                        <h2 className="text-xl font-bold text-gray-800 mb-5">
                            Cart Summary
                        </h2>

                        <div className="flex justify-between text-gray-600 mb-3">
                            <span>Items</span>
                            <span>{cart.length}</span>
                        </div>

                        <div className="border-t pt-4 flex justify-between text-lg font-bold">
                            <span>Total</span>

                            <span className="text-red-600">
                                ৳ {totalPrice}
                            </span>
                        </div>

                        <button className="w-full mt-6 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;