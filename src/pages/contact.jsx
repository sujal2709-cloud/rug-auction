import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      alert("Please fill all fields");
      return;
    }

    alert("✅ Message submitted successfully!");

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="py-12 mx-[5%]">
        <h2 className="text-4xl font-bold text-[#5B2E1E] font-main mb-12">
          Let's Connect
        </h2>

        <div className="flex gap-12">
          {/* Form Section */}
          <form onSubmit={handleSubmit} className="w-[65%] flex flex-col gap-6">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name*"
              className="border-2 border-[#5B2E1E] p-2 rounded-3xl w-full placeholder-black placeholder:font-semibold"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email*"
              className="border-2 border-[#5B2E1E] p-2 rounded-3xl w-full placeholder-black placeholder:font-semibold"
            />

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number*"
              className="border-2 border-[#5B2E1E] p-2 rounded-3xl w-full placeholder-black placeholder:font-semibold"
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Enter your message*"
              className="border-2 border-[#5B2E1E] p-2 rounded-3xl w-full placeholder-black placeholder:font-semibold resize-none h-32"
            />

            <button
              type="submit"
              className="w-full bg-black text-white font-semibold py-3 rounded-full hover:bg-[#3B2A22] transition duration-300 mt-4"
            >
              Submit
            </button>
          </form>

          {/* Contact Info Section (same as yours) */}
          <div className="w-[40%]">
            <div className="border-2 border-[#5B2E1E] p-8 rounded-3xl font-bold">
              <h3 className="text-xl font-bold text-[#5B2E1E] font-main mb-6">
                Visit Us
              </h3>

              <div className="mb-8">
                <p className="text-sm font-semibold mb-2">📍 Address</p>
                <p className="text-sm">
                  Example address here
                </p>
              </div>

              <div className="mb-6">
                <p className="text-sm font-semibold mb-2">📞 Phone</p>
                <p className="text-sm">(702) 899-4205</p>
              </div>

              <div>
                <p className="text-sm font-semibold mb-2">✉️ Email</p>
                <p className="text-sm">cs@rugauctions.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;