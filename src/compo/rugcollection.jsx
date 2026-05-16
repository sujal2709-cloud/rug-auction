import React from "react";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import rugdata from "../data/up";
import { Link } from "react-router-dom";

const Featurerug = () => {
  return (
    <div className="bg-[#f8f6f3] min-h-screen pt-10 ">
      {/* Header */}
      <div className="px-26 flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-[#5B2E1E] font-main">
          Upcoming Auctions
        </h1>
        <button
          className="flex items-center gap-2 border border-[#5a3b2e] rounded-full px-4 py-2 text-sm font-medium text-[#2d2d2d] hover:bg-[#5a3b2e] hover:text-white transition"
          onClick={() => (window.location.href = "/upcoming")}
        >
          View All
          <ArrowOutwardIcon fontSize="small" />
        </button>
      </div>

      {/* Cards */}
      <div className="flex flex-wrap gap-8 px-6 justify-center mx-20">
        {rugdata.slice(0, 6).map((rug) => (
            <div className="w-102.75 rounded-xl p-3 shadow-sm hover:shadow-md transition ">
              <img
                src={rug.imgMain}
                alt={rug.title}
                className="w-full h-100 p-6   rounded-lg bg-[#F3F0EB]"
              />

              <p className="text-red-500 text-xs mt-2">{rug.start}</p>

              <h3 className="text-sm font-semibold mt-1">
                {rug.title}
              </h3>

              <p className="text-gray-500 text-xs">Est. {rug.estimatedPrice}</p>

              <div className="mt-1 font-bold">
             
                 <button className=" border border-[#5a3b2e] text-[#2d2d2d] rounded-full px-4 py-2 mt-6 text-sm font-medium hover:bg-[#5a3b2e] hover:text-white transition" onClick={() => alert("You will be notified when the auction starts!")}>
                  Notify Me
                </button>
              </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Featurerug;
