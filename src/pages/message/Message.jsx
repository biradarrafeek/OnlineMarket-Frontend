import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { Link, useParams } from "react-router-dom";
import newRequest from "../../utils/newRequest";

const Message = () => {
  const { id } = useParams();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const queryClient = useQueryClient();

  const { isLoading, error, data } = useQuery({
    queryKey: ["messages"],
    queryFn: () =>
      newRequest.get(`/messages/${id}`).then((res) => res.data),
  });

  const mutation = useMutation({
    mutationFn: (message) => {
      return newRequest.post(`/messages`, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["messages"]);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({
      conversationId: id,
      desc: e.target[0].value,
    });
    e.target[0].value = "";
  };

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[1200px] my-12 px-4">
        <span className="text-sm text-gray-600 font-light">
          <Link to="/messages" className="text-blue-500 underline mr-2">Messages</Link>
          John Doe
        </span>

        {isLoading ? (
          "loading"
        ) : error ? (
          "error"
        ) : (
          <div className="my-8 py-12 px-6 flex flex-col gap-5 h-[500px] overflow-y-scroll">
            {data.map((m) => (
              <div
                key={m._id}
                className={`flex gap-5 max-w-[600px] text-lg ${
                  m.userId === currentUser._id
                    ? "flex-row-reverse self-end"
                    : ""
                }`}
              >
                <img
                  className="w-10 h-10 rounded-full object-cover"
                  src="https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="User"
                />
                <p
                  className={`max-w-[500px] p-5 font-light text-gray-600 ${
                    m.userId === currentUser._id
                      ? "bg-blue-600 text-white rounded-[20px_0px_20px_20px]"
                      : "bg-gray-100 rounded-[0px_20px_20px_20px]"
                  }`}
                >
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        <hr className="border-t border-gray-200 mb-5" />

        <form
          onSubmit={handleSubmit}
          className="flex items-center justify-between gap-4"
        >
          <textarea
            className="w-4/5 h-[100px] p-3 border border-gray-300 rounded-lg resize-none"
            placeholder="Write a message"
          ></textarea>
          <button
            type="submit"
            className="bg-[#1dbf73] text-white font-medium px-5 py-5 rounded-lg w-[100px] hover:bg-green-600"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Message;
