import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { ROUTES, usePageSeo } from '../lib/router';
import { CONTACT_INFO, FAQ_ITEMS, FaqItem } from '../data/siteData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { TelegramIcon, WhatsAppIcon } from '../components/Icons';

interface FaqPageProps {
  onNavigate: (path: string) => void;
}

type FaqFilter = 'All' | FaqItem['category'];

const FAQ_CATEGORIES: FaqFilter[] = [
  'All',
  'Setup & DNS',
  'Migration',
  'Security',
  'Billing & Support',
];

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [category, setCategory] = useState<FaqFilter>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  usePageSeo({
    title: 'FAQ – Business Gmail & Google Workspace Help | MailCraft',
    description:
      'Answers to common questions about Business Gmail setup, DNS changes, zero-downtime migrations, SPF/DKIM/DMARC records, security, and MailCraft quotes.',
    path: ROUTES.faq,
  });

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      <PageHeaderBanner
        breadcrumbs={[
          { label: 'Home', path: ROUTES.home },
          { label: 'FAQ' },
        ]}
        eyebrow="Frequently Asked Questions"
        title="Clear answers before you get started."
        subtitle="Browse turnaround times, DNS safety details, migration steps, security practices, and pricing policies."
        onNavigate={onNavigate}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          {/* Search and category filter */}
          <div className="flex flex-col gap-4">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5F6368]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g., DMARC, Cloudflare, migration, downtime)..."
                aria-label="Search frequently asked questions"
                className="h-11 w-full rounded-xl border border-[#E0E5EC] bg-[#F6F8FC] pl-10 pr-4 text-sm text-[#202124] placeholder:text-[#5F6368]/70 focus:border-[#1A73E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/25"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {FAQ_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1A73E8] text-white'
                        : 'bg-[#F6F8FC] text-[#5F6368] hover:text-[#202124] border border-[#E0E5EC]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results */}
          <div className="mt-8 divide-y divide-[#E0E5EC] rounded-2xl border border-[#E0E5EC] bg-white">
            {filteredFaqs.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm font-medium text-[#202124]">
                  No questions matched “{query}”.
                </p>
                <p className="mt-1 text-xs text-[#5F6368]">
                  Try clearing your search or message us directly on WhatsApp or Telegram.
                </p>
              </div>
            ) : (
              filteredFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F6F8FC]/60 transition-colors cursor-pointer"
                    >
                      <div>
                        <span className="block text-[11px] font-medium text-[#1A73E8]">
                          {item.category}
                        </span>
                        <span className="mt-0.5 block text-base font-medium text-[#202124]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5F6368] transition-transform ${
                          isOpen ? 'rotate-180 text-[#1A73E8]' : ''
                        }`}
                      />
                    </button>
                    <div
                      hidden={!isOpen}
                      className="px-6 pb-5 pr-12 text-sm leading-relaxed text-[#5F6368]"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Direct contact prompt */}
          <div className="mt-12 rounded-2xl border border-[#E0E5EC] bg-[#F6F8FC] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <h3 className="text-base font-semibold text-[#202124]">Still have a question?</h3>
              <p className="mt-1 text-sm text-[#5F6368]">
                Reach our team directly on WhatsApp or Telegram for quick technical guidance.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5 sm:mt-0 shrink-0">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#128C7E] px-4 text-sm font-medium text-white hover:bg-[#0F766A] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#229ED9] px-4 text-sm font-medium text-white hover:bg-[#1B87BA] transition-colors whitespace-nowrap"
              >
                <TelegramIcon className="h-4 w-4" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
