import React from "react";
import rugdata from "../data/upcoming";

const Rugcollection = () => {
  // EmailJS values come from your .env file.
  // Replace the placeholder values in .env with your real EmailJS details.
  const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

  // This checks that the .env value was replaced with a real EmailJS value.
  const hasRealEmailJsValue = (value) => {
    return value && !value.startsWith("PASTE_YOUR_") && !value.startsWith("your_");
  };

  // This checks a simple email format like name@example.com.
  const isValidEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const handleNotifyMe = () => {
    // Ask the visitor for their email address.
    const userEmail = prompt("Enter your email address:");

    // Stop if the email is empty or not in a valid basic format.
    if (!userEmail || !isValidEmail(userEmail)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Make sure EmailJS is loaded and configured before sending.
    if (
      !window.emailjs ||
      !hasRealEmailJsValue(emailJsPublicKey) ||
      !hasRealEmailJsValue(emailJsServiceId) ||
      !hasRealEmailJsValue(emailJsTemplateId)
    ) {
      alert(
        "Email service is not configured yet. Add your real EmailJS keys in the .env file, then restart npm run dev."
      );
      return;
    }

    // Connect this page to your EmailJS account.
    window.emailjs.init({
      publicKey: emailJsPublicKey,
    });

    // These names must match the variables in your EmailJS template.
    const templateParams = {
      to_email: userEmail,
      message: "Thanks! We\u2019ll notify you when the rug auction goes live.",
    };

    // Send the email directly from the browser with EmailJS.
    window.emailjs
      .send(emailJsServiceId, emailJsTemplateId, templateParams)
      .then(() => {
        alert("Email sent successfully!");
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        alert("Something went wrong. Please try again.");
      });
  };

  return (
    <div className=" min-h-screen py-10">

      
      {/* Header */}
      <div className="px-26 flex justify-between items-center mb-10 mt-5">
        <h1 className="text-4xl font-bold text-[#5B2E1E] font-main">Upcoming Auctions</h1>
      
      </div>

      {/* Cards */}
      <div className="flex flex-wrap gap-10 justify-center">
         {rugdata.map((item) => (
            <div
              key={item.id}
              className="w-80 h-124 bg-white flex-col pt-3 pl-5 border border-gray-300 rounded-lg"
            >
              <img src={item.imgMain} alt={item.title} className="w-70 h-85 " />
              <div className="mt-2">
                <h2 className="text-lg font-bold">{item.title}</h2>
                                <h1 className="text-m text-[#905A47]">started :-{item.start}</h1>

                <p className="text-gray-600">{item.description}</p>
                <p className="text-gray-800 font-semibold">{item.est}</p>
                <button  className=" border border-[#5a3b2e] text-[#2d2d2d] rounded-full px-4 py-2 mt-6 text-sm font-medium hover:bg-[#5a3b2e] hover:text-white transition" onClick={handleNotifyMe}>
                  Notify Me
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Rugcollection;
