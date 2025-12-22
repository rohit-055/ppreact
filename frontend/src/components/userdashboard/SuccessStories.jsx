    // // src/components/SuccessStories.jsx
    // import React, { useState } from "react";
    // import Slider from "react-slick";
    // import "slick-carousel/slick/slick.css";
    // import "slick-carousel/slick/slick-theme.css";

    // const SuccessStories = () => {
    // const [selectedTestimonial, setSelectedTestimonial] = useState(null);

    // const settings = {
    //     dots: true,
    //     infinite: true,
    //     speed: 500,
    //     slidesToShow: 2,
    //     slidesToScroll: 1,
    //     autoplay: true,
    //     autoplaySpeed: 2000,
    //     responsive: [
    //     {
    //         breakpoint: 768,
    //         settings: { slidesToShow: 1, slidesToScroll: 1 },
    //     },
    //     ],
    // };

    // const testimonials = [
    //     {
    //     text: "Assam Police has implemented the Virtual Private Network (VPN) as an alternate connectivity to access CCTNS (Crime and Criminal Tracking Network & Systems) services in a secured and encrypted manner over a less secured network. The VPN technology ensures the data movement between the Police Stations and central databases.",
    //     state: "Assam",
    //     category: "Another module around CCTNS",
    //     title: "VPN Technology in CCTNS",
    //     pdf: "/pdfs/assam_vpn.pdf",
    //     },
    //     {
    //     text: "Chhattisgarh Police operationalized the Crime and Criminal Tracking Network & Systems (CCTNS), a Mission Mode Project of MHA, in 2013. The project currently operates in the O&M phase, connecting 481 police stations and 228 higher offices seamlessly with the State Data Centre.",
    //     state: "Chhattisgarh",
    //     category: "Applications for the Hotel Entry",
    //     title: "Guest /Visitor (Hotel) Entry at Chhattisgarh",
    //     pdf: "/pdfs/chhattisgarh_hotel_entry.pdf",
    //     },
    //     {
    //     text: "To effectively utilize the CCTNS data and bridge the gap in criminal identification, Punjab police has taken a ground-breaking step by introducing the Information sheet (Parcha-12) Module: A step towards Criminal Profiling, a first-of-its-kind implementation in India.",
    //     state: "Punjab",
    //     category: "Another module around CCTNS",
    //     title: "Information sheet (Parcha-12) Module: A step towards Criminal Profiling",
    //     pdf: "/pdfs/punjab_parcha12.pdf",
    //     },
    //     {
    //     text: "The e-Investigation module is designed as an integrated tool within the Aarakhi app to assist investigating officers by providing easy access to all necessary forms, reports, and court prayers for various types of cases. This module is intended to streamline the investigation process by offering a structured, accessible menu.",
    //     state: "Odisha",
    //     category: "Another module around CCTNS",
    //     title: "e-Investigation",
    //     pdf: "/pdfs/odisha_einvestigation.pdf",
    //     },
    // ];

    // const truncateText = (text) => {
    //     const words = text.split(" ");
    //     if (words.length <= 30) return text;
    //     return words.slice(0, 30).join(" ") + "...";
    // };

    // return (
    //     <section className="testimonials bg-black min-h-screen">
        
    //             <div className="absolute inset-0">
    //                 <div className="absolute top-20 left-10 w-48 md:w-72 h-48 md:h-72 bg-red-700 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
    //                 <div className="absolute top-40 right-10 w-48 md:w-72 h-48 md:h-72 bg-blue-700 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
    //                 <div className="absolute -bottom-8 left-20 w-48 md:w-72 h-48 md:h-72 bg-yellow-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-2000"></div>
    //             </div>
    //         <div className="section-title text-center">
    //         {/* <h1 className="text-4xl font-bold text-blue-700 mb-4">Success Stories</h1>
    //         <p className="text-lg text-gray-700">
    //             Success cases from various states in digital law enforcement projects.
    //         </p> */}
    //                 <section
    //                     className="about-hero text-white py-12 text-center"
    //                     style={{ backgroundColor: "#000715" }}
    //                 >
    //                     <div>
    //                     <h1 className="text-3xl md:text-5xl font-extrabold text-yellow-400">Success Stories</h1>
    //                     <p className="text-sm md:text-lg text-gray-300">Success cases from various states in digital law enforcement projects.</p>
    //                     </div>
    //                 </section>
    //                 </div>
    //                 <div className="container">
    //                 <Slider {...settings} className="testimonial-slider">
    //                 {testimonials.map((item, index) => (
    //                     <div key={index} className="testimonial-card p-6 bg-white rounded-lg shadow-md m-2">
    //                     <p className="testimonial-text mb-4">
    //                         {truncateText(item.text)}{" "}
    //                         {item.text.split(" ").length > 30 && (
    //                         <button
    //                             onClick={() => setSelectedTestimonial(item)}
    //                             style={{
    //                             color: "blue",
    //                             textDecoration: "underline",
    //                             background: "none",
    //                             border: "none",
    //                             cursor: "pointer",
    //                             padding: 0,
    //                             }}
    //                         >
    //                             Know More
    //                         </button>
    //                         )}
    //                     </p>
    //                     <div className="testimonial-author">
    //                         <div className="author-info">
    //                         <h4>State: {item.state}</h4>
    //                         <h4>Category: {item.category}</h4>
    //                         <p>
    //                             <strong>{item.title}</strong>
    //                         </p>
    //                         </div>
    //                     </div>
    //                     </div>
    //                 ))}
    //                 </Slider>
    //                 </div>

    //                 {/* Modal */}
    //                 {selectedTestimonial && (
    //                 <div
    //                     style={{
    //                     position: "fixed",
    //                     top: 0,
    //                     left: 0,
    //                     width: "100vw",
    //                     height: "100vh",
    //                     backgroundColor: "rgba(0,0,0,0.6)",
    //                     display: "flex",
    //                     justifyContent: "center",
    //                     alignItems: "center",
    //                     zIndex: 1000,
    //                     }}
    //                 >
    //                     <div
    //                     style={{
    //                         background: "#fff",
    //                         padding: "20px",
    //                         borderRadius: "10px",
    //                         width: "80%",
    //                         maxWidth: "600px",
    //                         boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
    //                     }}
    //                     >
    //                     <h3>{selectedTestimonial.title}</h3>
    //                     <p style={{ margin: "15px 0" }}>{selectedTestimonial.text}</p>
    //                     <div style={{ display: "flex", justifyContent: "space-between" }}>
    //                         <a
    //                         href={selectedTestimonial.pdf}
    //                         target="_blank"
    //                         rel="noopener noreferrer"
    //                         style={{
    //                             background: "#007bff",
    //                             color: "#fff",
    //                             padding: "10px 20px",
    //                             borderRadius: "5px",
    //                             textDecoration: "none",
    //                         }}
    //                         >
    //                         Download PDF
    //                         </a>
    //                         <button
    //                         onClick={() => setSelectedTestimonial(null)}
    //                         style={{
    //                             background: "red",
    //                             color: "#fff",
    //                             padding: "10px 20px",
    //                             borderRadius: "5px",
    //                             border: "none",
    //                             cursor: "pointer",
    //                         }}
    //                         >
    //                         Close
    //                         </button>
    //                     </div>
    //                     </div>
    //                 </div>
    //                 )}
    //     </section>
    // );
    // };

    // export default SuccessStories;





















    
