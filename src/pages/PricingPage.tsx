import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ROUTES, usePageSeo } from '../lib/router';
import { SERVICES } from '../data/siteData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { PricingSection } from '../components/PricingSection';
import { HowItWorksSection } from '../components/HowItWorksSection';

interface PricingPageProps {
  onNavigate: (path: string) => void;
  onSelectService: (serviceTitle: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate, onSelectService }) => {
  usePageSeo({
    title: 'Pricing – Business Gmail & Google Workspace Services | MailCraft',
    description:
      'Transparent flat-rate pricing for Business Gmail setup, Google Workspace administration, custom domain email, migration, SPF/DKIM/DMARC, and security.',
    path: ROUTES.pricing,
  });

  return (
    <div>
      <PageHeaderBanner
        breadcrumbs={[
          { label: 'Home', path: ROUTES.home },
          { label: 'Pricing' },
        ]}
        eyebrow="Pricing"
        title="Straightforward rates for every stage of email setup."
        subtitle="Start with a bundled package or book individual services à la carte. Every project includes a written quote before work begins."
        onNavigate={onNavigate}
      />

      <PricingSection onSelectService={onSelectService} />

      {/* Individual service rate table */}
      <section className="border-t border-[#E0E5EC] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
              Individual Service Rates
            </h2>
            <p className="mt-2 text-sm text-[#5F6368]">
              Starting prices reflect single-domain configurations. Volume discounts apply for
              teams with 15+ mailboxes or multi-domain projects.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E0E5EC]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-[#F6F8FC] text-xs font-semibold text-[#5F6368]">
                <tr className="border-b border-[#E0E5EC]">
                  <th className="px-6 py-4">Service</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Est. Delivery</th>
                  <th className="px-6 py-4">Starting Rate</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E5EC] bg-white">
                {SERVICES.map((service) => (
                  <tr key={service.id} className="hover:bg-[#F6F8FC]/60 transition-colors">
                    <td className="px-6 py-4 font-medium text-[#202124]">
                      <a
                        href={service.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(service.path);
                        }}
                        className="hover:text-[#1A73E8] hover:underline underline-offset-4"
                      >
                        {service.title}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-[#5F6368]">{service.categoryLabel}</td>
                    <td className="px-6 py-4 text-[#5F6368] tabular-nums">{service.turnaround}</td>
                    <td className="px-6 py-4 font-semibold text-[#202124] tabular-nums">
                      {service.startingPrice}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.title)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#1A73E8] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <HowItWorksSection />
    </div>
  );
};
