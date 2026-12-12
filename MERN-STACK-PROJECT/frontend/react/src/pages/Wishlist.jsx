import { useState } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useCart } from "../context/CartContext.jsx";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeChange = (productId, size) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [productId]: size,
    }));
  };

  const handleAddToCart = (product) => {
    const selectedSize = selectedSizes[product.id];

    if (!selectedSize) {
      alert("Please select a size");
      return;
    }

    addToCart(product, 1, selectedSize);

    alert("Product added to cart!");
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-[#222222]">
            My Wishlist
          </h1>

          <p className="mt-2 text-[#6B6B6B]">
            Your favorite products in one place.
          </p>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg">

            <i className="fa-regular fa-heart text-5xl text-[#29443B]"></i>

            <h2 className="mt-5 text-2xl font-semibold text-[#222222]">
              Your Wishlist is Empty
            </h2>

            <p className="mt-2 text-[#6B6B6B]">
              Save products you love and find them here later.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-6 px-6 py-3 bg-[#29443B] text-white rounded-lg hover:bg-[#1F352E] transition"
            >
              Continue Shopping
            </Link>

          </div>
        ) : (

          /* Wishlist Products */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {wishlistItems.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg overflow-hidden"
              >

                {/* Image */}
                <div className="relative">

                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-80 object-cover"
                    />
                  </Link>

                  {/* Remove from Wishlist */}
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition"
                  >
                    <i className="fa-solid fa-heart text-red-500"></i>
                  </button>

                </div>

                {/* Product Information */}
                <div className="p-5">

                  <p className="text-sm text-[#6B6B6B]">
                    {product.category}
                  </p>

                  <Link to={`/product/${product.id}`}>
                    <h3 className="mt-1 text-lg font-semibold text-[#222222] hover:text-[#29443B] transition">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="mt-2 text-lg font-bold text-[#29443B]">
                    Rs. {Number(product.price).toLocaleString()}
                  </p>

                  {/* Size Selector */}
                  <div className="mt-4">

                    <p className="text-sm font-medium text-[#222222] mb-2">
                      Select Size
                    </p>

                    <div className="flex gap-2">

                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() =>
                            handleSizeChange(product.id, size)
                          }
                          className={`w-10 h-10 rounded-md border text-sm transition ${
                            selectedSizes[product.id] === size
                              ? "bg-[#29443B] text-white border-[#29443B]"
                              : "border-[#E5E0D8] text-[#222222] hover:border-[#29443B]"
                          }`}
                        >
                          {size}
                        </button>
                      ))}

                    </div>

                  </div>

                  {/* Add to Cart */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full mt-4 py-3 bg-[#29443B] text-white rounded-lg hover:bg-[#1F352E] transition"
                  >
                    <i className="fa-solid fa-cart-shopping mr-2"></i>
                    Add to Cart
                  </button>

                  {/* View Product */}
                  <Link
                    to={`/product/${product.id}`}
                    className="block mt-3 text-center py-2 border border-[#29443B] text-[#29443B] rounded-lg hover:bg-[#29443B] hover:text-white transition"
                  >
                    View Product
                  </Link>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;