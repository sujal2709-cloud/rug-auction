import React, { useState, useMemo, useEffect } from "react";
import rugdata from "../data/rugdata";
import { Link } from "react-router-dom";

const Collection = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [colorFilter, setColorFilter] = useState("");
  const [ageFilter, setAgeFilter] = useState("");
  const [sizeFilter, setSizeFilter] = useState("");
  const [likedRugs, setLikedRugs] = useState(() => {
    const saved = localStorage.getItem("likedRugs");
    return saved ? JSON.parse(saved) : [];
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Save liked rugs to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("likedRugs", JSON.stringify(likedRugs));
  }, [likedRugs]);

  // Toggle like function
  const toggleLike = (rugId, e) => {
    e.preventDefault();
    e.stopPropagation();
    setLikedRugs((prev) =>
      prev.includes(rugId)
        ? prev.filter((id) => id !== rugId)
        : [...prev, rugId],
    );
  };

  // Get unique values for filters
  const uniqueColors = [
    ...new Set(rugdata.flatMap((rug) => rug.colors.split(", "))),
  ];
  const uniqueAges = [...new Set(rugdata.map((rug) => rug.age))];
  const uniqueSizes = [...new Set(rugdata.map((rug) => rug.sizeInFeet))];

  // Filter and sort logic
  const filteredAndSortedRugs = useMemo(() => {
    let results = rugdata.filter((rug) => {
      // Search filter
      if (
        searchTerm &&
        !rug.title.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false;
      }

      // Price filter
      if (priceFilter) {
        const currentPrice = parseFloat(rug.currentBid.replace("$", ""));
        if (priceFilter === "0-100" && currentPrice > 100) return false;
        if (
          priceFilter === "100-300" &&
          (currentPrice < 100 || currentPrice > 300)
        )
          return false;
        if (
          priceFilter === "300-500" &&
          (currentPrice < 300 || currentPrice > 500)
        )
          return false;
        if (priceFilter === "500+" && currentPrice < 500) return false;
      }

      // Color filter
      if (
        colorFilter &&
        !rug.colors.toLowerCase().includes(colorFilter.toLowerCase())
      ) {
        return false;
      }

      // Age filter
      if (ageFilter && !rug.age.includes(ageFilter)) {
        return false;
      }

      // Size filter
      if (sizeFilter && rug.sizeInFeet !== sizeFilter) {
        return false;
      }

      // Favorites filter
      if (showFavoritesOnly && !likedRugs.includes(rug.id)) {
        return false;
      }

      return true;
    });

    // Sort
    if (sortBy === "ending_soon") {
      results.sort((a, b) => {
        const aTime = parseInt(a.timeLeft);
        const bTime = parseInt(b.timeLeft);
        return aTime - bTime;
      });
    } else if (sortBy === "price_low") {
      results.sort((a, b) => {
        const aPrice = parseFloat(a.currentBid.replace("$", ""));
        const bPrice = parseFloat(b.currentBid.replace("$", ""));
        return aPrice - bPrice;
      });
    } else if (sortBy === "price_high") {
      results.sort((a, b) => {
        const aPrice = parseFloat(a.currentBid.replace("$", ""));
        const bPrice = parseFloat(b.currentBid.replace("$", ""));
        return bPrice - aPrice;
      });
    }

    return results;
  }, [
    searchTerm,
    sortBy,
    priceFilter,
    colorFilter,
    ageFilter,
    sizeFilter,
    showFavoritesOnly,
    likedRugs,
  ]);

  return (
    <div>
      <div className="flex  gap-6 p-6">
        {/* Sidebar Filters */}
        <div className="w-80">
          <div className="bg-[#F3F0EB] rounded-xl p-6 sticky top-6">
            <h1 className="text-3xl font-bold text-[#5B2E1E] mb-6">
              Rugs and Carpets
            </h1>

            {/* Search */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Search rugs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-2 border-[#905A47] w-full rounded-full p-3 focus:outline-none focus:border-[#5B2E1E] transition"
              />
            </div>

            {/* Sort */}
            <div className="mb-6">
              <label className="text-sm font-bold text-gray-700 block mb-2">
                Sort By
              </label>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border-2 border-[#905A47] w-full rounded-xl p-3 focus:outline-none focus:border-[#5B2E1E] transition "
              >
                <option value="">All Rugs</option>
                <option value="ending_soon">Ending Soon</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
              </select>
            </div>

            {/* Favorites Filter */}
            

            <div className="border-t-2 border-[#D4B896] my-6"></div>

            {/* Price Filter */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-[#5B2E1E] mb-3 uppercase">
                💰 Price Range
              </h3>
              <div className="space-y-2">
                {["0-100", "100-300", "300-500", "500+"].map((range) => (
                  <label
                    key={range}
                    className="flex items-center gap-2 cursor-pointer hover:text-[#905A47]"
                  >
                    <input
                      type="radio"
                      name="price"
                      value={range}
                      checked={priceFilter === range}
                      onChange={(e) => setPriceFilter(e.target.value)}
                      className="w-4 h-4 accent-[#905A47]"
                    />
                    <span className="text-sm">${range}</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 cursor-pointer hover:text-[#905A47]">
                  <input
                    type="radio"
                    name="price"
                    value=""
                    checked={priceFilter === ""}
                    onChange={(e) => setPriceFilter(e.target.value)}
                    className="w-4 h-4 accent-[#905A47]"
                  />
                  <span className="text-sm">All Prices</span>
                </label>
              </div>
            </div>

            {/* Color Filter */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-[#5B2E1E] mb-3 uppercase">
                🎨 Color
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {uniqueColors.map((color) => (
                  <label
                    key={color}
                    className="flex items-center gap-2 cursor-pointer hover:text-[#905A47]"
                  >
                    <input
                      type="radio"
                      name="color"
                      value={color}
                      checked={colorFilter === color}
                      onChange={(e) => setColorFilter(e.target.value)}
                      className="w-4 h-4 accent-[#905A47]"
                    />
                    <span className="text-sm">{color}</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 cursor-pointer hover:text-[#905A47]">
                  <input
                    type="radio"
                    name="color"
                    value=""
                    checked={colorFilter === ""}
                    onChange={(e) => setColorFilter(e.target.value)}
                    className="w-4 h-4 accent-[#905A47]"
                  />
                  <span className="text-sm font-bold">All Colors</span>
                </label>
              </div>
            </div>

            {/* Age Filter */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-[#5B2E1E] mb-3 uppercase">
                📅 Age/Period
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {uniqueAges.map((age) => (
                  <label
                    key={age}
                    className="flex items-center gap-2 cursor-pointer hover:text-[#905A47]"
                  >
                    <input
                      type="radio"
                      name="age"
                      value={age}
                      checked={ageFilter === age}
                      onChange={(e) => setAgeFilter(e.target.value)}
                      className="w-4 h-4 accent-[#905A47]"
                    />
                    <span className="text-sm">{age}</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 cursor-pointer hover:text-[#905A47]">
                  <input
                    type="radio"
                    name="age"
                    value=""
                    checked={ageFilter === ""}
                    onChange={(e) => setAgeFilter(e.target.value)}
                    className="w-4 h-4 accent-[#905A47]"
                  />
                  <span className="text-sm font-bold">All Ages</span>
                </label>
              </div>
            </div>

            {/* Size Filter */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-[#5B2E1E] mb-3 uppercase">
                📏 Size
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {uniqueSizes.map((size) => (
                  <label
                    key={size}
                    className="flex items-center gap-2 cursor-pointer hover:text-[#905A47]"
                  >
                    <input
                      type="radio"
                      name="size"
                      value={size}
                      checked={sizeFilter === size}
                      onChange={(e) => setSizeFilter(e.target.value)}
                      className="w-4 h-4 accent-[#905A47]"
                    />
                    <span className="text-sm">{size}</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 cursor-pointer hover:text-[#905A47]">
                  <input
                    type="radio"
                    name="size"
                    value=""
                    checked={sizeFilter === ""}
                    onChange={(e) => setSizeFilter(e.target.value)}
                    className="w-4 h-4 accent-[#905A47]"
                  />
                  <span className="text-sm font-bold">All Sizes</span>
                </label>
              </div>
            </div>

            {/* Clear Filters */}
            {(priceFilter ||
              colorFilter ||
              ageFilter ||
              sizeFilter ||
              searchTerm ||
              showFavoritesOnly) && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setPriceFilter("");
                  setColorFilter("");
                  setAgeFilter("");
                  setSizeFilter("");
                  setShowFavoritesOnly(false);
                }}
                className="w-full bg-[#905A47] text-white py-2 rounded-lg font-bold hover:bg-[#5B2E1E] transition"
              >
                Clear All Filters
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="flex-1">
          <div className="mb-6 ml-7">
            <p className="text-lg font-bold text-[#5B2E1E]">
              {showFavoritesOnly && likedRugs.length > 0 ? (
                <>❤️ Favorite Rugs ({filteredAndSortedRugs.length})</>
              ) : (
                <>
                  Showing {filteredAndSortedRugs.length} rug
                  {filteredAndSortedRugs.length !== 1 ? "s" : ""}
                </>
              )}
            </p>
          </div>

          <div className="flex gap-9 ml-7 flex-wrap">
            {filteredAndSortedRugs.length > 0 ? (
              filteredAndSortedRugs.map((item) => (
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
                      <p className="text-gray-600">{item.auctioneer}</p>
                   
                      <div className="flex justify-between items-center  pr-5">
                        <p className="text-gray-800 font-extrabold">
                          {item.currentBid}
                        </p>
                        <button
                          onClick={(e) => toggleLike(item.id, e)}
                          className={`px-4 py-2 rounded-lg font-bold text-sm transition ${
                            likedRugs.includes(item.id)
                              ? "bg-[#905A47] text-white "
                              : "bg-[#905A47] text-white hover:bg-[#5B2E1E]"
                          }`}
                        >
                          {likedRugs.includes(item.id)
                            ? " ♡ favorite"
                            : "♡ Add to Fav"}
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="w-full flex items-center justify-center h-96">
                <p className="text-2xl text-gray-500">
                  No rugs found matching your filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collection;
