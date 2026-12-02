import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#111827] text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        <div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Jersey<span className="text-red-500">Shop</span>
          </h2>

          <p className="text-gray-400 leading-7">
            Your trusted destination for authentic football jerseys from
            national teams and top clubs around the world.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Shop
          </h3>

          <ul className="space-y-3">
            <li>
            <Link
            to="/national"
            className="hover:text-red-500 cursor-pointer">National Teams
            </Link>
            </li>
            
            <li>
            <Link
            to="/Club"
            className="hover:text-red-500 cursor-pointer">Club Jerseys
            </Link>
            </li>

            <li>
              <Link
              to="/retro"
             className="hover:text-red-500 cursor-pointer">Retro Jerseys
            </Link>
             </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Support
          </h3>

          <ul className="space-y-3">
            <li className="hover:text-red-500 cursor-pointer">Contact Us</li>
            <li className="hover:text-red-500 cursor-pointer">FAQs</li>
            <li className="hover:text-red-500 cursor-pointer">Shipping</li>
            <li className="hover:text-red-500 cursor-pointer">Returns</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Contact
          </h3>

          <p className="mb-3">
            📍 Dhaka, Bangladesh
          </p>

          <p className="mb-3">
            📧 support@jerseyshop.com
          </p>

          <p>
            📞 +880 1700-000000
          </p>

          <div className="flex gap-4 mt-6 text-xl">
            <FaFacebookF className="hover:text-red-500 cursor-pointer duration-300" />
            <FaInstagram className="hover:text-red-500 cursor-pointer duration-300" />
            <FaTwitter className="hover:text-red-500 cursor-pointer duration-300" />
            <FaYoutube className="hover:text-red-500 cursor-pointer duration-300" />
          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 py-5 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} JerseyShop. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;