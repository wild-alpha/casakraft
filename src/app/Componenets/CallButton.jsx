"use client";

import { FaPhoneAlt } from "react-icons/fa";
import { gaEvent } from "../lib/ga";

const CallButton = () => {
  const phoneNumber = "+971586023677";

  const handleClick = (event) => {
    event.preventDefault();

    const phoneUrl = `tel:${phoneNumber}`;

    // GA4 event
    gaEvent("phone_click", {
      event_category: "conversion",
      event_label: "floating_call_button",
    });

    // Google Ads conversion
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      let navigationStarted = false;

      const openPhone = () => {
        if (navigationStarted) return;

        navigationStarted = true;
        window.location.href = phoneUrl;
      };

      window.gtag("event", "conversion", {
        send_to: "AW-17422215715/h7BDCMnylogdEKPUx_NA",
        event_callback: openPhone,
      });

      // Fallback in case Google callback is delayed or blocked
      setTimeout(openPhone, 800);
    } else {
      // Never block the call if tracking is unavailable
      window.location.href = phoneUrl;
    }
  };

  return (
    <a
      href={`tel:${phoneNumber}`}
      onClick={handleClick}
      aria-label="Call Casa Kraft Interiors"
      className="
        fixed
        bottom-[60px]
        right-6
        z-[9999]
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-full
        border
        border-white/15
        bg-[#743e38]
        text-white
        shadow-[0_8px_30px_rgba(0,0,0,0.35)]
        transition-all
        duration-300
        hover:scale-105
        hover:bg-[#63332f]
        active:scale-95
        md:hidden
      "
    >
      <FaPhoneAlt
        aria-hidden="true"
        className="text-xl"
      />
    </a>
  );
};

export default CallButton;