import "../contact.css";
import React, { useState } from "react";
function ContactPopup({ onClose }) {
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingData = JSON.parse(localStorage.getItem("contacts")) || [];
    existingData.push(formData);
    localStorage.setItem("contacts", JSON.stringify(existingData));

    alert("Details saved successfully!");
    setFormData({ name: "", email: "", message: "" });
    setShowPopup(false);
  };
  return (
    <div className="overlay">
      <div className="popup">
        <button className="close-btn" onClick={onClose}>
          x
        </button>
        <h2>Contact</h2>
        <p>Lorem Ipsum is simply dummy text of the printing</p>

        <form className="contact-form">
          <input
            type="text"
            placeholder="Enter your name here"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            placeholder="Enter your e-mail address here"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            placeholder="Wanna share something with us?"
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Submit</button>
        </form>

        <p className="footer-text">
          Need more info? <b>hello@newzera.com</b>
        </p>
      </div>
    </div>
  );
}

export default ContactPopup;
