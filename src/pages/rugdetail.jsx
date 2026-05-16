import React, { useState } from "react";
import { useParams } from "react-router-dom";
import rugdata from "../data/rugdata";

const Rugdetail = () => {
  const { id } = useParams();
  const rug = rugdata.find((r) => r.id === id);
  const [bidAmount, setBidAmount] = useState("");
  const [bids, setBids] = useState([
    {
      name: "Sarah Johnson",
      amount: parseFloat(rug?.currentBid?.replace("$", "") || 0),
    },
    {
      name: "Michael Chen",
      amount: parseFloat(rug?.currentBid?.replace("$", "") || 0) - 100,
    },
    {
      name: "Emma Williams",
      amount: parseFloat(rug?.currentBid?.replace("$", "") || 0) - 200,
    },
    {
      name: "David Brown",
      amount: parseFloat(rug?.currentBid?.replace("$", "") || 0) - 300,
    },
    {
      name: "Jessica Davis",
      amount: parseFloat(rug?.currentBid?.replace("$", "") || 0) - 400,
    },
  ]);

  if (!rug) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-2xl text-red-600">Rug not found</p>
      </div>
    );
  }

  const minBid = parseFloat(rug.currentBid?.replace("$", "") || 0) + 50;

  const handlePlaceBid = () => {
    const bidValue = parseFloat(bidAmount);
    if (bidAmount && bidValue >= minBid) {
      setBids([{ name: "You", amount: bidValue }, ...bids.slice(0, 4)]);
      alert(`Bid of $${bidAmount} placed successfully!`);
      setBidAmount("");
    } else {
      alert(`Bid amount must be at least $${minBid}`);
    }
  };

  return (
    <div className="bg-[#f8f6f3] min-h-screen">
      {/* Hero Section */}
      <div className="bg-linear-to-r from-[#5B2E1E] to-[#8B4423] px-6 py-12 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span
              className={`px-4 py-2 rounded-full text-xs font-bold text-white ${rug.is_live ? "bg-green-500 animate-pulse" : "bg-gray-500"}`}
            >
              {rug.is_live ? "🔴 LIVE" : "⏳ UPCOMING"}
            </span>
            <span className="text-white text-sm font-semibold">
              {rug.timeLeft}
            </span>
            <span className="text-white text-sm font-semibold">•</span>
            <span className="text-amber-200 text-sm font-semibold flex items-center gap-1">
              👥 {rug.viewers} watching
            </span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
            {rug.title}
          </h1>
          <div className="flex items-center gap-2">
            <span className="text-amber-100 text-lg">by</span>
            <p className="text-amber-100 text-lg font-semibold">
              {rug.auctioneer}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left - Image Gallery */}
          <div className="lg:col-span-2">
            {/* Main Image - Vertical */}
            <div className="bg-linear-to-b from-white to-[#F5EFE7] rounded-2xl overflow-hidden shadow-2xl mb-6 flex justify-center border-2 border-[#D4B896]">
              <div className="bg-[#f8f6f3] p-8 flex items-center justify-center">
                <img
                  src={rug.imgMain}
                  alt={rug.title}
                  className="h-96 w-56 object-cover rounded-xl shadow-lg hover:scale-105 transition"
                />
              </div>
            </div>

            {/* Photo Gallery Thumbnails */}
            <div className="grid grid-cols-3 gap-4">
              {[rug.imgMain, rug.imgMain, rug.imgMain].map((img, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition transform hover:scale-105 cursor-pointer border-2 border-[#D4B896]"
                >
                  <div className="bg-[#f8f6f3] p-4 flex items-center justify-center aspect-square">
                    <img
                      src={img}
                      alt={`View ${index + 1}`}
                      className="h-24 w-24 object-cover rounded-lg"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Live Bid Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden sticky top-10 border-2 border-[#D4B896]">
              <div className="bg-linear-to-r from-[#905A47] to-[#C59B7C] px-8 py-6">
                <h2 className="text-3xl font-bold text-white">🔨 Live Bid</h2>
              </div>

              {/* Bidders List */}
              <div className="p-8 max-h-80 overflow-y-auto border-b-2 border-[#D4B896] bg-linear-to-b from-[#F5EFE7] to-white">
                <div className="space-y-4">
                  {bids.map((bid, index) => (
                    <div
                      key={index}
                      className={`flex justify-between items-center p-4 rounded-xl transition transform hover:scale-102 ${
                        index === 0
                          ? "bg-linear-to-r from-[#905A47] to-[#8B4423] text-white shadow-lg scale-105 border-2 border-[#C59B7C]"
                          : "bg-white border-2 border-[#D4B896] hover:border-[#905A47]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm ${
                            index === 0
                              ? "bg-white text-[#905A47]"
                              : "bg-[#F5EFE7] text-[#5B2E1E]"
                          }`}
                        >
                          {bid.name.charAt(0)}
                        </div>
                        <div>
                          <p
                            className={`text-sm font-bold ${index === 0 ? "text-white" : "text-gray-800"}`}
                          >
                            {bid.name}
                          </p>
                          {index === 0 && (
                            <p className="text-xs text-amber-100 font-semibold">
                              ⭐ Leading Bid
                            </p>
                          )}
                        </div>
                      </div>
                      <span
                        className={`font-bold text-lg ${index === 0 ? "text-white" : "text-[#905A47]"}`}
                      >
                        ${bid.amount.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Bid & Bid Input */}
              <div className="p-8 space-y-5 bg-white">
                <div className="bg-linear-to-b from-[#F5EFE7] to-white p-6 rounded-xl border-3 border-[#905A47] shadow-md">
                  <p className="text-xs text-gray-700 font-bold mb-2 uppercase tracking-wider">
                    💰 Current Bid
                  </p>
                  <p className="text-4xl font-black text-[#905A47]">
                    {rug.currentBid}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-xs text-gray-700 font-bold uppercase tracking-wider">
                    🎯 Place Your Bid
                  </p>
                  <input
                    type="number"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    placeholder={`Min $${minBid.toFixed(2)}`}
                    className="w-full px-5 py-4 border-2 border-[#D4B896] rounded-xl focus:outline-none focus:border-[#905A47] focus:ring-2 focus:ring-[#905A47] focus:ring-opacity-30 font-bold text-center text-lg transition"
                  />
                  <p className="text-xs text-gray-500 text-right">
                    Minimum: ${minBid.toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={handlePlaceBid}
                  className="w-full bg-linear-to-r from-[#5B2E1E] to-[#8B4423] text-white py-4 rounded-xl font-bold text-lg hover:from-[#8B4423] hover:to-[#C59B7C] transition duration-200 transform hover:scale-105 shadow-lg active:scale-95"
                >
                  🔨 Place New Bid
                </button>
              </div>

              {/* Auction Info */}
              <div className="px-8 py-6 bg-linear-to-r from-[#F5EFE7] to-white border-t-2 border-[#D4B896]">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-[#D4B896]">
                    <span className="text-gray-700 font-semibold">
                      👥 Viewers
                    </span>
                    <span className="font-bold text-[#905A47] text-lg">
                      {rug.viewers}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-[#D4B896]">
                    <span className="text-gray-700 font-semibold">
                      📍 Location
                    </span>
                    <span className="font-bold text-[#5B2E1E]">
                      {rug.location}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-[#D4B896]">
                    <span className="text-gray-700 font-semibold">
                      💵 Est. Price
                    </span>
                    <span className="font-bold text-[#905A47]">
                      {rug.estimatedPrice}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description Section with Photos */}
        <div className="mt-16 bg-linear-to-b from-white to-[#F5EFE7] rounded-2xl p-10 shadow-xl border-2 border-[#D4B896]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            {/* Small Photo */}
            <div className="bg-white rounded-2xl p-6 flex items-center justify-center shadow-lg border-2 border-[#D4B896]">
              <img
                src={rug.imgMain}
                alt="Detail View"
                className="h-56 w-48 object-cover rounded-xl shadow-md hover:scale-105 transition"
              />
            </div>

            {/* Description and Quick Info */}
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold text-[#5B2E1E] mb-6 border-b-3 border-[#905A47] pb-4">
                📋 About This Rug
              </h2>
              <p className="text-gray-700 leading-relaxed mb-8 text-lg">
                {rug.description}
              </p>

              {/* Quick Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border-2 border-[#D4B896] hover:border-[#905A47] hover:shadow-md transition">
                  <p className="text-xs text-gray-700 font-bold mb-2 uppercase tracking-wider">
                    📏 Size
                  </p>
                  <p className="font-bold text-[#905A47] text-lg">
                    {rug.sizeInFeet}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border-2 border-[#D4B896] hover:border-[#905A47] hover:shadow-md transition">
                  <p className="text-xs text-gray-700 font-bold mb-2 uppercase tracking-wider">
                    🏷️ Rug Name
                  </p>
                  <p className="font-bold text-[#5B2E1E] text-lg">
                    {rug.rugType}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border-2 border-[#D4B896] hover:border-[#905A47] hover:shadow-md transition">
                  <p className="text-xs text-gray-700 font-bold mb-2 uppercase tracking-wider">
                    🌍 Origin
                  </p>
                  <p className="font-bold text-[#5B2E1E] text-lg">
                    {rug.origin}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border-2 border-[#D4B896] hover:border-[#905A47] hover:shadow-md transition">
                  <p className="text-xs text-gray-700 font-bold mb-2 uppercase tracking-wider">
                    🧵 Material
                  </p>
                  <p className="font-bold text-[#5B2E1E] text-lg">
                    {rug.material}
                  </p>
                </div>
               
                
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl border-2 border-[#D4B896] shadow-md hover:shadow-xl transition">
              <p className="text-xs text-gray-700 font-bold mb-3 uppercase tracking-wider">
                🏢 Auctioneer
              </p>
              <p className="font-bold text-[#905A47] text-lg">
                {rug.auctioneer}
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border-2 border-[#D4B896] shadow-md hover:shadow-xl transition">
              <p className="text-xs text-gray-700 font-bold mb-3 uppercase tracking-wider">
                📅 Age
              </p>
              <p className="font-bold text-[#905A47] text-lg">{rug.age}</p>
            </div>
          </div>
        </div>

        

      </div>
    </div>
  );
};

export default Rugdetail;
