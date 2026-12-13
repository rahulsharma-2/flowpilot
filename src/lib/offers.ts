export const SERVICE_CARDS = [
  {
    title: 'Landing Pages',
    detail: 'Focused pages for campaigns, services and enquiries.',
  },
  {
    title: 'Website Development',
    detail: 'Websites built around your business and its customers.',
  },
  {
    title: 'Shopify & Online Stores',
    detail: 'Online storefronts that help customers explore and shop.',
  },
  {
    title: 'Workflow Automation',
    detail: 'Connect everyday tasks and tools into useful workflows.',
  },
  {
    title: 'AI Chatbots',
    detail: 'Conversational experiences for questions and enquiries.',
  },
  {
    title: 'WhatsApp & CRM Integration',
    detail: 'Bring customer conversations and business tools together.',
  },
  {
    title: 'SEO, GEO & AEO',
    detail: 'Improve your presence across search and AI-powered discovery.',
  },
  {
    title: 'Logo & Brand Identity',
    detail: 'Build a visual identity that feels like your business.',
  },
  {
    title: 'Google Business Profile',
    detail: 'Help customers find your business in local search.',
  },
  {
    title: 'Website Maintenance',
    detail: 'Ongoing care for your website after launch.',
  },
  {
    title: 'Analytics & Dashboards',
    detail: 'Bring your business data together in clear, useful reports.',
  },
  {
    title: 'Email Marketing Automation',
    detail: 'Set up personalised email journeys for leads and customers.',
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
        description: 'For businesses that need a professional website.',
        price: '$399',
        timeline: '3–7 days',
        features: [
          'Single-page or basic multi-page website',
          'Mobile-responsive layout',
          'Contact form and essential sections',
          'Basic on-page SEO setup',
          'Deployment on your hosting and domain',
          '14 days of post-launch support',
          'Unlimited revisions within scope',
        ],
      },
      {
        name: 'MVP Launch',
        description: 'For founders who want to validate an idea quickly.',
        price: '$999',
        timeline: '3 weeks',
        features: [
          'Mobile app or web app',
          'Core features for your MVP',
          'App Store submission or website deployment',
          '30 days of post-launch support',
          'Complete source code ownership',
          'Unlimited revisions within scope',
          'Weekly progress updates',
        ],
      },
      {
        name: 'Full Product',
        description: 'For founders ready to launch a complete product.',
        price: '$1,499',
        timeline: '5 weeks',
        features: [
          'Mobile app and web app',
          'Full agreed feature set',
          'Custom UI/UX design',
          'App Store submission and website deployment',
          '60 days of post-launch support',
          'Complete source code ownership',
          'Unlimited revisions within scope',
          'Weekly progress updates',
        ],
      },
      {
        name: 'Custom Website',
        description: 'For ambitious projects with unique requirements.',
        price: 'Custom',
        timeline: 'Agreed in your proposal',
        features: [
          'Tailored website or web application',
          'Custom UI/UX and agreed features',
          'AI, CRM and business tool integrations',
          'Optional e-commerce and payment integration',
          'Deployment and handover plan',
          'Support and revisions agreed in scope',
          'Regular progress updates',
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
        price: '$399',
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
        price: '$599',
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
        price: '$999',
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
