import {
  FaSearch,
  FaRegHeart,
  FaShoppingCart,
  FaUserCircle,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-8">

        <Link to="/" className="text-3xl font-bold cursor-pointer">
          <span className="text-red-600">⚽ Jersey</span>
          <span className="text-gray-900">Shop</span>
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

        <div className="flex items-center gap-6 text-xl">

          <FaSearch className="cursor-pointer hover:text-red-600 duration-300" />

          <FaRegHeart className="cursor-pointer hover:text-red-600 duration-300" />

          <div className="relative cursor-pointer">
            <FaShoppingCart className="hover:text-red-600 duration-300" />

            <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              0
            </span>
          </div>

          <FaUserCircle className="text-2xl cursor-pointer hover:text-red-600 duration-300" />

        </div>

      </div>
    </header>
  );
};

export default Header;