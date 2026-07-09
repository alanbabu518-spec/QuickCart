import { Link } from "react-router-dom";
import CartPage from "../pages/CartPage";
import { FaSearch } from "react-icons/fa";

function Navbar() {
  const username = localStorage.getItem("Username");
  const firstLetter = username ? username.charAt(0).toUpperCase() : "";

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-1 py-3 flex items-center justify-between">
        <Link
          to="/"
          className="text-3xl font-bold text-blue-600"
        >
          QuickCart
        </Link>
        <div className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Home
          </Link>

          <Link
            to="/CartPage"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Cart
          </Link>

          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Favorites
          </Link>

          <form>
            <div className="relative w-38">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="text" placeholder="Search products"
                className="w-40 h-8 pl-11 pr-4 rounded-full border border-gray-300 bg-white text-sm outline-none transition-all duration-300 hover:border-blue-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-200" />
            </div>

          </form>

          {username ? (
            <div
              className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-2xl"
              title={username}>
              {firstLetter}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Register
              </Link>

            </>
          )}


        </div>

      </div>
    </nav>
  );
};

export default Navbar;