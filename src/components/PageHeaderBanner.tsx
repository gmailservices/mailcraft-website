import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ROUTES } from '../lib/router';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageHeaderBannerProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  subtitle: string;
  onNavigate: (path: string) => void;
}

export const PageHeaderBanner: React.FC<PageHeaderBannerProps> = ({
  breadcrumbs,
  eyebrow,
  title,
  subtitle,
  onNavigate,
}) => {
  return (
    <section className="border-b border-[#E0E5EC] bg-gradient-to-b from-[#F6F8FC] to-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#5F6368]">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={crumb.label}>
                {crumb.path && !isLast ? (
                  <a
                    href={crumb.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(crumb.path || ROUTES.home);
                    }}
                    className="hover:text-[#1A73E8] transition-colors"
                  >
                    {crumb.label}
                  </a>
                ) : (
                  <span className={isLast ? 'font-medium text-[#202124]' : ''}>
                    {crumb.label}
                  </span>
                )}
                {!isLast && <ChevronRight className="h-3.5 w-3.5 text-[#5F6368]/60" aria-hidden="true" />}
              </React.Fragment>
            );
          })}
        </nav>

        <div className="mt-5 max-w-3xl">
          {eyebrow && <p className="text-sm font-medium text-[#1A73E8]">{eyebrow}</p>}
          <h1 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-tight text-[#202124] [text-wrap:balance]">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5F6368] sm:text-[17px]">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
};
