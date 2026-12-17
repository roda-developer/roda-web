/**
 * The whole site copy, in English. Adapted (not translated word for word) from guion.ts: same shape, same jokes, written
 * the way an English speaker would say it. {placeholders} are filled in with rellenar().
 */
import type * as ES from './guion';

export const loader: typeof ES.loader = {
  frase: 'Every brand starts with a story.',
  presenta: 'Roda presents',
};

export const metas: typeof ES.metas = {
  inicio: { titulo: 'Roda — Web studio', descripcion: 'Roda is Giuliana and Facundo, a web design and development studio from Buenos Aires. We design and code every website from scratch.' },
  precios: { titulo: 'Pricing — Roda', descripcion: 'Landing page US$ 400, Multi-page site US$ 550, Online store from US$ 650. See what each one includes, no fine print.' },
  contacto: { titulo: 'Contact — Roda', descripcion: 'Tell us what you need: a landing page, a multi-page site, an online store or a custom system. We’ll get back to you soon.' },
  nosotros: { titulo: 'About — Roda', descripcion: 'Roda is Giuliana and Facundo: partners in life and work, web developers from Buenos Aires.' },
  proyectos: { titulo: 'Work — Roda', descripcion: 'Websites we made: MUDA, Emme Digital, Eber, Craft Studio, Fidalgo Select, Unik, The Magical Duo and Newave.' },
  privacidad: { titulo: 'Privacy — Roda', descripcion: 'What data Roda keeps when you write to us, and what we use it for.' },
  caso: '{titulo} — Roda',
  error: 'Page not found — Roda',
  empresa: 'Web design and development studio from Buenos Aires, working with clients all over the world: landing pages, multi-page sites and online stores.',
};

export const ui: typeof ES.ui = {
  principal: 'Main',
  saltar: 'Skip to content',
  navegacion: 'Menu',
  abrirMenu: 'Open menu',
  cerrarMenu: 'Close menu',
  volverInicio: 'Roda, back to home',
  estudio: 'Roda — Web studio',
  desde: 'From Buenos Aires to the world',
  idioma: 'Language',
  subtitulos: 'Subtitles',
  cambiarIdioma: 'Language: {idioma}. Change',
  creditosPie: 'Credits',
  escribinos: 'Write to us',
  seguinos: 'Follow us',
  mira: 'See',
  contacto: 'Contact',
  privacidad: 'Privacy',
  traducido: 'Translated from Spanish',
  leerMas: 'Read more',
  leerMenos: 'Read less',
  sonido: 'Website sound',
  webDe: '{marca} website',
  estreno: 'Your premiere',
};

export const nav: typeof ES.nav = {
  proyectos: 'Work',
  nosotros: 'About',
  precios: 'Pricing',
  atajo: 'Let’s talk',
};

export const proyectosPagina: typeof ES.proyectosPagina = {
  titulo: 'Selected work',
  palabra: 'Work',
  bajada: 'Each one made to measure for its brand. Here are some of the ones we’ve made.',
  pregunta: 'What do you do?',
  ayuda: 'Pick your industry and we’ll show you the closest work first.',
  todos: 'All',
  cerca: 'Close to yours',
  verCaso: 'See the case',
  verEnVivo: 'See it live',
  otraPestana: '(opens in a new tab)',
  siguiente: 'Next project',
  quiero: { titulo: 'Want one like this for your brand?', cta: 'Let’s talk', whatsapp: 'or message us on WhatsApp' },
  volverAtras: 'Back',
  enCelular: '(On mobile)',
  portadaDe: '{titulo} website, home page',
  pantallaDe: '{titulo}, screen {n}',
  celularDe: '{titulo} on mobile',
  mostrandoPrimero: 'Showing {rubro} projects first',
  ficha: { rubro: 'Industry', anio: 'Year', rol: 'What we did', genero: 'What it is' },
  secciones: { cliente: 'The client', desafio: 'What they needed', solucion: 'What we did', destacados: 'Details', deCerca: 'Their brand', resultado: 'Result' },

};

