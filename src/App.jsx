import React from "react";
import Home from "./pages/Home";
import About from "./pages/about";
import Navbar from "./compo/Navbar";
import Upcoming from "./pages/upcoming";
import Contact from "./pages/contact";
import Footer from "./compo/footer";
import { Routes, Route } from "react-router-dom";
import Collection from "./pages/collection";
import Terms from "./pages/terms";
import Privacy from "./pages/privacy";
import Rugdetail from "./pages/rugdetail";
import Fav from "./pages/fav";
import SellerSubmitRug from "./pages/SellerSubmitRug";
import AdminDashboard from "./pages/admin/AdminDashboard";
import PendingRugs from "./pages/admin/PendingRugs";
import ApprovedRugs from "./pages/admin/ApprovedRugs";
import Messages from "./pages/admin/Messages";
import { AdminProvider } from "./context/AdminContext";
import Toast from "./components/Toast";
import Login from "./pages/Login";
import Signin from "./pages/Signin";
import Forgot from "./pages/Forgot";
import Reset from "./pages/Reset";

const App = () => {
  return (
    <AdminProvider>
      <div>
        <Toast />
        <Navbar />
        
        {/* <AdminDashboard /> */}
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/upcoming" element={<Upcoming />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/collections" element={<Collection />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/rugdetail/:id" element={<Rugdetail />} />
          <Route path="/fav" element={<Fav />} />
          <Route path="/sellerSubmitRug" element={<SellerSubmitRug />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/forgot" element={<Forgot />} /> 
          <Route path="/reset" element={<Reset />} />
          

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
       
        </Routes> 
        <Footer />
      </div>
    </AdminProvider>
  );
};

export default App;
