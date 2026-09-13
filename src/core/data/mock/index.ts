import type {
  ApproachStep,
  Capability,
  CompanyInfo,
  Product,
  ValueProposition,
} from '@core/types'

export const companyInfo: CompanyInfo = {
  legalName: 'MP Kriyox Pvt Ltd',
  shortName: 'MP Kriyox',
  tagline: 'Technology Innovation for What Comes Next.',
  mission:
    'To build and run the software that powers real operations — for client businesses and for our own products — with the right tools, clear ownership, and lasting infrastructure.',
  vision:
    'A technology company known for practical systems craft: AI and ML where they earn their place, durable software teams own end to end, and operations that get sharper as they scale.',
  about:
    'MP Kriyox Pvt Ltd builds custom business systems, full-stack products, SaaS platforms, and operational support around the software we ship. From the first line of code to every customer interaction, one team works end to end — for client businesses, and for our own in-house products.',
  focusAreas: [
    'Custom business systems',
    'Full-stack engineering (web, mobile, cloud)',
    'AI, data science, ML & forecasting',
    'SaaS products',
    'Digital marketing with budget accountability',
    'Cloud support',
    'BPO & back office on the software we build',
  ],
  email: 'hello@mpkriyox.com',
  locationLabel: 'India',
}

export const products: Product[] = [
  {
    id: 'prod-nexus-ops',
    slug: 'nexus-ops',
    name: 'Nexus Ops',
    tagline: 'Internal operations, unified.',
    description:
      'An in-house operations platform for coordinating workflows, ownership, and operational visibility across teams.',
    longDescription:
      'Nexus Ops is being designed as a foundational internal system for organizations that need clearer operational structure. It focuses on workflow coordination, ownership tracking, and a shared source of operational truth — without forcing teams into rigid, one-size-fits-all process tools.',
    status: 'in-development',
    category: 'In-House',
    highlights: [
      {
        title: 'Operational clarity',
        description:
          'Bring workflows, ownership, and status into one coherent system.',
      },
      {
        title: 'Built around how you work',
        description:
          'Support real operating models instead of forcing generic process templates.',
      },
      {
        title: 'Yours to own',
        description:
          'Software your team actually runs on — shaped for longevity, not demos.',
      },
    ],
    capabilities: [
      'Workflow coordination',
      'Ownership and accountability mapping',
      'Operational dashboards',
      'Audit-friendly activity trails',
    ],
    techFocus: ['Web platforms', 'APIs', 'Role-based access', 'Data models'],
  },
  {
    id: 'prod-signaldesk',
    slug: 'signaldesk',
    name: 'SignalDesk',
    tagline: 'Signals over noise.',
    description:
      'A SaaS workspace for consolidating product, delivery, and operational signals into actionable views.',
    longDescription:
      'SignalDesk is planned as a multi-tenant, API-first SaaS product that helps teams cut through fragmented status updates. Billing, onboarding, and analytics are designed from day one — not bolted on later — so the product is engineered for growth from the start.',
    status: 'coming-soon',
    category: 'SaaS Products',
    highlights: [
      {
        title: 'Multi-tenant from day one',
        description:
          'Tenancy, permissions, and product surfaces designed for growth — not retrofit later.',
      },
      {
        title: 'API-first contracts',
        description:
          'Clean interfaces so web and future mobile clients can share the same core.',
      },
      {
        title: 'Actionable views',
        description:
          'Prioritize what needs attention instead of listing everything equally.',
      },
    ],
    capabilities: [
      'Signal ingestion models',
      'Priority and attention views',
      'Team workspaces',
      'Billing-ready product shape',
    ],
    techFocus: ['SaaS architecture', 'Event models', 'Web clients', 'APIs'],
  },
]

