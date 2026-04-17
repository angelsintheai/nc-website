export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  ctaLink: string;
  highlight: boolean;
  badge?: { text: string; variant: 'accent' | 'warm' | 'gold' | 'dim' };
}

export const tiers: PricingTier[] = [
  {
    name: 'Community',
    price: 'Free',
    period: 'forever',
    description: 'All 7 commanders on your hardware. Free forever.',
    features: [
      'NC Core Infrastructure (daemon, vault, provenance chain)',
      'Provider Gateway (PicoLM + Ollama + Anthropic + Groq, 4 providers)',
      'All 7 commanders with base features',
      'Email Intelligence (IMAP sync, 4Q classification, PII vault — 2 accounts)',
      'Document Attestation (sign + verify + chain-verify)',
      'Agent Interface (Telegram + CLI + TUI)',
      '5 projects / 2 vaults',
      'Zero telemetry guaranteed',
    ],
    cta: 'Get Started Free',
    ctaLink: '/waitlist',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/mo',
    description: 'All 7 commanders, full intelligence suite, priority support.',
    features: [
      'Everything in Community, plus:',
      'Full commander intelligence (all advanced features unlocked)',
      '15 projects / 15 email accounts / 15 vaults / 5 entities',
      'All 5 providers (adds Groq + OpenRouter + intelligent auto-routing)',
      'AI Reply (LLM-drafted email responses)',
      'Proof PDF generation + attestation revocation + export',
      'Full peer coordination + briefing enrichment',
      'Multi-entity configuration (multiple businesses)',
      'Commander Room with operator-grounded orchestration',
      'Priority support',
    ],
    cta: 'Join Pro Waitlist',
    ctaLink: '/waitlist',
    highlight: true,
    badge: { text: '$12 Founders\' Rate', variant: 'gold' as const },
  },
  {
    name: 'Team',
    price: '$19',
    period: '/user/mo',
    description: 'Multi-operator deployment with shared vault access. Coming Q3 2026. 5+ seats.',
    features: [
      'Everything in Pro, plus:',
      'Multi-operator deployment with shared vaults',
      'Team Commander Room (shared discussions across operators)',
      'Centralised admin dashboard',
      'SSO integration',
      '5+ seats',
    ],
    cta: 'Register Interest',
    badge: { text: 'Coming Q3 2026', variant: 'warm' as const },
    ctaLink: 'mailto:hello@neuralcommander.ai',
    highlight: false,
  },
];

export const annualDiscount = 15;

export const foundersRate = {
  monthly: '$12',
  annual: '$10.20',
  label: 'Founders\' Rate',
  description: 'Locked forever for the first 100 paying users',
};

export const proAnnual = {
  monthly: '$16.15',
  label: '15% annual discount',
};

export const teamAnnual = {
  monthly: '$16.15',
  label: '/user/mo (annual)',
};

export const comingToPro = {
  name: 'Coming to Pro',
  description: 'Included at your locked rate',
  features: [
    { feature: 'Morning briefing compositor', timing: 'Q2 2026' },
    { feature: 'Automatic cross-commander event bus', timing: 'Q2 2026' },
    { feature: 'Cron-scheduled autonomous tasks', timing: 'Q2 2026' },
    { feature: 'Desktop GUI — The Bridge', timing: 'Q3 2026' },
    { feature: 'Calendar + Jira deep integration', timing: 'Q3 2026' },
    { feature: 'Advanced analytics dashboards', timing: 'Q3 2026' },
  ],
};

export const faqs = [
  {
    q: 'What does BYOK mean for my costs?',
    a: 'Bring Your Own Keys means you pay your AI provider (OpenAI, Anthropic, Groq) directly. We never markup API costs. Our margins come from the intelligence layer we build, not access we gate.',
  },
  {
    q: 'Is the Community tier really free forever?',
    a: 'Yes. The Community Edition is free forever. You get all seven commanders with base features, Email Intelligence, the Provider Gateway with PicoLM + Ollama + Anthropic, and control it from Telegram, CLI, or TUI — all at zero cost.',
  },
  {
    q: 'What\'s the Founders\' Rate?',
    a: 'The first 100 paying users lock in Pro at $12/mo (or $10.20/mo annual) forever. The price never increases for Founders, even as we add features.',
  },
  {
    q: 'Is my code sent to the cloud?',
    a: 'Never. Neural Commander runs on your hardware. Your code, vault, and session data never leave your machine unless you explicitly route a query to a cloud model.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. No long-term contracts. Cancel monthly subscriptions at any time. Annual subscriptions are prorated.',
  },
  {
    q: 'What about the 15% annual discount?',
    a: 'All paid plans offer 15% off when paid annually. This stacks with the Founders\' Rate — so Founders on annual pay just $10.20/mo.',
  },
  {
    q: 'When does the Team tier ship?',
    a: 'Team deployment is coming Q3 2026. Register interest now and we\'ll notify you when it\'s available. All individual Pro features are available at launch.',
  },
  {
    q: 'What\'s the difference between Community and Pro?',
    a: 'Community gives you all seven commanders with base features, 5 projects, 2 email accounts, 2 vaults, and 4 AI providers. Pro unlocks full commander intelligence (advanced analysis, proactive recommendations, deep integrations), raises limits to 15/15/15/5, adds Groq and OpenRouter to the Provider Gateway, and includes AI Reply for email.',
  },
];