// src/components/SuccessStories.jsx
import React, { useState } from "react";

const SuccessStories = () => {
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const testimonials = [
    {
      text: "Assam Police has implemented the Virtual Private Network (VPN) as an alternate connectivity to access CCTNS (Crime and Criminal Tracking Network & Systems) services in a secured and encrypted manner over a less secured network. The VPN technology ensures the data movement between the Police Stations and central databases.",
      state: "Assam",
      category: "Another module around CCTNS",
      title: "VPN Technology in CCTNS",
      pdf: "/pdfs/assam_vpn.pdf",
    },
    {
      text: "Chhattisgarh Police operationalized the Crime and Criminal Tracking Network & Systems (CCTNS), a Mission Mode Project of MHA, in 2013. The project currently operates in the O&M phase, connecting 481 police stations and 228 higher offices seamlessly with the State Data Centre.",
      state: "Chhattisgarh",
      category: "Applications for the Hotel Entry",
      title: "Guest /Visitor (Hotel) Entry at Chhattisgarh",
      pdf: "/pdfs/chhattisgarh_hotel_entry.pdf",
    },
    {
      text: "To effectively utilize the CCTNS data and bridge the gap in criminal identification, Punjab police has taken a ground-breaking step by introducing the Information sheet (Parcha-12) Module: A step towards Criminal Profiling, a first-of-its-kind implementation in India.",
      state: "Punjab",
      category: "Another module around CCTNS",
      title: "Information sheet (Parcha-12) Module: A step towards Criminal Profiling",
      pdf: "/pdfs/punjab_parcha12.pdf",
    },
    {
      text: "The e-Investigation module is designed as an integrated tool within the Aarakhi app to assist investigating officers by providing easy access to all necessary forms, reports, and court prayers for various types of cases. This module is intended to streamline the investigation process by offering a structured, accessible menu.",
      state: "Odisha",
      category: "Another module around CCTNS",
      title: "e-Investigation",
      pdf: "/pdfs/odisha_einvestigation.pdf",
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
            Success Stories
          </h1>
          <p className="text-sm md:text-lg text-gray-300">
            Success cases from various states in digital law enforcement projects.
          </p>
        </div>
      </section>

      {/* Grid Section */}
      <div className="py-10 px-4 md:px-12 grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-gray-800 text-gray-200 text-gray-200 border border-white/20 p-6 rounded-lg shadow-md w-full max-w-full flex flex-col justify-between group"
          >
            <div>
              <p className="testimonial-text mb-4">
                {truncateText(item.text)}
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4  className="text-yellow-400">State: {item.state}</h4>
                  <h4>Category: {item.category}</h4>
                  <p>
                    <strong className="text-gray-200">{item.title}</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Know More Button */}
            {item.text.split(" ").length > 30 && (
              <button
                onClick={() => setSelectedTestimonial(item)}
                className="mt-4 py-3 w-full bg-yellow-400 text-black font-semibold rounded-lg opacity-1 group-hover:opacity-100 transition-opacity duration-300"
              >
                Know More
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedTestimonial && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              width: "80%",
              maxWidth: "600px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
            }}
          >
            <h3>{selectedTestimonial.title}</h3>
            <p style={{ margin: "15px 0" }}>{selectedTestimonial.text}</p>
            <div className="flex justify-between">
              <a
                href={selectedTestimonial.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-5 py-2 rounded-md"
              >
                Download PDF
              </a>
              <button
                onClick={() => setSelectedTestimonial(null)}
                className="bg-red-600 text-white px-5 py-2 rounded-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SuccessStories;



