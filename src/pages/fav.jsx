import React, { useState } from "react";
import rugdata from "../data/rugdata";
import { Link } from "react-router-dom";

const Fav = () => {
  const [likedRugs, setLikedRugs] = useState(() => {
    const saved = localStorage.getItem("likedRugs");
    return saved ? JSON.parse(saved) : [];
  }, []);
  const favoriteRugs = rugdata.filter((rug) => likedRugs.includes(rug.id));

  // Toggle like function to remove from favorites
  const toggleLike = (rugId, e) => {
    e.preventDefault();
    e.stopPropagation();

    const updated = likedRugs.filter((id) => id !== rugId);
    setLikedRugs(updated);
    localStorage.setItem("likedRugs", JSON.stringify(updated));
  };

  return (
    <div className=" min-h-screen">
      {/* Header */}
      <div className="">
        <div className="max-w-7xl mx-auto mt-9">
          <h1 className="text-4xl font-bold text-[#5B2E1E] font-main mx-9">
            My Favorite Rugs
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {favoriteRugs.length > 0 ? (
          <div className="flex gap-9 flex-wrap">
            {favoriteRugs.map((item) => (
              <Link to={`/rugdetail/${item.id}`} key={item.id}>
                <div className="w-80 h-124 bg-white flex-col pt-3 pl-5 border border-gray-300 rounded-lg cursor-pointer hover:shadow-lg transition relative">
                  <img
                    src={item.imgMain}
                    alt={item.title}
                    className="w-70 h-85"
                  />
                  <div className="mt-2">
                    <h1 className="text-m text-[#905A47]">{item.timeLeft}</h1>
                    <h2 className="text-lg font-bold">{item.title}</h2>
                    <p className="text-gray-800 font-semibold">
                      {item.estimatedPrice}
                    </p>
                    <div className="flex justify-between items-center mt-3 pr-5">
                      <p className="text-gray-800 font-extrabold">
                        {item.currentBid}
                      </p>
                      <button
                        onClick={(e) => toggleLike(item.id, e)}
                        className="px-4 py-2 rounded-lg font-bold border-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-16 text-center shadow-xl border-2 border-[#D4B896]">
            <h2 className="text-3xl font-bold text-[#5B2E1E] mb-4">
              No Favorite Rugs Yet
            </h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default Fav;
