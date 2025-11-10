import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/Services.css";
import BGImg from "../assets/BGImg.png";
import TapeImg from "../assets/Service2.png"; // masking tape
import Frame1 from "../assets/ServiceFrame1.png"; // Film Production
import Frame2 from "../assets/ServiceFrame2.png"; // Branding
import Frame3 from "../assets/ServiceFrame3.png"; // Art Curation
import NavbarImg from "../assets/Navbar.png";
import Logo from "../assets/Frame.png";
import Ornamental from "../assets/Service3.svg"; // ornamental bottom
import BlueLine from "../assets/Service1.svg"; // blue underline between heading and images

export default function Services() {
  const navigate = useNavigate();

  const ServicePolaroid = ({ src, alt, customClass, onClick }) => (
    <div className={`service-polaroid ${customClass}`} onClick={onClick}>
      <img src={TapeImg} alt="Masking Tape" className="tape" />
      <img src={src} alt={alt} className="polaroid-img" />
    </div>
  );

  return (
    <div
      id="services"
      className="services-bg"
      style={{ backgroundImage: `url(${BGImg})` }}
    >
      {/* Navbar */}
      <img src={NavbarImg} alt="Navbar" className="navbar-bg" />

      {/* Logo now visible below navbar */}
      <img src={Logo} alt="V Films Logo" className="company-logo" />

      {/* Heading */}
      <p className="services-text">
        The storyboard reveals the breadth of our craft.
      </p>

      {/* Blue underline line */}
      <img src={BlueLine} alt="Underline" className="services-underline" />

      {/* Frames Row */}
      <div className="services-frames-row">
        <ServicePolaroid
          src={Frame1}
          alt="Film Production"
          customClass="frame-left"
          onClick={() => navigate("/film-production")}
        />
        <ServicePolaroid
          src={Frame2}
          alt="Branding"
          customClass="frame-center"
          onClick={() => navigate("/branding")}
        />
        <ServicePolaroid
          src={Frame3}
          alt="Art Curation"
          customClass="frame-right"
          onClick={() => navigate("/art-curation")}
        />
      </div>

      {/* Ornamental bottom border */}
      <img src={Ornamental} alt="Bottom Decoration" className="bottom-decoration" />
    </div>
  );
}
