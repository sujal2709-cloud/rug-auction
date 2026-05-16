import React from "react";
import { NavLink } from "react-router-dom";
const Forgot = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black/30">

      {/* CARD */}
      <div className="w-145 bg-[#F3F0EB] rounded-2xl px-10 py-10 shadow-xl">

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-[#3B2A22] border-b border-[#C4A89A] pb-3 mb-8">
          Forgot Password
        </h1>

        {/* INPUT */}
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-4 mb-6 border border-[#A67C6B] rounded-full outline-none bg-transparent font-semibold placeholder-black focus:ring-1 focus:ring-[#A67C6B]"
        />

        {/* BUTTON */}
        <NavLink to="/login">
        <button className="w-full bg-black text-white py-4 rounded-full font-semibold hover:opacity-90 transition" onClick={() => alert("Password reset instructions have been sent to your email!")}>
          Reset
        </button>
        </NavLink>
       

      </div>
    </div>
  );
};

export default Forgot;