export const rubros: typeof ES.rubros = {
  gastronomia: 'Food & drink',
  moda: 'Fashion',
  salud: 'Health & wellness',
  servicios: 'Professional services',
  arte: 'Art & design',
  otro: 'Other',
};

export const creativos: typeof ES.creativos = {
  pregunta: 'Do you design or manage brands?',
  cta: 'Let’s work together',
  mensaje: 'I design or manage brands and I’d like to work with Roda.',
};

export const creditos: typeof ES.creditos = {
  intro: 'Roda is',
  nombres: [
    { nombre: 'Giuliana', rol: 'Direction · Development' },
    { nombre: 'Facundo', rol: 'Direction · Development' },
  ],
  y: 'and',
  lema: ['Partners in life and work.', 'One shared vision.'],
  ficha: [
    ['Design and development', 'Giuliana and Facundo'],
    ['Made', 'By hand, no templates'],
    ['Running time', 'As long as you scroll'],
  ],
};

export const cierre: typeof ES.cierre = {
  rotulo: ['05', 'The premiere'],
  pregunta: 'What’s your brand called?',
  ayuda: 'Type it in and see your premiere poster.',
  placeholder: 'Your brand',
  cta: 'Let’s talk',
  descargar: 'Download poster',
  estiloEtiqueta: 'Style',
  estilos: { estreno: 'Premiere', cartel: 'Billboard', autor: 'Auteur' },
  colorEtiqueta: 'Color',
  colores: { rosa: 'Pink', amarillo: 'Yellow', azul: 'Blue', rojo: 'Red', verde: 'Green' },
  compartir: 'Share',
  alternativa: 'or write to us at',
  formulario: 'Or tell us more in the form',
  mail: {
    asunto: 'The story of {marca}',
    asuntoSinMarca: 'My story',
    cuerpo: "Hi Roda, I'm from {marca}. We want to start telling our story.",
    cuerpoSinMarca: 'Hi Roda, I want to tell you my story.',
  },
  descripcion: 'Premiere poster: Roda presents {marca}. {antes}. {genero}{estreno} {soloEn} {dominio}.',
  afiche: {
    presenta: 'presents',
    antes: 'A story we haven’t told yet',
    historiaPara: 'A story to get people to {objetivo}',
    paraQue: { escriba: 'write to you', compre: 'buy from you', reserve: 'book with you', vea: 'see your work' },
    reestreno: 'Re-release',
    genero: 'Genre',
    vacio: 'Your brand',
    creditos: [
      ['A production by', 'Roda'],
      ['Directed by', 'you'],
      ['Screenplay', 'your story'],
      ['Design and development', 'Giuliana and Facundo'],
      ['With a special appearance by', 'your clients'],
    ],
    proximamente: 'Coming soon',
    soloEn: 'only at',
    dominio: 'yourbrand.com',
  },
  postCreditos: 'If you made it this far, you know we love a good ending. Let’s start yours.',
};

