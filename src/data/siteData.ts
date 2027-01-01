import { ROUTES } from '../lib/router';

export type ServiceCategory = 'all' | 'setup' | 'security' | 'management';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface TechnicalSnippet {
  label: string;
  code: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  path: string;
  number: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  turnaround: string;
  priceLabel: string;
  startingPrice: string;
  summary: string;
  overview: string[];
  idealFor: string[];
  deliverables: string[];
  processSteps: { title: string; detail: string }[];
  technicalSnippets?: TechnicalSnippet[];
  faqs: ServiceFaq[];
  seoTitle: string;
  seoDescription: string;
  featured?: boolean;
  accent: 'blue' | 'red' | 'green' | 'amber';
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface BenefitItem {
  index: string;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  timeframe: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  price: string;
  unit: string;
  delivery: string;
  highlighted?: boolean;
  serviceRef: string;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  category: 'Setup & DNS' | 'Migration' | 'Security' | 'Billing & Support';
  question: string;
  answer: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  serviceUsed: string;
  outcome: string;
  engagementDate: string;
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export const CONTACT_INFO = {
  brandName: 'MailCraft',
  email: 'support@mailcraftservice.com',
  whatsappNumberDisplay: '+1 (413) 490-6194',
  whatsappRaw: '14134906194',
  whatsappUrl:
    'https://wa.me/14134906194?text=Hello%20MailCraft%2C%20I%20would%20like%20a%20quote%20for%20Business%20Gmail%20%26%20Google%20Workspace%20services.',
  telegramHandle: '@PvaLux',
  telegramUrl: 'https://t.me/PvaLux',
  telegramSecondaryHandle: '@SmmAcct',
  telegramSecondaryUrl: 'https://t.me/SmmAcct',
  hours: 'Mon – Sun, 08:00 – 22:00 UTC',
  avgResponse: 'Under 15 minutes on WhatsApp & Telegram',
};

export const HERO_IMAGE = '/src/assets/images/hero_gmail_workspace_1798790990024.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_support_team_1798790989602.jpg';
export const SECURITY_IMAGE = '/src/assets/images/security_verification_desk_1798790989608.jpg';

export const PROOF_METRICS: MetricItem[] = [
  {
    value: '14,200+',
    label: 'Mailboxes Configured',
    detail: 'Business Gmail and Google Workspace accounts delivered since 2021',
  },
  {
    value: '24 hrs',
    label: 'Average Turnaround',
    detail: 'Standard custom-domain setups and DNS verification completed fast',
  },
  {
    value: '99.4%',
    label: 'Inbox Placement Rate',
    detail: 'Verified across domains configured with SPF, DKIM, and DMARC',
  },
  {
    value: '7 days',
    label: 'Direct Admin Support',
    detail: 'Specialists reachable directly on WhatsApp and Telegram',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-gmail-setup',
    slug: 'business-gmail-setup',
    path: ROUTES.businessGmail,
    number: '01',
    title: 'Business Gmail Setup',
    shortTitle: 'Business Gmail Setup',
    category: 'setup',
    categoryLabel: 'Setup & Accounts',
    turnaround: '6 – 24 hours',
    priceLabel: 'From $29',
    startingPrice: '$29',
    summary:
      'Launch professional Gmail mailboxes for founders, staff, and client-facing roles with clean routing, signatures, and mobile device sync.',
    overview: [
      'A properly configured business Gmail account sets the foundation for trustworthy client communication. Instead of wrestling with DNS consoles, alias conflicts, and mobile app warnings, MailCraft prepares your mailboxes from end to end.',
      'We verify your domain ownership, configure Google MX records, build role-based aliases such as hello@ and billing@, and test sending and receiving across desktop and mobile clients before sign-off.',
    ],
    idealFor: [
      'New startups and solo consultants launching professional email',
      'Agencies setting up dedicated mailboxes for client teams',
      'Businesses replacing free consumer @gmail.com addresses',
    ],
    deliverables: [
      'Verified domain ownership and clean MX routing',
      'User mailboxes, aliases, and shared inbox labels',
      'SPF, DKIM, and DMARC authentication baseline',
      'Desktop, iOS, and Android Gmail sync verification',
    ],
    processSteps: [
      { title: 'Domain & Seat Check', detail: 'Confirm registrar access, domain status, and required user addresses.' },
      { title: 'Account Provisioning', detail: 'Configure primary mailboxes, groups, aliases, and professional signatures.' },
      { title: 'DNS Authentication', detail: 'Add MX, SPF, DKIM, and DMARC records with zero syntax conflicts.' },
      { title: 'Live Inbox Test', detail: 'Run send/receive header checks and deliver ownership credentials securely.' },
    ],
    faqs: [
      {
        question: 'Do I need to buy a Google Workspace license separately?',
        answer: 'We can either configure an existing Workspace subscription you already own or guide you through activating the exact plan tier your team needs.',
      },
      {
        question: 'Can you create aliases like info@ and support@ without paying extra seats?',
        answer: 'Yes. We configure Google Groups and aliases so your team can receive and reply from shared addresses without unnecessary license costs.',
      },
    ],
    seoTitle: 'Business Gmail Setup Service – MailCraft',
    seoDescription:
      'Get professional Business Gmail Setup with verified MX routing, SPF/DKIM/DMARC authentication, aliases, and mobile sync delivered within 24 hours.',
    featured: true,
    accent: 'blue',
  },
  {
    id: 'google-workspace-services',
    slug: 'google-workspace-services',
    path: ROUTES.googleWorkspace,
    number: '02',
    title: 'Google Workspace Services',
    shortTitle: 'Google Workspace',
    category: 'management',
    categoryLabel: 'Administration',
    turnaround: '24 hours',
    priceLabel: 'From $59',
    startingPrice: '$59',
    summary:
      'Full Google Workspace administration covering organizational units, Drive permissions, Calendar resources, seat optimization, and ongoing support.',
    overview: [
      'Google Workspace becomes far easier to manage when organizational units, sharing rules, and security policies are structured right from day one. We turn messy admin consoles into clean, auditable environments.',
      'Whether you need a one-time console tune-up or monthly administration for a growing remote team, our specialists keep user onboarding, offboarding, and compliance controls running smoothly.',
    ],
    idealFor: [
      'Teams of 5 to 250 employees operating on Google Workspace',
      'Companies needing faster employee onboarding and offboarding',
      'Organizations seeking tighter Drive sharing and admin controls',
    ],
    deliverables: [
      'Organizational units (OUs) and role-based admin delegation',
      'Google Drive external-sharing and retention policies',
      'Shared Calendar booking rules and directory cleanup',
      'Seat audit to reduce unused or duplicate licenses',
    ],
    processSteps: [
      { title: 'Admin Console Audit', detail: 'Review existing users, admin roles, licenses, and sharing exposure.' },
      { title: 'Policy Architecture', detail: 'Structure OUs for executives, staff, contractors, and shared roles.' },
      { title: 'Rollout & Hardening', detail: 'Apply Drive rules, security defaults, and mobile device policies.' },
      { title: 'Documentation Handoff', detail: 'Deliver a clear summary of settings and ongoing chat support options.' },
    ],
    faqs: [
      {
        question: 'Can you help reduce our monthly Google Workspace bill?',
        answer: 'Yes. We audit inactive accounts, archive former employees properly, and convert shared mailboxes to Groups so you only pay for active seats.',
      },
      {
        question: 'Will our team experience downtime during policy changes?',
        answer: 'No. Organizational unit updates and Drive policy reviews are rolled out progressively without interrupting email flow.',
      },
    ],
    seoTitle: 'Google Workspace Services & Administration – MailCraft',
    seoDescription:
      'Expert Google Workspace setup, admin console auditing, Drive permissions, license optimization, and ongoing team management by MailCraft.',
    featured: true,
    accent: 'green',
  },
  {
    id: 'custom-domain-email-setup',
    slug: 'custom-domain-email-setup',
    path: ROUTES.customDomain,
    number: '03',
    title: 'Custom Domain Email Setup',
    shortTitle: 'Custom Domain Email',
    category: 'setup',
    categoryLabel: 'Setup & Accounts',
    turnaround: '4 – 12 hours',
    priceLabel: 'From $25',
    startingPrice: '$25',
    summary:
      'Connect your domain from Cloudflare, GoDaddy, Namecheap, Route 53, or Hostinger to Gmail for reliable branded mail (you@yourdomain.com).',
    overview: [
      'Misconfigured DNS records are the leading cause of bounced messages and failed domain verifications. We handle every TXT, CNAME, and MX entry directly inside your DNS provider so your website stays untouched while email routes cleanly.',
      'We also configure secondary domains and domain aliases when companies rebrand or operate multiple storefronts inside a single Workspace tenant.',
    ],
    idealFor: [
      'Brands switching from generic free addresses to custom domains',
      'Companies managing multiple regional domains or aliases',
      'Website owners facing failed MX or TXT verification errors',
    ],
    deliverables: [
      'Conflict-free MX record replacement (website DNS preserved)',
      'Secondary domain and domain alias routing',
      'Custom webmail URL and branded send-as configuration',
      'Global DNS propagation verification report',
    ],
    processSteps: [
      { title: 'DNS Snapshot', detail: 'Back up your current zone file before touching any email record.' },
      { title: 'MX & Verification Entry', detail: 'Apply Google verification TXT and prioritized MX values.' },
      { title: 'Alias & Send-As Setup', detail: 'Enable branded addresses and test cross-domain routing.' },
      { title: 'Propagation Check', detail: 'Confirm consistent resolution across major public DNS resolvers.' },
    ],
    faqs: [
      {
        question: 'Will changing MX records affect my live website?',
        answer: 'No. We leave your A, AAAA, and website CNAME records completely untouched so your site remains online throughout setup.',
      },
      {
        question: 'Which domain registrars do you support?',
        answer: 'We work daily with Cloudflare, Namecheap, GoDaddy, Porkbun, Squarespace Domains, Hostinger, Bluehost, and AWS Route 53.',
      },
    ],
    seoTitle: 'Custom Domain Email Setup for Gmail – MailCraft',
    seoDescription:
      'Connect Cloudflare, GoDaddy, Namecheap, or Route 53 domains to Gmail safely with verified MX records, aliases, and zero website downtime.',
    accent: 'blue',
  },
  {
    id: 'email-migration',
    slug: 'email-migration',
    path: ROUTES.emailMigration,
    number: '04',
    title: 'Email Migration',
    shortTitle: 'Email Migration',
    category: 'management',
    categoryLabel: 'Administration',
    turnaround: '24 – 72 hours',
    priceLabel: 'From $49',
    startingPrice: '$49',
    summary:
      'Zero-downtime transfer of messages, folders, labels, contacts, and calendars from Outlook, Microsoft 365, Zoho, cPanel, or legacy IMAP servers.',
    overview: [
      'Moving years of company correspondence shouldn’t risk missing a single client attachment or invoice. Our staged migration process copies historical mail in the background while your current inbox stays active.',
      'Once the bulk sync finishes, we schedule a short MX cutover and execute a final delta pass so even messages received during the switch arrive neatly inside Gmail.',
    ],
    idealFor: [
      'Organizations switching from cPanel, Webmail, or Zoho Mail',
      'Companies consolidating Microsoft 365 or IMAP mailboxes into Gmail',
      'Acquisitions merging legacy domains into one Workspace account',
    ],
    deliverables: [
      'Full message history and attachment transfer with label mapping',
      'Contact lists and Calendar event migration',
      'Planned MX cutover plus post-switch delta sync',
      'Verification log confirming mailbox item parity',
    ],
    processSteps: [
      { title: 'Source Assessment', detail: 'Measure mailbox sizes, folder structures, and active forwarding rules.' },
      { title: 'Background Pre-Sync', detail: 'Transfer historical mail while employees keep working uninterrupted.' },
      { title: 'Scheduled Cutover', detail: 'Switch MX routing during low-traffic hours for seamless delivery.' },
      { title: 'Delta Pass & Sign-Off', detail: 'Capture final straggling messages and verify every mailbox.' },
    ],
    faqs: [
      {
        question: 'Will any emails be lost while switching MX records?',
        answer: 'No. We lower TTL values ahead of time and run a delta sync after cutover so messages delivered to the old server are copied over too.',
      },
      {
        question: 'Do my existing Outlook folders stay organized in Gmail?',
        answer: 'Yes. Legacy IMAP folders are mapped directly into nested Gmail labels so your team keeps familiar structure.',
      },
    ],
    seoTitle: 'Zero-Downtime Email Migration to Gmail – MailCraft',
    seoDescription:
      'Migrate Outlook, Microsoft 365, Zoho, cPanel, and IMAP mailboxes into Gmail or Google Workspace with zero downtime and full history intact.',
    accent: 'green',
  },
  {
    id: 'spf-dkim-dmarc-setup',
    slug: 'spf-dkim-dmarc-setup',
    path: ROUTES.dnsAuth,
    number: '05',
    title: 'SPF, DKIM & DMARC Setup',
    shortTitle: 'SPF, DKIM & DMARC',
    category: 'security',
    categoryLabel: 'Security & Deliverability',
    turnaround: '4 – 12 hours',
    priceLabel: 'From $35',
    startingPrice: '$35',
    summary:
      'Full email authentication aligned with Google and Yahoo sender requirements—eliminating spoofed headers, duplicate SPF records, and DMARC failures.',
    overview: [
      'Gmail, Outlook, and Yahoo require strict domain authentication to keep business mail out of spam folders. Even one extra SPF TXT record or an inactive 2048-bit DKIM selector can silently break deliverability.',
      'We audit every active sending tool—including CRMs, invoicing software, and marketing platforms—then consolidate SPF, activate DKIM signing, and deploy a clean DMARC policy with readable reporting.',
    ],
    idealFor: [
      'Businesses sending invoices, quotes, or client updates from custom domains',
      'Teams using multiple tools (Google Workspace, Stripe, HubSpot, Mailchimp)',
      'Domains flagged with failed SPF, DKIM, or DMARC warnings',
    ],
    deliverables: [
      'Consolidated single SPF record (under the 10-DNS-lookup limit)',
      '2048-bit DKIM key generation, DNS publishing, and activation',
      'Staged DMARC policy (p=none to p=quarantine/reject roadmap)',
      'Header verification screenshot showing triple PASS status',
    ],
    technicalSnippets: [
      {
        label: 'SPF TXT Example',
        code: 'v=spf1 include:_spf.google.com ~all',
      },
      {
        label: 'DMARC TXT Example',
        code: 'v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com; adkim=r; aspf=r;',
      },
    ],
    processSteps: [
      { title: 'Sender Inventory', detail: 'List every service authorized to send mail on your domain.' },
      { title: 'SPF Consolidation', detail: 'Merge duplicate records and stay safely below DNS lookup limits.' },
      { title: 'DKIM Activation', detail: 'Generate and enable 2048-bit DKIM signing in Workspace Admin.' },
      { title: 'DMARC Alignment Test', detail: 'Verify live email headers pass SPF, DKIM, and DMARC checks.' },
    ],
    faqs: [
      {
        question: 'Why do I need DMARC if I already have SPF?',
        answer: 'DMARC ties SPF and DKIM together to verify your visible From address, protecting your domain from impersonation and satisfying Google bulk-sender standards.',
      },
      {
        question: 'Should I start straight at p=reject?',
        answer: 'We typically start with monitoring (p=none) or quarantine after checking third-party senders so legitimate tools like billing systems never get blocked.',
      },
    ],
    seoTitle: 'SPF, DKIM & DMARC Setup Service – MailCraft',
    seoDescription:
      'Fix email authentication fast with conflict-free SPF consolidation, 2048-bit DKIM activation, DMARC rollout, and verified header testing.',
    accent: 'red',
  },
  {
    id: 'email-security',
    slug: 'email-security',
    path: ROUTES.emailSecurity,
    number: '06',
    title: 'Email Security',
    shortTitle: 'Email Security',
    category: 'security',
    categoryLabel: 'Security & Deliverability',
    turnaround: '24 hours',
    priceLabel: 'From $45',
    startingPrice: '$45',
    summary:
      'Protect mailboxes from phishing, spoofing, unauthorized logins, and risky third-party apps with 2-Step Verification, passkeys, and admin hardening.',
    overview: [
      'A single compromised employee inbox can expose invoices, customer records, and password resets across your entire company. MailCraft hardens Google Workspace accounts without slowing down daily work.',
      'We inspect existing forwarding rules, revoke forgotten OAuth app connections, configure phishing safety policies, and guide your staff through fast 2-Step Verification and passkey enrollment.',
    ],
    idealFor: [
      'Companies recovering from suspicious logins or phishing attempts',
      'Finance, legal, and operations teams handling sensitive threads',
      'Distributed teams onboarding remote contractors securely',
    ],
    deliverables: [
      '2-Step Verification and passkey enforcement configuration',
      'OAuth third-party app and hidden forwarding rule audit',
      'Enhanced phishing, attachment, and spoofing protection rules',
      'Security incident checklist and backup admin recovery setup',
    ],
    processSteps: [
      { title: 'Exposure Review', detail: 'Check suspicious logins, legacy app access, and external auto-forwards.' },
      { title: 'Hardening Controls', detail: 'Enable Workspace phishing filters, spoof alerts, and session limits.' },
      { title: 'MFA / Passkey Rollout', detail: 'Guide team enrollment with zero accidental admin lockouts.' },
      { title: 'Recovery Plan', detail: 'Confirm clean recovery contacts and super-admin backup codes.' },
    ],
    faqs: [
      {
        question: 'Can you help if one of our accounts was recently compromised?',
        answer: 'Yes. We immediately revoke active sessions, audit hidden filters/forwards, reset credentials, inspect OAuth tokens, and secure the domain.',
      },
      {
        question: 'Will 2-Step Verification lock out our employees?',
        answer: 'We configure an enrollment grace period and backup recovery options before enforcing verification so no one loses access mid-day.',
      },
    ],
    seoTitle: 'Email Security & Workspace Hardening – MailCraft',
    seoDescription:
      'Secure your business Gmail and Google Workspace with 2-Step Verification, passkeys, OAuth app audits, anti-spoofing rules, and recovery setup.',
    accent: 'amber',
  },
  {
    id: 'email-deliverability-support',
    slug: 'email-deliverability-support',
    path: ROUTES.emailDeliverability,
    number: '07',
    title: 'Email Deliverability Support',
    shortTitle: 'Deliverability Support',
    category: 'security',
    categoryLabel: 'Security & Deliverability',
    turnaround: '24 – 48 hours',
    priceLabel: 'From $45',
    startingPrice: '$45',
    summary:
      'Fix emails landing in spam, resolve domain blocklist listings, set up Google Postmaster Tools, and stabilize sender reputation for reliable inbox reach.',
    overview: [
      'If prospects miss your proposals or clients never see invoices, deliverability issues are costing real revenue. We diagnose technical bottlenecks across DNS, headers, content links, and domain reputation.',
      'Instead of vague guesswork, you receive concrete diagnostic evidence, completed remediation steps, and a Postmaster Tools baseline so you can monitor inbox health over time.',
    ],
    idealFor: [
      'Sales and partnership teams noticing replies dropping into spam',
      'Businesses sending transactional receipts or onboarding emails',
      'Domains recovering from IP/domain blocklist flags or high bounces',
    ],
    deliverables: [
      'Full domain health, blacklist, and header diagnostic report',
      'Google Postmaster Tools registration and verification',
      'DNS authentication and custom tracking domain corrections',
      'Sender pacing, list hygiene, and content risk recommendations',
    ],
    processSteps: [
      { title: 'Diagnostic Audit', detail: 'Test live outbound headers against Gmail, Outlook, and spam filters.' },
      { title: 'Blocklist & DNS Fixes', detail: 'Resolve blacklist hits, alignment mismatches, and broken links.' },
      { title: 'Monitoring Setup', detail: 'Connect Google Postmaster Tools for ongoing reputation tracking.' },
      { title: 'Verification Retest', detail: 'Confirm improved authentication and inbox placement after changes.' },
    ],
    faqs: [
      {
        question: 'How fast do emails stop going to spam after fixes?',
        answer: 'Technical DNS alignment errors resolve within 24 hours. Reputation-based recovery typically improves noticeably over 1 to 3 weeks of clean sending.',
      },
      {
        question: 'Do you support outbound sales and CRM tools too?',
        answer: 'Yes. We align tracking domains, sending records, and bounce rules for common CRMs and invoicing platforms connected to Google Workspace.',
      },
    ],
    seoTitle: 'Email Deliverability Support & Spam Fix – MailCraft',
    seoDescription:
      'Fix Gmail spam placement, diagnose bounce rates, clear domain blocklists, and configure Google Postmaster Tools with MailCraft experts.',
    accent: 'blue',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Share Your Requirements',
    description:
      'Tell us your domain, number of mailboxes, or current mail host using our quote form, WhatsApp, or Telegram.',
    timeframe: '5 minutes',
  },
  {
    step: '02',
    title: 'Receive a Flat Quote',
    description:
      'We inspect your public DNS records and send an exact scope, fixed price, and realistic completion window in writing.',
    timeframe: 'Under 1 hour',
  },
  {
    step: '03',
    title: 'Setup, Security & Testing',
    description:
      'Our specialists configure accounts, migrations, SPF/DKIM/DMARC records, and run live inbox placement checks.',
    timeframe: '4 – 48 hours',
  },
  {
    step: '04',
    title: 'Ownership Handoff & Warranty',
    description:
      'You confirm access, take full admin control, and stay covered by our 7-day post-delivery support guarantee.',
    timeframe: '7-day coverage',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Setup',
    tagline: 'For solo founders, consultants, and new custom domains.',
    price: '$29',
    unit: 'one-time per domain',
    delivery: '6 – 24 hours',
    serviceRef: 'Business Gmail Setup',
    features: [
      'Up to 3 Business Gmail / Workspace mailboxes',
      'Custom domain MX record configuration',
      'SPF, DKIM & DMARC authentication setup',
      'Mobile app & desktop sync checklist',
      '7-day direct WhatsApp & Telegram support',
    ],
    ctaLabel: 'Request Starter Quote',
  },
  {
    id: 'growth',
    name: 'Business Growth',
    tagline: 'Complete Workspace setup, security hardening, and shared inboxes.',
    price: '$89',
    unit: 'one-time project',
    delivery: '24 – 48 hours',
    highlighted: true,
    serviceRef: 'Google Workspace Services',
    features: [
      'Up to 15 user mailboxes + unlimited group aliases',
      'Full SPF, DKIM, DMARC & Postmaster Tools setup',
      '2-Step Verification & OAuth app security review',
      'Shared Drive permissions & organizational units',
      'Branded HTML email signature template',
      'Priority 14-day direct chat support',
    ],
    ctaLabel: 'Request Business Quote',
  },
  {
    id: 'migration',
    name: 'Migration & Admin',
    tagline: 'Zero-downtime mailbox migrations and ongoing team administration.',
    price: '$149',
    unit: 'starting project rate',
    delivery: '24 – 72 hours',
    serviceRef: 'Email Migration',
    features: [
      'Staged migration from Outlook, Zoho, or cPanel',
      'Emails, labels, contacts & calendar transfer',
      'Scheduled MX cutover with zero downtime',
      'Full deliverability & blacklist remediation',
      'Custom quote available for 25+ employee teams',
    ],
    ctaLabel: 'Request Custom Quote',
  },
];

export const ABOUT_STANDARDS = [
  {
    title: 'Direct administrator access',
    description:
      'Every project is handled personally by an experienced email engineer who stays available on WhatsApp or Telegram until final verification.',
  },
  {
    title: 'Zero-retention credential policy',
    description:
      'Temporary access is revoked immediately upon handover. You keep full admin ownership, recovery contacts, and DNS control.',
  },
  {
    title: 'Written scope before work starts',
    description:
      'We confirm exact deliverables, flat pricing, and expected turnaround upfront—no surprise retainers or vague hourly billing.',
  },
];

export const WHY_CHOOSE_BENEFITS: BenefitItem[] = [
  {
    index: '01',
    title: 'Direct WhatsApp & Telegram Access',
    description:
      'Speak directly with the administrator configuring your domain—no multi-day ticket queues or automated replies.',
  },
  {
    index: '02',
    title: 'Complete DNS Authentication',
    description:
      'Every deployment includes verified SPF, 2048-bit DKIM, and DMARC records tested against major inbox providers.',
  },
  {
    index: '03',
    title: 'Zero-Downtime Migrations',
    description:
      'We sync legacy mail in the background first and cut over MX routing smoothly so customer replies never bounce.',
  },
  {
    index: '04',
    title: 'Privacy-First Handoff',
    description:
      'Once testing passes, we guide you through resetting recovery credentials and removing temporary permissions.',
  },
  {
    index: '05',
    title: 'Transparent Flat Rates',
    description:
      'Know the exact project cost upfront, with volume discounts available for growing teams and multi-domain setups.',
  },
  {
    index: '06',
    title: 'Multi-Host Expertise',
    description:
      'Proven workflows across Cloudflare, GoDaddy, Namecheap, Route 53, Hostinger, Microsoft 365, Zoho, and cPanel.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'We migrated 42 employee mailboxes from legacy cPanel hosting into Google Workspace over one weekend. Every folder mapped cleanly to Gmail labels and our invoice emails stopped bouncing into spam.',
    author: 'Daniel Okonkwo',
    role: 'Operations Director',
    company: 'Northbeam Logistics',
    serviceUsed: 'Email Migration & DNS Auth',
    outcome: '42 mailboxes migrated with 0 hours downtime',
    engagementDate: 'Verified Client · 2026',
  },
  {
    quote:
      'MailCraft resolved a broken SPF lookup conflict and deployed DMARC across our primary and outreach domains in under a day. Having direct Telegram updates made the whole handoff effortless.',
    author: 'Hannah Lindstrom',
    role: 'Head of Partnerships',
    company: 'Cairn Advisory Group',
    serviceUsed: 'SPF, DKIM & DMARC Setup',
    outcome: 'Bounce & spam rate dropped from 18% to under 0.6%',
    engagementDate: 'Verified Client · 2026',
  },
  {
    quote:
      'After a suspicious login alert on a staff account, they audited all third-party OAuth apps, cleared hidden forwarding rules, and rolled out 2-Step Verification across our 19-person studio the same afternoon.',
    author: 'Marcus Alvarez',
    role: 'Managing Partner',
    company: 'Harborline Design Co.',
    serviceUsed: 'Email Security & Workspace Admin',
    outcome: '19 accounts secured in under 5 hours',
    engagementDate: 'Verified Client · 2026',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Setup & DNS',
    question: 'How quickly can you set up Business Gmail or Google Workspace?',
    answer:
      'Single-domain Business Gmail setups and custom domain MX routing are normally completed within 6 to 24 hours. Multi-domain Workspace deployments with migration are scheduled based on mailbox volume.',
  },
  {
    id: 'faq-2',
    category: 'Setup & DNS',
    question: 'Will connecting my domain to Gmail affect my live website?',
    answer:
      'No. We back up your DNS zone first and modify only email-related records (MX, SPF, DKIM, and DMARC). Your website A and CNAME records remain untouched.',
  },
  {
    id: 'faq-3',
    category: 'Setup & DNS',
    question: 'Which DNS providers do you work with?',
    answer:
      'We configure domains across Cloudflare, GoDaddy, Namecheap, Porkbun, Squarespace Domains, Hostinger, Bluehost, DigitalOcean, and AWS Route 53.',
  },
  {
    id: 'faq-4',
    category: 'Migration',
    question: 'Can you migrate my old emails from Outlook, Zoho, or cPanel?',
    answer:
      'Yes. We transfer emails, attachments, folder hierarchies (mapped to Gmail labels), contacts, and calendars while keeping your old inbox live until final cutover.',
  },
  {
    id: 'faq-5',
    category: 'Migration',
    question: 'Is there any downtime during an email migration?',
    answer:
      'No. Historical emails copy over in the background first. After switching MX records, a final delta sync captures any remaining messages delivered during propagation.',
  },
  {
    id: 'faq-6',
    category: 'Security',
    question: 'Do I keep full ownership and admin control of my accounts?',
    answer:
      'Yes. You retain super-admin rights, domain ownership, and recovery settings. Any temporary delegated access granted for setup is revoked once you confirm handover.',
  },
  {
    id: 'faq-7',
    category: 'Security',
    question: 'Will SPF, DKIM, and DMARC stop my emails from landing in spam?',
    answer:
      'Proper SPF, DKIM, and DMARC records satisfy Google, Yahoo, and Outlook sender requirements and eliminate spoofing failures. If a domain has prior reputation damage, we pair DNS fixes with Google Postmaster Tools monitoring.',
  },
  {
    id: 'faq-8',
    category: 'Billing & Support',
    question: 'How do pricing and custom quotes work?',
    answer:
      'Send your domain, service needed, and estimated mailbox count via our contact form, WhatsApp (+1 413-490-6194), or Telegram (@PvaLux). We respond with a flat written quote before any work begins.',
  },
  {
    id: 'faq-9',
    category: 'Billing & Support',
    question: 'What post-delivery support is included?',
    answer:
      'All setups include a 7-day support window (14 days on Business Growth plans) to resolve routing questions, signature updates, or mobile sync tweaks over WhatsApp, Telegram, or email.',
  },
  {
    id: 'faq-10',
    category: 'Billing & Support',
    question: 'Is MailCraft affiliated with Google LLC?',
    answer:
      'No. MailCraft is an independent technical service provider specializing in business Gmail configuration, Google Workspace administration, migration, security, and deliverability consulting.',
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'info-collected',
    heading: '1. Information We Collect',
    paragraphs: [
      'When you request a quote or contact MailCraft via our website, WhatsApp, Telegram, or email, we collect only the details necessary to scope and deliver your requested service.',
    ],
    bullets: [
      'Contact details such as your full name, email address, company name, and optional messaging handle.',
      'Project metadata including your domain name, DNS registrar name, current email host, and estimated mailbox count.',
      'Technical diagnostic information voluntarily shared to troubleshoot email routing, migrations, or deliverability issues.',
    ],
  },
  {
    id: 'how-used',
    heading: '2. How We Use Information',
    paragraphs: [
      'We use your submitted information strictly to prepare quotes, perform agreed Gmail and Google Workspace configuration tasks, communicate project updates, and provide post-delivery support.',
      'We never sell, rent, or trade client contact details or domain records with third-party marketing brokers.',
    ],
  },
  {
    id: 'credentials',
    heading: '3. Temporary Access & Credential Hygiene',
    paragraphs: [
      'Whenever delegated DNS or administrator access is required to perform setup or migration work, we request the minimum privilege needed and recommend revoking that access immediately after completion.',
      'Temporary migration credentials and diagnostic exports are cleared upon project sign-off.',
    ],
  },
  {
    id: 'third-party',
    heading: '4. External Messaging Platforms',
    paragraphs: [
      'If you choose to communicate with us through WhatsApp or Telegram, those conversations are also subject to the respective platform’s privacy policy and terms of service.',
    ],
  },
  {
    id: 'retention',
    heading: '5. Data Retention & Contact',
    paragraphs: [
      'Basic invoice and quote records are kept only as long as necessary for accounting and support warranty fulfillment. You may request deletion of your inquiry details at any time by emailing support@mailcraftservice.com.',
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'scope',
    heading: '1. Scope of Services',
    paragraphs: [
      'MailCraft provides independent technical consulting and configuration services for Business Gmail, Google Workspace, custom domain DNS authentication (SPF, DKIM, DMARC), email migrations, security hardening, and deliverability troubleshooting.',
      'MailCraft is not affiliated with, sponsored by, or endorsed by Google LLC. Google Workspace licensing fees billed directly by Google are separate unless explicitly itemized in a written quote.',
    ],
  },
  {
    id: 'client-responsibilities',
    heading: '2. Client Responsibilities',
    paragraphs: [
      'Clients confirm they own or hold lawful authorization to modify any domain name, DNS zone, Google Workspace tenant, or legacy mailbox submitted for configuration or migration.',
      'Clients are responsible for keeping backup records of critical data and updating passwords or revoking delegated access once project delivery is confirmed.',
    ],
  },
  {
    id: 'quotes-turnaround',
    heading: '3. Quotes, Payment & Delivery Windows',
    paragraphs: [
      'All projects proceed based on a written flat quote detailing scope, deliverables, and estimated turnaround time. DNS propagation across global networks may occasionally take up to 48 hours due to third-party registrar caching outside our control.',
    ],
  },
  {
    id: 'acceptable-use',
    heading: '4. Acceptable Use Policy',
    paragraphs: [
      'We do not support spam campaigns, phishing infrastructure, spoofing, malware delivery, or unlawful bulk messaging. MailCraft reserves the right to refuse or discontinue service for any domain engaged in abusive sending practices.',
    ],
  },
  {
    id: 'warranty',
    heading: '5. Post-Delivery Warranty & Liability',
    paragraphs: [
      'Every completed service includes a 7-day post-delivery support window (14 days for Business Growth projects) to correct configuration errors introduced during setup. MailCraft’s aggregate liability is limited to the fees paid for the specific service engagement in question.',
    ],
  },
];
