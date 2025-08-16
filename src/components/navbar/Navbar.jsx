import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import newRequest from "../../utils/newRequest";

function Navbar() {
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isActive = () => {
    setActive(window.scrollY > 0);
  };

  useEffect(() => {
    window.addEventListener("scroll", isActive);
    return () => window.removeEventListener("scroll", isActive);
  }, []);

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const handleLogout = async () => {
    try {
      await newRequest.post("/auth/logout");
      localStorage.setItem("currentUser", null);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={`flex flex-col items-center sticky top-0 z-[999] transition-all duration-500 ${
        active || pathname !== "/" ? "bg-white text-black" : "bg-[#013914] text-white"
      }`}
    >
      <div className="w-[1400px] flex justify-between items-center py-5">
        {/* Logo */}
        <div className="text-[34px] font-bold flex items-center">
          <Link to="/" className="no-underline text-inherit">
            <span>fiverr</span>
          </Link>
          <span className="text-[#1dbf73] font-bold ml-1">.</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 font-medium font-montserrat whitespace-nowrap">
          <span>Fiverr Business</span>
          <span>Explore</span>
          <span>English</span>
          {!currentUser?.isSeller && <span>Become a Seller</span>}

          {currentUser ? (
            <div className="flex items-center gap-2 cursor-pointer relative" onClick={() => setOpen(!open)}>
              <img
                src={currentUser.img || "/img/noavatar.jpg"}
                alt=""
                className="w-8 h-8 rounded-full object-cover"
              />
              <span>{currentUser?.username}</span>

              {open && (
                <div className="absolute top-12 right-0 w-[200px] bg-white text-gray-600 p-5 rounded-xl border border-gray-200 z-50 flex flex-col gap-2 text-sm font-light shadow-lg">
                  {currentUser.isSeller && (
                    <>
                      <Link to="/mygigs" className="hover:underline">Gigs</Link>
                      <Link to="/add" className="hover:underline">Add New Gig</Link>
                    </>
                  )}
                  <Link to="/orders" className="hover:underline">Orders</Link>
                  <Link to="/messages" className="hover:underline">Messages</Link>
                  <button onClick={handleLogout} className="text-left hover:underline">Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Sign in</Link>
              <Link to="/register">
                <button
                  className={`py-2 px-5 rounded-md border ${
                    active || pathname !== "/"
                      ? "bg-white text-[#1dbf73] border-[#1dbf73]"
                      : "text-white border-white hover:bg-[#1dbf73] hover:border-[#1dbf73]"
                  } transition`}
                >
                  Join
                </button>
              </Link>
            </>
          )}
        </div>
      </div>

      {(active || pathname !== "/") && (
        <>
          <hr className="w-full border-t border-[#ebe9e9]" />
          <div className="w-[1400px] py-2 flex justify-between text-gray-500 font-light font-montserrat text-sm">
            <Link to="/" className="hover:underline">Graphics & Design</Link>
            <Link to="/" className="hover:underline">Video & Animation</Link>
            <Link to="/" className="hover:underline">Writing & Translation</Link>
            <Link to="/" className="hover:underline">AI Services</Link>
            <Link to="/" className="hover:underline">Digital Marketing</Link>
            <Link to="/" className="hover:underline">Music & Audio</Link>
            <Link to="/" className="hover:underline">Programming & Tech</Link>
            <Link to="/" className="hover:underline">Business</Link>
            <Link to="/" className="hover:underline">Lifestyle</Link>
          </div>
          <hr className="w-full border-t border-[#ebe9e9]" />
        </>
      )}
    </div>
  );
}

export default Navbar;
