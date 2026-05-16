import React from "react";
import Main from "../compo/main";
import Rugcollection from "../compo/rugcollection";
import Featurerug from "../compo/featurerug";
import About from "../compo/about"
const Home = () => {
  return (
    <>
      {/* Navbar */}
     
      <Main />
      <Rugcollection />
      <Featurerug />
      <About />
      
     
    </>
  );
};

export default Home;
