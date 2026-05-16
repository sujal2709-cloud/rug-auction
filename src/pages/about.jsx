import React from "react";
import am from "../assets/am.svg";
import bg from "../assets/bgg.svg";
import design from "../assets/last.svg";
import b from "../assets/black.svg";
const About = () => {
  return (
    <div>
      
      <div
        className=" flex items-center h-115 pl-16"
        style={{
          backgroundImage: `url(${am})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "242px",
        }}
      >
        <h1 className="text-5xl font-bold text-white mb-6 pb-3">About Us</h1>
      </div>
      <div className="flex flex-col md:flex-row items-center max-w-7xl mx-auto px-6 py-16 gap-10">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-[#3B2A22]  inline-block pb-2">
            About Rug Auctions
          </h1>

          <p className="text-gray-700 leading-relaxed  text-lg font-medium">
            BestRugPlace is associated with Harooni Rugs, the top Oriental Rug
            importer who carries an amazing inventory of handmade rugs including
            new, antique, and pre-owned pieces with rare sizes and qualities.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg font-medium">
            Working directly with master weavers and merchants from around the
            world, we offer an exceptional selection of genuine handmade rugs at
            unbeatable prices.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg font-medium">
            Our mission is to blend traditional rug craftsmanship with modern
            online commerce to give customers more choices at the lowest
            possible prices.
          </p>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2">
          <img
            src={bg}
            alt="about"
            className="rounded-2xl  w-full object-cover p-11"
          />
        </div>
      </div>
      <div>
        <img
          src={design}
          alt="design"
          className="w-full h-auto object-cover px-25"
        />
      </div>
      <div className="flex-col text-center mx-11 mt-10">
        <h1 className="text-4xl md:text-5xl font-bold text-[#3B2A22]  inline-block pb-2 text-center mt-10">
          Who We Are
        </h1>
        <p className="text-gray-700 leading-relaxed text-lg font-medium text-center mt-5">
          We are a main leader in the online rug marketplace, with operations in
          the United States and many other countries. <br></br>Our strength is
          primarily drawn from our trusting relationship with the master
          weavers, suppliers, and our loyal clients. <br></br> This will allow
          us to obtain our products at reduced final cost and provide our
          customers with quality Products and services at unbeatable prices
        </p>
        <p className="text-gray-700 leading-relaxed text-lg font-medium text-center mt-5">
          We are the Best Rug Place, best source, for oriental rug dealers and
          designers, we strive to be the BestRugPlace for everyone.<br></br>
          We are confident that we have a rug for anyone who needs one with any
          specifics but if not we would be happy to put in order to have it made
          by one of <br></br> our master-weavers.
        </p>
        <p className="text-gray-700 leading-relaxed text-lg font-medium text-center mt-5">
          We are proud of our 45 years of experience earning a 5-star reputation
          and we strive to keep it that way by making our customers 100%
          comfortable with <br></br>maintaining the rust built and offering
          authentic handmade rugs with 100% satisfaction guarantee policy.{" "}
          <br></br>At our family-owned and operated handmade rug business, we
          are proud to offer the largest inventory of high-quality handmade rugs
          in the United<br></br>
          States. We specialize in providing our customers with the finest
          handmade rugs that are crafted using traditional techniques passed
          down for <br></br>generations. Our rugs are sourced from all over the
          world, including countries such as Iran, India, Turkey, and
          Afghanistan.
        </p>
      </div>
      <img
        src={design}
        alt="design"
        className="w-full h-auto object-cover px-25 mt-20"
      />
      <div>
        <img
          src={b}
          alt="black"
          className="w-full h-auto object-cover px-25 mt-20"
        />
        <div className="space-y-6 text-gray-700 leading-relaxed text-lg text-center font-medium mt-10">
          <p className="text-gray-700 leading-relaxed text-lg font-medium text-center">
            We understand that a rug can be a significant investment, which is
            why we take pride in offering our customers the highest-quality
            <br></br> rugs that are built to last a lifetime. Our rugs are made
            using only the finest materials, including wool, silk, and cotton,{" "}
            <br></br>ensuring that they are not only beautiful but also durable
            and long-lasting.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg font-medium text-center">
            We believe that exceptional customer service is paramount, and we
            are dedicated to providing our customers with an <br></br>enjoyable
            and stress-free shopping experience. Our website is designed to make
            browsing and selecting the perfect rug easy,<br></br> with detailed
            descriptions and high-resolution images that showcase the quality
            and beauty of our rugs.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg font-medium text-center">
            We are confident that our customers will love their handmade rug,
            which is why we offer a hassle-free return policy with a 30-day
            <br></br>
            money-back guarantee. If for any reason you are not satisfied with
            your purchase, we will cover the shipping cost for the <br></br>
            return, and our partnership with FedEx ensures a seamless and
            efficient return process.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg font-medium text-center">
            At our handmade rug business, we offer a wide range of rug sizes,
            designs, colors, and patterns, ensuring that our customers<br></br>{" "}
            can find the perfect rug to complement their home decor. Whether
            you're looking for a classic or contemporary design, our<br></br>{" "}
            inventory has something for everyone.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg font-medium text-center">
            In summary, we are the best and most trusted handmade rug business
            in the United States, offering the largest inventory of <br></br>
            high-quality handmade rugs. Our commitment to exceptional customer
            service, combined with our hassle-free return policy <br></br>and
            partnership with FedEx, makes us the perfect choice for your rug
            needs. Contact us today to learn more about our <br></br>extensive
            inventory and how we can help you find the perfect handmade rug for
            your home.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
