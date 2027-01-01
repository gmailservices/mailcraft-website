import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ROUTES } from '../lib/router';
import { CONTACT_INFO, SERVICES } from '../data/siteData';
import { MailCraftMark } from './Icons';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesMenuOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    setServicesMenuOpen(false);
    setMobileOpen(false);
    onNavigate(path);
  };

  const isServicesActive = currentPath.startsWith('/services/');

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E0E5EC]'
          : 'bg-white border-b border-[#E0E5EC]/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href={ROUTES.home}
          onClick={(e) => handleLinkClick(e, ROUTES.home)}
          className="flex items-center gap-2.5 text-[19px] font-bold tracking-tight text-[#202124] whitespace-nowrap shrink-0 font-display"
        >
          <MailCraftMark className="h-6 w-6 shrink-0" />
          <span>{CONTACT_INFO.brandName}</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5F6368]"
        >
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesMenuOpen((prev) => !prev)}
              aria-expanded={servicesMenuOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isServicesActive || servicesMenuOpen
                  ? 'text-[#1A73E8]'
                  : 'hover:text-[#1A73E8]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  servicesMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-80 rounded-2xl border border-[#E0E5EC] bg-white p-2 shadow-lg"
              >
                {SERVICES.map((service) => {
                  const active = currentPath === service.path;
                  return (
                    <a
                      key={service.id}
                      role="menuitem"
                      href={service.path}
                      onClick={(e) => handleLinkClick(e, service.path)}
                      className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                        active ? 'bg-[#EDF2FC] text-[#1A73E8]' : 'hover:bg-[#F6F8FC]'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#202124]">
                        {service.shortTitle}
                      </div>
                      <div className="mt-0.5 text-xs text-[#5F6368] line-clamp-1">
                        {service.turnaround} · {service.priceLabel}
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href={ROUTES.pricing}
            onClick={(e) => handleLinkClick(e, ROUTES.pricing)}
            className={`whitespace-nowrap shrink-0 py-1 hover:text-[#1A73E8] hover:underline underline-offset-4 decoration-[#1A73E8]/50 transition-colors ${
              currentPath === ROUTES.pricing ? 'text-[#1A73E8]' : ''
            }`}
          >
            Pricing
          </a>

          <a
            href={ROUTES.about}
            onClick={(e) => handleLinkClick(e, ROUTES.about)}
            className={`whitespace-nowrap shrink-0 py-1 hover:text-[#1A73E8] hover:underline underline-offset-4 decoration-[#1A73E8]/50 transition-colors ${
              currentPath === ROUTES.about ? 'text-[#1A73E8]' : ''
            }`}
          >
            About
          </a>

          <a
            href={ROUTES.faq}
            onClick={(e) => handleLinkClick(e, ROUTES.faq)}
            className={`whitespace-nowrap shrink-0 py-1 hover:text-[#1A73E8] hover:underline underline-offset-4 decoration-[#1A73E8]/50 transition-colors ${
              currentPath === ROUTES.faq ? 'text-[#1A73E8]' : ''
            }`}
          >
            FAQ
          </a>

          <a
            href={ROUTES.contact}
            onClick={(e) => handleLinkClick(e, ROUTES.contact)}
            className={`whitespace-nowrap shrink-0 py-1 hover:text-[#1A73E8] hover:underline underline-offset-4 decoration-[#1A73E8]/50 transition-colors ${
              currentPath === ROUTES.contact ? 'text-[#1A73E8]' : ''
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ROUTES.contact}
            onClick={(e) => handleLinkClick(e, ROUTES.contact)}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#1A73E8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1557B0] transition-colors whitespace-nowrap shrink-0"
          >
            Request a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#202124] hover:bg-[#F6F8FC] md:hidden transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu with expandable services */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="max-h-[82vh] overflow-y-auto border-t border-[#E0E5EC] bg-white px-5 pb-6 pt-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            <a
              href={ROUTES.home}
              onClick={(e) => handleLinkClick(e, ROUTES.home)}
              className={`flex h-11 items-center rounded-lg px-3 text-base font-medium transition-colors ${
                currentPath === ROUTES.home
                  ? 'bg-[#EDF2FC] text-[#1A73E8]'
                  : 'text-[#202124] hover:bg-[#F6F8FC]'
              }`}
            >
              Home
            </a>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex h-11 w-full items-center justify-between rounded-lg px-3 text-base font-medium text-[#202124] hover:bg-[#F6F8FC] transition-colors"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#5F6368] transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 space-y-0.5 pl-4">
                  {SERVICES.map((service) => (
                    <a
                      key={service.id}
                      href={service.path}
                      onClick={(e) => handleLinkClick(e, service.path)}
                      className={`flex h-10 items-center rounded-lg px-3 text-sm transition-colors ${
                        currentPath === service.path
                          ? 'bg-[#EDF2FC] font-medium text-[#1A73E8]'
                          : 'text-[#5F6368] hover:bg-[#F6F8FC] hover:text-[#202124]'
                      }`}
                    >
                      {service.shortTitle}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href={ROUTES.pricing}
              onClick={(e) => handleLinkClick(e, ROUTES.pricing)}
              className={`flex h-11 items-center rounded-lg px-3 text-base font-medium transition-colors ${
                currentPath === ROUTES.pricing
                  ? 'bg-[#EDF2FC] text-[#1A73E8]'
                  : 'text-[#202124] hover:bg-[#F6F8FC]'
              }`}
            >
              Pricing
            </a>

            <a
              href={ROUTES.about}
              onClick={(e) => handleLinkClick(e, ROUTES.about)}
              className={`flex h-11 items-center rounded-lg px-3 text-base font-medium transition-colors ${
                currentPath === ROUTES.about
                  ? 'bg-[#EDF2FC] text-[#1A73E8]'
                  : 'text-[#202124] hover:bg-[#F6F8FC]'
              }`}
            >
              About Us
            </a>

            <a
              href={ROUTES.faq}
              onClick={(e) => handleLinkClick(e, ROUTES.faq)}
              className={`flex h-11 items-center rounded-lg px-3 text-base font-medium transition-colors ${
                currentPath === ROUTES.faq
                  ? 'bg-[#EDF2FC] text-[#1A73E8]'
                  : 'text-[#202124] hover:bg-[#F6F8FC]'
              }`}
            >
              FAQ
            </a>

            <a
              href={ROUTES.contact}
              onClick={(e) => handleLinkClick(e, ROUTES.contact)}
              className={`flex h-11 items-center rounded-lg px-3 text-base font-medium transition-colors ${
                currentPath === ROUTES.contact
                  ? 'bg-[#EDF2FC] text-[#1A73E8]'
                  : 'text-[#202124] hover:bg-[#F6F8FC]'
              }`}
            >
              Contact Us
            </a>

            <div className="pt-3">
              <a
                href={ROUTES.contact}
                onClick={(e) => handleLinkClick(e, ROUTES.contact)}
                className="flex h-11 w-full items-center justify-center rounded-lg bg-[#1A73E8] px-4 text-sm font-medium text-white hover:bg-[#1557B0] transition-colors"
              >
                Request a Quote
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
