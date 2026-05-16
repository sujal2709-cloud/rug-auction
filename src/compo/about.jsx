import React from "react";
import Back from "../assets/BG.svg";
import img from "../assets/img55.svg";
import Button from "@mui/material/Button";
import about from "../assets/about.svg";
import small from "../assets/small.svg";
import medium from "../assets/meduim.svg";
import large from "../assets/large.svg";
import oversized from "../assets/over.svg";
import Run from "../assets/run.svg";
import Runner from "../assets/runner.svg";
import Square from "../assets/square.svg";
import kp from "../assets/12.svg";
import { NavLink } from "react-router-dom";
const About = () => {
  return (
    <div className="bg-[#f8f6f3] w-full h-full pt-6 pb-20">
      {/* Main Section */}
      <div
        style={{ backgroundImage: `url(${Back})` }}
        className="w-full  py-16 px-6 md:px-12 h-115 flex flex-col md:flex-row items-center justify-center gap-10 bg-cover bg-center"
      >
        {/* Text Section */}
        <div className="max-w-xl text-center md:text-left ml-11 flex-col ">
          <h1 className="text-3xl md:text-4xl font-bold text-[#5B2E1E] mb-7">
            About Rug Auctions
          </h1>

          <p className="text-gray-700 leading-relaxed mb-4">
            Rug Auctions has been offering fine and rare Vintage and Antique
            rugs and new decorative carpets to discerning customers and
            collectors from all over the world. Rug Auctions has one of the most
            comprehensive collections of antique and vintage rugs in the
            industry.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Our experience in the field of antique and vintage rugs spans over
            four decades and we can utilize that to assist you in buying or
            selling your property in our auctions by providing a neutral and
            secure platform.
          </p>
          <NavLink to="/about">
          <Button 
            sx={{
              bgcolor: "black",
              color: "white",
              borderRadius: "30px",
              px: 3,
              py: 1,
              textTransform: "none",
              marginTop: "30px",
            }}
          >
            View More
          </Button>
          </NavLink>
        </div>

        {/* Image Section */}
        <div className="flex justify-center">
          <img src={img} alt="Rug" className="w-135  h-96" />
        </div>
      </div>

      {/* Extra Section */}
      <div>
        {/* Title */}
        <div className="text-center pt-9">
          <p className="text-[46px] font-bold text-[#5B2E1E]">How It Works</p>
        </div>

        {/* Main Box */}
        <div className="bg-[#5B2E1E] text-white h-116 w-229 mx-auto my-10 rounded-3xl  flex items-center justify-between gap-10">
          {/* Image Section */}
          {/* Image Section */}
          <div className="w-1/2 h-full">
            <img
              src={about}
              alt="king"
              className="w-full h-full object-cover rounded-l-3xl"
            />
          </div>

          {/* Text Section */}
          <div className="w-1/2 h-full flex flex-col justify-center text-left space-y-5 text-[17px] leading-relaxed">
            <p>
              For those attending an auction for the first time, don’t worry…
              you won’t get stuck with a $20M Van Gogh just because of an
              ill-timed scratch of the nose. The auction process, at least in
              the modern era, goes back 470 years and is a tightly run operation
              that leaves nothing to chance.
            </p>

            <p>
              An online-only auction takes place only online. Bidding activity
              takes place on the internet over a set period of time and there
              are no in-room, telephone or absentee bidders.
            </p>

            <p>
              <span className="font-semibold">Live Auction:</span> A live
              auction is hosted by an auctioneer in real time, typically at the
              gallery or salesroom of the auctioneer, and is held before an
              audience of bidders.
            </p>
          </div>
        </div>
      </div>
      <div className="text-center pt-9">
        <p className="text-[46px] font-bold text-[#5B2E1E] mb-5">
          Shop By Size
        </p>
        <div className="flex justify-evenly h-50]">
          <div>
            <img src={small} className="mt-1"></img>
            <p className="mt-9 text-lg font-medium">Small Rug</p>
          </div>
          <div>
            <img src={medium} className="mt-4"></img>
            <p className="mt-9 text-lg font-medium">Medium Rugs</p>
          </div>
          <div>
            <img src={large} className="mt-4"></img>
            <p className="mt-9 text-lg font-medium">Large Rugs</p>
          </div>
          <div>
            <img src={oversized} className="mt-13"></img>
            <p className="mt-9 text-lg font-medium">Oversized Rugs</p>
          </div>
        </div>
        <div className="flex justify-evenly mt-19">
          <div>
            <img src={Run} className="mt-1"></img>
            <p className="mt-9 text-lg font-medium">Runner Rug</p>
          </div>
          <div>
            <img src={Runner} className="mt-1"></img>
            <p className="mt-9 text-lg font-medium">Round Rug</p>
          </div>
          <div>
            <img src={Square} className="mt-9"></img>
            <p className="mt-9 text-lg font-medium  ">Square Rug</p>
          </div>
        </div>
      </div>
      <div className="h-96.5 w-238.5 bg-[#5B2E1E] mt-40 ml-65 flex rounded-3xl">
        <img className="h-full w-147.25" src={kp}></img>
        <div className="h-full w-91.25 flex items-center justify-center">
          <div className="m-13 text-white mt-20">
            <h1 className="text-[35px] font-bold text-white mb-3 leading-11 ">
              Auction Terms & Conditions
            </h1>
            <p>
              For buyers and Sellers<br></br> at the auction
            </p>
            <Button
              onClick={() => (window.location.href = "/terms")}
              sx={{
                bgcolor: "white",
                color: "#5B2E1E",
                borderRadius: "30px",
                px: 3,
                py: 1,
                textTransform: "none",
                marginTop: "30px",
                fontWeight: "bold",
              }}
            >
              Terms & Conditions
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