export const planes: typeof ES.planes = {
  moneda: 'US$',
  desde: 'From',
  lista: [
    { id: 'landing', nombre: 'Landing', precio: 400, incluye: 'One page you scroll through: who you are, what you do and how to reach you. Ideal if you’re starting out or launching something specific.' },
    { id: 'multiseccion', nombre: 'Multi-page', precio: 550, incluye: 'A site with a menu and up to 5 pages. For example: Home, Services, Work, About and Contact. Ideal if you have several services or projects to show.' },
    { id: 'tienda', nombre: 'Store', precio: 850, desde: 650, incluye: 'People choose, pay online, and you add your products from a dashboard. From scratch, or on Shopify or Tiendanube.' },
  ],
  todas: ['Original design', 'Unlimited changes within scope', 'Live in 1 to 2 weeks (Store, 2 to 4)', 'Optional maintenance from US$ 27/month'],
  verTodo: 'See what each plan includes',
  adicionales: {
    rotulo: 'Add-ons',
    titulo: 'Add whatever you need',
    lista: [
      { nombre: 'Your own dashboard', detalle: 'Upload your projects, products and news without depending on anyone', nota: 'For Landing and Multi-page. The Store already includes it.', precio: 200 },
      { nombre: 'Bookings', detalle: 'People book on their own, at any time', precio: 135 },
      { nombre: 'Another language', detalle: 'Your website in Spanish too, or whichever you need', nota: 'Price per language. Includes the website copy; a Store’s products are translated separately.', precio: 110 },
      {
        nombre: 'Automatic shipping',
        detalle: 'Customers calculate shipping with their postal code, and the label is created on its own when they pay.',
        nota: 'For a Store from scratch. It connects with your country’s postal service or shipping platform (Correo Argentino, Andreani, Correios/Melhor Envio, etc.). Each shipment is paid by the buyer at checkout. The shipping platform account is in your name and needs credit to buy the labels.',
        precio: 270,
      },
    ],
  },
  plataformas: [
    {
      id: 'shopify', nombre: 'Shopify', precio: 650,
      ideal: 'Ideal if you want to sell internationally and grow over time.',
      clave: ['Custom design, built with code', 'Shopify dashboard for your products'],
      detalle: 'Your Shopify store with a design made for your brand, not a template. We teach you how to use the dashboard.',
      aviso: 'Doesn’t include the Shopify plan, which you pay separately, in your name.',
      enlace: { texto: 'See Shopify plans', url: 'https://www.shopify.com/pricing' },
      mantenimiento: 40,
    },
    {
      id: 'tiendanube', nombre: 'Tiendanube', precio: 650,
      ideal: 'Ideal if you sell in Latin America and want to pay in local currency.',
      clave: ['Custom design, built with code', 'Tiendanube dashboard for your products'],
      detalle: 'If you already sell on Tiendanube, you don’t have to move: we redesign your store and keep your products, customers and orders.',
      aviso: 'Doesn’t include the Tiendanube plan, which you pay separately, in your name. A custom design needs a plan with code access.',
      enlace: { texto: 'See Tiendanube plans', url: 'https://www.tiendanube.com/planes-y-precios' },
      mantenimiento: 40,
    },
  ],
  aMedida: {
    rotulo: 'Custom',
    titulo: 'Doesn’t fit any plan?',
    texto: 'Systems for your business, like bookings with deposits, stock for your shop or a portal to track orders. Also websites with more than 10 pages.',
    /** La línea corta de la home (Cómo trabajamos) */
    corto: 'Systems for your business and websites with more than 10 pages. We think it through together and send you a quote.',
    precio: 'On request',
    cta: 'Tell us what you need',
  },
  dominio: {
    pregunta: 'What about the domain and hosting?',
    respuestas: [
      'You buy the domain (yourbrand.com) and it stays in your name. It costs around US$ 10 to US$ 15 a year. We guide you through it.',
      'Email with your domain (you@yourbrand.com) is hired separately, on Google Workspace or Zoho, from US$ 1 to US$ 7 a month per inbox. We help you set it up.',
      'Hosting, where your website lives, is free in most cases. If your project needs more, we tell you before we start.',
      'Stores with a database and online payments use paid hosting: it’s in your name and you pay the provider directly, usually between US$ 5 and US$ 20 a month depending on traffic. We let you know before we start.',
    ],
  },
};

