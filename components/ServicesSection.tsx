import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowRightLeft,
  Check,
  Globe,
  Inbox,
  KeyRound,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { ServiceCategory, ServiceItem, SERVICES } from '../data/siteData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
  onNavigate: (path: string) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'setup', label: 'Setup' },
  { id: 'security', label: 'Security & DNS' },
  { id: 'management', label: 'Workspace & Migration' },
];

export const getServiceIcon = (id: string) => {
  switch (id) {
    case 'business-gmail-setup':
      return Inbox;
    case 'google-workspace-services':
      return Layers;
    case 'custom-domain-email-setup':
      return Globe;
    case 'email-migration':
      return ArrowRightLeft;
    case 'spf-dkim-dmarc-setup':
      return KeyRound;
    case 'email-security':
      return ShieldCheck;
    default:
      return Activity;
  }
};

export const getAccentStyles = (accent: ServiceItem['accent']) => {
  switch (accent) {
    case 'red':
      return 'bg-[#FCE8E6] text-[#D93025]';
    case 'green':
      return 'bg-[#E6F4EA] text-[#188038]';
    case 'amber':
      return 'bg-[#FEF7E0] text-[#E37400]';
    default:
      return 'bg-[#EDF2FC] text-[#1A73E8]';
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1A73E8]">Our Services</p>
            <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#202124] [text-wrap:balance]">
              Complete Gmail &amp; Google Workspace solutions.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5F6368]">
              Explore all seven specialized services. Every card links to its dedicated technical
              guide or straight to a tailored quote.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F6F8FC] p-1 border border-[#E0E5EC] self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#202124] shadow-xs border border-[#E0E5EC]'
                      : 'text-[#5F6368] hover:text-[#202124] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service cards grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {filteredServices.map((service, index) => {
            const Icon = getServiceIcon(service.id);
            const isFeatured = activeCategory === 'all' && service.featured;
            const spanClass =
              activeCategory === 'all'
                ? isFeatured
                  ? 'lg:col-span-6'
                  : index === SERVICES.length - 1
                  ? 'md:col-span-2 lg:col-span-12'
                  : 'lg:col-span-6'
                : 'lg:col-span-6';

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-2xl border border-[#E0E5EC] p-6 sm:p-7 transition-colors duration-200 hover:border-[#1A73E8]/50 ${
                  isFeatured ? 'bg-[#F6F8FC]' : 'bg-white'
                } ${spanClass}`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getAccentStyles(
                        service.accent
                      )}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#5F6368] tabular-nums">
                      <span>Est. {service.turnaround}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#202124]">{service.priceLabel}</span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-xl font-semibold tracking-tight text-[#202124]">
                      <a
                        href={service.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(service.path);
                        }}
                        className="hover:text-[#1A73E8] transition-colors"
                      >
                        {service.number}. {service.title}
                      </a>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5F6368]">
                      {service.summary}
                    </p>
                  </div>

                  <ul
                    className={`mt-5 border-t border-[#E0E5EC]/80 pt-5 ${
                      spanClass.includes('lg:col-span-12')
                        ? 'grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4'
                        : 'space-y-2.5'
                    }`}
                  >
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#202124]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#188038]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <a
                    href={service.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(service.path);
                    }}
                    className="inline-flex h-10 items-center text-sm font-medium text-[#5F6368] hover:text-[#1A73E8] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    View service details
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#EDF2FC] px-4 text-sm font-medium text-[#1A73E8] hover:bg-[#1A73E8] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
