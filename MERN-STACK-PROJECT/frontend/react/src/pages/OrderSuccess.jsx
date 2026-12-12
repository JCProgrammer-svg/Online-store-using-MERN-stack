import { Link } from "react-router-dom";

function OrderSuccess() {

  const order = JSON.parse(
    localStorage.getItem("lastOrder")
  );


  // If no order is found
  if (!order) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center px-6">

        <div className="text-center">

          <h1 className="text-3xl font-['PlayDisplay'] text-[#222222]">
            No Order Found
          </h1>

          <p className="mt-3 text-[#6B6B6B]">
            We couldn't find your recent order.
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
    <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center px-6">

      <div className="w-full max-w-2xl bg-white rounded-2xl border border-[#E5E0D8] shadow-sm p-10 md:p-14 text-center">


        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto rounded-full bg-[#F8F6F1] flex items-center justify-center">

          <i className="fa-solid fa-check text-3xl text-[#29443B]"></i>

        </div>


        {/* Heading */}
        <h1 className="mt-7 text-4xl font-['PlayDisplay'] text-[#222222]">
          Order Confirmed!
        </h1>


        {/* Message */}
        <p className="mt-4 text-[#6B6B6B] leading-7 max-w-md mx-auto">
          Thank you for shopping with LUSTRA. Your order has been
          successfully placed and will be processed shortly.
        </p>


        {/* Order Number */}
        <div className="mt-7 bg-[#F8F6F1] rounded-lg p-5">

          <p className="text-sm text-[#6B6B6B]">
            Order Number
          </p>

          <p className="mt-2 text-lg font-semibold text-[#29443B]">
            #{order._id}
          </p>

        </div>


        {/* Order Total */}
        <div className="mt-4 bg-[#F8F6F1] rounded-lg p-5">

          <p className="text-sm text-[#6B6B6B]">
            Total Amount
          </p>

          <p className="mt-2 text-xl font-bold text-[#29443B]">
            Rs. {Number(order.totalAmount).toLocaleString()}
          </p>

        </div>


        {/* Payment Method */}
        <div className="mt-4">

          <p className="text-sm text-[#6B6B6B]">
            Payment Method
          </p>

          <p className="mt-1 font-medium text-[#222222]">
            {order.paymentMethod === "COD"
              ? "Cash on Delivery"
              : "Credit / Debit Card"}
          </p>

        </div>


        {/* Delivery Message */}
        <div className="flex items-center justify-center gap-3 mt-7 text-sm text-[#6B6B6B]">

          <i className="fa-solid fa-truck-fast text-[#29443B]"></i>

          <span>
            We'll notify you when your order is on its way.
          </span>

        </div>


        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-9">

          <Link
            to="/shop"
            className="px-7 py-3 bg-[#29443B] text-white rounded-lg hover:bg-[#1F352E] transition"
          >
            Continue Shopping
          </Link>

          <Link
            to="/orders"
            className="px-7 py-3 border border-[#E5E0D8] text-[#222222] rounded-lg hover:bg-[#F8F6F1] transition"
          >
            View My Orders
          </Link>

        </div>

      </div>

    </div>
  );
}

export default OrderSuccess;