import React, { useState } from "react";
import "../css/Contact.css";
import { useNavigate } from "react-router-dom";
import BGImg from "../assets/BGImg.png";
import Frame from "../assets/Frame.png";
import ContactTop from "../assets/ContactTop.png";
import ContactBottom from "../assets/ContactBottom.png";

const Contact = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const { name, email, phone, message } = formData;

    if (!name || !email || !message) {
      setErrorMessage("Please fill all required fields.");
      return;
    }

    if (!isValidEmail(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    try {
      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });

      if (response.ok) {
        setSuccessMessage("Form Submitted");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setErrorMessage(`Server error: ${response.status}`);
      }
    } catch (error) {
      console.error(error);
      setErrorMessage("Network error. Please try again.");
    }
  };

  return (
    <div
      className="contact-page"
      style={{ backgroundImage: `url(${BGImg})` }}
    >
      {/* Header */}
      <header className="contact-header">
        <img src={Frame} alt="V Films Logo" className="contact-logo" />
        <button className="hamburger">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 12H21M3 6H21M3 18H21"
              stroke="#212121"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </header>

      {/* Decorative Patterns */}
      <img src={ContactTop} alt="Top Mandala" className="decor-top" />
      <img src={ContactBottom} alt="Bottom Mandala" className="decor-bottom" />

      {/* Main Section */}
      <main className="contact-container">
        <div className="contact-left">
          <p>
            Whether you have an idea, a question, or simply want to explore how
            V can work together, V’re just a message away.
          </p>
          <p>Let’s catch up over coffee.</p>
          <p>Great stories always begin with a good conversation</p>
        </div>

        <div className="contact-right">
          <h1>Join the Story</h1>
          <p>Ready to bring your vision to life? Let’s talk.</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your name*"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Your email*"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phone: e.target.value.replace(/\D/g, ""),
                })
              }
            />
            <textarea
              placeholder="Your message*"
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            ></textarea>

            <button type="submit">Submit</button>
            {errorMessage && <p className="error">{errorMessage}</p>}
            {successMessage && (
              <div className="success-message-container">
                <div className="success-icon">✓</div>
                <p className="success">{successMessage}</p>
              </div>
            )}
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="contact-footer">
        <a href="mailto:vernita@varnanfilms.co.in">
          vernita@varnanfilms.co.in
        </a>
        <span>|</span>
        <a href="tel:+919873684567">+91 98736 84567</a>
      </footer>
    </div>
  );
};

export default Contact;
