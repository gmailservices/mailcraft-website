import React, { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { CONTACT_INFO, HERO_IMAGE, PROOF_METRICS } from '../data/siteData';
import { TelegramIcon, WhatsAppIcon } from './Icons';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRequestQuote }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F6F8FC] via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#E0E5EC]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#1A73E8]">MailCraft</p>

            <h1 className="mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#202124] [text-wrap:balance]">
              Business Gmail &amp; Google Workspace Services
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5F6368] sm:text-[17px]">
              Professional email setup, migration, security and administration.
            </p>

            {/* Primary CTA & direct WhatsApp / Telegram contact buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1A73E8] px-6 text-sm font-medium text-white hover:bg-[#1557B0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E0E5EC] bg-white px-5 text-sm font-medium text-[#202124] hover:border-[#128C7E]/40 hover:bg-[#E6F4EA]/50 transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#128C7E] shrink-0" />
                <span>WhatsApp</span>
              </a>

              <a
                href={CONTACT_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E0E5EC] bg-white px-5 text-sm font-medium text-[#202124] hover:border-[#229ED9]/40 hover:bg-[#EDF2FC] transition-colors whitespace-nowrap shrink-0"
              >
                <TelegramIcon className="h-4 w-4 text-[#229ED9] shrink-0" />
                <span>Telegram</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5F6368]">
              <span>SPF, DKIM &amp; DMARC verified</span>
              <span aria-hidden="true">·</span>
              <span>Zero-downtime migration</span>
              <span aria-hidden="true">·</span>
              <span>Direct specialist chat</span>
            </div>
          </div>

          {/* Right column: crisp 16:9 image */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#E0E5EC] bg-[#EDF2FC]">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Modern bright workspace configured for Business Gmail and Google Workspace administration"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center lg:min-h-[380px]"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white border border-[#E0E5EC]">
                    <Mail className="h-7 w-7 text-[#1A73E8]" />
                  </div>
                  <p className="text-sm font-medium text-[#202124]">
                    Business Gmail &amp; Google Workspace Services
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip */}
        <div className="mt-12 border-t border-[#E0E5EC] pt-8 sm:mt-14">
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROOF_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <dt className="text-sm font-medium text-[#202124]">{metric.label}</dt>
                <dd className="order-first font-display text-3xl font-bold tracking-tight text-[#1A73E8] tabular-nums">
                  {metric.value}
                </dd>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">{metric.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
