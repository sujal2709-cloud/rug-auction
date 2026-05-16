import React from "react";
import bg from "../assets/main.jpg";
import Button from "@mui/material/Button";
import text from "../assets/text.svg";
import { NavLink } from "react-router-dom";

const Main = () => {
  return (
    <div className="relative h-screen w-full bg-[#f8f6f3] ">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center brightness-110"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Center Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-white text-center px-4">
        <div className="max-w-xl space-y-4">
          <p className="text-[18px] tracking-widest">APRIL 22ND, 2026</p>

          <img src={text} alt="logo" className="mx-auto" />

          <p className="text-gray-200 text-[24px]">
            Fine & Decorative Antique & Modern Rug
          </p>
<NavLink to="/Collections"> 
          <Button 
            variant="contained"
            sx={{
              background: "#FF0000",
              color: "white",
              borderRadius: "30px",
              px: 4,
              py: 1.2,
              fontWeight: 600,
              fontSize: "20px",
              letterSpacing: "1px",
              textTransform: "none",
              "&:hover": {
                background: "#cc0000",
              },
            }}
          
          >
            Bid Now
          </Button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Main;