import React from 'react';
import { CONTACT_INFO } from '../data/siteData';
import { TelegramIcon, WhatsAppIcon } from './Icons';

export const FloatingContactBar: React.FC = () => {
  return (
    <div
      aria-label="Quick messaging"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2"
    >
      <a
        href={CONTACT_INFO.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message us on Telegram"
        title="Telegram Support"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#229ED9] text-white shadow-md hover:bg-[#1B87BA] transition-transform duration-150 hover:scale-105"
      >
        <TelegramIcon className="h-5 w-5" />
      </a>
      <a
        href={CONTACT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="WhatsApp Support"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-md hover:bg-[#0F766A] transition-transform duration-150 hover:scale-105"
      >
        <WhatsAppIcon className="h-5 w-5" />
      </a>
    </div>
  );
};
