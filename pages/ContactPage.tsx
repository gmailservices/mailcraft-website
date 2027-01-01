import React from 'react';
import { ROUTES, usePageSeo } from '../lib/router';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ContactSection } from '../components/ContactSection';

interface ContactPageProps {
  selectedService: string;
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ selectedService, onNavigate }) => {
  usePageSeo({
    title: 'Contact Us – Request a Quote | MailCraft',
    description:
      'Contact MailCraft on WhatsApp (+1 413-490-6194), Telegram (@PvaLux / @SmmAcct), or our quote form for Business Gmail and Google Workspace services.',
    path: ROUTES.contact,
  });

  return (
    <div>
      <PageHeaderBanner
        breadcrumbs={[
          { label: 'Home', path: ROUTES.home },
          { label: 'Contact Us' },
        ]}
        eyebrow="Contact MailCraft"
        title="Get a flat quote or speak with an administrator."
        subtitle="We respond rapidly on WhatsApp, Telegram, and email across all business Gmail, DNS, migration, and security requests."
        onNavigate={onNavigate}
      />

      <ContactSection selectedService={selectedService} />
    </div>
  );
};
