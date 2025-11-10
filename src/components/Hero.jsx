import React from "react";

import "../css/Hero.css";



import NavbarImg from "../assets/Navbar.png";

import HeroMandala from "../assets/HeroMandala.png";

import VFilmsLogo from "../assets/vfilms_logo.png";

import HomeImg from "../assets/HomeImg.png";

import BGImg from "../assets/BGImg.png";




export default function Hero() {

  return (

    <div

      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-start"

      style={{

        backgroundImage: `url(${BGImg})`,

        backgroundSize: "cover",

        backgroundPosition: "center",

        backgroundRepeat: "no-repeat",

      }}

    >

          <div >

  {/* Navbar background image */}

  <img

    src={NavbarImg}

    alt="Navbar"

    className="w-full h-auto z-10"

  />

</div>

      {/* Background Texture Overlay */}

      <div className="absolute inset-0 bg-texture opacity-70 z-10"></div>



      {/* Left Side: Mandala + V Films Logo */}

      <div

        className="absolute flex flex-col items-center justify-center"

        style={{

          width: "min(424px, 35vw)",

          height: "min(424px, 35vh)",

          top: "50%",

          left: "max(38px, 2%)",

          transform: "translateY(-50%)",

          zIndex: 20,

          maxWidth: "35vw",

          maxHeight: "35vh"

        }}

      >

        {/* Mandala behind */}

        <img

          src={HeroMandala}

          alt="Mandala Background"

          className="absolute w-full h-full object-contain"

          style={{

            zIndex: 10,

            opacity: 0.3,

            filter:

              "brightness(40%) sepia(100%) hue-rotate(-20deg) saturate(500%)",

          }}

        />



        {/* V Films Logo above */}

        <img

          src={VFilmsLogo}

          alt="V Films Logo"

          className="relative w-[300px] h-auto"
          style={{ maxWidth: "25vw", height: "auto", zIndex: 50 }}

        />

      </div>



      {/* Right Side: Tagline + Home Image  */}

      <div

        className="absolute right-side-text"

        style={{

          top: "30%",

          right: "max(113px, 5%)",

          transform: "translateY(-50%)",

          zIndex: 30,

          textAlign: "right",

          maxWidth: "45vw"

        }}

      >

        <div className="relative">

        <h1 className="tagline">

          Varnan is where stories<br /> find their voice and form

        </h1>



        {/* Home image just below tagline */}

        <img

          src={HomeImg}

          alt="Home"

          className="home-image"

        />



      </div>

      <div>

        

        {/* Paragraph below Home Image */}

        <p



  style={{

    width: "min(360px, 40vw)",                        

    height: "auto",                         

    fontFamily: "'Instrument Sans', sans-serif",

    fontWeight: 400,

    fontStyle: "normal",

    fontSize: "clamp(10px, 1.2vw, 13.5px)",

    lineHeight: "1.2",

    letterSpacing: "0%",

    textAlign: "center",

    color: "rgba(37, 39, 41, 1)",

    background: "rgba(37, 39, 41, 0)",

    overflow: "hidden",

    position: "absolute",

    top: "min(300px, 40vh)",

    left: "max(90px, 5%)",

    maxWidth: "40vw"

  }}

>



  Since 2009, V've been telling stories - stories of people, their journeys,

  and the places that shape them. Some begin in polished boardrooms, others

  in humble village squares. But every story starts the same way - by

  listening with intention. V believes it takes trust, patience, and an eye

  for the unseen to capture what truly matters. V doesn't just tell stories -

  V honors them.

</p>





      </div>

      </div>

      {/* Footer Scroll Bar */}

      <div

        className="absolute bottom-[23px] left-[34px] rounded-[5px] animate-scrollbar"

        style={{

          width: "150px",

          height: "9px",

          background: "#FDD0C1",

          zIndex: 40,

        }}

      ></div>

    </div>

  );

}
