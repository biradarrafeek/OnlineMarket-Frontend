import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";

const Orders = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const navigate = useNavigate();

  const { isLoading, error, data } = useQuery({
    queryKey: ["orders"],
    queryFn: () =>
      newRequest.get(`/orders`).then((res) => res.data),
  });

  const handleContact = async (order) => {
    const sellerId = order.sellerId;
    const buyerId = order.buyerId;
    const id = sellerId + buyerId;

    try {
      const res = await newRequest.get(`/conversations/single/${id}`);
      navigate(`/message/${res.data.id}`);
    } catch (err) {
      if (err.response.status === 404) {
        const res = await newRequest.post(`/conversations/`, {
          to: currentUser.seller ? buyerId : sellerId,
        });
        navigate(`/message/${res.data.id}`);
      }
    }
  };

  return (
    <div className="flex justify-center text-gray-700">
      {isLoading ? (
        "loading"
      ) : error ? (
        "error"
      ) : (
        <div className="w-full max-w-[1400px] py-12 px-4">
          <div className="flex justify-between mb-6">
            <h1 className="text-2xl font-semibold">Orders</h1>
          </div>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Image</th>
                <th className="text-left py-2">Title</th>
                <th className="text-left py-2">Price</th>
                <th className="text-left py-2">Contact</th>
              </tr>
            </thead>
            <tbody>
              {data.map((order, index) => (
                <tr
                  key={order._id}
                  className={index % 2 === 0 ? "bg-green-100/10" : ""}
                >
                  <td className="py-2">
                    <img
                      src={order.img}
                      alt=""
                      className="w-[50px] h-[25px] object-cover"
                    />
                  </td>
                  <td className="py-2">{order.title}</td>
                  <td className="py-2">{order.price}</td>
                  <td className="py-2">
                    <img
                      src="./img/message.png"
                      alt="message"
                      className="w-[25px] cursor-pointer"
                      onClick={() => handleContact(order)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;
