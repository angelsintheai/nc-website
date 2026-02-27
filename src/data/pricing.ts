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
    description: 'NC Core + SC-Go CE on your hardware. Apache 2.0.',
    features: [
      'NC Core Infrastructure (daemon, vault, session intelligence)',
      'Provider Gateway (Ollama local, unlimited, zero telemetry)',
      'Commander Framework (base interface)',
      'SC-Go CE (Gmail triage, 4Q classification)',
      'Single persona agent',
      'Agent Interface (Telegram + CLI)',
      'Obsidian vault integration',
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
    description: 'Full commander suite, cloud sync, priority support.',
    features: [
      'Everything in Community, plus:',
      'NC Entities (multi-vault, cross-project intelligence)',
      'Cloud-accelerated vault analysis',
      'Cross-device vault sync',
      'Vector search (Milvus)',
      'Enhanced Provider Gateway (cloud routing, BYOK)',
      'Multi-persona agents',
      'PII vault encryption gate',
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
    description: 'Shared vault, team dashboards, SSO. 5+ seats.',
    features: [
      'Everything in Pro, plus:',
      'Team shared context (Layer 3 architecture)',
      'Centralised vault management',
      'Team agent collaboration',
      'Admin dashboard',
      'SSO integration',
    ],
    cta: 'Contact Us',
    ctaLink: 'mailto:hello@neuralcommander.ai',
    highlight: false,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'On-prem deployment, SLA, dedicated support.',
    features: [
      'Everything in Team, plus:',
      'On-premise deployment support',
      'Custom integrations',
      'SLA guarantees',
      'Dedicated support',
      'Custom persona development',
    ],
    cta: 'Contact Sales',
    ctaLink: 'mailto:enterprise@neuralcommander.ai',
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

export const scPro = {
  name: 'SC Pro',
  description: 'Add-on to NC Pro',
  status: 'Coming Soon',
  features: [
    'Six-commander event bus integration',
    'Cross-commander synthesis',
    'Morning briefing compositor + action queue',
    'Full GUI desktop application',
    'Calendar + Jira integration',
    'Advanced analytics dashboards',
  ],
};

export const faqs = [
  {
    q: 'What does BYOK mean for my costs?',
    a: 'Bring Your Own Keys means you pay your AI provider (OpenAI, Anthropic, Groq) directly. We never markup API costs. Our margins come from the intelligence layer we build, not access we gate.',
  },
  {
    q: 'Is the Community tier really free forever?',
    a: 'Yes. The Apache 2.0 core is free forever. You can run NC Core, SC-Go CE, the Provider Gateway with Ollama, and control it from Telegram or CLI — all at zero cost.',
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
];
