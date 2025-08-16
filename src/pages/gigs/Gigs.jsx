import React, { useEffect, useRef, useState } from "react";
import GigCard from "../../components/gigCard/GigCard";
import { useQuery } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";
import { useLocation } from "react-router-dom";

function Gigs() {
  const [sort, setSort] = useState("sales");
  const [open, setOpen] = useState(false);
  const minRef = useRef();
  const maxRef = useRef();

  const { search } = useLocation();

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["gigs"],
    queryFn: () =>
      newRequest
        .get(
          `/gigs${search}&min=${minRef.current.value}&max=${maxRef.current.value}&sort=${sort}`
        )
        .then((res) => res.data),
  });

  const reSort = (type) => {
    setSort(type);
    setOpen(false);
  };

  useEffect(() => {
    refetch();
  }, [sort]);

  const apply = () => {
    refetch();
  };

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-[1400px] px-4 py-6 flex flex-col gap-4">
        <span className="font-light uppercase text-xs text-gray-600">
          Liverr &gt; Graphics & Design
        </span>
        <h1 className="text-2xl font-semibold">AI Artists</h1>
        <p className="text-gray-500 font-light">
          Explore the boundaries of art and technology with Liverr's AI artists
        </p>

        <div className="flex items-center justify-between mb-5 flex-wrap gap-4">
          {/* Left Filter */}
          <div className="flex items-center gap-2 text-gray-600 font-light">
            <span>Budget</span>
            <input
              ref={minRef}
              type="number"
              placeholder="min"
              className="p-1 border border-gray-300 rounded placeholder-gray-400 outline-none w-20"
            />
            <input
              ref={maxRef}
              type="number"
              placeholder="max"
              className="p-1 border border-gray-300 rounded placeholder-gray-400 outline-none w-20"
            />
            <button
              onClick={apply}
              className="px-3 py-1 bg-green-500 text-white font-medium rounded hover:bg-green-600"
            >
              Apply
            </button>
          </div>

          {/* Right Sorting */}
          <div className="relative flex items-center gap-2">
            <span className="text-gray-600 font-light">Sort by</span>
            <span className="font-medium">
              {sort === "sales" ? "Best Selling" : "Newest"}
            </span>
            <img
              src="./img/down.png"
              alt="Dropdown"
              className="w-4 cursor-pointer"
              onClick={() => setOpen(!open)}
            />
            {open && (
              <div className="absolute top-8 right-0 z-10 bg-white border border-gray-300 rounded p-4 flex flex-col gap-3 text-gray-600 shadow-md">
                {sort === "sales" ? (
                  <span onClick={() => reSort("createdAt")} className="cursor-pointer hover:text-black">
                    Newest
                  </span>
                ) : (
                  <span onClick={() => reSort("sales")} className="cursor-pointer hover:text-black">
                    Best Selling
                  </span>
                )}
                <span onClick={() => reSort("sales")} className="cursor-pointer hover:text-black">
                  Popular
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Cards */}
        <div className="flex justify-between flex-wrap gap-6">
          {isLoading ? (
            <span className="text-gray-500">Loading...</span>
          ) : error ? (
            <span className="text-red-500">Something went wrong!</span>
          ) : (
            data.map((gig) => <GigCard key={gig._id} item={gig} />)
          )}
        </div>
      </div>
    </div>
  );
}

export default Gigs;
