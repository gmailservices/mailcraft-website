import React, { useCallback, useEffect, useState } from 'react';
import { normalizePath, ROUTES, usePageSeo } from './lib/router';
import {
  PRIVACY_SECTIONS,
  SERVICES,
  TERMS_SECTIONS,
} from './data/siteData';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingContactBar } from './components/FloatingContactBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';
import { PricingPage } from './pages/PricingPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';

interface HomePageProps {
  selectedService: string;
  onNavigate: (path: string) => void;
  onSelectService: (serviceTitle: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({
  selectedService,
  onNavigate,
  onSelectService,
}) => {
  usePageSeo({
    title: 'MailCraft – Business Gmail & Google Workspace Services',
    description:
      'Professional email setup, migration, security and administration for Business Gmail and Google Workspace. Fast DNS authentication and direct WhatsApp/Telegram support.',
    path: ROUTES.home,
  });

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onNavigate(ROUTES.contact);
    }
  };

  return (
    <>
      <HeroSection onRequestQuote={scrollToContact} />
      <ServicesSection onSelectService={onSelectService} onNavigate={onNavigate} />
      <HowItWorksSection />
      <WhyChooseSection />
      <PricingSection
        onSelectService={onSelectService}
        compact
        onViewAll={() => onNavigate(ROUTES.pricing)}
      />
      <AboutSection />
      <FaqSection compact onViewAll={() => onNavigate(ROUTES.faq)} />
      <ContactSection selectedService={selectedService} />
    </>
  );
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((rawTarget: string) => {
    const [rawPathname, hashPart] = rawTarget.split('#');
    const targetPath = normalizePath(rawPathname || '/');

    if (targetPath !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', rawTarget);
    }
    setCurrentPath(targetPath);

    if (hashPart) {
      window.setTimeout(() => {
        const anchor = document.getElementById(hashPart);
        if (anchor) {
          anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectServiceForQuote = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      if (currentPath === ROUTES.home) {
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      navigate(ROUTES.contact);
    },
    [currentPath, navigate]
  );

  const matchedService = SERVICES.find((service) => service.path === currentPath);

  const renderPage = () => {
    if (matchedService) {
      return (
        <ServiceDetailPage
          service={matchedService}
          onNavigate={navigate}
          onRequestQuote={handleSelectServiceForQuote}
        />
      );
    }

    switch (currentPath) {
      case ROUTES.about:
        return (
          <AboutPage
            onNavigate={navigate}
            onRequestQuote={() => navigate(ROUTES.contact)}
          />
        );
      case ROUTES.pricing:
        return (
          <PricingPage
            onNavigate={navigate}
            onSelectService={handleSelectServiceForQuote}
          />
        );
      case ROUTES.faq:
        return <FaqPage onNavigate={navigate} />;
      case ROUTES.contact:
        return (
          <ContactPage
            selectedService={selectedService}
            onNavigate={navigate}
          />
        );
      case ROUTES.privacy:
        return (
          <LegalPage
            title="Privacy Policy"
            subtitle="How MailCraft handles inquiry details, temporary access tokens, and messaging communications."
            path={ROUTES.privacy}
            seoTitle="Privacy Policy – MailCraft"
            seoDescription="Read how MailCraft collects, uses, and protects your business email inquiry and domain configuration information."
            effectiveDate="January 1, 2027"
            sections={PRIVACY_SECTIONS}
            onNavigate={navigate}
          />
        );
      case ROUTES.terms:
        return (
          <LegalPage
            title="Terms & Conditions"
            subtitle="Clear service scope, client responsibilities, acceptable use policy, and post-delivery warranty terms."
            path={ROUTES.terms}
            seoTitle="Terms & Conditions – MailCraft"
            seoDescription="Review MailCraft service terms, quotes, DNS responsibility, acceptable use, and warranty terms for Gmail and Google Workspace projects."
            effectiveDate="January 1, 2027"
            sections={TERMS_SECTIONS}
            onNavigate={navigate}
          />
        );
      default:
        return (
          <HomePage
            selectedService={selectedService}
            onNavigate={navigate}
            onSelectService={handleSelectServiceForQuote}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#202124]">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main>{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <FloatingContactBar />
    </div>
  );
}
