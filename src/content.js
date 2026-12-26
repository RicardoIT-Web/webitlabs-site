// All site copy lives here, in English (en) and European Portuguese (pt).

export const EMAIL = 'hello@webitlabs.eu'
// Public Web3Forms access key (safe in browser code). While empty, the form opens the visitor's email app instead.
export const WEB3FORMS_KEY = 'cbf05da8-6cb3-4a28-859d-473955e107eb'
// Published in the footer, structured data and privacy policy. Empty fields are left out;
// the privacy pages and their links only appear once legalName is set.
export const COMPANY = { legalName: 'Ricardo Piedade', address: 'Santiago do Cacém, Portugal', nif: '', phone: '' }
export const PRIVACY_PATHS = { en: '/privacy/', pt: '/pt/privacidade/' }
export const PRODUCT_VIDEO = '/media/quadra-tour.mp4'
export const PRODUCT_VIDEO_POSTER = '/media/quadra-tour-poster.jpg'

const en = {
  meta: {
    title: 'Custom Software, ERP & Web Development Portugal | WebITLabs',
    description: 'WebITLabs builds custom websites, web and mobile apps, ERP software and AI automation for businesses in Portugal and across Europe.',
  },
  nav: [
    { id: 'services', label: 'Services' },
    { id: 'products', label: 'Products' },
    { id: 'process', label: 'How we work' },
    { id: 'why', label: 'Why us' },
    { id: 'contact', label: 'Contact' },
  ],
  ui: {
    letsTalk: "Let's talk",
    menu: 'Menu',
    close: 'Close',
    startProject: 'Start a project',
    exploreServices: 'Explore services',
    backToTop: 'Back to top',
    language: 'Language',
    privacy: 'Privacy policy',
    mainNav: 'Main',
    mobileNav: 'Mobile',
    videoLabel: 'Quadra product tour video',
    playVideo: 'Play the tour',
    videoSoon: 'Product video coming soon',
  },
  hero: {
    eyebrow: 'We build the digital engine behind your business.',
    before: 'Custom software, websites and',
    highlight: 'business automation',
    after: '',
    lead: 'Websites, apps, tailored ERP systems and automated workflows. Designed, built and deployed end to end, so you can spend less time on busywork and more time growing.',
  },
  card: {
    flow: ['New order', 'ERP sync', 'Invoice sent'],
    order: (id) => `Order #${id} processed`,
    tags: ['Stock', 'Invoice', 'Email'],
    note: 'Automated, running 24/7',
    chip1: '⚡ Running on autopilot',
    chip2: '✓ Synced with ERP',
  },
  ticker: ['Web design', 'Web apps', 'Mobile apps', 'ERP', 'AI automation', 'Integrations', 'Cloud deployment', 'Process improvement'],
  servicesHead: { kicker: 'Services', title: 'Everything you need to go digital, under one roof.' },
  services: [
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
  ],
  products: {
    kicker: 'Products',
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
  },
  stepsHead: { kicker: 'How we work', title: 'Bringing your idea to life in four clear steps.' },
  steps: [
    { title: 'Discover', text: 'We learn your goals, your users and where time is being lost today.' },
    { title: 'Design', text: 'You get a clear plan and visual prototype before a single line of code.' },
    { title: 'Build', text: 'Short iterations with regular demos, so you always see real progress.' },
    { title: 'Launch & support', text: 'We deploy, monitor and keep improving after go live.' },
  ],
  why: {
    kicker: 'Why WebITLabs',
    title: 'Modern tech. Plain talk. Real results.',
    text: 'We combine design, engineering and automation know how in one small, focused team. You get one partner who understands both the technology and the business problem it needs to solve.',
    points: [
      { title: 'One partner', text: 'Design, build, hosting and support in one place.' },
      { title: 'Built around you', text: 'Solutions shaped to your processes, not the other way round.' },
      { title: 'Transparent', text: 'Clear scope, fixed milestones, no surprises.' },
      { title: 'Future ready', text: 'Modern stacks and AI where it genuinely helps.' },
    ],
  },
  contact: {
    kicker: "Let's talk",
    title: 'Have a project in mind?',
    text: 'Tell us a little about what you need and we will get back to you within one business day.',
    name: 'Name',
    email: 'Email',
    interest: "I'm interested in",
    message: 'Message',
    send: 'Send message',
    note: 'This opens your email app with the message ready to send.',
    error: 'Please fill in your name, a valid email and a short message.',
    sentTitle: 'Your email app should open now',
    sentText: "If it doesn't, write to us at",
    back: 'Back to the form',
    direct: {
      note: 'We only use your details to answer your enquiry.',
      sending: 'Sending…',
      failed: "Sorry, your message wasn't sent. Please try again or write to us at",
      sentTitle: 'Thank you, your message was sent',
      sentText: 'We will reply within one business day. You can also write to us at',
    },
    subject: (service, name) => `Project enquiry: ${service} (${name})`,
    options: ['Website development', 'App development', 'Tailored ERP application', 'Automated workflows', 'Quadra demo', 'Something else'],
  },
}

