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
  tagline: 'Building Technology for What Comes Next.',
  mission:
    'To design and build reliable software systems and SaaS products that help organizations operate with clarity, speed, and long-term adaptability.',
  vision:
    'A technology company known for thoughtful product craft — systems that are durable, useful, and ready for what comes next.',
  about:
    'MP Kriyox Pvt Ltd is a technology company focused on building in-house software systems and SaaS products. We approach software as long-lived infrastructure: deliberate architecture, clean interfaces, and product decisions grounded in real operational needs.',
  focusAreas: [
    'In-house operational systems',
    'SaaS product development',
    'Platform and API foundations',
    'Modern web application engineering',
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
    category: 'In-House Systems',
    highlights: [
      {
        title: 'Operational clarity',
        description:
          'Bring workflows, ownership, and status into one coherent system.',
      },
      {
        title: 'Structured without rigidity',
        description:
          'Support real operating models instead of forcing generic process templates.',
      },
      {
        title: 'Built for extension',
        description:
          'Architected so modules and integrations can evolve with the organization.',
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
      'SignalDesk is planned as a SaaS product that helps teams cut through fragmented status updates. It aggregates delivery and operational signals into focused views so leadership and operators can see what matters without drowning in noise.',
    status: 'coming-soon',
    category: 'SaaS Products',
    highlights: [
      {
        title: 'Signal aggregation',
        description:
          'Bring fragmented updates into a single, structured signal layer.',
      },
      {
        title: 'Actionable views',
        description:
          'Prioritize what needs attention instead of listing everything equally.',
      },
      {
        title: 'SaaS-ready foundations',
        description:
          'Designed with multi-tenant patterns and extensible data contracts from day one.',
      },
    ],
    capabilities: [
      'Signal ingestion models',
      'Priority and attention views',
      'Team workspaces',
      'Exportable summaries',
    ],
    techFocus: ['SaaS architecture', 'Event models', 'Web clients', 'APIs'],
  },
  {
    id: 'prod-forgekit',
    slug: 'forgekit',
    name: 'ForgeKit',
    tagline: 'Shared foundations for product teams.',
    description:
      'A productized toolkit of reusable system foundations — auth patterns, tenancy primitives, and service scaffolds.',
    longDescription:
      'ForgeKit represents MP Kriyox’s approach to reusable product infrastructure. Instead of rebuilding the same foundational layers for every system, ForgeKit packages proven patterns for authentication boundaries, tenancy, service scaffolding, and shared contracts.',
    status: 'coming-soon',
    category: 'SaaS Products',
    highlights: [
      {
        title: 'Reusable primitives',
        description:
          'Start from proven foundations instead of rebuilding common layers.',
      },
      {
        title: 'Consistent contracts',
        description:
          'Share typed models and API boundaries across products and platforms.',
      },
      {
        title: 'Faster product cycles',
        description:
          'Reduce setup time so teams can focus on domain-specific value.',
      },
    ],
    capabilities: [
      'Auth and session patterns',
      'Tenancy primitives',
      'Service scaffolding',
      'Shared validation utilities',
    ],
    techFocus: ['Platform engineering', 'TypeScript', 'API design', 'DX'],
  },
]

export const capabilities: Capability[] = [
  {
    id: 'cap-systems',
    slug: 'in-house-systems',
    name: 'In-House Systems',
    summary:
      'Custom internal platforms that encode how your organization actually operates.',
    description:
      'We design and build software systems meant to live inside an organization — operational platforms, workflow systems, and internal tools with durable architecture and clear ownership models.',
    outcomes: [
      'Systems aligned to real operating processes',
      'Clean module boundaries for long-term change',
      'Role-aware access and operational transparency',
      'Interfaces designed for daily use, not demos',
    ],
    relatedProductSlugs: ['nexus-ops'],
  },
  {
    id: 'cap-saas',
    slug: 'saas-products',
    name: 'SaaS Products',
    summary:
      'Multi-tenant product foundations with scalable architecture and clear UX.',
    description:
      'From early product shape to extensible SaaS foundations, we build products with tenancy, permissions, API contracts, and client experiences intended to grow with usage.',
    outcomes: [
      'Multi-tenant-ready architecture thinking',
      'Product surfaces that stay focused and usable',
      'API-first contracts for future clients',
      'Roadmaps grounded in practical delivery',
    ],
    relatedProductSlugs: ['signaldesk', 'forgekit'],
  },
  {
    id: 'cap-platforms',
    slug: 'platform-engineering',
    name: 'Platform Engineering',
    summary:
      'Shared services, APIs, and foundations that make product work repeatable.',
    description:
      'We invest in the layers underneath products — shared services, validation, typed contracts, and reusable utilities that keep future web and mobile clients consistent.',
    outcomes: [
      'Reusable service abstractions',
      'Consistent domain models across clients',
      'Clear separation between UI and business logic',
      'Foundations ready for web and mobile apps',
    ],
    relatedProductSlugs: ['forgekit'],
  },
  {
    id: 'cap-web',
    slug: 'modern-web-engineering',
    name: 'Modern Web Engineering',
    summary:
      'Responsive, accessible, high-performance web applications with production discipline.',
    description:
      'We build modern web experiences with strong TypeScript foundations, accessibility, performance budgets, and architecture that can evolve without constant rewrites.',
    outcomes: [
      'Mobile-first responsive interfaces',
      'Accessible interaction patterns',
      'Predictable loading and error states',
      'Clean component and service architecture',
    ],
    relatedProductSlugs: ['nexus-ops', 'signaldesk'],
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
    title: 'Shape the product clearly',
    description:
      'Before deep build, we define boundaries, flows, and the smallest useful system that can earn trust.',
  },
  {
    id: 'step-build',
    order: 3,
    title: 'Build with durable structure',
    description:
      'Architecture, typed contracts, and service layers come first so the product can grow without becoming fragile.',
  },
  {
    id: 'step-refine',
    order: 4,
    title: 'Refine through use',
    description:
      'We treat shipping as the beginning of learning — tightening UX, performance, and operational fit over time.',
  },
]

export const valuePropositions: ValueProposition[] = [
  {
    id: 'why-craft',
    title: 'Product craft over template velocity',
    description:
      'We prioritize systems that remain coherent after launch — not throwaway interfaces that look finished and age poorly.',
  },
  {
    id: 'why-architecture',
    title: 'Architecture that travels',
    description:
      'Shared types, services, and validation are designed so web today and mobile later can share the same foundation.',
  },
  {
    id: 'why-clarity',
    title: 'Clarity in every layer',
    description:
      'From UI states to API boundaries, we keep responsibilities explicit so teams can reason about change.',
  },
  {
    id: 'why-longview',
    title: 'Built for what comes next',
    description:
      'We design for evolution: new products, new clients, and new operational needs without rewriting the core.',
  },
]
