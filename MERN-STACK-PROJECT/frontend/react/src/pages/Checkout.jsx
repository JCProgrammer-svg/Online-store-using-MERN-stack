import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext.jsx";
import toast from "react-hot-toast";

function Checkout() {

  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "COD"
  });

  const [loading, setLoading] = useState(false);


  const subtotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const shipping = 0;
  const total = subtotal + shipping;


  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };


  // PLACE ORDER
  const handlePlaceOrder = async () => {

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }


    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.city
    ) {
      toast.error("Please fill all required fields");
      return;
    }


    try {

      setLoading(true);


      const response = await axios.post(
        "http://localhost:5000/api/orders/create",
        {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          paymentMethod: formData.paymentMethod
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );


      if (response.data.success) {

        // Save order information temporarily
        localStorage.setItem(
          "lastOrder",
          JSON.stringify(response.data.order)
        );

        clearCart();

        toast.success("Order placed successfully!");

        navigate("/order-success");

      }

    } catch (error) {

      console.log(
        "Order error:",
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message ||
        "Something went wrong while placing your order"
      );

    } finally {

      setLoading(false);

    }

  };


  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center px-6">

        <div className="text-center">

          <h1 className="text-3xl font-['PlayDisplay'] text-[#222222]">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-[#6B6B6B]">
            Add some products before proceeding to checkout.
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
            Checkout
          </h1>

          <p className="mt-2 text-[#6B6B6B]">
            Complete your order by providing your details below.
          </p>

        </div>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">


          {/* Customer Information */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-[#E5E0D8] p-7">

            <h2 className="text-xl font-semibold text-[#222222]">
              Delivery Information
            </h2>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">


              {/* First Name */}
              <div>

                <label className="block text-sm font-medium text-[#222222] mb-2">
                  First Name
                </label>

                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter your first name"
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] transition"
                />

              </div>


              {/* Last Name */}
              <div>

                <label className="block text-sm font-medium text-[#222222] mb-2">
                  Last Name
                </label>

                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter your last name"
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] transition"
                />

              </div>


              {/* Email */}
              <div>

                <label className="block text-sm font-medium text-[#222222] mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] transition"
                />

              </div>


              {/* Phone */}
              <div>

                <label className="block text-sm font-medium text-[#222222] mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="03XX XXXXXXX"
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] transition"
                />

              </div>


              {/* Address */}
              <div className="md:col-span-2">

                <label className="block text-sm font-medium text-[#222222] mb-2">
                  Address
                </label>

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="House / Street / Area"
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] transition"
                />

              </div>


              {/* City */}
              <div>

                <label className="block text-sm font-medium text-[#222222] mb-2">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] transition"
                />

              </div>


              {/* Postal Code */}
              <div>

                <label className="block text-sm font-medium text-[#222222] mb-2">
                  Postal Code
                </label>

                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="Postal code"
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] transition"
                />

              </div>

            </div>


            {/* Payment */}
            <div className="border-t border-[#E5E0D8] mt-10 pt-8">

              <h2 className="text-xl font-semibold text-[#222222]">
                Payment Method
              </h2>


              <div className="mt-5 space-y-3">


                {/* COD */}
                <label className="flex items-center gap-3 p-4 border border-[#E5E0D8] rounded-lg cursor-pointer hover:border-[#29443B] transition">

                  <input
                    type="radio"
                    name="paymentMethod"
                    value="COD"
                    checked={formData.paymentMethod === "COD"}
                    onChange={handleChange}
                    className="accent-[#29443B]"
                  />

                  <div>

                    <p className="font-medium text-[#222222]">
                      Cash on Delivery
                    </p>

                    <p className="text-sm text-[#6B6B6B] mt-1">
                      Pay when your order arrives.
                    </p>

                  </div>

                </label>


                {/* CARD */}
                <label className="flex items-center gap-3 p-4 border border-[#E5E0D8] rounded-lg cursor-pointer hover:border-[#29443B] transition">

                  <input
                    type="radio"
                    name="paymentMethod"
                    value="CARD"
                    checked={formData.paymentMethod === "CARD"}
                    onChange={handleChange}
                    className="accent-[#29443B]"
                  />

                  <div>

                    <p className="font-medium text-[#222222]">
                      Credit / Debit Card
                    </p>

                    <p className="text-sm text-[#6B6B6B] mt-1">
                      Pay securely using your card.
                    </p>

                  </div>

                </label>

              </div>

            </div>

          </div>


          {/* Order Summary */}
          <div className="bg-white rounded-xl border border-[#E5E0D8] p-7 h-fit">

            <h2 className="text-xl font-semibold text-[#222222]">
              Order Summary
            </h2>


            {/* Products */}
            <div className="mt-6 space-y-5">

              {cartItems.map((item) => (

                <div
                  key={`${item.id}-${item.size}`}
                  className="flex gap-4"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-20 object-cover rounded-lg"
                  />

                  <div className="flex-1">

                    <p className="text-sm font-medium text-[#222222]">
                      {item.name}
                    </p>

                    <p className="text-xs text-[#6B6B6B] mt-1">
                      Size: {item.size} × {item.quantity}
                    </p>

                    <p className="text-sm font-semibold text-[#29443B] mt-2">
                      Rs.{" "}
                      {(
                        Number(item.price) * item.quantity
                      ).toLocaleString()}
                    </p>

                  </div>

                </div>

              ))}

            </div>


            <div className="border-t border-[#E5E0D8] my-6"></div>


            <div className="flex justify-between text-[#6B6B6B]">

              <span>Subtotal</span>

              <span>
                Rs. {subtotal.toLocaleString()}
              </span>

            </div>


            <div className="flex justify-between mt-4 text-[#6B6B6B]">

              <span>Shipping</span>

              <span>Free</span>

            </div>


            <div className="border-t border-[#E5E0D8] my-6"></div>


            <div className="flex justify-between">

              <span className="font-semibold text-[#222222]">
                Total
              </span>

              <span className="text-xl font-bold text-[#29443B]">
                Rs. {total.toLocaleString()}
              </span>

            </div>


            {/* PLACE ORDER */}
            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full mt-7 py-3 bg-[#29443B] text-white rounded-lg hover:bg-[#1F352E] transition disabled:opacity-60"
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>


            <Link
              to="/cart"
              className="block text-center mt-4 text-sm text-[#29443B] hover:underline"
            >
              Return to Cart
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Checkout;