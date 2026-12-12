import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import toast from "react-hot-toast";
import Header from "../components/Header.jsx";
import { getProductById } from "../api/product";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        setProduct(await getProductById(id));
      } catch (err) {
        console.error(err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center">
        <p className="text-[#6B6B6B]">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-['PlayDisplay'] text-[#222222]">
            Product Not Found
          </h1>

          <Link
            to="/shop"
            className="inline-block mt-6 px-6 py-3 bg-[#29443B] text-white rounded-lg hover:bg-[#1F352E] transition"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      <Header />

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-8 py-16">
        {/* Back to Shop */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm text-[#6B6B6B] hover:text-[#29443B] transition mb-10"
        >
          <i className="fa-solid fa-arrow-left"></i>
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-white rounded-2xl overflow-hidden border border-[#E5E0D8]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-150 object-cover"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <p className="text-sm uppercase tracking-widest text-[#6B6B6B]">
              {product.category}
            </p>

            <h1 className="mt-3 text-4xl md:text-5xl font-['PlayDisplay'] text-[#222222]">
              {product.name}
            </h1>

            <p className="mt-6 text-2xl font-semibold text-[#29443B]">
              Rs. {Number(product.price).toLocaleString()}
            </p>

            <p className="mt-6 text-[#6B6B6B] leading-7 max-w-lg">
              {product.description}
            </p>

            <div className="border-t border-[#E5E0D8] my-8"></div>

            {/* Size */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-[#222222]">Select Size</h3>

                <button className="text-sm text-[#29443B] hover:underline">
                  Size Guide
                </button>
              </div>

              <div className="flex gap-3 flex-wrap">
                {product.sizes?.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg border transition ${
                      selectedSize === size
                        ? "bg-[#29443B] text-white border-[#29443B]"
                        : "bg-white text-[#222222] border-[#E5E0D8] hover:border-[#29443B]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-7">
              <h3 className="font-medium text-[#222222] mb-3">Quantity</h3>

              <div className="flex items-center border border-[#E5E0D8] bg-white rounded-lg w-fit">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="w-11 h-11 text-[#29443B] hover:bg-[#F8F6F1] transition"
                >
                  −
                </button>

                <span className="w-12 text-center text-[#222222]">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="w-11 h-11 text-[#29443B] hover:bg-[#F8F6F1] transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add To Cart */}
            <button
              onClick={() => {
                if (!selectedSize) {
                  toast.error("Please select a size");
                  return;
                }

                addToCart(product, quantity, selectedSize);
                toast.success("Product added to cart!");
              }}
              className="mt-8 w-full py-4 bg-[#29443B] text-white rounded-lg font-medium hover:bg-[#1F352E] transition"
            >
              <i className="fa-solid fa-cart-shopping mr-2"></i>
              Add to Cart
            </button>

            {/* Extra Information */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-sm text-[#6B6B6B]">
                <i className="fa-solid fa-truck-fast text-[#29443B]"></i>
                Fast delivery to your doorstep
              </div>

              <div className="flex items-center gap-3 text-sm text-[#6B6B6B]">
                <i className="fa-solid fa-rotate-left text-[#29443B]"></i>
                Easy returns and exchange
              </div>

              <div className="flex items-center gap-3 text-sm text-[#6B6B6B]">
                <i className="fa-solid fa-shield-halved text-[#29443B]"></i>
                Secure checkout
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetail;