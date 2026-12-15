// All site copy lives here so it is easy to edit.

export const EMAIL = 'hello@webitlabs.eu'

// Put the product video in /public (for example public/quadra.mp4) and set its path here.
// While this is null, the products section shows a placeholder frame.
export const PRODUCT_VIDEO = './media/quadra-promo.mp4'
export const PRODUCT_VIDEO_POSTER = './media/quadra-poster.jpg'

export const nav = [
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' },
  { id: 'process', label: 'How we work' },
  { id: 'why', label: 'Why us' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  eyebrow: 'Digital services studio',
  before: 'We build the',
  highlight: 'digital engine',
  after: 'behind your business.',
  lead: 'Websites, apps, tailored ERP systems and automated workflows. Designed, built and deployed end to end, so you can spend less time on busywork and more time growing.',
}

export const ticker = ['Web design', 'Web apps', 'Mobile apps', 'ERP', 'AI automation', 'Integrations', 'Cloud deployment', 'Process improvement']

export const services = [
  {
    icon: 'web',
    title: 'Website development & deployment',
    text: 'Fast, beautiful, mobile first websites that turn visitors into customers. We handle design, build, hosting, domains and SSL.',
    tags: ['Custom design', 'SEO ready', 'Hosting & launch'],
  },
  {
    icon: 'app',
    title: 'App development & deployment',
    text: 'Web and mobile applications built around how your customers and team actually work, from first prototype to live release.',
    tags: ['Web & mobile', 'Cloud hosted', 'Ongoing updates'],
  },
  {
    icon: 'erp',
    title: 'Tailored ERP applications',
    text: 'Stop bending your business around generic software. Get one system for stock, orders, clients and finance, shaped to your processes.',
    tags: ['Built to fit', 'One source of truth', 'Scales with you'],
  },
  {
    icon: 'flow',
    title: 'Automated business workflows',
    text: 'Connect your tools and let software do the repetitive work. AI powered automation for emails, documents, data entry and approvals.',
    tags: ['AI automation', 'Tool integrations', 'Process improvement'],
  },
]

export const steps = [
  { title: 'Discover', text: 'We learn your goals, your users and where time is being lost today.' },
  { title: 'Design', text: 'You get a clear plan and visual prototype before a single line of code.' },
  { title: 'Build', text: 'Short iterations with regular demos, so you always see real progress.' },
  { title: 'Launch & support', text: 'We deploy, monitor and keep improving after go live.' },
]

export const why = {
  title: 'Modern tech. Plain talk. Real results.',
  text: 'We combine design, engineering and automation know how in one small, focused team. You get one partner who understands both the technology and the business problem it needs to solve.',
  points: [
    { title: 'One partner', text: 'Design, build, hosting and support in one place.' },
    { title: 'Built around you', text: 'Solutions shaped to your processes, not the other way round.' },
    { title: 'Transparent', text: 'Clear scope, fixed milestones, no surprises.' },
    { title: 'Future ready', text: 'Modern stacks and AI where it genuinely helps.' },
  ],
}

export const products = {
  title: 'Meet Quadra.',
  text: 'Our ready to use platform for managing people, projects, procurement and delivery in one place. Watch the tour, then get in touch for a demo.',
  name: 'Quadra',
  tagline: 'Manage · Plan · Deliver',
  features: [
    { title: 'Quick set-up', text: 'Your team signs up in seconds.' },
    { title: 'Account approval', text: 'An admin approves every new user.' },
    { title: 'Your brand', text: 'Company details and logo on every document.' },
    { title: 'Live project map', text: 'Every site, every country, one view.' },
    { title: 'Cost control', text: 'Actual vs planned spend, forecast at completion.' },
    { title: 'Workforce', text: 'Headcount by role and who is available.' },
    { title: 'Procurement', text: 'Requests for quote tracked end to end.' },
  ],
  cta: 'Ask for a Quadra demo',
}

export const serviceOptions = ['Website development', 'App development', 'Tailored ERP application', 'Automated workflows', 'Quadra demo', 'Something else']
