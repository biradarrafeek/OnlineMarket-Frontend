import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { Link } from "react-router-dom";
import newRequest from "../../utils/newRequest";
import moment from "moment";

const Messages = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const queryClient = useQueryClient();

  const { isLoading, error, data } = useQuery({
    queryKey: ["conversations"],
    queryFn: () =>
      newRequest.get(`/conversations`).then((res) => res.data),
  });

  const mutation = useMutation({
    mutationFn: (id) => newRequest.put(`/conversations/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["conversations"]);
    },
  });

  const handleRead = (id) => {
    mutation.mutate(id);
  };

  return (
    <div className="flex justify-center">
      {isLoading ? (
        "Loading..."
      ) : error ? (
        "Error loading messages."
      ) : (
        <div className="w-full max-w-[1400px] py-12 px-4">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold">Messages</h1>
          </div>
          <table className="w-full border-collapse">
            <thead>
              <tr className="h-16 border-b border-gray-200">
                <th className="text-left">{currentUser.isSeller ? "Buyer" : "Seller"}</th>
                <th className="text-left">Last Message</th>
                <th className="text-left">Date</th>
                <th className="text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((c) => {
                const isUnread =
                  (currentUser.isSeller && !c.readBySeller) ||
                  (!currentUser.isSeller && !c.readByBuyer);

                return (
                  <tr
                    key={c.id}
                    className={`h-24 border-b border-gray-100 ${
                      isUnread ? "bg-green-50" : ""
                    }`}
                  >
                    <td className="px-3 font-medium">
                      {currentUser.isSeller ? c.buyerId : c.sellerId}
                    </td>
                    <td className="px-3 text-gray-600 max-w-[350px] truncate">
                      <Link to={`/message/${c.id}`} className="text-blue-600 hover:underline">
                        {c?.lastMessage?.substring(0, 100)}...
                      </Link>
                    </td>
                    <td className="px-3 text-gray-500">{moment(c.updatedAt).fromNow()}</td>
                    <td className="px-3">
                      {isUnread && (
                        <button
                          onClick={() => handleRead(c.id)}
                          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                        >
                          Mark as Read
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Messages;
