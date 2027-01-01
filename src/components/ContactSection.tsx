import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Clock, Copy, Mail, Send } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/siteData';
import { TelegramIcon, WhatsAppIcon } from './Icons';

interface ContactSectionProps {
  selectedService: string;
}

type ReplyChannel = 'Email' | 'WhatsApp' | 'Telegram';

interface FormState {
  name: string;
  email: string;
  companyDomain: string;
  messagingHandle: string;
  service: string;
  quantity: string;
  channel: ReplyChannel;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const QUANTITY_OPTIONS = [
  '1 – 5 mailboxes',
  '6 – 15 mailboxes',
  '16 – 50 mailboxes',
  '50+ mailboxes / Custom',
];

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedService }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    companyDomain: '',
    messagingHandle: '',
    service: selectedService || SERVICES[0].title,
    quantity: QUANTITY_OPTIONS[0],
    channel: 'WhatsApp',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastSubmission, setLastSubmission] = useState<FormState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(false);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief summary (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLastSubmission({ ...form });
    setSubmitted(true);
    setForm((prev) => ({
      ...prev,
      name: '',
      email: '',
      companyDomain: '',
      messagingHandle: '',
      message: '',
    }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildWhatsAppHandoffUrl = (submission: FormState) => {
    const lines = [
      `Hello MailCraft, my name is ${submission.name} (${submission.email}).`,
      `Service: ${submission.service} (${submission.quantity})`,
      submission.companyDomain ? `Domain/Company: ${submission.companyDomain}` : null,
      submission.messagingHandle ? `Handle/Phone: ${submission.messagingHandle}` : null,
      `Details: ${submission.message}`,
    ].filter(Boolean);
    return `https://wa.me/${CONTACT_INFO.whatsappRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section id="contact" className="border-t border-[#E0E5EC] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Exact user WhatsApp & Telegram contact details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#1A73E8]">Contact Us</p>
              <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#202124] [text-wrap:balance]">
                Request a quote or chat directly with our team.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#5F6368]">
                Submit your project details using the form, or reach out directly via WhatsApp or
                Telegram for a fast flat quote.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between rounded-xl bg-[#128C7E] px-5 py-4 text-white hover:bg-[#0F766A] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <WhatsAppIcon className="h-6 w-6 shrink-0" />
                    <span className="flex flex-col text-left">
                      <span className="text-sm font-semibold">WhatsApp Direct</span>
                      <span className="text-xs text-white/90 tabular-nums">
                        {CONTACT_INFO.whatsappNumberDisplay}
                      </span>
                    </span>
                  </span>
                  <span className="text-xs font-medium text-white/90 whitespace-nowrap">
                    Open chat
                  </span>
                </a>

                <a
                  href={CONTACT_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between rounded-xl bg-[#229ED9] px-5 py-4 text-white hover:bg-[#1B87BA] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <TelegramIcon className="h-6 w-6 shrink-0" />
                    <span className="flex flex-col text-left">
                      <span className="text-sm font-semibold">Telegram Primary</span>
                      <span className="text-xs text-white/90">
                        {CONTACT_INFO.telegramHandle} · t.me/PvaLux
                      </span>
                    </span>
                  </span>
                  <span className="text-xs font-medium text-white/90 whitespace-nowrap">
                    Open chat
                  </span>
                </a>

                <a
                  href={CONTACT_INFO.telegramSecondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between rounded-xl border border-[#E0E5EC] bg-[#F6F8FC] px-5 py-3.5 text-[#202124] hover:border-[#229ED9]/50 hover:bg-[#EDF2FC] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <TelegramIcon className="h-5 w-5 shrink-0 text-[#229ED9]" />
                    <span className="flex flex-col text-left">
                      <span className="text-sm font-medium">Telegram Alternate</span>
                      <span className="text-xs text-[#5F6368]">
                        {CONTACT_INFO.telegramSecondaryHandle}
                      </span>
                    </span>
                  </span>
                  <span className="text-xs font-medium text-[#1A73E8] whitespace-nowrap">
                    Message
                  </span>
                </a>
              </div>
            </div>

            <div className="mt-10 space-y-4 border-t border-[#E0E5EC] pt-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#5F6368]" />
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="truncate text-sm font-medium text-[#202124] hover:text-[#1A73E8] transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy support email address"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E0E5EC] px-2.5 text-xs font-medium text-[#5F6368] hover:bg-[#F6F8FC] hover:text-[#202124] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#188038]" />
                      <span className="text-[#188038]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#5F6368]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="text-[#202124]">{CONTACT_INFO.hours}</p>
                  <p className="text-xs">{CONTACT_INFO.avgResponse}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Full validated contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E0E5EC] bg-[#F6F8FC] p-6 sm:p-8">
              {submitted && lastSubmission ? (
                <div className="flex flex-col items-start py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F4EA] text-[#188038]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#202124]">
                    Quote request ready — thank you, {lastSubmission.name}.
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#5F6368]">
                    Your inquiry for{' '}
                    <span className="font-medium text-[#202124]">{lastSubmission.service}</span> (
                    {lastSubmission.quantity}) has been recorded locally for confirmation. Preferred
                    reply channel:{' '}
                    <span className="font-medium text-[#202124]">{lastSubmission.channel}</span>.
                  </p>
                  <p className="mt-2 text-xs text-[#5F6368]">
                    Send it directly to our active chat team now for the fastest response:
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppHandoffUrl(lastSubmission)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#128C7E] px-4 text-sm font-medium text-white hover:bg-[#0F766A] transition-colors whitespace-nowrap"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={CONTACT_INFO.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#229ED9] px-4 text-sm font-medium text-white hover:bg-[#1B87BA] transition-colors whitespace-nowrap"
                    >
                      <TelegramIcon className="h-4 w-4" />
                      <span>Open Telegram ({CONTACT_INFO.telegramHandle})</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex h-10 items-center rounded-lg border border-[#E0E5EC] bg-white px-4 text-sm font-medium text-[#202124] hover:bg-[#EDF2FC] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#202124]"
                      >
                        Full Name <span className="text-[#D93025]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Alex Morgan"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-[#202124] placeholder:text-[#5F6368]/65 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 ${
                          errors.name
                            ? 'border-[#D93025]'
                            : 'border-[#E0E5EC] focus:border-[#1A73E8]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#D93025]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#202124]"
                      >
                        Email Address <span className="text-[#D93025]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="alex@company.com"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-[#202124] placeholder:text-[#5F6368]/65 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 ${
                          errors.email
                            ? 'border-[#D93025]'
                            : 'border-[#E0E5EC] focus:border-[#1A73E8]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#D93025]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-medium text-[#202124]"
                      >
                        Company or Domain
                      </label>
                      <input
                        id="contact-company"
                        name="companyDomain"
                        type="text"
                        placeholder="yourcompany.com"
                        value={form.companyDomain}
                        onChange={(e) => setForm({ ...form, companyDomain: e.target.value })}
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#E0E5EC] bg-white px-3.5 text-sm text-[#202124] placeholder:text-[#5F6368]/65 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-handle"
                        className="block text-sm font-medium text-[#202124]"
                      >
                        WhatsApp / Telegram Handle
                      </label>
                      <input
                        id="contact-handle"
                        name="messagingHandle"
                        type="text"
                        placeholder="+1 555 000 0000 or @username"
                        value={form.messagingHandle}
                        onChange={(e) => setForm({ ...form, messagingHandle: e.target.value })}
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#E0E5EC] bg-white px-3.5 text-sm text-[#202124] placeholder:text-[#5F6368]/65 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-[#202124]"
                      >
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#E0E5EC] bg-white px-3.5 text-sm text-[#202124] focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-quantity"
                        className="block text-sm font-medium text-[#202124]"
                      >
                        Estimated Volume
                      </label>
                      <select
                        id="contact-quantity"
                        name="quantity"
                        value={form.quantity}
                        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#E0E5EC] bg-white px-3.5 text-sm text-[#202124] focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30"
                      >
                        {QUANTITY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-[#202124]">
                      Preferred Reply Channel
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {(['WhatsApp', 'Telegram', 'Email'] as ReplyChannel[]).map((channel) => {
                        const active = form.channel === channel;
                        return (
                          <button
                            key={channel}
                            type="button"
                            onClick={() => setForm({ ...form, channel })}
                            className={`h-10 rounded-lg border text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'border-[#1A73E8] bg-[#EDF2FC] text-[#1A73E8]'
                                : 'border-[#E0E5EC] bg-white text-[#5F6368] hover:text-[#202124]'
                            }`}
                          >
                            {channel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#202124]"
                    >
                      Project Details <span className="text-[#D93025]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Share your DNS host (Cloudflare, GoDaddy, Namecheap), current mail provider, or migration goals..."
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      aria-invalid={Boolean(errors.message)}
                      className={`mt-1.5 w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#202124] placeholder:text-[#5F6368]/65 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/30 ${
                        errors.message
                          ? 'border-[#D93025]'
                          : 'border-[#E0E5EC] focus:border-[#1A73E8]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#D93025]">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#5F6368]">
                      No payment required to request a quote.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1A73E8] px-6 text-sm font-medium text-white hover:bg-[#1557B0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Quote Request</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
