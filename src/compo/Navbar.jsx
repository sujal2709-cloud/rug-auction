import React from "react";
import icon from "../assets/frame.svg";
// MUI Icons only
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import { NavLink } from "react-router-dom"
const Navbar = () => {
   
const linkClass = ({ isActive }) =>
  isActive
    ? "bg-white text-amber-800 px-3 py-1 rounded-3xl" // active: white bg + brown text
    : ""; // inactive: no extra classes
  return (
    <div className=" w-full flex justify-between items-center h-24 bg-[#f8f6f3] px-12">
      {/* Logo */}
      <div className="flex items-center">
        <img src={icon} className="w-37.5" alt="logo" />
      </div>

      {/* Menu */}
      <div className="flex items-center gap-8">
        {/* Nav Links */}

        <NavLink to="/" className={linkClass} end>
          Home
        </NavLink>

        <NavLink to="/collections" className={linkClass}>
          Collections
        </NavLink>

        <NavLink to="/upcoming" className={linkClass}>
          Upcoming Auctions
        </NavLink>

        <NavLink to="/about" className={linkClass}>
          About Us
        </NavLink>

        <NavLink to="/contact" className={linkClass}>
          Contact Us
        </NavLink>
        <NavLink to="/sellerSubmitRug" className={linkClass}>
          Sell Rug
        </NavLink>

        {/* Search */}
        <div className="flex items-center border-2 border-[#905A47] rounded-full px-4 py-1">
          <SearchIcon className="text-[#905A47] mr-2" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none placeholder-black text-s w-40   "
          />
        </div>

        {/* Heart Icon */}
        <NavLink to="/fav">
        <div className="w-10 h-10 flex items-center justify-center border-2 border-[#905A47] rounded-full cursor-pointer">
          <FavoriteBorderIcon className="text-[#905A47]" />
        </div>
        </NavLink>
       
<NavLink to="/login">
        {/* Sign In Button */}
        <div className="w-10 h-10 flex items-center justify-center border-2 border-[#905A47] rounded-full cursor-pointer">
          <PersonOutlineIcon className="text-[#905A47]" />
        </div>
</NavLink>
        {/* User Icon */}
       
      </div>
    </div>
  );
};

export default Navbar;
