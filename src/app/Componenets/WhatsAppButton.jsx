"use client";

import { FaWhatsapp } from "react-icons/fa";
import { gaEvent } from "../lib/ga";

const WhatsAppButton = () => {
  const whatsappNumber = "971586023677";

  const handleClick = () => {
    // GA4 event
    gaEvent("whatsapp_click", {
      event_category: "conversion",
      event_label: "floating_whatsapp_button",
    });

    // Google Ads conversion
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-17422215715/sbYdCMbylogdEKPUx_NA",
      });
    }

    // Do NOT preventDefault().
    // The native href opens WhatsApp in a new tab/window.
  };

  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="bg-green-500 hover:bg-green-600 text-white font-bold py-6 px-6 rounded-full flex items-center space-x-2 sm:py-4 sm:px-4"
      style={{
        position: "fixed",
        bottom: "60px",
        left: "20px",
        zIndex: "9999",
      }}
      aria-label="WhatsApp Casa Kraft Interiors"
    >
      <FaWhatsapp
        aria-hidden="true"
        className="text-xl"
      />
    </a>
  );
};

export default WhatsAppButton;