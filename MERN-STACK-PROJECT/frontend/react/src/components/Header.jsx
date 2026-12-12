import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistCount = wishlistItems.length;

  const nav = [
    { id: 1, items: "Home", link: "/" },
    { id: 2, items: "Shop", link: "/shop" },
    { id: 3, items: "Categories", link: "/categories" },
    { id: 4, items: "Contact", link: "/contact" },
  ];

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("lastOrder");

  window.location.href = "/login";
};

const token = localStorage.getItem("token");

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E5E0D8]">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Header */}
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl sm:text-3xl font-['PlayDisplay'] tracking-wide text-[#29443B]"
          >
            LUSTRA
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-9">

              {nav.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.link}
                    className="text-[#222222] hover:text-[#29443B] transition"
                  >
                    {item.items}
                  </Link>
                </li>
              ))}

            </ul>
          </nav>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center gap-4">

            {/* Search */}
            <div className="flex items-center border border-[#E5E0D8] rounded-lg px-3 py-2">
              <i className="fa-solid fa-magnifying-glass text-[#6B6B6B]"></i>

              <input
                type="text"
                placeholder="Search"
                className="w-28 xl:w-36 ml-2 outline-none text-sm"
              />
            </div>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative text-[#29443B] hover:text-[#1F352E]"
            >
              <i className="fa-solid fa-cart-shopping text-xl"></i>

              {cartCount > 0 && (
                <span className="absolute -top-3 -right-3 w-5 h-5 bg-[#29443B] text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative text-[#29443B] hover:text-[#1F352E]"
            >
              <i className="fa-solid fa-heart text-xl"></i>

              {wishlistCount > 0 && (
                <span className="absolute -top-3 -right-3 w-5 h-5 bg-[#29443B] text-white text-xs rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Login */}
            {token ? (
              <button onClick={handleLogout}
               className="px-5 py-2 border border-[#29443B] text-[#29443B] rounded-lg hover:bg-[#29443B] hover:text-white transition">
                  Logout
              </button>
              ) : (
              <Link
              to="/login"
              className="px-5 py-2 border border-[#29443B] text-[#29443B] rounded-lg hover:bg-[#29443B] hover:text-white transition">
                 Login
              </Link>
            )}

          </div>

          {/* Mobile Icons */}
          <div className="flex lg:hidden items-center gap-4">

            {/* Cart */}
            <Link
              to="/cart"
              className="relative text-[#29443B]"
            >
              <i className="fa-solid fa-cart-shopping text-xl"></i>

              {cartCount > 0 && (
                <span className="absolute -top-3 -right-3 w-5 h-5 bg-[#29443B] text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative text-[#29443B]"
            >
              <i className="fa-solid fa-heart text-xl"></i>

              {wishlistCount > 0 && (
                <span className="absolute -top-3 -right-3 w-5 h-5 bg-[#29443B] text-white text-xs rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#29443B] text-xl"
            >
              <i
                className={`fa-solid ${
                  mobileMenuOpen ? "fa-xmark" : "fa-bars"
                }`}
              ></i>
            </button>

          </div>

        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5E0D8] py-5">

            <nav>
              <ul className="flex flex-col gap-1">

                {nav.map((item) => (
                  <li key={item.id}>

                    <Link
                      to={item.link}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-3 text-[#222222] hover:text-[#29443B]"
                    >
                      {item.items}
                    </Link>

                  </li>
                ))}

              </ul>
            </nav>

            {/* Mobile Search */}
            <div className="flex items-center border border-[#E5E0D8] rounded-lg px-3 py-3 mt-4">

              <i className="fa-solid fa-magnifying-glass text-[#6B6B6B]"></i>

              <input
                type="text"
                placeholder="Search products..."
                className="w-full ml-3 outline-none text-sm"
              />

            </div>

            {/* Mobile Login */}
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center mt-4 py-3 border border-[#29443B] text-[#29443B] rounded-lg hover:bg-[#29443B] hover:text-white transition"
            >
              Login
            </Link>

          </div>
        )}

      </div>
    </header>
  );
}

export default Header;