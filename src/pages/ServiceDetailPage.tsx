import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Clock } from 'lucide-react';
import { ROUTES, usePageSeo } from '../lib/router';
import { CONTACT_INFO, ServiceItem, SERVICES } from '../data/siteData';
import { getAccentStyles, getServiceIcon } from '../components/ServicesSection';
import { TelegramIcon, WhatsAppIcon } from '../components/Icons';
import { PageHeaderBanner } from '../components/PageHeaderBanner';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (path: string) => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onNavigate,
  onRequestQuote,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const Icon = getServiceIcon(service.id);
  const relatedServices = SERVICES.filter((item) => item.id !== service.id).slice(0, 3);

  usePageSeo({
    title: service.seoTitle,
    description: service.seoDescription,
    path: service.path,
  });

  return (
    <div>
      <PageHeaderBanner
        breadcrumbs={[
          { label: 'Home', path: ROUTES.home },
          { label: 'Services', path: `${ROUTES.home}#services` },
          { label: service.title },
        ]}
        eyebrow={`Service ${service.number} · ${service.categoryLabel}`}
        title={service.title}
        subtitle={service.summary}
        onNavigate={onNavigate}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Main editorial content */}
            <div className="space-y-12 lg:col-span-8">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-[#202124]">
                  Overview &amp; Technical Approach
                </h2>
                {service.overview.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-[#5F6368]">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Deliverables */}
              <div className="rounded-2xl border border-[#E0E5EC] bg-[#F6F8FC] p-6 sm:p-7">
                <h3 className="text-lg font-semibold text-[#202124]">What Is Included</h3>
                <ul className="mt-4 space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#202124]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#188038]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Optional technical DNS snippets (e.g. SPF/DKIM/DMARC page) */}
              {service.technicalSnippets && service.technicalSnippets.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-[#202124]">
                    Sample DNS Records Configured
                  </h3>
                  <div className="space-y-3">
                    {service.technicalSnippets.map((snippet) => (
                      <div
                        key={snippet.label}
                        className="rounded-xl border border-[#E0E5EC] bg-[#202124] p-4 text-white"
                      >
                        <div className="text-xs font-medium text-[#D3E3FD]">{snippet.label}</div>
                        <pre className="mt-2 overflow-x-auto font-mono text-xs text-white/95">
                          <code>{snippet.code}</code>
                        </pre>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step by step process */}
              <div>
                <h3 className="text-lg font-semibold text-[#202124]">Delivery Process</h3>
                <ol className="mt-5 divide-y divide-[#E0E5EC] rounded-2xl border border-[#E0E5EC] bg-white">
                  {service.processSteps.map((step, idx) => (
                    <li key={step.title} className="flex gap-4 p-5">
                      <span className="font-mono text-xs font-medium text-[#1A73E8] pt-0.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-[#202124]">{step.title}</h4>
                        <p className="mt-1 text-sm text-[#5F6368]">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Ideal for */}
              <div>
                <h3 className="text-lg font-semibold text-[#202124]">Best Suited For</h3>
                <ul className="mt-4 space-y-2.5">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#5F6368]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1A73E8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service-specific FAQs */}
              <div>
                <h3 className="text-lg font-semibold text-[#202124]">
                  {service.shortTitle} FAQ
                </h3>
                <div className="mt-4 divide-y divide-[#E0E5EC] rounded-2xl border border-[#E0E5EC] bg-white">
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.question}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F6F8FC]/60 transition-colors cursor-pointer"
                        >
                          <span className="text-sm font-medium text-[#202124]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#5F6368] transition-transform ${
                              isOpen ? 'rotate-180 text-[#1A73E8]' : ''
                            }`}
                          />
                        </button>
                        <div
                          hidden={!isOpen}
                          className="px-5 pb-4 text-sm leading-relaxed text-[#5F6368]"
                        >
                          {faq.answer}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky summary & CTA sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-[#E0E5EC] bg-[#F6F8FC] p-6">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${getAccentStyles(
                    service.accent
                  )}`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <div className="mt-5 border-b border-[#E0E5EC] pb-5">
                  <p className="text-xs text-[#5F6368]">Starting rate</p>
                  <p className="mt-1 font-display text-3xl font-bold text-[#202124] tabular-nums">
                    {service.startingPrice}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-[#5F6368]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Estimated delivery: {service.turnaround}</span>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={() => onRequestQuote(service.title)}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1A73E8] px-4 text-sm font-medium text-white hover:bg-[#1557B0] transition-colors cursor-pointer"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#E0E5EC] bg-white px-4 text-sm font-medium text-[#202124] hover:bg-[#E6F4EA]/60 transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#128C7E]" />
                    <span>WhatsApp {CONTACT_INFO.whatsappNumberDisplay}</span>
                  </a>

                  <a
                    href={CONTACT_INFO.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#E0E5EC] bg-white px-4 text-sm font-medium text-[#202124] hover:bg-[#EDF2FC] transition-colors"
                  >
                    <TelegramIcon className="h-4 w-4 text-[#229ED9]" />
                    <span>Telegram {CONTACT_INFO.telegramHandle}</span>
                  </a>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#5F6368]">
                  Includes 7-day post-delivery support and full ownership handoff.
                </p>
              </div>
            </aside>
          </div>

          {/* Related services */}
          <div className="mt-20 border-t border-[#E0E5EC] pt-14">
            <h3 className="text-xl font-bold text-[#202124]">Related Services</h3>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <a
                  key={rel.id}
                  href={rel.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(rel.path);
                  }}
                  className="group rounded-2xl border border-[#E0E5EC] bg-white p-5 hover:border-[#1A73E8]/50 transition-colors"
                >
                  <div className="text-xs text-[#5F6368] tabular-nums">
                    {rel.turnaround} · {rel.priceLabel}
                  </div>
                  <div className="mt-2 text-base font-semibold text-[#202124] group-hover:text-[#1A73E8] transition-colors">
                    {rel.title}
                  </div>
                  <p className="mt-1.5 text-sm text-[#5F6368] line-clamp-2">{rel.summary}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
