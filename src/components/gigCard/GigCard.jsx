import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";

const GigCard = ({ item }) => {
  const { isLoading, error, data } = useQuery({
    queryKey: [item.userId],
    queryFn: () =>
      newRequest.get(`/users/${item.userId}`).then((res) => res.data),
  });

  return (
    <Link to={`/gig/${item._id}`} className="no-underline text-inherit">
      <div className="w-[324px] h-[400px] border border-[#e4e4e4] mb-10 rounded-md overflow-hidden hover:shadow-md transition-shadow duration-300">
        <img
          src={item.cover}
          alt=""
          className="w-full h-1/2 object-cover"
        />

        {/* Info */}
        <div className="px-5 py-2.5 flex flex-col gap-5">
          {isLoading ? (
            "loading"
          ) : error ? (
            "Something went wrong!"
          ) : (
            <div className="flex items-center gap-2.5">
              <img
                src={data.img || "/img/noavatar.jpg"}
                alt=""
                className="w-[26px] h-[26px] rounded-full object-cover"
              />
              <span>{data.username}</span>
            </div>
          )}

          <p className="text-[#111]">{item.desc}</p>

          <div className="flex items-center gap-1.5">
            <img
              src="./img/star.png"
              alt=""
              className="w-[14px] h-[14px]"
            />
            <span className="text-sm font-bold text-yellow-400">
              {!isNaN(item.totalStars / item.starNumber) &&
                Math.round(item.totalStars / item.starNumber)}
            </span>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-t border-[#e4e4e4]" />

        {/* Detail */}
        <div className="px-5 py-2.5 flex items-center justify-between">
          <img
            src="./img/heart.png"
            alt=""
            className="w-[16px] h-[16px] cursor-pointer object-cover"
          />
          <div className="text-right">
            <span className="text-xs text-[#999] block">STARTING AT</span>
            <h2 className="text-[18px] font-normal text-[#555]">
              $ {item.price}
            </h2>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default GigCard;
