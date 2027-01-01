import React from 'react';
import { ROUTES, usePageSeo } from '../lib/router';
import { PROOF_METRICS } from '../data/siteData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { AboutSection } from '../components/AboutSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { WhyChooseSection } from '../components/WhyChooseSection';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onRequestQuote: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onRequestQuote }) => {
  usePageSeo({
    title: 'About Us – MailCraft Gmail & Workspace Specialists',
    description:
      'Meet MailCraft—independent Business Gmail and Google Workspace administrators focused on clean DNS authentication, zero-downtime migration, and responsive chat support.',
    path: ROUTES.about,
  });

  return (
    <div>
      <PageHeaderBanner
        breadcrumbs={[
          { label: 'Home', path: ROUTES.home },
          { label: 'About Us' },
        ]}
        eyebrow="About MailCraft"
        title="Independent specialists focused on business email reliability."
        subtitle="Since 2021 we have helped startups, agencies, and distributed teams configure Gmail, migrate mailboxes safely, and maintain high inbox placement."
        onNavigate={onNavigate}
      />

      <section className="bg-white py-12 border-b border-[#E0E5EC]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROOF_METRICS.map((metric) => (
              <div key={metric.label}>
                <dt className="text-sm font-medium text-[#202124]">{metric.label}</dt>
                <dd className="order-first font-display text-3xl font-bold text-[#1A73E8] tabular-nums">
                  {metric.value}
                </dd>
                <p className="mt-1 text-xs text-[#5F6368]">{metric.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <AboutSection />
      <HowItWorksSection />
      <WhyChooseSection />

      <section className="border-t border-[#E0E5EC] bg-[#F6F8FC] py-16">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
            Ready to hand off your email setup?
          </h2>
          <p className="mt-3 text-base text-[#5F6368]">
            Send your domain and mailbox count for a clear flat quote within the hour.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex h-11 items-center rounded-lg bg-[#1A73E8] px-6 text-sm font-medium text-white hover:bg-[#1557B0] transition-colors cursor-pointer"
            >
              Request a Quote
            </button>
            <a
              href={ROUTES.pricing}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(ROUTES.pricing);
              }}
              className="inline-flex h-11 items-center rounded-lg border border-[#E0E5EC] bg-white px-6 text-sm font-medium text-[#202124] hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors"
            >
              View Pricing
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
