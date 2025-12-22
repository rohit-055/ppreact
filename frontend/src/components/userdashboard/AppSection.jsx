import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";

const AppSection = () => {
  const navigate = useNavigate();

  const settings = {
    dots: false, // ❌ Removed dots
    arrows: false, // ❌ Removed navigation arrows
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  const apps = [
    { logo: "/images/ppsanjh.webp", 
      name: "PPSAANJH",
      external: "https://play.google.com/store/apps/details?id=com.ppsaanjh.sanjh" },
    { logo: "/images/shakti.webp",
      name: "SHAKTI",
       external: "https://play.google.com/store/apps/details?id=com.ppsaanjh.shakti" },
    { logo: "/images/pais.webp",
      name: "PAIS",
       external: "https://play.google.com/store/apps/details?id=com.staqu.vigilante.punjabpolice&hl=en_IN" },
    { logo: "/images/khoj.webp",
      name: "Khoj Punjab Police",
       external: "https://play.google.com/store/apps/details?id=com.mobi.PUNJABPOLICE&hl=en_IN" },
    { logo: "/images/knowyourpolice.webp",
      name: "Know Your Police",
        external: "https://play.google.com/store/apps/details?id=com.ppsaanjh.knowyourpolice&hl=en_IN" },
    { logo: "/images/icjs_logo.png",
       external: "http://10.43.5.79/cpms/" },
    { logo: "/images/cctnsLogoNew.png",
       external: "https://cctns.punjabpolice.gov.in/" },
  ];

  const handleClick = (item) => {
    if (item.external) {
      window.open(item.external, "_blank");
    } else {
      navigate(item.link);
    }
  };

  return (
    <section id="app-section" className="app-section">
      <div className="ap_sectioncontainer">
        <div className="section-title text-center">
          {/* <h2>Applications</h2> */}
          {/* <p>Click on an app logo to explore more details.</p> */}
        </div>

        <Slider {...settings} className="app-slider">
          {apps.map((item, index) => (
            <div key={index} className="app-card text-center">
              <div
                className="app-logo"
                onClick={() => handleClick(item)}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                  cursor: "pointer",
                  transition: "transform 0.3s ease",
                  background: "#fff",
                  borderRadius: "15px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  padding: "20px",
                  height: "170px",
                }}
              >
                <img
                  src={item.logo}
                  alt={item.name}
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "contain",
                    borderRadius: "10px",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "scale(1.1)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
                <p
                  style={{
                    fontWeight: "700",
                    color: "#333",
                    fontSize: "0.95rem",
                    margin: 0,
                    textAlign: "center",
                    lineHeight: "1.3",
                    marginTop:"10px",
                  }}
                >
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <style>
        {`
           .app-section .slick-list {
            background: #d3d6db;
            }
          .app-slider .slick-list {
            padding-top: 50px !important;
            padding-bottom: 50px !important;
          }
        `}
      </style>
    </section>
  );
};

export default AppSection;










// import React from "react";
// import { useNavigate } from "react-router-dom";

// const AppSection = () => {
//   const navigate = useNavigate();

//   const apps = [
//     {
//       logo: "/images/ppsanjh.webp",
//       name: "PPSAANJH",
//       external: "https://play.google.com/store/apps/details?id=com.ppsaanjh.sanjh",
//     },
//     {
//       logo: "/images/shakti.webp",
//       name: "SHAKTI",
//       external: "https://play.google.com/store/apps/details?id=com.ppsaanjh.shakti",
//     },
//     {
//       logo: "/images/pais.webp",
//       name: "PAIS",
//       external:
//         "https://play.google.com/store/apps/details?id=com.staqu.vigilante.punjabpolice&hl=en_IN",
//     },
//     {
//       logo: "/images/khoj.webp",
//       name: "Khoj Punjab Police",
//       external:
//         "https://play.google.com/store/apps/details?id=com.mobi.PUNJABPOLICE&hl=en_IN",
//     },
//     {
//       logo: "/images/knowyourpolice.webp",
//       name: "Know Your Police",
//       external:
//         "https://play.google.com/store/apps/details?id=com.ppsaanjh.knowyourpolice&hl=en_IN",
//     },
//     {
//       logo: "/images/icjs_logo.png",
//       external: "http://10.43.5.79/cpms/",
//     },
//     {
//       logo: "/images/cctnsLogoNew.png",
//       external: "https://cctns.punjabpolice.gov.in/",
//     },
//   ];

//   const handleClick = (item) => {
//     if (item.external) {
//       window.open(item.external, "_blank");
//     } else {
//       navigate(item.link);
//     }
//   };

//   return (
//     <section id="app-section" className="app-section">
//       <div className="ap_sectioncontainer">
        
//         {/* ✅ Section Heading */}
//         <div className="app_section text-white  text-center mb-10">
//           <h2>Punjab Police Apps</h2>
//           <p>Quick access to official Punjab Police applications</p>
//         </div>

//         {/* ✅ FLEX SYSTEM */}
//         <div
//           className="flex flex-wrap gap-6 px-3 justify-center">
//           {apps.map((item, index) => (
//             <div 
//               key={index} 
//               className="app-card text-center"
//               style={{ width: "400px" }}
//             >
//               <div
//                 className="app-logo"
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
//                   height: "200px",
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
//                     marginTop: "10px",
//                   }}
//                 >
//                   {item.name}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <style>
//         {`
//           .app-section {
//             background: #000715;
//             padding-top: 50px;
//             padding-bottom: 50px;
//           }
//         `}
//       </style>
//     </section>
//   );
// };

// export default AppSection;
