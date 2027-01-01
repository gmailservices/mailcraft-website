import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CONTACT_INFO, FAQ_ITEMS } from '../data/siteData';
import { TelegramIcon, WhatsAppIcon } from './Icons';

interface FaqSectionProps {
  compact?: boolean;
  onViewAll?: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ compact = false, onViewAll }) => {
  const items = compact ? FAQ_ITEMS.slice(0, 6) : FAQ_ITEMS;
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-[#E0E5EC] bg-[#F6F8FC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#1A73E8]">FAQ</p>
            <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.35rem)] font-bold leading-tight tracking-tight text-[#202124] [text-wrap:balance]">
              Common questions answered clearly.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5F6368]">
              Have a domain-specific question? Reach our specialists directly on WhatsApp or
              Telegram for an immediate answer.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E0E5EC] bg-white px-4 text-sm font-medium text-[#202124] hover:border-[#128C7E]/40 hover:bg-[#E6F4EA]/50 transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#128C7E]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E0E5EC] bg-white px-4 text-sm font-medium text-[#202124] hover:border-[#229ED9]/40 hover:bg-[#EDF2FC] transition-colors whitespace-nowrap shrink-0"
              >
                <TelegramIcon className="h-4 w-4 text-[#229ED9]" />
                <span>Telegram</span>
              </a>
            </div>

            {compact && onViewAll && (
              <button
                type="button"
                onClick={onViewAll}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1A73E8] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>Browse all {FAQ_ITEMS.length} FAQs</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E0E5EC] rounded-2xl border border-[#E0E5EC] bg-white">
              {items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F6F8FC]/60 transition-colors cursor-pointer"
                    >
                      <span className="text-base font-medium text-[#202124]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5F6368] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1A73E8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={`${item.id}-panel`}
                      role="region"
                      hidden={!isOpen}
                      className="px-6 pb-5 pr-12 text-sm leading-relaxed text-[#5F6368]"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
