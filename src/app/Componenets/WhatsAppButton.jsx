'use client';

import { FaWhatsapp } from 'react-icons/fa';
import { gaEvent } from '../lib/ga';

const WhatsAppButton = () => {
  const whatsappNumber = '971586023677';

  const handleClick = () => {
    // Fire GA4 conversion event
    gaEvent('whatsapp_click', {
      event_category: 'conversion',
      event_label: 'floating_whatsapp_button',
    });

    // Navigation now happens natively via href below — no setTimeout needed.
    // window.open() called asynchronously (as it was before) is treated by
    // most browsers as no longer tied to the user's click, so it was likely
    // getting popup-blocked on a meaningful share of mobile browsers.
  };

  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="bg-green-500 hover:bg-green-600 text-white font-bold py-6 px-6 rounded-full flex items-center space-x-2 sm:py-4 sm:px-4"
      style={{
        position: 'fixed',
        bottom: '60px',
        left: '20px',
        zIndex: '9999',
      }}
      aria-label="WhatsApp Casa Kraft Interiors"
    >
      <FaWhatsapp className="text-xl" />
    </a>
  );
};

export default WhatsAppButton;