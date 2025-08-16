import React from "react";
import { Link } from "react-router-dom";
import getCurrentUser from "../../utils/getCurrentUser";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";

function MyGigs() {
  const currentUser = getCurrentUser();
  const queryClient = useQueryClient();

  const { isLoading, error, data } = useQuery({
    queryKey: ["myGigs"],
    queryFn: () =>
      newRequest.get(`/gigs?userId=${currentUser.id}`).then((res) => res.data),
  });

  const mutation = useMutation({
    mutationFn: (id) => newRequest.delete(`/gigs/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["myGigs"]);
    },
  });

  const handleDelete = (id) => {
    mutation.mutate(id);
  };

  return (
    <div className="flex justify-center text-[#555]">
      {isLoading ? (
        "loading"
      ) : error ? (
        "error"
      ) : (
        <div className="w-[1400px] py-[50px]">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-semibold">Gigs</h1>
            {currentUser.isSeller && (
              <Link to="/add">
                <button className="bg-[#1dbf73] text-white font-medium px-4 py-2 rounded hover:bg-[#17a765]">
                  Add New Gig
                </button>
              </Link>
            )}
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="h-[50px] border-b">
                <th>Image</th>
                <th>Title</th>
                <th>Price</th>
                <th>Sales</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((gig, index) => (
                <tr
                  key={gig._id}
                  className={index % 2 === 0 ? "bg-[#1dbf730f] h-[50px]" : "h-[50px]"}
                >
                  <td>
                    <img
                      className="w-[50px] h-[25px] object-cover"
                      src={gig.cover}
                      alt=""
                    />
                  </td>
                  <td>{gig.title}</td>
                  <td>
                    {gig.price}
                    <sup className="text-xs">₹</sup>
                  </td>
                  <td>{gig.sales}</td>
                  <td>
                    <img
                      className="w-[20px] cursor-pointer"
                      src="/img/delete.png"
                      alt="delete"
                      onClick={() => handleDelete(gig._id)}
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
}

export default MyGigs;
