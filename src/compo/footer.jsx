import React from "react";
import icon from "../assets/frame.svg";
import instagram from "../assets/insta.svg";
import facebook from "../assets/facebook.svg";
import pinterest from "../assets/pintrest.svg";
import linkedin from "../assets/linkedin.svg";
import yt from "../assets/yt.svg";
import lastdesign from "../assets/last.svg";
import { NavLink,Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="bg-[#F3F0EB] py-10  font-semibold">
      <div className="flex justify-evenly items-start text-black py-8 px-6">
        <div className="space-y-2">
          <div className="flex-col items-center">
            <img src={icon} className="w-37.5 mt-3" alt="logo" />
            <p className="pt-5">
              Since 2010, Rug Auctions has been offering <br></br>fine, rare,
              vintage, antique and modern <br></br>decorative rugs to discerning
              customers and<br></br> collectors worldwide.
            </p>
            <h1 className="text-xl pt-5 font-bold text-[#5B2E1E] font-main">
              Socials
            </h1>
            <div className="flex gap-2 mt-5">
              <img src={instagram} alt="Instagram" className="h-10 w-10"></img>
              <img src={facebook} alt="Facebook" className="h-10 w-10 "></img>
              <img src={pinterest} alt="Pinterest" className="h-10 w-10"></img>
              <img src={linkedin} alt="LinkedIn" className="h-10 w-10"></img>
              <img src={yt} alt="yt" className="h-10 w-10"></img>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xl font-bold text-[#5B2E1E] font-main">
            Quick Links
          </p>
          <p className="mt-4"><NavLink to="/about">About Us</NavLink></p>
          <p className="mt-3"><NavLink to="/upcoming">Upcoming Events</NavLink></p>
          <p className="mt-3"><NavLink to="">FAQs</NavLink></p>
          <p className="mt-3"><NavLink to="/contact">Contact Us</NavLink></p>
        </div>

        <div className="space-y-2">
          <p className="text-xl font-bold text-[#5B2E1E] font-main mb-4">Category</p>
          <p className="mt-3">Fine Art</p>
          <p className="mt-3">Traditional</p>
          <p className="mt-3">Modern</p>
          <p className="mt-3">Wool & silk</p>
          <p className="mt-3">Bhokhra</p>
          <p className="mt-3">Needle Point & Anbusson</p>
          <p>Moroccan</p>
        </div>

        <div className="">
          <p className="text-xl font-bold text-[#5B2E1E] font-main">
            Get Styling Assistance
          </p>
          <form className="flex flex-col gap-4 w-full max-w-md mt-3">
            <input
              className="border-2  border-[#5B2E1E] p-2 rounded-3xl w-full
    placeholder-black placeholder:font-semibold"
              type="text"
              placeholder="Enter Your Full Name*"
            />

            <input
              className="border-2 border-[#5B2E1E] p-2 rounded-3xl w-full 
    placeholder-black placeholder:font-semibold"
              type="email"
              placeholder="Enter Your Email*"
            />

            <input
              className="border-2 border-[#5B2E1E] p-2 rounded-3xl w-full 
    placeholder-black placeholder:font-semibold"
              type="tel"
              placeholder="Enter Your Phone Number*"
            />

            <textarea
              className="border-2 border-[#5B2E1E] p-1 rounded-3xl w-58 
    placeholder-black placeholder:font-semibold"
              placeholder="Enter Your Message*"
            ></textarea>

            <button className="bg-black text-white w-30 p-1 rounded-3xl">
              SUBMIT
            </button>
          </form>
        </div>
      </div>
      <div className="mx-20">
        <img src={lastdesign} alt="last design" className="w-500 mt-3 " />
      </div>
      <div className="flex mx-20 mt-3 justify-between">
        <p>
2024 Rugauctions All Rights Reserved.
        </p>
        <div className="flex gap-10">
          <span><Link to="/privacy">Privacy Policy</Link></span>
          <span><NavLink to="/terms">Terms & Conditions</NavLink></span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
