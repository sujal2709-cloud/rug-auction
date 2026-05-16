import React, { useState } from "react";
import loginImg from "../assets/loginframe.svg";
import googleIcon from "../assets/Google.svg";
import facebookIcon from "../assets/Facebook.svg";
import { NavLink, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  // STATE
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // VALIDATION FUNCTION
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    if (!email.includes("@")) {
      setError("Enter valid email");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // SUCCESS → GO TO HOME
    setError("");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#EDEAE6]">
      <div className="flex w-275 h-162.5 bg-[#F3F0EB] rounded-3xl overflow-hidden shadow-xl">
        
        {/* LEFT IMAGE */}
        <div className="w-1/2">
          <img src={loginImg} alt="login" className="w-full h-full object-cover" />
        </div>

        {/* RIGHT FORM */}
        <div className="w-1/2 flex flex-col justify-center px-14">
          
          <h1 className="text-3xl font-bold text-[#3B2A22] mb-6 border-b border-[#C4A89A] pb-3">
            Sign in to Rug Auction
          </h1>

          {/* FORM START */}
          <form onSubmit={handleSubmit}>
            
            {/* ERROR */}
            {error && <p className="text-red-500 mb-3">{error}</p>}

            {/* EMAIL */}
            <input
              type="text"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 mb-4 border border-[#A67C6B] rounded-full outline-none bg-transparent font-semibold"
            />

            {/* PASSWORD */}
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 mb-2 border border-[#A67C6B] rounded-full outline-none bg-transparent font-semibold"
            />

            <NavLink to="/forgot">
              <p className="text-sm font-bold text-[#8B5E4C] text-right mb-5 cursor-pointer hover:underline">
                Forgot Password?
              </p>
            </NavLink>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-full mb-5 font-bold hover:opacity-90"
            >
              Sign In
            </button>
          </form>

          {/* SIGN UP */}
          <p className="text-sm text-center mb-5 font-bold">
            <span className="text-[#8B5E4C]">Don’t have an account? </span>
            <NavLink to="/signin">
              <span className="hover:underline">Sign up</span>
            </NavLink>
          </p>

          {/* OR */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-[#C4A89A]"></div>
            <p className="text-sm font-bold text-[#8B5E4C]">OR</p>
            <div className="flex-1 h-px bg-[#C4A89A]"></div>
          </div>

          {/* SOCIAL */}
          <button className="flex items-center justify-center gap-3 w-full border py-3 rounded-full mb-3 font-bold">
            <img src={googleIcon} alt="Google" className="w-8 h-8" />
            Log in with Google
          </button>

          <button className="flex items-center justify-center gap-3 w-full border py-3 rounded-full mb-3 font-bold">
            <img src={facebookIcon} alt="Facebook" className="w-8 h-8" />
            Log in with Facebook
          </button>

          <button className="flex items-center justify-center w-full border py-3 rounded-full font-bold">
            Log in with Apple
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;