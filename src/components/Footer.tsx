import React from 'react';
import { ROUTES } from '../lib/router';
import { CONTACT_INFO, SERVICES } from '../data/siteData';
import { MailCraftMark, TelegramIcon, WhatsAppIcon } from './Icons';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#E0E5EC] bg-[#F6F8FC]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-4">
            <a
              href={ROUTES.home}
              onClick={(e) => go(e, ROUTES.home)}
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#202124] font-display"
            >
              <MailCraftMark className="h-6 w-6" />
              <span>{CONTACT_INFO.brandName}</span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5F6368]">
              Business Gmail &amp; Google Workspace services covering setup, migration, SPF/DKIM/DMARC
              authentication, security, and deliverability support.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact MailCraft on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E0E5EC] bg-white text-[#128C7E] hover:bg-[#E6F4EA]/60 transition-colors"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={CONTACT_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact MailCraft on Telegram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E0E5EC] bg-white text-[#229ED9] hover:bg-[#EDF2FC] transition-colors"
              >
                <TelegramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* All 7 Services */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#202124]">Services</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#5F6368]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={service.path}
                    onClick={(e) => go(e, service.path)}
                    className="hover:text-[#1A73E8] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-[#202124]">Company</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#5F6368]">
              <li>
                <a href={ROUTES.home} onClick={(e) => go(e, ROUTES.home)} className="hover:text-[#1A73E8] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href={ROUTES.about} onClick={(e) => go(e, ROUTES.about)} className="hover:text-[#1A73E8] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href={ROUTES.pricing} onClick={(e) => go(e, ROUTES.pricing)} className="hover:text-[#1A73E8] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href={ROUTES.faq} onClick={(e) => go(e, ROUTES.faq)} className="hover:text-[#1A73E8] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href={ROUTES.contact} onClick={(e) => go(e, ROUTES.contact)} className="hover:text-[#1A73E8] transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href={ROUTES.privacy} onClick={(e) => go(e, ROUTES.privacy)} className="hover:text-[#1A73E8] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href={ROUTES.terms} onClick={(e) => go(e, ROUTES.terms)} className="hover:text-[#1A73E8] transition-colors">
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Direct contact */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#202124]">Direct Contact</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#5F6368]">
              <li>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#128C7E] transition-colors tabular-nums"
                >
                  WhatsApp: {CONTACT_INFO.whatsappNumberDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#229ED9] transition-colors"
                >
                  Telegram: {CONTACT_INFO.telegramHandle}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.telegramSecondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#229ED9] transition-colors"
                >
                  Telegram: {CONTACT_INFO.telegramSecondaryHandle}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#1A73E8] transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="pt-1 text-xs">{CONTACT_INFO.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E0E5EC] pt-6 text-xs text-[#5F6368] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MailCraft. All rights reserved.</p>
          <p>
            Independent Gmail &amp; Google Workspace service provider. Not affiliated with Google
            LLC.
          </p>
        </div>
      </div>
    </footer>
  );
};
