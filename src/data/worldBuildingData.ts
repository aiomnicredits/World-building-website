import { CapabilitySpec, ServiceTimelineItem } from '../types';

export const BRAND_CONTACT = {
  city: 'Ongole, AP',
  region: 'Andhra Pradesh, India',
  address: 'East Kammapalem, near Kalika Mata Temple, 8th Division, Ongole, AP',
  coordinates: '15.5057° N, 80.0499° E',
  website: 'https://www.worldbuilding.in/',
  email: 'hello@worldbuilding.in',
  phone: '+91 98480 42190',
  phoneHref: 'tel:+919848042190',
};

export const QUICK_SELECT_CHIPS = [
  'Digital Marketing',
  'SEO',
  'Website Dev',
  'App Dev',
  'Custom Software',
];

export const TYPING_PROMPTS = [
  'Website, App, or Custom CRM...',
  'Enterprise Dark-Glass Portal in Next.js...',
  'Android & iOS App with Live APIs...',
  'Technical SEO & Meta Ads Growth...',
];

export const CAPABILITY_SHOWCASE: CapabilitySpec[] = [
  {
    id: 'web-portals',
    name: 'Web & Corporate Portals',
    shortName: 'Web Portals',
    stackSummary: 'Next.js, TypeScript, Three.js, Tailwind CSS',
    scopeLine: 'Next.js, TypeScript, Three.js, Tailwind CSS',
    description:
      'High-converting corporate websites, interactive 3D dark-glass product portals, and lightning-fast landing systems engineered for organic search and conversion.',
    timeline: '3–6 Weeks',
    architecture: 'SSR / Edge CDN + 3D WebGL',
    techStack: ['Next.js', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Framer Motion'],
    deliverables: [
      {
        phase: 'Information Architecture & UX',
        detail: 'Wireframes, conversion flows, responsive layouts & brand art direction',
        tag: 'Week 1',
      },
      {
        phase: 'Interactive 3D & Frontend',
        detail: 'React / Next.js engineering with optimized R3F WebGL scenes & motion',
        tag: 'Weeks 2–4',
      },
      {
        phase: 'Technical SEO & Core Web Vitals',
        detail: 'Schema markup, sitemap, Lighthouse performance tuning & metadata',
        tag: 'Week 5',
      },
      {
        phase: 'Cloud Deployment & Handover',
        detail: 'CI/CD pipeline, analytics tracking, CMS guide & post-launch support',
        tag: 'Week 6',
      },
    ],
    accentSwatch: '#E86A33',
  },
  {
    id: 'mobile-apps',
    name: 'Android & iOS Mobile Apps',
    shortName: 'Mobile Apps',
    stackSummary: 'Refined UI/UX, API integration, maintenance',
    scopeLine: 'Refined UI/UX, API integration, maintenance',
    description:
      'Native-feel Android and iOS applications engineered with crisp interaction design, secure cloud API integrations, push notifications, and long-term store maintenance.',
    timeline: '6–10 Weeks',
    architecture: 'Cross-Platform Native + REST/GraphQL',
    techStack: ['React Native', 'Flutter', 'TypeScript', 'Firebase', 'REST APIs'],
    deliverables: [
      {
        phase: 'Product Flow & Interactive UI',
        detail: 'Design system, micro-interactions & clickable mobile prototypes',
        tag: 'Weeks 1–2',
      },
      {
        phase: 'Core App & API Engineering',
        detail: 'Authentication, offline caching, payments, maps & live sync',
        tag: 'Weeks 3–7',
      },
      {
        phase: 'QA & Device Lab Testing',
        detail: 'Performance profiling across Android & iOS screen sizes',
        tag: 'Week 8',
      },
      {
        phase: 'Play Store & App Store Launch',
        detail: 'Store compliance, staged rollouts, crash monitoring & updates',
        tag: 'Weeks 9–10',
      },
    ],
    accentSwatch: '#6BC5A3',
  },
  {
    id: 'custom-software',
    name: 'Custom Software & CRM',
    shortName: 'Custom CRM',
    stackSummary: 'Admin dashboards, business management, automation',
    scopeLine: 'Admin dashboards, business management, automation',
    description:
      'Tailored internal tools, role-based admin dashboards, CRM pipelines, billing engines, and workflow automation built specifically around how your team operates—zero rigid templates.',
    timeline: '6–12 Weeks',
    architecture: 'Modular API + Role-Based Database',
    techStack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Next.js', 'Cloud Automation'],
    deliverables: [
      {
        phase: 'Workflow Mapping & Spec',
        detail: 'Database schema, user roles, audit logs & automation triggers',
        tag: 'Weeks 1–2',
      },
      {
        phase: 'Admin Dashboards & Modules',
        detail: 'Leads CRM, inventory, invoicing, reporting & staff controls',
        tag: 'Weeks 3–8',
      },
      {
        phase: 'Third-Party Integrations',
        detail: 'WhatsApp Business alerts, payment gateways, email & webhooks',
        tag: 'Weeks 9–10',
      },
      {
        phase: 'Training & Ongoing Support',
        detail: 'Team onboarding, backups, security hardening & SLA support',
        tag: 'Weeks 11–12',
      },
    ],
    accentSwatch: '#D9C39E',
  },
];

export const MARQUEE_ITEMS = [
  'Digital Marketing',
  'Meta Ads',
  'Lead Generation',
  'Technical SEO',
  'Website Development',
  'Android & iOS Apps',
  'Custom CRM',
  'Admin Dashboards',
  'Workflow Automation',
];

export const SERVICE_TIMELINE_ITEMS: ServiceTimelineItem[] = [
  {
    id: 'srv-marketing',
    number: '01',
    badge: 'Service 01 · Growth',
    milestoneLabel: '01 · Growth',
    title: 'Digital Marketing',
    shortTag: 'Performance & Brand Campaigns',
    description:
      'Social media marketing, Facebook & Instagram ads, lead generation, campaign management, and brand promotion built to convert attention into qualified enquiries.',
    highlights: [
      'Targeted Facebook & Instagram (Meta) ad funnels',
      'Lead generation forms integrated directly with WhatsApp & CRM',
      'Creative direction, copywriting & weekly ROI reporting',
    ],
    stack: ['Meta Ads', 'Google Ads', 'Analytics', 'Lead Funnels'],
    deliveryNote: 'Weekly sprint reporting',
    image: '/images/service-marketing.jpg',
    side: 'left',
  },
  {
    id: 'srv-seo',
    number: '02',
    badge: 'Service 02 · Discovery',
    milestoneLabel: '02 · Search & SEO',
    title: 'Search Engine Optimization (SEO)',
    shortTag: 'Organic Search Architecture',
    description:
      'Technical SEO, keyword intelligence, and search architecture engineered for sustainable organic discovery across Ongole, Andhra Pradesh, and national markets.',
    highlights: [
      'Full technical audits, Core Web Vitals & structured schema',
      'Local SEO & Google Business Profile authority optimization',
      'High-intent keyword clustering & content roadmaps',
    ],
    stack: ['Technical SEO', 'Local SEO', 'Schema.org', 'Search Console'],
    deliveryNote: 'Compounding organic growth',
    image: '/images/service-seo.jpg',
    side: 'right',
  },
  {
    id: 'srv-web',
    number: '03',
    badge: 'Service 03 · Web & 3D',
    milestoneLabel: '03 · Web & 3D',
    title: 'Website Development',
    shortTag: 'Corporate & 3D Platforms',
    description:
      'Responsive corporate platforms, high-converting landing pages, e-commerce storefronts, and 3D dark-glass portals engineered for speed, clarity, and trust.',
    highlights: [
      'Custom responsive design tailored to your brand identity',
      'E-commerce catalogs, checkout flows & CMS authoring',
      'Interactive Three.js / React Three Fiber storytelling scenes',
    ],
    stack: ['Next.js', 'TypeScript', 'Three.js', 'Tailwind CSS'],
    deliveryNote: 'Mobile-first & Lighthouse tuned',
    image: '/images/service-web.jpg',
    side: 'left',
    capabilityLink: 'web-portals',
  },
  {
    id: 'srv-mobile',
    number: '04',
    badge: 'Service 04 · Mobile',
    milestoneLabel: '04 · Mobile Apps',
    title: 'Mobile App Development',
    shortTag: 'Android & iOS Engineering',
    description:
      'Android & iOS mobile apps engineered with refined UI/UX, reliable cloud API integrations, push workflows, and ongoing store maintenance.',
    highlights: [
      'Intuitive cross-platform & native-grade interfaces',
      'Real-time API sync, auth, bookings & payment gateways',
      'Play Store & App Store publishing with ongoing maintenance',
    ],
    stack: ['Android', 'iOS', 'React Native', 'REST APIs'],
    deliveryNote: 'End-to-end store handover',
    image: '/images/service-mobile.jpg',
    side: 'right',
    capabilityLink: 'mobile-apps',
  },
  {
    id: 'srv-software',
    number: '05',
    badge: 'Service 05 · Enterprise',
    milestoneLabel: '05 · Enterprise',
    title: 'Custom Software Development',
    shortTag: 'CRM & Automation Systems',
    description:
      'Business management systems, admin dashboards, CRM platforms, and workflow automation crafted around your exact operational rules—with zero rigid templates.',
    highlights: [
      'Role-based admin dashboards with live KPI visibility',
      'Custom CRM pipelines, billing, invoicing & staff tracking',
      'Automated WhatsApp, email & webhook operational triggers',
    ],
    stack: ['Custom CRM', 'Node.js', 'PostgreSQL', 'Automation'],
    deliveryNote: '100% custom architecture',
    image: '/images/service-software.jpg',
    side: 'left',
    capabilityLink: 'custom-software',
  },
  {
    id: 'demo-portal',
    number: '06',
    badge: 'Featured Showcase · Demo',
    milestoneLabel: '06 · Flagship Demo',
    title: 'Enterprise Dark-Glass Corporate Portal',
    shortTag: 'Next.js · TypeScript · Three.js',
    description:
      'Our signature interactive web architecture combining scroll-driven 3D storytelling, dark-glass UI components, sub-second routing, and conversion-engineered inquiry flows.',
    highlights: [
      'Built with Next.js, TypeScript, Three.js & Tailwind CSS',
      'Scroll-choreographed 3D transitions locked to 60fps',
      'Modular design system ready for global enterprise scale',
    ],
    stack: ['Next.js', 'TypeScript', 'Three.js', 'Tailwind CSS'],
    deliveryNote: 'Live architecture reference',
    image: '/images/demo-portal.jpg',
    side: 'right',
    capabilityLink: 'web-portals',
  },
];

export const FOOTER_LINKS = {
  Services: [
    { label: 'Digital Marketing', href: '#projects' },
    { label: 'Search Engine Optimization', href: '#projects' },
    { label: 'Website Development', href: '#showcase' },
    { label: 'Mobile App Development', href: '#showcase' },
    { label: 'Custom Software & CRM', href: '#showcase' },
  ],
  Process: [
    { label: 'Discovery & Strategy', href: '#how-it-works' },
    { label: 'Design & Prototyping', href: '#how-it-works' },
    { label: 'Build & Deliver', href: '#how-it-works' },
    { label: '3D Architecture Showcase', href: '#showcase' },
  ],
  Company: [
    { label: 'Why World Building', href: '#why-us' },
    { label: 'Our 5 Divisions', href: '#why-us' },
    { label: 'Service Roadmap', href: '#projects' },
    { label: 'Enterprise Portal Demo', href: '#projects' },
  ],
  Contact: [
    { label: 'Start a Project', href: '#estimate' },
    { label: 'Ongole, AP Studio', href: '#footer' },
    { label: 'Phone & WhatsApp', href: BRAND_CONTACT.phoneHref },
    { label: BRAND_CONTACT.email, href: `mailto:${BRAND_CONTACT.email}` },
  ],
};
