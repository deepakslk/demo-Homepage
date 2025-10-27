import ContactPopup from "./components/Contact";

import { useState } from "react";
import "./App.css";
function App() {
  const [showContact, setShowContact] = useState(false);
  return (
    <div className="container">
      {/* Left Section */}
      <div className="left-section">
        <div className="logo">
          <img className="logo-icon" />
        </div>

        <div className="text-content">
          <h2>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </h2>
          <p>
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book.
          </p>

          <div>
            <img className="appstore" />
            <img className="googleplay" />
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="right-section">
        <nav className="navbar">
          <a href="#about">About</a>
          <a href="#blog">Blog</a>
          <a href="#careers">Careers</a>
          <button onClick={() => setShowContact(true)} className="contact-btn">
            Contact
          </button>
        </nav>

        <div className="text-overlay">
          <h3>Type Text</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
        </div>

        <div className="social-icons">
          <a href="#">
            <i className="#"></i>
          </a>
          <a href="#">
            <i className="#"></i>
          </a>
          <a href="#">
            <i className="#"></i>
          </a>
        </div>
      </div>
      {showContact && <ContactPopup onClose={() => setShowContact(false)} />}
    </div>
  );
}

export default App;