export const preciosPagina: typeof ES.preciosPagina = {
  rotulo: 'Pricing',
  titulo: ['What your', 'website costs'],
  bajada: 'We design every one from scratch. What changes between them is the size.',
  rotulos: {
    planes: ['01', 'The plans'],
    extras: ['02', 'Add-ons'],
    preguntas: ['03', 'Questions'],
  },
  precio: 'Price: {moneda} {precio}',
  fichas: {
    landing: { ideal: 'Ideal if you’re starting out or launching something specific.', clave: ['1 page you scroll through'], mantenimiento: 27 },
    multiseccion: { ideal: 'Ideal if you have several services or projects to show.', clave: ['Up to 5 pages with a menu', 'Extra page US$ 40'], mantenimiento: 34 },
    tienda: { ideal: 'Ideal if you sell products.', clave: ['Cart', 'Online payments', 'Dashboard to manage your products'], detalle: 'In the dashboard you manage your products, prices, photos, sizes or colors and stock. We teach you how: we test it with sample products and you add the real ones.', mantenimiento: 48 },
  },
  tienda: {
    opciones: 'Three ways to build it',
    verMas: 'What’s included',
    cerrar: 'Close',
    /** El mensaje que llega por WhatsApp desde el modal: ya dice qué tienda eligió */
    mensaje: 'Hi! I’m interested in the store: {nombre}.',
    propia: {
      id: 'propia', nombre: 'From scratch', precio: 850,
      ideal: 'Ideal if you want something platforms can’t do, without paying for one.',
      aviso: 'It uses paid hosting in your name, usually between US$ 5 and US$ 20 a month depending on traffic.',
    },
  },
  mantenimiento: {
    linea: 'Optional maintenance: US$ {precio}/month',
  },
  creditos: {
    titulo: 'Every plan includes',
    lista: [
      ['Design', 'Original, made by hand'],
      ['Screens', 'Phone, tablet and computer'],
      ['Contact', 'WhatsApp buttons and contact form'],
      ['Changes', 'Unlimited, within what we agreed'],
      ['Delivery', 'In 1 to 2 weeks (Store, 2 to 4)'],
      ['Warranty', '30 days of fixes after launch'],
      ['Where your site lives', 'Free in most cases'],
      ['Google', 'We set it up so Google can find it'],
      ['All in your name', 'The address (your .com), where it lives and the site'],
    ],
    aviso: 'No fine print.',
  },
  moneda: {
    tipo: '',
    etiqueta: '',
    hoy: '',
    simbolo: '',
    sigla: '',
    referencia: '',
    cotizacion: '',
  },
  pedir: 'I want this one',
  ejemplo: 'For example, {titulo}',
  preguntas: [
    { p: 'Do I have to pay anything monthly?', r: ['Usually not. You pay for your website once. Hosting is free in most cases, and the domain (yourbrand.com) renews once a year, in your name.', 'The exception is stores with a database and online payments: they use paid hosting, in your name, that you pay the provider directly (usually between US$ 5 and US$ 20 a month, depending on traffic). We let you know before we start.', 'If you choose a store on Shopify or Tiendanube, you pay the platform’s plan yourself, in your name, directly to them.', 'If you’d like us to keep updating your website, there’s a fully optional monthly maintenance: Landing US$ 27, Multi-page US$ 34 and Store US$ 48, with up to 4 changes a month. No commitment: cancel whenever you want.'] },
    { p: 'How do I pay?', r: ['Half when we start and the other half when we deliver your website. In US dollars, by international transfer or the method we agree on.'] },
    { p: 'What if I don’t like how it looks?', r: ['We change it. There’s no limit on rounds of changes within what we agreed: we work until it’s perfect for you.', 'If you want to add something new (a section, a page or a feature that wasn’t planned), we quote it separately before doing it.'] },
    { p: 'Do I need to have the copy and photos?', r: ['Ideally, yes: nobody tells your brand’s story better than you. If you don’t have them, we can use images from the internet and write the copy with artificial intelligence.', 'For a Store, product photos need to be yours: photography isn’t included.'] },
    { p: 'Does the payment gateway charge anything?', r: ['Yes, a fee on each sale, which isn’t ours: depending on the country and payment method, it’s usually between 3% and 7%. You open the account (Stripe, Mercado Pago or another) in your name, and the money from each sale goes straight to you.'] },
    {
      p: 'Will I show up first on Google?',
      r: [
        'Not right away, and be wary of anyone who promises it. What we do is technical SEO and indexing: your site launches fast, with titles and descriptions built for Google, and we register it so Google knows it exists.',
        'That’s the foundation, but it won’t rank on its own. Climbing in searches like “bakery near me” takes time, content and, often, advertising.',
      ],
    },
    { p: 'What about the domain and hosting?', r: planes.dominio.respuestas },
    { p: 'Can I update the website myself?', r: ['Yes. The Store already includes a dashboard: you manage products, prices and stock whenever you want. For Landing and Multi-page, add Your own dashboard and upload your projects and news without depending on anyone. And if you’d rather we do it, there’s the optional maintenance.'] },
  ],
  final: {
    titulo: 'Shall we make yours?',
    texto: 'Tell us about your brand and we’ll tell you which one suits you.',
    cta: 'Let’s talk',
    whatsapp: 'or message us on WhatsApp',
  },
};

