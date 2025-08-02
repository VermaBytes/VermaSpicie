import React from "react";
import "./WhatsAppButton.css";

const WhatsAppButton = () => {
  const phoneNumber = "918381900990"; // ✅ Replace with your WhatsApp number
  const defaultMessage = "Hello, I want to know more about your spices! 🌶";

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, "_blank");
  };

  return (
    <button className="floating-whatsapp" onClick={handleClick}>
      💬
    </button>
  );
};

export default WhatsAppButton;
