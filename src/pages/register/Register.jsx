import React, { useState } from "react";
import upload from "../../utils/upload";
import newRequest from "../../utils/newRequest";
import { useNavigate } from "react-router-dom";

function Register() {
  const [file, setFile] = useState(null);
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    img: "",
    country: "",
    isSeller: false,
    desc: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSeller = (e) => {
    setUser((prev) => ({
      ...prev,
      isSeller: e.target.checked,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = await upload(file);
    try {
      await newRequest.post("/auth/register", {
        ...user,
        img: url,
      });
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-[960px] py-24 px-6 flex gap-28 flex-wrap"
      >
        {/* Left Side */}
        <div className="flex-1 flex flex-col gap-3 justify-between">
          <h1 className="text-gray-600 text-2xl mb-5">Create a new account</h1>

          <label className="text-gray-600 text-lg">Username</label>
          <input
            name="username"
            type="text"
            placeholder="johndoe"
            className="p-5 border border-gray-300"
            onChange={handleChange}
          />

          <label className="text-gray-600 text-lg">Email</label>
          <input
            name="email"
            type="email"
            placeholder="email"
            className="p-5 border border-gray-300"
            onChange={handleChange}
          />

          <label className="text-gray-600 text-lg">Password</label>
          <input
            name="password"
            type="password"
            className="p-5 border border-gray-300"
            onChange={handleChange}
          />

          <label className="text-gray-600 text-lg">Profile Picture</label>
          <input
            type="file"
            className="p-2 border border-gray-300"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <label className="text-gray-600 text-lg">Country</label>
          <input
            name="country"
            type="text"
            placeholder="USA"
            className="p-5 border border-gray-300"
            onChange={handleChange}
          />

          <button
            type="submit"
            className="bg-green-500 text-white font-medium text-lg py-5 px-4 mt-4 hover:bg-green-600"
          >
            Register
          </button>
        </div>

        {/* Right Side */}
        <div className="flex-1 flex flex-col gap-3 justify-between">
          <h1 className="text-gray-600 text-2xl mb-5">I want to become a seller</h1>

          <div className="flex items-center gap-3">
            <label className="text-gray-600 text-lg">
              Activate the seller account
            </label>

            {/* Custom toggle switch */}
            <label className="relative inline-block w-12 h-6">
              <input
                type="checkbox"
                className="opacity-0 w-0 h-0 peer"
                onChange={handleSeller}
              />
              <span className="absolute top-0 left-0 right-0 bottom-0 bg-gray-300 rounded-full transition peer-checked:bg-blue-500"></span>
              <span className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-6"></span>
            </label>
          </div>

          <label className="text-gray-600 text-lg">Phone Number</label>
          <input
            name="phone"
            type="text"
            placeholder="+1 234 567 89"
            className="p-5 border border-gray-300"
            onChange={handleChange}
          />

          <label className="text-gray-600 text-lg">Description</label>
          <textarea
            placeholder="A short description of yourself"
            name="desc"
            rows="6"
            className="p-5 border border-gray-300 resize-none"
            onChange={handleChange}
          ></textarea>
        </div>
      </form>
    </div>
  );
}

export default Register;
