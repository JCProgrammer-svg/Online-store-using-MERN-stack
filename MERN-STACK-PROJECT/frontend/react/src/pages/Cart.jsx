import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Cart() {

  const {
    cartItems,
    removeFromCart,
    updateQuantity
  } = useCart();


  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );


  if (cartItems.length === 0) {

    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center px-6">

        <div className="text-center">

          <div className="text-5xl text-[#29443B] mb-5">
            <i className="fa-solid fa-cart-shopping"></i>
          </div>

          <h1 className="text-3xl font-['PlayDisplay'] text-[#222222]">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-[#6B6B6B]">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-7 px-7 py-3 bg-[#29443B] text-white rounded-lg hover:bg-[#1F352E] transition"
          >
            Continue Shopping
          </Link>

        </div>

      </div>
    );
  }


  return (
    <div className="min-h-screen bg-[#F8F6F1] py-16">

      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <div className="mb-10">

          <h1 className="text-4xl font-['PlayDisplay'] text-[#222222]">
            Shopping Cart
          </h1>

          <p className="mt-2 text-[#6B6B6B]">
            Review your selected items before checkout.
          </p>

        </div>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-5">

            {cartItems.map((item) => (

              <div
                key={`${item.id}-${item.size}`}
                className="bg-white rounded-xl border border-[#E5E0D8] p-5 flex gap-5"
              >

                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-32 object-cover rounded-lg"
                />


                {/* Details */}
                <div className="flex-1">

                  <div className="flex justify-between">

                    <div>

                      <h2 className="text-lg font-semibold text-[#222222]">
                        {item.name}
                      </h2>

                      <p className="text-sm text-[#6B6B6B] mt-1">
                        {item.category}
                      </p>

                      <p className="text-sm text-[#6B6B6B] mt-1">
                        Size: {item.size}
                      </p>

                    </div>


                    {/* Remove */}
                    <button
                      onClick={() =>
                        removeFromCart(item.id, item.size)
                      }
                      className="text-[#6B6B6B] hover:text-red-600 transition"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>

                  </div>


                  <div className="flex items-center justify-between mt-6">

                    {/* Quantity */}
                    <div className="flex items-center border border-[#E5E0D8] rounded-lg">

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.quantity - 1
                          )
                        }
                        className="w-9 h-9 hover:bg-[#F8F6F1]"
                      >
                        −
                      </button>

                      <span className="w-10 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.quantity + 1
                          )
                        }
                        className="w-9 h-9 hover:bg-[#F8F6F1]"
                      >
                        +
                      </button>

                    </div>


                    {/* Price */}
                    <p className="font-semibold text-[#29443B]">
                      Rs.{" "}
                      {(item.price * item.quantity).toLocaleString()}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>


          {/* Summary */}
          <div className="bg-white rounded-xl border border-[#E5E0D8] p-7 h-fit">

            <h2 className="text-xl font-semibold text-[#222222]">
              Order Summary
            </h2>


            <div className="flex justify-between mt-6 text-[#6B6B6B]">

              <span>Subtotal</span>

              <span>
                Rs. {subtotal.toLocaleString()}
              </span>

            </div>


            <div className="flex justify-between mt-4 text-[#6B6B6B]">

              <span>Shipping</span>

              <span>
                Free
              </span>

            </div>


            <div className="border-t border-[#E5E0D8] my-6"></div>


            <div className="flex justify-between">

              <span className="font-semibold text-[#222222]">
                Total
              </span>

              <span className="text-xl font-bold text-[#29443B]">
                Rs. {subtotal.toLocaleString()}
              </span>

            </div>

            <Link to="/checkout">
            <button
              className="w-full mt-7 py-3 bg-[#29443B] text-white rounded-lg hover:bg-[#1F352E] transition"
            >
              Proceed to Checkout
            </button>
            </Link>


            <Link
              to="/shop"
              className="block text-center mt-4 text-sm text-[#29443B] hover:underline"
            >
              Continue Shopping
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Cart;