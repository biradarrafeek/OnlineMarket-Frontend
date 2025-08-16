import React, { useState } from "react";
import newRequest from "../../utils/newRequest";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await newRequest.post("/auth/login", { username, password });
      localStorage.setItem("currentUser", JSON.stringify(res.data));
      navigate("/");
    } catch (err) {
      setError(err.response.data);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <form
        onSubmit={handleSubmit}
        className="w-[360px] py-20 flex flex-col gap-5"
      >
        <h1 className="text-gray-600 text-2xl mb-5 font-semibold">Sign in</h1>

        <label className="text-gray-600 text-lg">Username</label>
        <input
          name="username"
          type="text"
          placeholder="johndoe"
          onChange={(e) => setUsername(e.target.value)}
          className="p-5 border border-gray-300 rounded-md outline-none"
        />

        <label className="text-gray-600 text-lg">Password</label>
        <input
          name="password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          className="p-5 border border-gray-300 rounded-md outline-none"
        />

        <button
          type="submit"
          className="bg-green-500 text-white text-lg font-medium py-5 rounded-md hover:bg-green-600 transition"
        >
          Login
        </button>

        {error && (
          <span className="text-red-500 text-sm font-medium">{error}</span>
        )}
      </form>
    </div>
  );
}

export default Login;
