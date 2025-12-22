// import React, { useState } from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const TestimonialsSection = () => {
//   const [selectedTestimonial, setSelectedTestimonial] = useState(null);

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 2,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     responsive: [
//       {
//         breakpoint: 768,
//         settings: { slidesToShow: 1, slidesToScroll: 1 },
//       },
//     ],
//   };

//   const testimonials = [
//     {
//       text: "Assam Police has implemented the Virtual Private Network (VPN) as an alternate connectivity to access CCTNS (Crime and Criminal Tracking Network & Systems) services in a secured and encrypted manner over a less secured network. The VPN technology ensures the data movement between the Police Stations and central databases.",
//       state: "Assam",
//       category: "Another module around CCTNS",
//       title: "VPN Technology in CCTNS",
//       pdf: "/pdfs/assam_vpn.pdf",
//     },
//     {
//       text: "Chhattisgarh Police operationalized the Crime and Criminal Tracking Network & Systems (CCTNS), a Mission Mode Project of MHA, in 2013. The project currently operates in the O&M phase, connecting 481 police stations and 228 higher offices seamlessly with the State Data Centre.",
//       state: "Chhattisgarh",
//       category: "Applications for the Hotel Entry",
//       title: "Guest /Visitor (Hotel) Entry at Chhattisgarh",
//       pdf: "/pdfs/chhattisgarh_hotel_entry.pdf",
//     },
//     {
//       text: "To effectively utilize the CCTNS data and bridge the gap in criminal identification, Punjab police has taken a ground-breaking step by introducing the Information sheet (Parcha-12) Module: A step towards Criminal Profiling, a first-of-its-kind implementation in India.",
//       state: "Punjab",
//       category: "Another module around CCTNS",
//       title: "Information sheet (Parcha-12) Module: A step towards Criminal Profiling",
//       pdf: "/pdfs/punjab_parcha12.pdf",
//     },
//     {
//       text: "The e-Investigation module is designed as an integrated tool within the Aarakhi app to assist investigating officers by providing easy access to all necessary forms, reports, and court prayers for various types of cases. This module is intended to streamline the investigation process by offering a structured, accessible menu.",
//       state: "Odisha",
//       category: "Another module around CCTNS",
//       title: "e-Investigation",
//       pdf: "/pdfs/odisha_einvestigation.pdf",
//     },
//   ];

//   const truncateText = (text) => {
//     const words = text.split(" ");
//     if (words.length <= 30) return text;
//     return words.slice(0, 30).join(" ") + "...";
//   };

//   return (
//     <section className="testimonials">
//       <div className="container">
//         <div className="section-title">
//           <h2>Success Stories</h2>
//           <p>Success cases from various states in digital law enforcement projects.</p>
//         </div>
//         <Slider {...settings} className="testimonial-slider">
//           {testimonials.map((item, index) => (
//             <div key={index} className="testimonial-card">
//               <p className="testimonial-text">
//                 {truncateText(item.text)}{" "}
//                 {item.text.split(" ").length > 30 && (
//                   <button
//                     onClick={() => setSelectedTestimonial(item)}
//                     style={{
//                       color: "blue",
//                       textDecoration: "underline",
//                       background: "none",
//                       border: "none",
//                       cursor: "pointer",
//                       padding: 0,
//                     }}
//                   >
//                     Know More
//                   </button>
//                 )}
//               </p>
//               <div className="testimonial-author">
//                 <div className="author-info">
//                   <h4>State:- {item.state}</h4>
//                   <h4>Category:- {item.category}</h4>
//                   <p>
//                     <strong>{item.title}</strong>
//                   </p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </Slider>

//         {/* Modal */}
//         {selectedTestimonial && (
//           <div
//             style={{
//               position: "fixed",
//               top: 0,
//               left: 0,
//               width: "100vw",
//               height: "100vh",
//               backgroundColor: "rgba(0,0,0,0.6)",
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//               zIndex: 1000,
//             }}
//           >
//             <div
//               style={{
//                 background: "#fff",
//                 padding: "20px",
//                 borderRadius: "10px",
//                 width: "80%",
//                 maxWidth: "600px",
//                 boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
//               }}
//             >
//               <h3>{selectedTestimonial.title}</h3>
//               <p style={{ margin: "15px 0" }}>{selectedTestimonial.text}</p>
//               <div style={{ display: "flex", justifyContent: "space-between" }}>
//                 <a
//                   href={selectedTestimonial.pdf}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   style={{
//                     background: "#007bff",
//                     color: "#fff",
//                     padding: "10px 20px",
//                     borderRadius: "5px",
//                     textDecoration: "none",
//                   }}
//                 >
//                   Download PDF
//                 </a>
//                 <button
//                   onClick={() => setSelectedTestimonial(null)}
//                   style={{
//                     background: "red",
//                     color: "#fff",
//                     padding: "10px 20px",
//                     borderRadius: "5px",
//                     border: "none",
//                     cursor: "pointer",
//                   }}
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// };

// export default TestimonialsSection;





















// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { useNavigate } from "react-router-dom";

// const TestimonialsSection = () => {
//   const navigate = useNavigate();

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 5,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     responsive: [
//       {
//         breakpoint: 992,
//         settings: { slidesToShow: 2, slidesToScroll: 1 },
//       },
//       {
//         breakpoint: 576,
//         settings: { slidesToShow: 1, slidesToScroll: 1 },
//       },
//     ],
//   };

//   const testimonials = [
//     {
//       logo: "/images/NDSO.png",
//       name: "NDSO - SEXUAL OFFENDER DATABASE",
//       link: "/success/assam",
//     },
//     {
//       logo: "/images/mv.png",
//       name: "MISSION VATSALYA",
//       external: "https://missionvatsalya.wcd.gov.in/login#tab6/",
//     },
//     {
//       logo: "/images/ITSSO.png",
//       name: "ITSSO - SEXUAL OFFENCES INVESTIGATION TRACKER",
//       link: "/success/chhattisgarh",
//     },
//     {
//       logo: "/images/cctnsLogoNew.png",
//       name: "CCTNS SEARCH",
//       link: "/success/odisha",
//     },
//     {
//       logo: "/images/Cri.png",
//       name: "CRI-MAC - WEBAPP TO FLASH CRIME ALERTS",
//       link: "/success/punjab",
//     },
//     {
//       logo: "/images/icjs_logo.png",
//       name: "ICJS SEARCH",
//       link: "/success/odisha",
//     },
//     {
//       logo: "/images/NDOFO.png",
//       name: "NATIONAL DATABASE OF OFFENDERS OF FOREIGN ORIGIN",
//       link: "/success/odisha",
//     },
//     {
//       logo: "/images/AIBased.png",
//       name: "AI-BASED MODUS OPERANDI SEARCH",
//       link: "/success/odisha",
//     },
//     {
//       logo: "/images/NDHTO.png",
//       name: "NATIONAL DATABASE OF HUMAN TRAFFICKING OFFENDERS",
//       link: "/success/odisha",
//     },
//     {
//       logo: "/images/iMoT.png",
//       name: "I-MOT - MONITORING OF TERRORISM CASES",
//       link: "/success/odisha",
//     },
//     {
//       logo: "/images/cytrain_log.png",
//       name: "CYTRAIN - CYBER INVESTIGATION TRAINING",
//       external: "https://cytrain.ncrb.gov.in/", 
//     },
//        {
//       logo: "/images/indian_emblem.png",
//       name: "CYTRAIN - CYBER INVESTIGATION TRAINING",
//       external: "https://digitalpolice.gov.in/", 
//     },
//   ];

//   const handleClick = (item) => {
//     if (item.external) {
//       window.open(item.external, "_blank"); // ✅ opens in new tab
//     } else {
//       navigate(item.link);
//     }
//   };

//   return (
//     <section id="other-portal"  className="testimonials">
//       <div className="container">
//         <div className="section-title text-center mb-8">
//           <h2>Other Central Portal</h2>
//           <p>Click on a service logo to explore more details.</p>
//         </div>

//         <Slider {...settings} className="testimonial-slider">
//           {testimonials.map((item, index) => (
//             <div key={index} className="testimonial-card text-center">
//               <div
//                 className="testimonial-logo"
//                 onClick={() => handleClick(item)}
//                 style={{
//                   display: "flex",
//                   justifyContent: "center",
//                   alignItems: "center",
//                   flexDirection: "column",
//                   cursor: "pointer",
//                   transition: "transform 0.3s ease",
//                   background: "#fff",
//                   borderRadius: "15px",
//                   boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//                   padding: "20px",
//                   height: "180px",
//                 }}
//               >
//                 <img
//                   src={item.logo}
//                   alt={item.name}
//                   style={{
//                     width: "120px",
//                     height: "120px",
//                     objectFit: "contain",
//                     borderRadius: "10px",
//                     transition: "transform 0.3s ease",
//                   }}
//                   onMouseOver={(e) =>
//                     (e.currentTarget.style.transform = "scale(1.1)")
//                   }
//                   onMouseOut={(e) =>
//                     (e.currentTarget.style.transform = "scale(1)")
//                   }
//                 />
//                 <p
//                   style={{
//                     fontWeight: "700",
//                     color: "#333",
//                     fontSize: "0.95rem",
//                     margin: 0,
//                     textAlign: "center",
//                     lineHeight: "1.3",
//                     marginTop:"10px",
//                   }}
//                 >
//                   {item.name}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//             <style>
//         {`
// .testimonials .slick-list {
//     background: #000715;
// }
//         `}
//       </style>
//     </section>
//   );
// };

// export default TestimonialsSection;











import React from "react";
import { useNavigate } from "react-router-dom";

const TestimonialsSection = () => {
  const navigate = useNavigate();

  const testimonials = [
    {
      logo: "/images/NDSO.png",
      name: "NDSO - SEXUAL OFFENDER DATABASE",
      link: "/success/assam",
    },
    {
      logo: "/images/mv.png",
      name: "MISSION VATSALYA",
      external: "https://missionvatsalya.wcd.gov.in/login#tab6/",
    },
    {
      logo: "/images/ITSSO.png",
      name: "ITSSO - SEXUAL OFFENCES INVESTIGATION TRACKER",
      link: "/success/chhattisgarh",
    },
    {
      logo: "/images/cctnsLogoNew.png",
      name: "CCTNS SEARCH",
      link: "/success/odisha",
    },
    {
      logo: "/images/Cri.png",
      name: "CRI-MAC - WEBAPP TO FLASH CRIME ALERTS",
      link: "/success/punjab",
    },
    {
      logo: "/images/icjs_logo.png",
      name: "ICJS SEARCH",
      link: "/success/odisha",
    },
    {
      logo: "/images/NDOFO.png",
      name: "NATIONAL DATABASE OF OFFENDERS OF FOREIGN ORIGIN",
      link: "/success/odisha",
    },
    {
      logo: "/images/AIBased.png",
      name: "AI-BASED MODUS OPERANDI SEARCH",
      link: "/success/odisha",
    },
    {
      logo: "/images/NDHTO.png",
      name: "NATIONAL DATABASE OF HUMAN TRAFFICKING OFFENDERS",
      link: "/success/odisha",
    },
    {
      logo: "/images/iMoT.png",
      name: "I-MOT - MONITORING OF TERRORISM CASES",
      link: "/success/odisha",
    },
    {
      logo: "/images/cytrain_log.png",
      name: "CYTRAIN - CYBER INVESTIGATION TRAINING",
      external: "https://cytrain.ncrb.gov.in/",
    },
    {
      logo: "/images/indian_emblem.png",
      name: "DIGITAL POLICE PORTAL",
      external: "https://digitalpolice.gov.in/",
    },
  ];

  const handleClick = (item) => {
    if (item.external) {
      window.open(item.external, "_blank");
    } else {
      navigate(item.link);
    }
  };

  return (
    <section id="other-portal" className="testimonials py-10">
      <div className="container mx-auto px-4">
        <div className="section-title text-center mb-8">
          <h2 className="text-black">Other Central Portal</h2>
          <p className="text-black">Click on a service logo to explore more details.</p>
        </div>

        {/* ✅ Responsive Grid */}
        <div
          className="grid gap-6
          grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
        >
          {testimonials.map((item, index) => (
            <div key={index} className="testimonial-card text-center">
              <div
                onClick={() => handleClick(item)}
                className="flex flex-col justify-center items-center
                bg-white rounded-xl shadow-md p-4 h-48 cursor-pointer
                transition-transform hover:scale-105"
              >
                <img
                  src={item.logo}
                  alt={item.name}
                  className="w-24 h-24 object-contain rounded-lg
                  transition-transform"
                />

                <p className="font-semibold text-gray-800 text-sm mt-2 leading-tight">
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
