import {
  FaSearch,
  FaRegHeart,
  FaShoppingCart,
  FaUserCircle,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import logo from "../assets/sports-editz-logo.png";
import { useWishlist } from "../context/WishlistContext";

const Header = () => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">

      <div className="bg-fuchsia-950 text-white">

        <div className="max-w-7xl mx-auto h-10 px-8 flex items-center justify-end gap-6">
          <span className="cursor-pointer hover:text-gray-200">
            Track Order
          </span>
          <span className="cursor-pointer hover:text-gray-200">
            Help
          </span>
        </div>

      </div>

      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-8">

        <Link to="/" className="flex items-center gap-3 text-3xl font-bold cursor-pointer">
          <img
            src={logo}
            alt="Sports Editz"
            className="w-12 h-12"
          />

          <span className="text-black-600">Sports</span>
          <span className="text-red-500">Editz</span>
        </Link>

        <nav className="flex items-center gap-10 font-semibold text-gray-700">

          <Link
            to="/"
            className="hover:text-red-600 duration-300"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="hover:text-red-600 duration-300"
          >
            Shop
          </Link>

          <Link
            to="/national"
            className="hover:text-red-600 duration-300"
          >
            National
          </Link>

          <Link
            to="/club"
            className="hover:text-red-600 duration-300"
          >
            Club
          </Link>

          <Link
            to="/retro"
            className="hover:text-red-600 duration-300"
          >
            Retro
          </Link>

          <Link
            to="/about"
            className="hover:text-red-600 duration-300"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="hover:text-red-600 duration-300"
          >
            Contact
          </Link>

        </nav>

       <div className="flex items-center gap-5 text-2xl">
        
       <FaSearch className="cursor-pointer hover:text-red-600 duration-300" />
          
          <Link to="/wishlist" className="relative cursor-pointer">
          <FaRegHeart className="cursor-pointer hover:text-red-600 duration-300" />
          <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            {wishlistCount}
          </span>
          </Link>
            
            <Link to="/cart" className="relative cursor-pointer">
            <FaShoppingCart className="hover:text-red-600 duration-300" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {cartCount}
            </span>
            </Link>

          <FaUserCircle className="text-2xl cursor-pointer hover:text-red-600 duration-300" />

        </div>

      </div>
    </header>
  );
};

export default Header;