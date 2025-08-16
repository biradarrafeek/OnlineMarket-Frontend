import { useQuery } from "@tanstack/react-query";
import React from "react";
import newRequest from "../../utils/newRequest";

const Review = ({ review }) => {
  const { isLoading, error, data } = useQuery({
    queryKey: [review.userId],
    queryFn: () =>
      newRequest.get(`/users/${review.userId}`).then((res) => res.data),
  });

  return (
    <div className="flex flex-col gap-5 my-5">
      {isLoading ? (
        "loading"
      ) : error ? (
        "error"
      ) : (
        <div className="flex items-center gap-4">
          <img
            className="h-12 w-12 rounded-full object-cover"
            src={data.img || "/img/noavatar.jpg"}
            alt=""
          />
          <div className="flex flex-col">
            <span className="font-medium">{data.username}</span>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>{data.country}</span>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-1">
        {Array(review.star)
          .fill()
          .map((_, i) => (
            <img key={i} src="/img/star.png" alt="" className="w-4 h-4" />
          ))}
        <span className="text-yellow-500 text-sm font-bold ml-1">
          {review.star}
        </span>
      </div>

      <p className="text-gray-800 text-sm">{review.desc}</p>

      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span>Helpful?</span>
        <img src="/img/like.png" alt="like" className="w-4 h-4" />
        <span>Yes</span>
        <img src="/img/dislike.png" alt="dislike" className="w-4 h-4" />
        <span>No</span>
      </div>
    </div>
  );
};

export default Review;
