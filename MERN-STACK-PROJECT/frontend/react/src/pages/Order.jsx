import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Orders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);


  const fetchOrders = async () => {

    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    try {

      const response = await axios.get(
        "http://localhost:5000/api/orders/my-orders",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        setOrders(response.data.orders);
      }

    } catch (error) {

      console.log(
        "Error fetching orders:",
        error.response?.data || error.message
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {
    fetchOrders();
  }, []);


  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center">

        <p className="text-[#6B6B6B]">
          Loading your orders...
        </p>

      </div>
    );
  }


  return (
    <div className="min-h-screen bg-[#F8F6F1] py-16">

      <div className="max-w-6xl mx-auto px-8">

        {/* Heading */}
        <div className="mb-10">

          <h1 className="text-4xl font-['PlayDisplay'] text-[#222222]">
            My Orders
          </h1>

          <p className="mt-2 text-[#6B6B6B]">
            View your previous orders and their details.
          </p>

        </div>


        {/* No Orders */}
        {orders.length === 0 ? (

          <div className="bg-white rounded-xl border border-[#E5E0D8] p-10 text-center">

            <i className="fa-solid fa-box-open text-4xl text-[#29443B]"></i>

            <h2 className="mt-5 text-2xl font-semibold text-[#222222]">
              No Orders Yet
            </h2>

            <p className="mt-2 text-[#6B6B6B]">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-6 px-7 py-3 bg-[#29443B] text-white rounded-lg hover:bg-[#1F352E] transition"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="space-y-6">

            {orders.map((order) => (

              <div
                key={order._id}
                className="bg-white rounded-xl border border-[#E5E0D8] p-7"
              >

                {/* Order Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                  <div>

                    <p className="text-sm text-[#6B6B6B]">
                      Order Number
                    </p>

                    <p className="mt-1 font-semibold text-[#29443B] break-all">
                      #{order._id}
                    </p>

                  </div>


                  <div>

                    <p className="text-sm text-[#6B6B6B]">
                      Status
                    </p>

                    <span className="inline-block mt-1 px-3 py-1 bg-[#F8F6F1] rounded-full text-sm font-medium text-[#29443B]">
                      {order.status}
                    </span>

                  </div>


                  <div>

                    <p className="text-sm text-[#6B6B6B]">
                      Total
                    </p>

                    <p className="mt-1 font-bold text-[#29443B]">
                      Rs. {Number(order.totalAmount).toLocaleString()}
                    </p>

                  </div>

                </div>


                {/* Divider */}
                <div className="border-t border-[#E5E0D8] my-6"></div>


                {/* Products */}
                <div className="space-y-4">

                  {order.items.map((item, index) => (

                    <div
                      key={index}
                      className="flex gap-4 items-center"
                    >

                      {item.product?.image && (
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-20 object-cover rounded-lg"
                        />
                      )}


                      <div className="flex-1">

                        <p className="font-medium text-[#222222]">
                          {item.product?.name || "Product"}
                        </p>

                        <p className="text-sm text-[#6B6B6B] mt-1">
                          Size: {item.size} × {item.quantity}
                        </p>

                        <p className="text-sm text-[#29443B] mt-1">
                          Rs. {Number(item.price).toLocaleString()} each
                        </p>

                      </div>

                    </div>

                  ))}

                </div>


                {/* Footer */}
                <div className="border-t border-[#E5E0D8] mt-6 pt-5 flex flex-col md:flex-row md:justify-between gap-3">

                  <p className="text-sm text-[#6B6B6B]">
                    Payment:{" "}
                    <span className="font-medium text-[#222222]">
                      {order.paymentMethod === "COD"
                        ? "Cash on Delivery"
                        : "Credit / Debit Card"}
                    </span>
                  </p>

                  <p className="text-sm text-[#6B6B6B]">
                    Ordered:{" "}
                    <span className="font-medium text-[#222222]">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </p>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Orders;