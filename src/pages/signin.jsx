import React, { useState } from "react";
import loginImg from "../assets/signin.svg";
import { NavLink, useNavigate } from "react-router-dom";

const Signin = () => {
  const navigate = useNavigate();

  // STATE
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [error, setError] = useState("");

  // HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.firstName || !form.lastName || !form.email || !form.password || !form.confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (!form.email.includes("@") || !form.email.includes(".")) {
      setError("Enter valid email");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!form.terms) {
      setError("Please accept terms & conditions");
      return;
    }

    // SUCCESS
    setError("");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex justify-center bg-[#EDEAE6]">
      <div className="flex w-275 h-162.5 bg-[#F3F0EB] rounded-3xl">

        {/* LEFT IMAGE */}
        <div className="w-1/2">
          <img src={loginImg} alt="signup" className="w-full h-full object-cover rounded-l-3xl" />
        </div>

        {/* RIGHT FORM */}
        <div className="w-1/2 flex flex-col pt-13 gap-2.5 px-14">
          
          <h1 className="text-3xl font-bold text-[#3B2A22] mb-6 border-b border-[#C4A89A] pb-3">
            Sign Up to Rug Auction
          </h1>

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            {/* ERROR */}
            {error && <p className="text-red-500 mb-3">{error}</p>}

            {/* FIRST + LAST NAME */}
            <div className="flex gap-4 mb-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                onChange={handleChange}
                className="w-1/2 p-3 border rounded-full"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                onChange={handleChange}
                className="w-1/2 p-3 border rounded-full"
              />
            </div>

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Enter Email address"
              onChange={handleChange}
              className="w-full p-3 mb-4 border rounded-full"
            />

            {/* PASSWORD */}
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
              className="w-full p-3 mb-4 border rounded-full"
            />

            {/* CONFIRM PASSWORD */}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Re Enter Password"
              onChange={handleChange}
              className="w-full p-3 mb-4 border rounded-full"
            />

            {/* TERMS */}
            <div className="flex items-center gap-2 mb-5">
              <input
                type="checkbox"
                name="terms"
                onChange={handleChange}
              />
              <p className="text-xs font-semibold text-[#8B5E4C]">
                By Continuing, you agree to our Terms and conditions
              </p>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-full mb-4 font-bold"
            >
              Sign Up
            </button>
          </form>

          {/* SIGN IN */}
          <p className="text-sm text-center mb-5 font-bold">
            <span className="text-[#8B5E4C]">Already have an account? </span>
            <NavLink to="/login">
              <span className="hover:underline">Sign in</span>
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signin;