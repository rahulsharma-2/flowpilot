export const SERVICE_CARDS = [
  {
    title: 'Landing Pages',
    detail: 'Focused pages for campaigns, services and enquiries.',
    symbol: '↗',
  },
  {
    title: 'Website Development',
    detail: 'Websites built around your business and its customers.',
    symbol: '◫',
  },
  {
    title: 'Shopify & Online Stores',
    detail: 'Online storefronts that help customers explore and shop.',
    symbol: '◇',
  },
  {
    title: 'Workflow Automation',
    detail: 'Connect everyday tasks and tools into useful workflows.',
    symbol: '✳',
  },
  {
    title: 'AI Chatbots',
    detail: 'Conversational experiences for questions and enquiries.',
    symbol: '◎',
  },
  {
    title: 'WhatsApp & CRM Integration',
    detail: 'Bring customer conversations and business tools together.',
    symbol: '⌘',
  },
  {
    title: 'SEO, GEO & AEO',
    detail: 'Improve your presence across search and AI-powered discovery.',
    symbol: '⌕',
  },
  {
    title: 'Logo & Brand Identity',
    detail: 'Build a visual identity that feels like your business.',
    symbol: '✺',
  },
  {
    title: 'Google Business Profile',
    detail: 'Help customers find your business in local search.',
    symbol: '⌖',
  },
  {
    title: 'Website Maintenance',
    detail: 'Ongoing care for your website after launch.',
    symbol: '↻',
  },
] as const;

export const OFFER_GROUPS = [
  {
    title: 'Website plans',
    intro:
      'For landing pages and websites at different stages of your business.',
    plans: [
      {
        name: 'Website Starter',
        description:
          'A focused online presence for a business getting started.',
        price: '$499',
        features: [
          'Single-page website or landing page',
          'Mobile-friendly layout',
          'Contact or enquiry form',
          'Basic on-page SEO setup',
        ],
      },
      {
        name: 'Business Website',
        description: 'More room to introduce your business and services.',
        price: '$1,499',
        features: [
          'Multi-page business website',
          'Mobile-friendly design',
          'Enquiry and contact sections',
          'Basic SEO and launch setup',
        ],
      },
      {
        name: 'Website Growth',
        description: 'A more tailored website for a growing business.',
        price: '$2,999',
        features: [
          'Custom website design',
          'Expanded pages and content',
          'Blog or enquiry features',
          'Business tool integrations',
        ],
      },
      {
        name: 'Custom Website',
        description: 'For a project with its own requirements and ambitions.',
        price: 'Custom',
        features: [
          'Tailored design and scope',
          'Advanced website functionality',
          'Custom integrations',
          'Project-specific launch plan',
        ],
      },
    ],
  },
  {
    title: 'Automation plans',
    intro: 'For workflows, AI automation and connected business tools.',
    plans: [
      {
        name: 'Automation Starter',
        description: 'A useful first step away from repetitive work.',
        price: '$499',
        features: [
          'One focused workflow',
          'Connect everyday business tools',
          'Form, email or spreadsheet actions',
          'Workflow setup and handover',
        ],
      },
      {
        name: 'Automation Growth',
        description: 'Connect more of the work that happens every day.',
        price: '$1,499',
        features: [
          'Multi-step workflows',
          'Lead capture and routing',
          'CRM or email integrations',
          'Testing and handover',
        ],
      },
      {
        name: 'AI Automation',
        description: 'Bring smarter assistance into your workflows.',
        price: '$2,999',
        features: [
          'AI-assisted workflow steps',
          'Business tool integrations',
          'Lead follow-up or data processing',
          'Testing and documentation',
        ],
      },
      {
        name: 'Custom Automation',
        description: 'A connected solution shaped around your operations.',
        price: 'Custom',
        features: [
          'Custom workflow design',
          'Advanced integrations',
          'AI and chatbot possibilities',
          'Project-specific handover',
        ],
      },
    ],
  },
] as const;

export const TOOLS = [
  {
    name: 'n8n',
    logo: '/tools/n8n.svg',
    detail: 'Flexible workflows and custom integrations.',
  },
  {
    name: 'Zapier',
    logo: '/tools/zapier.svg',
    detail: 'Connect everyday apps and automate repeat tasks.',
  },
  {
    name: 'Make',
    logo: '/tools/make.svg',
    detail: 'Visual workflows across your business tools.',
  },
] as const;