export const contactoPagina: typeof ES.contactoPagina = {
  rotulo: 'Contact',
  titulo: ['Tell us', 'what you need'],
  bajada: 'It takes two minutes. With this, we come to the call already knowing what you need.',
  tipos: {
    pregunta: 'What are you looking for?',
    opciones: [
      { id: 'landing', nombre: 'Landing page' },
      { id: 'multiseccion', nombre: 'Multi-page site' },
      { id: 'tienda', nombre: 'Online store' },
      { id: 'sistema', nombre: 'Custom system' },
      { id: 'nose', nombre: 'Not sure yet' },
    ],
  },
  ideas: { etiqueta: 'What would you like to solve?', ayuda: 'For example: I track bookings in a spreadsheet and they keep overlapping.' },
  nombre: { etiqueta: 'Your name', placeholder: 'What should we call you?' },
  marca: { etiqueta: 'Your brand or business', placeholder: 'Optional' },
  contacto: { etiqueta: 'Your WhatsApp or email', placeholder: 'So we can reply' },
  web: { etiqueta: 'Your website or Instagram, if you have one', placeholder: 'Optional' },
  mensaje: { etiqueta: 'Tell us a bit, or ask us anything', placeholder: 'What you do, what you need, any questions…' },
  agenda: {
    cta: 'Book a call',
    otros: { titulo: 'Want to get the conversation going?', texto: 'Pick a 30-minute slot and we’ll talk it through on a video call.' },
    sistema: { titulo: 'To send you a quote, let’s talk for 30 minutes.', texto: 'Pick a time that suits you and we’ll get a clear picture of what you need.' },
  },
  falta: 'Tell us what you’re looking for, your name and how to reach you.',
  faltan: { tipo: 'Choose one option.', nombre: 'Your name is missing.', contacto: 'We need a way to reach you.' },
  enviarMail: 'Send',
  enviando: 'Sending…',
  avisoMail: 'It reaches us right away. We’ll reply on WhatsApp or by email, whichever you prefer.',
  privacidad: { texto: 'We only use your details to reply to you.', link: 'Privacy' },
  despues: {
    titulo: 'What happens next',
    pasos: [
      'We read your message and reply on WhatsApp or by email.',
      'If you like, we talk for 30 minutes on a video call.',
      'We send you a proposal and, if it works for you, we start.',
    ],
  },
  exito: {
    titulo: 'Done!',
    texto: 'Thanks, {nombre}. Your message reached us: we’ll be in touch soon.',
    whatsapp: 'Want to talk now? Open WhatsApp',
  },
  errorEnvio: 'We couldn’t send it. Try again in a moment: your details are still filled in.',
  directo: 'Rather use WhatsApp?',
  directoCta: 'Message us directly',
  lineas: {
    hola: 'Hi Roda! I’m {nombre}{marca}.',
    holaMarca: ', from {marca}',
    busco: 'I’m looking for: {tipo}.',
    resolver: 'I’d like to solve: {texto}',
    web: 'My website or Instagram: {web}',
    contacto: 'You can reach me at: {dato}',
  },
};

export const laCritica: typeof ES.laCritica = { titulo: 'What they say', completo: 'What our clients say' };

