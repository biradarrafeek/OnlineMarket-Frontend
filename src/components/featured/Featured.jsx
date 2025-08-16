import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Featured() {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    navigate(`/gigs?search=${input}`);
  };

  return (
    <div className="h-[600px] flex justify-center bg-[#013914] text-white">
      <div className="w-[1400px] flex items-center px-4">
        <div className="flex flex-col gap-[30px] flex-1">
          <h1 className="text-[50px] leading-tight">
            Find the perfect <span className="italic font-light">freelance</span> services for your business
          </h1>

          {/* Search bar */}
          <div className="bg-white rounded-md flex items-center justify-between overflow-hidden w-full max-w-xl">
            <div className="flex items-center gap-2 px-3 py-2 flex-grow">
              <img src="./img/search.png" alt="search" className="w-5 h-5" />
              <input
                type="text"
                placeholder='Try "building mobile app"'
                onChange={(e) => setInput(e.target.value)}
                className="flex-grow outline-none border-none text-black placeholder:text-gray-500"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="w-[120px] h-[50px] bg-[#1dbf73] text-white cursor-pointer"
            >
              Search
            </button>
          </div>

          {/* Popular section */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="whitespace-nowrap">Popular:</span>
            <button className="border border-white text-white px-3 py-1 rounded-full text-sm">Web Design</button>
            <button className="border border-white text-white px-3 py-1 rounded-full text-sm">WordPress</button>
            <button className="border border-white text-white px-3 py-1 rounded-full text-sm">Logo Design</button>
            <button className="border border-white text-white px-3 py-1 rounded-full text-sm">AI Services</button>
          </div>
        </div>

        {/* Right image section */}
        <div className="flex-1 h-full hidden md:flex items-center justify-center">
          <img src="./img/man.png" alt="man" className="h-full object-contain" />
        </div>
      </div>
    </div>
  );
}

export default Featured;
