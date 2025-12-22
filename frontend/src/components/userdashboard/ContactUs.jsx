import React, { useState } from "react";

const ContactUs = () => {
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  // Updated box data with "heading" instead of "state"
  const testimonials = [
    {
      text: "Central Secretariat New Delhi-110001",
      heading: "Ministry of Home Affairs, North Block",
      category: "",
      title: "",
      pdf: "",
    },
    {
      text: "",
      heading: "Technical Support Center",
      category: "Telephone: (011) 22560103",
      title: "Email: support-icjs[at]nic[dot]in",
      pdf: "Working Hours:  09:00 AM to 07:00 PM",
    },
    {
      text: "National Highway-8, Near SSB, Mahipalpur - 110037",
      heading: "National Crime Records Bureau",
      category: "",
      title: "Email: dct[at]ncrb[dot]nic[dot]in",
      pdf: "",
    },
    {
      text: "",
      heading: "Download Brochure",
      category: "",
      title: "",
      pdf: "/pdfs/punjab_police_brochure.pdf",
    },
  ];

  const truncateText = (text) => {
    const words = text.split(" ");
    if (words.length <= 30) return text;
    return words.slice(0, 30).join(" ") + "...";
  };

  return (
    <section className="testimonials bg-black min-h-screen relative overflow-hidden">
      {/* Hero Section */}
      <section
        className="about-hero text-white py-12 text-center relative z-10"
        style={{ backgroundColor: "#000715" }}
      >
        <div>
          {/* Background blobs */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-48 md:w-72 h-48 md:h-72 bg-red-700 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute top-40 right-10 w-48 md:w-72 h-48 md:h-72 bg-blue-700 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
            <div className="absolute -bottom-8 left-20 w-48 md:w-72 h-48 md:h-72 bg-yellow-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-2000"></div>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-yellow-400">
            Contact Us
          </h1>
          <p className="text-sm md:text-lg text-gray-300">
            Reach out to us for any queries, feedback, or assistance related to courses, training programs, or technical support.
          </p>
        </div>
      </section>

      {/* Grid Section */}
      <div className="py-10 px-4 md:px-12 grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-gray-800 text-gray-200 border border-white/20 p-6 rounded-lg shadow-md w-full max-w-full flex flex-col justify-between group"
          >
            <div>
              {/* First Box */}
              {index === 0 && (
                <>
                  <h4 className="text-yellow-400  font-semibold mb-2">
                    {item.heading}
                  </h4>
                  <p className="testimonial-text mb-4">{item.text}</p>
                </>
              )}

              {/* Second Box */}
              {index === 1 && (
                <>
                  <h4 className="text-yellow-400  font-semibold mb-2">
                    {item.heading}
                  </h4>
                  <p>{item.category}</p>
                  <p>{item.title}</p>
                  <p>{item.pdf}</p>
                </>
              )}

              {/* Third Box */}
              {index === 2 && (
                <>
                  <h4 className="text-yellow-400  font-semibold mb-2">
                    {item.heading}
                  </h4>
                  <p>{item.text}</p>
                  <p className="mt-2">{item.title}</p>
                </>
              )}

              {/* Fourth Box */}
              {index === 3 && (
                <>
                  <h4 className="text-yellow-400  font-semibold mb-2">
                    {item.heading}
                  </h4>
                  <a
                    href="/pdfs/EmailIDsofCCTNSNodalOfficersofStatesUTs.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    Email IDs of CCTNS Nodal Officers of States/UTs
                  </a>

                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContactUs;