export const nosotros: typeof ES.nosotros = {
  bajo: 'Partners in life and work',
  grande: 'About us',
  proceso: 'How we work',
  rotulo: ['About us', 'The credits'],
  // Before: bajada: 'We’re Giuli and Facu. We’re a couple and we make websites together. We like every website to be different, so we design and build them from scratch. If you write to us, we’re the ones who answer.',
  bajada: 'We’re Giuli and Facu, partners in life and work. We design and code custom websites, from scratch and without templates. If you write to us, we’re the ones who answer.',
  hicimos: { titulo: 'What we’ve done', texto: 'We’ve launched {n} websites for real brands:', verTodos: 'See all projects' },
  foto: { alt: 'Giuliana and Facundo, side by side and smiling, with a tree behind them', pie: ['(Still) Giuliana and Facundo', '2026'] },
  equipo: {
    titulo: 'Who we are',
    personas: [
      { nombre: 'Giuli', rol: 'Design, development and artificial intelligence', alt: 'Portrait of Giuli made of small squares, smiling' },
      { nombre: 'Facu', rol: 'Design and development', alt: 'Portrait of Facu made of small squares, smiling' },
    ],
  },
  filmamos: ['Shall we make', 'yours?'],
  cta: 'Let’s talk',
};

export const privacidad: typeof ES.privacidad = {
  rotulo: 'Privacy',
  titulo: 'Your data, looked after',
  parrafos: [
    'When you fill in the contact form, we receive the details you wrote: your name, your WhatsApp or email, your brand, your website and your message. If you book a call, Cal.com sends us your name, your email and the time you chose.',
    '**We only use them to reply to you** and, if we work together, to build your website. We don’t sell them, we don’t share them with anyone for advertising and we don’t add you to any mailing list.',
    'To receive them we use two services: Web3Forms (the form reaches us by email) and Cal.com (the meeting calendar). The website is hosted on Cloudflare. We don’t use advertising or tracking cookies.',
    'You can ask us to see, correct or delete your data at any time by writing to {mail}. It’s your right under Argentina’s Personal Data Protection Law (No. 25,326).',
  ],
};

export const error404: typeof ES.error404 = {
  rotulo: 'Page not found',
  titulo: ['This page', 'doesn’t exist ', 'or it moved'],
  cta: 'Back to home',
};

export const inicio: typeof ES.inicio = {
  hero: {
    marca: 'Roda',
    lector: 'Roda, web design and development studio',
    linea: 'We design and build custom websites.',
    ficha: 'Web design and development studio',
    firma: 'Giuli & Facu · Buenos Aires',
    hablemos: 'Let’s talk',
    verTrabajos: 'See our work',
  },
  estudio: {
    titulo: 'Do you have a business or a brand?',
    frase: 'A website is much more than something pretty.\nIt’s {0}, {1} and {2}.',
    claves: [
      { palabra: 'trust', nota: 'People take you seriously from the first click.' },
      { palabra: 'convenience', nota: 'They find everything without having to message you.' },
      { palabra: 'personality', nota: 'It looks like your brand, not like anyone else.' },
    ],
    cta: 'About us',
    foto: 'Giuliana and Facundo, hugging and smiling, with a tree behind them',
    video: 'A person made of pixels works at a desk, builds a website and ends up spelling Roda',
  },
  trabajos: { titulo: 'Work', verTodos: 'See all projects' },
  probar: {
    titulo: 'No two alike',
    bajada: 'These are our websites, working. Scroll and tap inside the screen.',
    elegir: 'Choose a website',
    pantalla: 'Working website',
    abrir: 'Open the full website',
  },
  niveles: {
    datos: [
      { nombre: 'You talk to Giuli and Facu', texto: 'From the first message to launch, no middlemen.' },
      { nombre: 'Unlimited changes', texto: 'Within what we agreed, until it looks the way you want.' },
      { nombre: 'Half and half', texto: 'Half when we start and the rest when we deliver.' },
      { nombre: 'Everything in your name', texto: 'The domain, the hosting and the website are yours.' },
    ],
    titulo: 'What your website costs',
    proceso: 'We listen, show you how it will look before we build it, build it and publish it. Unlimited changes within what we agreed.',
    verDetalle: 'See what each one includes',
  },
  final: { titulo: 'Shall we make yours?', cta: 'Let’s talk', whatsapp: 'or message us on WhatsApp' },
};