export const capabilities: Capability[] = [
  {
    id: 'cap-custom-systems',
    slug: 'custom-business-systems',
    name: 'Custom Business Systems',
    summary:
      'Internal systems that run your actual operations — software built as lasting infrastructure.',
    description:
      'We build internal systems that run your real operations. From the first line of code to every customer interaction, one team works end to end — for client businesses and for our own. The software your team actually runs on, built around how work happens, yours to own.',
    outcomes: [
      'Systems shaped around real operating processes',
      'One team from code to customer — no handoff gaps',
      'Infrastructure meant to last, not disposable tools',
      'Software your operations team actually runs on',
    ],
    relatedProductSlugs: ['nexus-ops'],
  },
  {
    id: 'cap-fullstack',
    slug: 'full-stack-engineering',
    name: 'Full-Stack Engineering',
    summary:
      'Web, mobile (Android, iOS, Linux mobile), and cloud — front to back, one team.',
    description:
      'Full-stack delivery across web, mobile (Android, iOS, and Linux mobile), and cloud. Front to back with one team — no handoffs, no gaps between design, build, and deploy.',
    outcomes: [
      'Web and mobile clients from a single delivery team',
      'Cloud-aware architecture from the start',
      'No handoff gaps between layers',
      'End-to-end ownership of what ships',
    ],
    relatedProductSlugs: ['nexus-ops', 'signaldesk'],
  },
  {
    id: 'cap-ai-ml',
    slug: 'ai-data-science-ml',
    name: 'AI, Data Science & ML Forecasting',
    summary:
      'Models, agents, and predictive analytics that fit — without enterprise sticker shock.',
    description:
      'Math that works on your latest models. Agent systems that observe, decide, and act inside your systems. Predictive analytics and forecasting without the enterprise tax. Traditional ML where it fits. AI where it is needed. You pay for the right tool — not the expensive one.',
    outcomes: [
      'Forecasting and predictive analytics grounded in your data',
      'Agents that observe, decide, and act inside your systems',
      'Traditional ML where it fits; AI only where it earns its place',
      'Right-sized tooling — not the most expensive option by default',
    ],
    relatedProductSlugs: ['signaldesk'],
  },
  {
    id: 'cap-saas',
    slug: 'saas-products',
    name: 'SaaS Products',
    summary:
      'Multi-tenant, API-first products engineered for growth from day one.',
    description:
      'We build SaaS products that are multi-tenant and API-first, engineered for growth from day one. Billing, onboarding, and analytics are built in from the beginning — not bolted on later.',
    outcomes: [
      'Multi-tenant architecture from the first release',
      'API-first contracts for future clients',
      'Billing, onboarding, and analytics designed early',
      'Product surfaces ready to scale with usage',
    ],
    relatedProductSlugs: ['signaldesk'],
  },
  {
    id: 'cap-digital-marketing',
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    summary:
      'Every rupee traced to a valid result — budget accountability over empty impressions.',
    description:
      'Digital marketing with accountability built in. Every rupee traced to a valid result. We extend the promise beyond impressions into budget accountability — so spend maps to outcomes you can defend.',
    outcomes: [
      'Spend tied to measurable outcomes',
      'Accountability beyond vanity impressions',
      'Clear reporting from budget to result',
      'Marketing work that respects operational reality',
    ],
    relatedProductSlugs: [],
  },
  {
    id: 'cap-cloud-support',
    slug: 'cloud-support',
    name: 'Cloud Support',
    summary:
      'Deployed, monitored, and secured — sized to your load, answered by real people.',
    description:
      'Cloud setup sized to your actual load — not the most expensive option on the menu. Deployed, monitored, secured, and answered by real people. When something breaks, a person on our team answers — not a ticket queue.',
    outcomes: [
      'Cost sized to actual load',
      'Deployed, monitored, and secured in production',
      'Human response when systems break',
      'Pipelines, backups, and patches handled before you notice',
    ],
    relatedProductSlugs: [],
  },
  {
    id: 'cap-bpo',
    slug: 'bpo-back-office',
    name: 'BPO & Back Office',
    summary:
      'Support and process work run on the software we build — automate first, then staff.',
    description:
      'Customer support, data operations, and process work — run on the software we build. We automate the routine before we staff it, so your operations get cheaper as they scale. Your software stays deployed and watched around the clock.',
    outcomes: [
      'Operations run on software we build and understand',
      'Automate routine work before adding headcount',
      'Support and data ops that scale without linear cost',
      'Around-the-clock watch with human escalation',
    ],
    relatedProductSlugs: ['nexus-ops'],
  },
]

export const approachSteps: ApproachStep[] = [
  {
    id: 'step-understand',
    order: 1,
    title: 'Understand the operating reality',
    description:
      'We start with how work actually happens — constraints, ownership, and the decisions software must support.',
  },
  {
    id: 'step-shape',
    order: 2,
    title: 'Shape the right system',
    description:
      'Before deep build, we define boundaries and pick the right tools — traditional ML where it fits, AI where it earns its place.',
  },
  {
    id: 'step-build',
    order: 3,
    title: 'Build and run end to end',
    description:
      'One team from first line of code to customer — web, mobile, and cloud without handoff gaps.',
  },
  {
    id: 'step-operate',
    order: 4,
    title: 'Operate, automate, refine',
    description:
      'We watch what ships, automate routine work before staffing it, and tighten systems as load and reality change.',
  },
]

export const valuePropositions: ValueProposition[] = [
  {
    id: 'why-right-tool',
    title: 'The right tool, not the expensive one',
    description:
      'Traditional ML where it fits. AI where it is needed. Cloud sized to your actual load — not the most expensive option on the menu.',
  },
  {
    id: 'why-one-team',
    title: 'One team, end to end',
    description:
      'From the first line of code to every customer interaction — no handoffs, no gaps between build, deploy, and support.',
  },
  {
    id: 'why-automate-first',
    title: 'Automate before you staff',
    description:
      'Routine work gets automated first so operations get cheaper as they scale — software and process working together.',
  },
  {
    id: 'why-own',
    title: 'Systems your team actually runs on',
    description:
      'Software built as lasting infrastructure around how your operations work — yours to own, not a demo that ages poorly.',
  },
]
