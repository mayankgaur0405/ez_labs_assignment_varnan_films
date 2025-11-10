import React from "react";

import "../css/Portfolio.css";

import BGImg from "../assets/BGImg.png";

import Video1 from "../assets/video1.svg"; 

import VideoMain from "../assets/Video.png";   

import Video4 from "../assets/video4.png"; 

import Video5 from "../assets/video5.png"; 

import Video6 from "../assets/video6.png"; 

import Video7 from "../assets/video7.png"; 

import Video2 from "../assets/video2.png"; 

import Frame from "../assets/Frame.png";

import NavbarImg from "../assets/Navbar.png";

export default function Portfolio() {

  return (

    <div
    id="stories"
    className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-start"

    style={{

      backgroundImage: `url(${BGImg})`,

      backgroundSize: "cover",

      backgroundPosition: "center",

      backgroundRepeat: "no-repeat",

    }}

  >

    <div>

{/* Navbar background image */}

<img

  src={NavbarImg}

  alt="Navbar"

  className="w-full h-auto z-10"

/>

{/* Company logo */}

<img

  src={Frame}

  alt="V Films Logo"

  className="absolute top-[15px] left-[40px] company-logo z-20"

/>

      {/* ✅ Heading Image (center top) */}

      <img src={Video4} alt="Portfolio Heading" style={styles.headingImage} className="portfolio-heading" />

      {/* ✅ Left-side video/image */}

      <img src={Video1} alt="Portfolio Video Left" style={styles.leftVideo} className="portfolio-left" />

      {/* ✅ Center main video/image */}

      <img src={VideoMain} alt="Portfolio Center Video" style={styles.centerVideo} className="portfolio-center" />

      {/* ✅ Decorative corner designs */}

      <img src={Video7} alt="Corner Top Right" style={styles.cornerTopRight} className="portfolio-corner-top-right" />

      <img src={Video5} alt="Corner Top Left" style={styles.cornerTopLeft} className="portfolio-corner-top-left" />

      <img src={Video7} alt="Corner BottomLeft" style={styles.cornerBottomLeft} className="portfolio-corner-bottom-left" />

      <img src={Video6} alt="Corner BottomRight" style={styles.cornerBottomRight} className="portfolio-corner-bottom-right" />

      {/* ✅ Bottom-right page corner design */}

      <img src={Video2} alt="Page Corner Bottom Right" style={styles.pageCornerBottomRight} className="portfolio-page-corner" />

      {/* Footer Scroll Bar */}

  <div

        className="absolute bottom-[30px] left-[65px] rounded-[6px] animate-scrollbar"

        style={{

          width: "150px",

          height: "9px",

          background: "#FDD0C1",

          zIndex: 40,

          left: "487.5px", // change this value to move it horizontally

        }}

      ></div> 

    </div>

    </div>

  );

}

const styles = {

  container: {

    width: "100vw",

    height: "100vh",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    position: "relative",

    backgroundSize: "cover",

    backgroundPosition: "center",

    backgroundRepeat: "no-repeat",

    overflow: "hidden",

  },

  headingImage: {

    position: "absolute",

    top: "37.5px",

    left: "50%",

    transform: "translateX(-50%)",

    width: "300px",

    height: "auto",

    zIndex: 10,

    maxWidth: "min(300px, 30vw)",

  },

  leftVideo: {

    position: "absolute",

    left: "5%",

    top: "45%",

    transform: "translateY(-50%)",

    width: "150px",

    height: "auto",

    zIndex: 5,

    maxWidth: "15vw",

  },

  centerVideo: {

    position: "absolute",

    left: "50%",

    top: "55%",

    transform: "translate(-50%, -50%)",

    width: "525px",

    height: "auto",

    zIndex: 20,

    maxWidth: "80vw",

    maxHeight: "60vh",

  },

  cornerTopLeft: {

    position: "absolute",

    top: "210px",

    left: "780px",

    width: "45px",

    height: "auto",

    opacity: 1,

    zIndex: 10,

    maxWidth: "5vw",

  },

  cornerTopRight: {

    position: "absolute",

    top: "176px",

    right: "322.5px",

    width: "60px",

    height: "210px",

    opacity: 0.2,

    zIndex: 1,

    pointerEvents: "none",

    maxWidth: "6vw",

    maxHeight: "25vh",

  },

  cornerBottomLeft: {

    position: "absolute",

    bottom: "127.5px",

    left: "322.5px",

    width: "60px",

    height: "210px",

    opacity: 0.2,

    zIndex: 1,

    pointerEvents: "none",

    maxWidth: "6vw",

    maxHeight: "25vh",

  },

  cornerBottomRight: {

    position: "absolute",

    bottom: "180px",

    right: "780px",

    width: "45px",

    height: "auto",

    opacity: 1,

    zIndex: 10,

    maxWidth: "5vw",

  },

  pageCornerBottomRight: {

    position: "absolute",

    bottom: "0px",

    right: "0px",

    width: "187.5px",

    height: "auto",

    opacity: 1,

    zIndex: 9,

    maxWidth: "20vw",

  },

};

