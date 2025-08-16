import React from "react";
import { Slider } from "infinite-react-carousel/lib";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";
import Reviews from "../../components/reviews/Reviews";

function Gig() {
  const { id } = useParams();

  const { isLoading, error, data } = useQuery({
    queryKey: ["gig"],
    queryFn: () =>
      newRequest.get(`/gigs/single/${id}`).then((res) => res.data),
  });

  const userId = data?.userId;

  const {
    isLoading: isLoadingUser,
    error: errorUser,
    data: dataUser,
  } = useQuery({
    queryKey: ["user"],
    queryFn: () =>
      newRequest.get(`/users/${userId}`).then((res) => res.data),
    enabled: !!userId,
  });

  return (
    <div className="flex justify-center">
      {isLoading ? (
        "loading"
      ) : error ? (
        "Something went wrong!"
      ) : (
        <div className="w-[1400px] py-8 flex gap-12">
          {/* LEFT */}
          <div className="flex-2 flex flex-col gap-5">
            <span className="text-xs uppercase font-light text-gray-600">
              Fiverr {">"} Graphics & Design {">"}
            </span>
            <h1 className="text-2xl font-semibold">{data.title}</h1>

            {/* USER */}
            {isLoadingUser ? (
              "loading"
            ) : errorUser ? (
              "Something went wrong!"
            ) : (
              <div className="flex items-center gap-2">
                <img
                  className="w-8 h-8 rounded-full object-cover"
                  src={dataUser.img || "/img/noavatar.jpg"}
                  alt=""
                />
                <span className="text-sm font-medium">
                  {dataUser.username}
                </span>
                {!isNaN(data.totalStars / data.starNumber) && (
                  <div className="flex items-center gap-1">
                    {Array(Math.round(data.totalStars / data.starNumber))
                      .fill()
                      .map((_, i) => (
                        <img
                          key={i}
                          src="/img/star.png"
                          alt=""
                          className="w-3.5 h-3.5"
                        />
                      ))}
                    <span className="text-yellow-400 font-bold text-sm">
                      {Math.round(data.totalStars / data.starNumber)}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* SLIDER */}
            <Slider slidesToShow={1} arrowsScroll={1} className="bg-gray-100">
              {data.images.map((img) => (
                <img key={img} src={img} alt="" className="max-h-[500px] object-contain" />
              ))}
            </Slider>

            <h2 className="text-xl font-medium">About This Gig</h2>
            <p className="text-gray-600 leading-6 font-light">{data.desc}</p>

            {/* SELLER */}
            {isLoadingUser ? (
              "loading"
            ) : errorUser ? (
              "Something went wrong!"
            ) : (
              <div className="mt-12 flex flex-col gap-5">
                <h2 className="text-xl font-semibold">About The Seller</h2>
                <div className="flex items-center gap-5">
                  <img
                    src={dataUser.img || "/img/noavatar.jpg"}
                    alt=""
                    className="w-24 h-24 rounded-full object-cover"
                  />
                  <div className="flex flex-col gap-2">
                    <span className="text-lg font-semibold">{dataUser.username}</span>
                    {!isNaN(data.totalStars / data.starNumber) && (
                      <div className="flex items-center gap-1">
                        {Array(Math.round(data.totalStars / data.starNumber))
                          .fill()
                          .map((_, i) => (
                            <img
                              key={i}
                              src="/img/star.png"
                              alt=""
                              className="w-3.5 h-3.5"
                            />
                          ))}
                        <span className="text-yellow-400 font-bold text-sm">
                          {Math.round(data.totalStars / data.starNumber)}
                        </span>
                      </div>
                    )}
                    <button className="border border-gray-400 px-4 py-2 rounded text-sm">
                      Contact Me
                    </button>
                  </div>
                </div>

                {/* SELLER BOX */}
                <div className="border border-gray-300 rounded p-5 mt-5">
                  <div className="flex justify-between flex-wrap">
                    <div className="w-[300px] flex flex-col gap-2 mb-5">
                      <span className="text-sm text-gray-500">From</span>
                      <span>{dataUser.country}</span>
                    </div>
                    <div className="w-[300px] flex flex-col gap-2 mb-5">
                      <span className="text-sm text-gray-500">Member since</span>
                      <span>Aug 2022</span>
                    </div>
                    <div className="w-[300px] flex flex-col gap-2 mb-5">
                      <span className="text-sm text-gray-500">Avg. response time</span>
                      <span>4 hours</span>
                    </div>
                    <div className="w-[300px] flex flex-col gap-2 mb-5">
                      <span className="text-sm text-gray-500">Last delivery</span>
                      <span>1 day</span>
                    </div>
                    <div className="w-[300px] flex flex-col gap-2 mb-5">
                      <span className="text-sm text-gray-500">Languages</span>
                      <span>English</span>
                    </div>
                  </div>
                  <hr className="my-5 border-t border-gray-300" />
                  <p className="text-gray-600">{dataUser.desc}</p>
                </div>
              </div>
            )}

            <Reviews gigId={id} />
          </div>

          {/* RIGHT */}
          <div className="flex-1 border border-gray-300 rounded p-5 flex flex-col gap-5 sticky top-36 h-max max-h-[500px]">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{data.shortTitle}</h3>
              <h2 className="font-light text-xl">${data.price}</h2>
            </div>
            <p className="text-gray-500 text-sm">{data.shortDesc}</p>
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-2">
                <img src="/img/clock.png" alt="" className="w-5" />
                <span>{data.deliveryDate} Days Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <img src="/img/recycle.png" alt="" className="w-5" />
                <span>{data.revisionNumber} Revisions</span>
              </div>
            </div>
            <div className="flex flex-col">
              {data.features.map((feature) => (
                <div className="flex items-center gap-2 text-gray-600 text-sm mb-1" key={feature}>
                  <img src="/img/greencheck.png" alt="" className="w-3.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <Link to={`/pay/${id}`}>
              <button className="bg-emerald-500 text-white py-2 px-4 rounded text-lg font-medium hover:bg-emerald-600 transition">
                Continue
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gig;
