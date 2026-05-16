import React from "react";

const Reset = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black/30">

      {/* CARD */}
      <div className="w-145 bg-[#F3F0EB] rounded-2xl px-10 py-10 shadow-xl">

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-[#3B2A22] border-b border-[#C4A89A] pb-3 mb-8">
          Reset password
        </h1>

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-4 mb-5 border border-[#A67C6B] rounded-full outline-none bg-transparent font-semibold placeholder-black focus:ring-1 focus:ring-[#A67C6B]"
        />

        {/* CONFIRM PASSWORD */}
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full p-4 mb-8 border border-[#A67C6B] rounded-full outline-none bg-transparent font-semibold placeholder-black focus:ring-1 focus:ring-[#A67C6B]"
        />

        {/* BUTTON */}
        <button className="w-full bg-black text-white py-4 rounded-full font-bold hover:opacity-90 transition">
          Reset Password
        </button>

      </div>
    </div>
  );
};

export default Reset;