const pt = {
  meta: {
    title: 'Software à Medida, ERP e Websites em Portugal | WebITLabs',
    description: 'A WebITLabs desenvolve websites, aplicações, software ERP à medida e automação com IA para empresas em Portugal e em toda a Europa.',
  },
  nav: [
    { id: 'services', label: 'Serviços' },
    { id: 'products', label: 'Produtos' },
    { id: 'process', label: 'Como trabalhamos' },
    { id: 'why', label: 'Porquê nós' },
    { id: 'contact', label: 'Contacto' },
  ],
  ui: {
    letsTalk: 'Vamos falar',
    menu: 'Menu',
    close: 'Fechar',
    startProject: 'Iniciar um projeto',
    exploreServices: 'Ver serviços',
    backToTop: 'Voltar ao topo',
    language: 'Idioma',
    privacy: 'Política de privacidade',
    mainNav: 'Principal',
    mobileNav: 'Móvel',
    videoLabel: 'Vídeo de apresentação do Quadra',
    playVideo: 'Ver o vídeo',
    videoSoon: 'Vídeo do produto em breve',
  },
  hero: {
    eyebrow: 'Construímos o motor digital do seu negócio.',
    before: 'Software à medida, websites e',
    highlight: 'automação de processos',
    after: '',
    lead: 'Websites, aplicações, sistemas ERP à medida e fluxos de trabalho automatizados. Desenhados, desenvolvidos e publicados de ponta a ponta, para que passe menos tempo em tarefas repetitivas e mais tempo a crescer.',
  },
  card: {
    flow: ['Nova encomenda', 'ERP atualizado', 'Fatura enviada'],
    order: (id) => `Encomenda #${id} processada`,
    tags: ['Stock', 'Fatura', 'Email'],
    note: 'Automatizado, a funcionar 24/7',
    chip1: '⚡ Em piloto automático',
    chip2: '✓ Sincronizado com o ERP',
  },
  ticker: ['Web design', 'Aplicações web', 'Aplicações móveis', 'ERP', 'Automação com IA', 'Integrações', 'Publicação na cloud', 'Melhoria de processos'],
  servicesHead: { kicker: 'Serviços', title: 'Tudo o que precisa para se tornar digital, num só lugar.' },
  services: [
    {
      icon: 'web',
      title: 'Desenvolvimento e publicação de websites',
      text: 'Websites rápidos, bonitos e pensados para telemóvel, que transformam visitantes em clientes. Tratamos do design, desenvolvimento, alojamento, domínios e SSL.',
      tags: ['Design à medida', 'Preparado para SEO', 'Alojamento e lançamento'],
    },
    {
      icon: 'app',
      title: 'Desenvolvimento e publicação de aplicações',
      text: 'Aplicações web e móveis construídas à volta da forma como os seus clientes e a sua equipa realmente trabalham, do primeiro protótipo à versão final.',
      tags: ['Web e móvel', 'Alojado na cloud', 'Atualizações contínuas'],
    },
    {
      icon: 'erp',
      title: 'Aplicações ERP à medida',
      text: 'Deixe de adaptar o seu negócio a software genérico. Tenha um único sistema para stock, encomendas, clientes e finanças, moldado aos seus processos.',
      tags: ['Feito à medida', 'Uma única fonte de verdade', 'Cresce consigo'],
    },
    {
      icon: 'flow',
      title: 'Fluxos de trabalho automatizados',
      text: 'Ligue as suas ferramentas e deixe o software fazer o trabalho repetitivo. Automação com IA para emails, documentos, introdução de dados e aprovações.',
      tags: ['Automação com IA', 'Integração de ferramentas', 'Melhoria de processos'],
    },
  ],
  products: {
    kicker: 'Produtos',
    title: 'Conheça o Quadra.',
    text: 'A nossa plataforma pronta a usar para gerir pessoas, projetos, compras e entregas num só lugar. Veja a apresentação e contacte-nos para uma demonstração.',
    name: 'Quadra',
    tagline: 'Manage · Plan · Deliver',
    features: [
      { title: 'Configuração rápida', text: 'A sua equipa regista-se em segundos.' },
      { title: 'Aprovação de contas', text: 'Um administrador aprova cada novo utilizador.' },
      { title: 'A sua marca', text: 'Dados da empresa e logótipo em todos os documentos.' },
      { title: 'Mapa de projetos ao vivo', text: 'Todas as obras, todos os países, numa só vista.' },
      { title: 'Controlo de custos', text: 'Gasto real vs. previsto, com previsão no final.' },
      { title: 'Equipas', text: 'Efetivos por função e quem está disponível.' },
      { title: 'Compras', text: 'Pedidos de cotação acompanhados do início ao fim.' },
    ],
    cta: 'Pedir uma demonstração do Quadra',
  },
  stepsHead: { kicker: 'Como trabalhamos', title: 'Damos vida à sua ideia em quatro passos claros.' },
  steps: [
    { title: 'Descobrir', text: 'Conhecemos os seus objetivos, os seus utilizadores e onde se perde tempo hoje.' },
    { title: 'Desenhar', text: 'Recebe um plano claro e um protótipo visual antes de uma única linha de código.' },
    { title: 'Desenvolver', text: 'Iterações curtas com demonstrações regulares, para ver sempre progresso real.' },
    { title: 'Lançar e apoiar', text: 'Publicamos, monitorizamos e continuamos a melhorar depois do lançamento.' },
  ],
  why: {
    kicker: 'Porquê a WebITLabs',
    title: 'Tecnologia moderna. Linguagem clara. Resultados reais.',
    text: 'Juntamos design, engenharia e automação numa equipa pequena e focada. Tem um único parceiro que entende tanto a tecnologia como o problema de negócio que ela tem de resolver.',
    points: [
      { title: 'Um só parceiro', text: 'Design, desenvolvimento, alojamento e suporte num só lugar.' },
      { title: 'Feito para si', text: 'Soluções moldadas aos seus processos, e não o contrário.' },
      { title: 'Transparência', text: 'Âmbito claro, marcos definidos, sem surpresas.' },
      { title: 'Preparado para o futuro', text: 'Tecnologia moderna e IA onde realmente ajuda.' },
    ],
  },
  contact: {
    kicker: 'Vamos falar',
    title: 'Tem um projeto em mente?',
    text: 'Conte-nos um pouco do que precisa e respondemos no prazo de um dia útil.',
    name: 'Nome',
    email: 'Email',
    interest: 'Tenho interesse em',
    message: 'Mensagem',
    send: 'Enviar mensagem',
    note: 'Isto abre a sua app de email com a mensagem pronta a enviar.',
    error: 'Preencha o seu nome, um email válido e uma mensagem curta.',
    sentTitle: 'A sua app de email deve abrir agora',
    sentText: 'Se não abrir, escreva-nos para',
    back: 'Voltar ao formulário',
    direct: {
      note: 'Usamos os seus dados apenas para responder ao seu pedido.',
      sending: 'A enviar…',
      failed: 'Lamentamos, a sua mensagem não foi enviada. Tente novamente ou escreva-nos para',
      sentTitle: 'Obrigado, a sua mensagem foi enviada',
      sentText: 'Respondemos no prazo de um dia útil. Também nos pode escrever para',
    },
    subject: (service, name) => `Pedido de projeto: ${service} (${name})`,
    options: ['Desenvolvimento de website', 'Desenvolvimento de aplicação', 'Aplicação ERP à medida', 'Fluxos automatizados', 'Demonstração do Quadra', 'Outro assunto'],
  },
}

export const content = { en, pt }
export const LANGS = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'pt', label: 'PT', name: 'Português' },
]
