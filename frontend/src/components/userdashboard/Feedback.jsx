import React, { useState } from "react";

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    address: "",
    feedback: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Show popup when form is submitted
    setShowPopup(true);

    // Hide popup after 3 seconds
    setTimeout(() => setShowPopup(false), 3000);

    // Reset form data
    setFormData({
      name: "",
      contact: "",
      email: "",
      address: "",
      feedback: "",
    });
  };

  return (
    <section className="testimonials bg-black min-h-screen relative overflow-hidden">
      {/* Hero Section */}
      <section
        className="about-hero text-white py-12 text-center relative z-10"
        style={{ backgroundColor: "#000715" }}
      >
        {/* Background blobs */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-48 md:w-72 h-48 md:h-72 bg-red-700 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-48 md:w-72 h-48 md:h-72 bg-blue-700 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
          <div className="absolute -bottom-8 left-20 w-48 md:w-72 h-48 md:h-72 bg-yellow-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-2000"></div>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-yellow-400">
          Feedback
        </h1>
        <p className="text-sm md:text-lg text-gray-300">
          We value your feedback. Please share your thoughts, queries, or suggestions below.
        </p>
      </section>

      {/* Feedback Form Section */}
      <div className="py-10 px-4 md:px-12 flex justify-center relative z-10">
        <div className="bg-gray-800 text-gray-200 border border-white/20 p-10 rounded-xl shadow-lg w-full max-w-7xl relative">
          <h2 className="text-yellow-400 text-2xl font-semibold mb-8 text-center">
            Submit Your Feedback
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name & Contact Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full p-3 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Contact Number</label>
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Enter your contact number"
                  required
                  className="w-full p-3 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Email & Address Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  className="w-full p-3 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                  required
                  className="w-full p-3 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Feedback Textarea */}
            <div>
              <label className="block text-gray-300 mb-2">Your Feedback</label>
              <textarea
                name="feedback"
                value={formData.feedback}
                onChange={handleChange}
                placeholder="Write your feedback here..."
                required
                rows="6"
                className="w-full p-4 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:ring-2 focus:ring-yellow-400 focus:outline-none resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="text-center mt-6">
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-blue-700 text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300 text-lg shadow-md"
              >
                Submit Feedback
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Center Popup Message */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50 animate-fadeIn">
          <div className="bg-gray-700 text-white px-8 py-5 rounded-xl shadow-2xl text-lg font-medium animate-popup">
            ✅ Your feedback has been submitted successfully!
          </div>
        </div>
      )}

      {/* Popup Animation Styles */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes popup {
            0% { transform: scale(0.8); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 0.4s ease-out;
          }
          .animate-popup {
            animation: popup 0.3s ease-out;
          }
        `}
      </style>
    </section>
  );
};

export default Feedback;
