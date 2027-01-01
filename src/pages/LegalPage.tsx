import React from 'react';
import { ROUTES, usePageSeo } from '../lib/router';
import { CONTACT_INFO, LegalSection } from '../data/siteData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';

interface LegalPageProps {
  title: string;
  subtitle: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
  effectiveDate: string;
  sections: LegalSection[];
  onNavigate: (path: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({
  title,
  subtitle,
  path,
  seoTitle,
  seoDescription,
  effectiveDate,
  sections,
  onNavigate,
}) => {
  usePageSeo({
    title: seoTitle,
    description: seoDescription,
    path,
  });

  return (
    <div>
      <PageHeaderBanner
        breadcrumbs={[
          { label: 'Home', path: ROUTES.home },
          { label: title },
        ]}
        eyebrow={`Effective ${effectiveDate}`}
        title={title}
        subtitle={subtitle}
        onNavigate={onNavigate}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Table of contents */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-[#E0E5EC] bg-[#F6F8FC] p-5">
                <h2 className="text-xs font-semibold text-[#202124]">Contents</h2>
                <ul className="mt-3 space-y-2 text-sm text-[#5F6368]">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="hover:text-[#1A73E8] transition-colors"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-[#E0E5EC] pt-4 text-xs text-[#5F6368]">
                  Questions? Email{' '}
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-medium text-[#1A73E8] hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </aside>

            {/* Legal body */}
            <article className="space-y-10 lg:col-span-8">
              {sections.map((section) => (
                <div key={section.id} id={section.id} className="scroll-mt-24 space-y-3">
                  <h2 className="text-xl font-semibold text-[#202124]">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-relaxed text-[#5F6368]">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#5F6368]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
