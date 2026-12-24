/**
 * Todo el copy de la web, en español (el original). Tono: rioplatense, voseo, cero jerga técnica.
 * guion.en.ts y guion.pt.ts tienen exactamente la misma forma. Los textos con {algo} son plantillas: se completan con rellenar().
 */

export const loader = {
  frase: 'Todo empieza con una historia.',
  presenta: 'Roda presenta',
};

/** Títulos y descripciones de cada página (lo que ve Google y lo que aparece al compartir el link) */
export const metas = {
  inicio: { titulo: 'Roda — Estudio web', descripcion: 'Roda es Giuliana y Facundo, un estudio de diseño y desarrollo web de Buenos Aires. Diseñamos y programamos cada web desde cero.' },
  precios: { titulo: 'Precios — Roda', descripcion: 'Landing US$ 400, Multisección US$ 550, Tienda desde US$ 650. Mirá qué trae cada una, sin letra chica.' },
  contacto: { titulo: 'Contacto — Roda', descripcion: 'Contanos qué buscás: una landing, una web multisección, una tienda online o un sistema a medida. Te respondemos enseguida.' },
  nosotros: { titulo: 'Nosotros — Roda', descripcion: 'Roda es Giuliana y Facundo: pareja, socios y desarrolladores web de Buenos Aires.' },
  proyectos: { titulo: 'Proyectos — Roda', descripcion: 'Webs que hicimos: MUDA, Emme Digital, Eber, Craft Studio, Fidalgo Select, Unik, The Magical Duo y Newave.' },
  privacidad: { titulo: 'Privacidad — Roda', descripcion: 'Qué datos guarda Roda cuando nos escribís y para qué los usamos.' },
  caso: '{titulo} — Roda',
  error: 'Página no encontrada — Roda',
  empresa: 'Estudio de diseño y desarrollo web de Buenos Aires, para clientes de todo el mundo: landings, webs multisección y tiendas online.',
};

/** Textos chicos de la interfaz: menú, avisos para lectores de pantalla, pie */
export const ui = {
  principal: 'Principal',
  /** El link escondido que aparece con Tab: salta el menú */
  saltar: 'Ir al contenido',
  navegacion: 'Navegación',
  abrirMenu: 'Abrir menú',
  cerrarMenu: 'Cerrar menú',
  volverInicio: 'Roda, volver al inicio',
  estudio: 'Roda — Estudio web',
  desde: 'De Buenos Aires al mundo',
  idioma: 'Idioma',
  /** El selector de idioma es un menú de subtítulos, como en el streaming */
  subtitulos: 'Subtítulos',
  cambiarIdioma: 'Idioma: {idioma}. Cambiar',
  creditosPie: 'Créditos',
  escribinos: 'Escribinos',
  seguinos: 'Seguinos',
  mira: 'Mirá',
  contacto: 'Contacto',
  privacidad: 'Privacidad',
  /** Al lado de un testimonio que no está en su idioma original */
  traducido: 'Traducido del español',
  /** Las críticas largas se cortan con … y se abren con este botón */
  leerMas: 'Leer más',
  leerMenos: 'Leer menos',
  sonido: 'Sonido de la web',
  webDe: 'Web de {marca}',
  estreno: 'Tu estreno',
};

export const nav = {
  proyectos: 'Proyectos',
  nosotros: 'Nosotros',
  precios: 'Precios',
  atajo: 'Hablemos',
};

/** El menú «Servicios» (solo en español): reemplaza a Precios y separa las webs de marca y redes. */
export const navServicios = {
  titulo: 'Servicios',
  webs: { nombre: 'Webs y sistemas', detalle: 'Landing, multisección, tienda y a medida' },
  marca: { nombre: 'Marca y redes', detalle: 'Logo, Instagram y publicaciones' },
  combos: { nombre: 'Combos', detalle: 'Armá el tuyo con web y marca' },
};

export const proyectosPagina = {
  titulo: 'Proyectos seleccionados',
  /** La palabra gigante del encabezado de /proyectos */
  palabra: 'Proyectos',
  bajada: 'Cada una, hecha a medida para su marca. Estas son algunas de las que ya hicimos.',
  pregunta: '¿Qué hacés?',
  ayuda: 'Elegí tu rubro y te mostramos primero lo más cercano a vos.',
  todos: 'Todos',
  cerca: 'Cerca de lo tuyo',
  verCaso: 'Ver el caso',
  verEnVivo: 'Ver en vivo',
  otraPestana: '(se abre en otra pestaña)',
  siguiente: 'Siguiente proyecto',
  /** El cierre de cada caso: la invitación a escribir, antes del siguiente */
  quiero: { titulo: '¿Querés una así para tu marca?', cta: 'Hablemos', whatsapp: 'o escribinos por WhatsApp' },
  volverAtras: 'Volver',
  enCelular: '(En el celular)',
  portadaDe: 'Portada de la web de {titulo}',
  pantallaDe: '{titulo}, pantalla {n}',
  celularDe: '{titulo} en el celular',
  mostrandoPrimero: 'Mostrando primero proyectos de {rubro}',
  ficha: { rubro: 'Rubro', anio: 'Año', rol: 'Qué hicimos', genero: 'Qué es' },
  secciones: { cliente: 'El cliente', desafio: 'Qué necesitaba', solucion: 'Qué hicimos', destacados: 'Detalles', deCerca: 'Su marca', resultado: 'Resultado' },
  /** Los créditos al pie de cada afiche de proyecto */

};

/** Los rubros, como se leen en los botones (los ids están en story/opciones.ts) */
export const rubros = {
  gastronomia: 'Gastronomía',
  moda: 'Moda',
  salud: 'Salud y bienestar',
  servicios: 'Servicios profesionales',
  arte: 'Arte y diseño',
  otro: 'Otros',
};

export const creativos = {
  pregunta: '¿Diseñás o manejás marcas?',
  cta: 'Trabajemos juntos',
  mensaje: 'Diseño o manejo marcas y quiero trabajar con Roda.',
};

export const creditos = {
  intro: 'Roda es',
  nombres: [
    { nombre: 'Giuliana', rol: 'Dirección · Desarrollo' },
    { nombre: 'Facundo', rol: 'Dirección · Desarrollo' },
  ],
  y: 'y',
  lema: ['Pareja y socios.', 'Una misma mirada.'],
  ficha: [
    ['Diseño y desarrollo', 'Giuliana y Facundo'],
    ['Hecha', 'A mano, sin plantillas'],
    ['Duración', 'Lo que tardes en bajar'],
  ],
};

export const cierre = {
  rotulo: ['05', 'El estreno'],
  pregunta: '¿Cómo se llama tu marca?',
  ayuda: 'Escribila y mirá tu afiche de estreno.',
  placeholder: 'Tu marca',
  cta: 'Hablemos',
  descargar: 'Descargar afiche',
  estiloEtiqueta: 'Estilo',
  estilos: { estreno: 'Estreno', cartel: 'Cartel', autor: 'Autor' },
  colorEtiqueta: 'Color',
  colores: { rosa: 'Rosa', amarillo: 'Amarillo', azul: 'Azul', rojo: 'Rojo', verde: 'Verde' },
  compartir: 'Compartir',
  alternativa: 'o escribinos a',
  formulario: 'O contanos más en el formulario',
  /** El mail que se arma con el link de abajo del afiche */
  mail: {
    asunto: 'La historia de {marca}',
    asuntoSinMarca: 'Mi historia',
    cuerpo: 'Hola Roda, soy de {marca}. Queremos empezar a contar nuestra historia.',
    cuerpoSinMarca: 'Hola Roda, quiero contarles mi historia.',
  },
  /** Para lectores de pantalla: lo que muestra el afiche */
  descripcion: 'Afiche de estreno: Roda presenta {marca}. {antes}. {genero}{estreno} {soloEn} {dominio}.',
  /** Lo que dice el afiche, de arriba hacia abajo */
  afiche: {
    presenta: 'presenta',
    antes: 'Una historia que todavía no contamos',
    historiaPara: 'Una historia para que {objetivo}',
    /** Lo que respondiste en la web cambia el afiche: para qué es, si es un reestreno y el género */
    paraQue: { escriba: 'te escriban', compre: 'te compren', reserve: 'te reserven', vea: 'vean tu trabajo' },
    reestreno: 'Reestreno',
    genero: 'Género',
    vacio: 'Tu marca',
    creditos: [
      ['Una producción', 'Roda'],
      ['Dirigida por', 'vos'],
      ['Guion', 'tu historia'],
      ['Diseño y desarrollo', 'Giuliana y Facundo'],
      ['Con la participación especial de', 'tus clientes'],
    ],
    proximamente: 'Próximamente',
    soloEn: 'solo en',
    dominio: 'tumarca.com',
  },
  postCreditos: 'Si llegaste hasta acá, ya sabés que nos gustan los buenos finales. Empecemos el tuyo.',
};

export const planes = {
  moneda: 'US$',
  /** Para los planes con varias opciones (Tienda): «Desde US$ 550» */
  desde: 'Desde',
  /** incluye: la línea corta de la home, alineada con la lista de /precios (que tienen el detalle completo) */
  lista: [
    { id: 'landing', nombre: 'Landing', precio: 400, incluye: 'Una sola página que se recorre bajando: quién sos, qué hacés y cómo contactarte. Ideal si estás arrancando o lanzás algo puntual.' },
    { id: 'multiseccion', nombre: 'Multisección', precio: 550, incluye: 'Una web con menú y hasta 5 páginas. Por ejemplo: Inicio, Servicios, Trabajos, Nosotros y Contacto. Ideal si tenés varios servicios o trabajos para mostrar.' },
    { id: 'tienda', nombre: 'Tienda', precio: 850, desde: 650, incluye: 'La gente elige, paga online y vos cargás los productos desde un panel. Desde cero, o en Shopify o Tiendanube.' },
  ],
  todas: ['Diseño propio', 'Cambios sin límite sobre lo acordado', 'Online en 1 a 2 semanas (Tienda, 2 a 4)', 'Mantenimiento opcional desde US$ 27/mes'],
  verTodo: 'Ver qué incluye cada plan',
  adicionales: {
    rotulo: 'Adicionales',
    titulo: 'Sumale lo que necesites',
    lista: [
      { nombre: 'Panel propio', detalle: 'Subís tus proyectos, productos y novedades sin depender de nadie', nota: 'Para Landing y Multisección. En Tienda ya viene incluido.', precio: 200 },
      { nombre: 'Turnos y reservas', detalle: 'Te reservan solos, a cualquier hora', precio: 135 },
      { nombre: 'Otro idioma', detalle: 'Tu web también en inglés, o el que necesites', nota: 'Precio por cada idioma. Incluye los textos de la web; los productos de una Tienda se traducen aparte.', precio: 110 },
    ],
  },
  /**
   * Tiendas sobre Shopify o Tiendanube: solo con diseño propio hecho con código, nunca una plantilla configurada.
   * El plan de la plataforma lo paga el cliente aparte: no mostramos cifras porque cambian, solo el link a sus planes.
   */
  plataformas: [
    {
      id: 'shopify', nombre: 'Shopify', precio: 650,
      ideal: 'Ideal si querés vender también fuera de Argentina y crecer con el tiempo.',
      clave: ['Diseño propio, hecho con código', 'Panel de Shopify para tus productos', 'Envíos configurados'],
      detalle: 'Tu tienda en Shopify con un diseño hecho para tu marca, no una plantilla. Te enseñamos a usar el panel.',
      aviso: 'No incluye el plan de Shopify, que pagás aparte a tu nombre.',
      enlace: { texto: 'Ver planes de Shopify', url: 'https://www.shopify.com/ar/precios' },
      mantenimiento: 40,
    },
    {
      id: 'tiendanube', nombre: 'Tiendanube', precio: 650,
      ideal: 'Ideal si vendés en Argentina y querés pagar todo en pesos.',
      clave: ['Diseño propio, hecho con código', 'Panel de Tiendanube para tus productos', 'Envíos configurados'],
      detalle: 'Si ya vendés en Tiendanube, no te mudás: rediseñamos tu tienda y quedan tus productos, clientes y pedidos.',
      aviso: 'No incluye el plan de Tiendanube, que pagás aparte a tu nombre. Para el diseño propio hace falta un plan con acceso al código.',
      enlace: { texto: 'Ver planes de Tiendanube', url: 'https://www.tiendanube.com/planes-y-precios' },
      mantenimiento: 40,
    },
  ],
  /** A medida: el primero de la lista de /precios, en tinta. Los ejemplos van en el texto (sin opciones para elegir). */
  aMedida: {
    rotulo: 'A medida',
    titulo: '¿Lo tuyo no entra en ningún plan?',
    texto: 'Sistemas para tu negocio, como turnos con seña, el stock de tu local o un portal para seguir pedidos. También webs de más de 10 páginas.',
    /** La línea corta de la home (Cómo trabajamos) */
    corto: 'Sistemas para tu negocio y webs de más de 10 páginas. Lo pensamos juntos y te pasamos un presupuesto.',
    precio: 'A consulta',
    cta: 'Contanos qué necesitás',
  },
  dominio: {
    pregunta: '¿Y el dominio y el hosting?',
    respuestas: [
      'El dominio (tumarca.com) lo comprás vos y queda a tu nombre. Sale aprox. US$ 10 a US$ 15 por año (un .com.ar, menos). Te guiamos en la compra.',
      'El mail con tu dominio (vos@tumarca.com) se contrata aparte, en Google Workspace o Zoho, desde US$ 1 a US$ 7 por mes por casilla. Te ayudamos a configurarlo.',
      'El hosting, donde vive tu web, en la mayoría de los casos es gratis. Si tu proyecto necesita más, te lo decimos antes de arrancar.',
      'Las tiendas con base de datos y pagos online usan un hosting pago: va a tu nombre y lo pagás directo al proveedor, normalmente entre US$ 5 y US$ 20 por mes según el tráfico. Te lo avisamos antes de arrancar.',
    ],
  },
};

/**
 * La página /precios: los planes como la lista de precios de una galería, una franja por plan con lo que
 * define cada uno (para quién es, lo que trae y el precio) siempre a la vista.
 */
export const preciosPagina = {
  rotulo: 'Precios',
  titulo: ['Cuánto sale', 'tu web'],
  bajada: 'Todas las diseñamos desde cero. Lo que cambia entre una y otra es el tamaño.',
  rotulos: {
    planes: ['01', 'Los planes'],
    extras: ['02', 'Sumale'],
    preguntas: ['03', 'Preguntas'],
  },
  precio: 'Precio: {moneda} {precio}',
  /** Lo que define cada plan: va siempre a la vista en su franja */
  fichas: {
    landing: { ideal: 'Ideal si estás arrancando o lanzás algo puntual.', clave: ['1 página que se recorre bajando'], mantenimiento: 27 },
    multiseccion: { ideal: 'Ideal si tenés varios servicios o trabajos para mostrar.', clave: ['Hasta 5 páginas con menú', 'Página extra US$ 40'], mantenimiento: 34 },
    tienda: { ideal: 'Ideal si vendés productos.', clave: ['Carrito', 'Cobro online', 'Panel para cargar tus productos', 'Envíos automáticos'], detalle: 'En el panel cargás tus productos, precios, fotos, talles o colores y stock. Te enseñamos a usarlo: nosotros la probamos con productos de ejemplo y los reales los cargás vos.', mantenimiento: 48 },
  },
  /** Tienda: tres formas de hacerla (desde cero, Shopify o Tiendanube). Cada una se explica en un modal. */
  tienda: {
    opciones: 'Tres formas de hacerla',
    verMas: 'Qué incluye',
    cerrar: 'Cerrar',
    /** El mensaje que llega por WhatsApp desde el modal: ya dice qué tienda eligió */
    mensaje: 'Hola! Me interesa la tienda: {nombre}.',
    propia: {
      id: 'propia', nombre: 'Desde cero', precio: 850,
      ideal: 'Ideal si querés algo que las plataformas no hacen, sin pagar el plan de una.',
      aviso: 'Usa un hosting pago a tu nombre, normalmente entre US$ 5 y US$ 20 por mes según el tráfico.',
    },
  },
  /** El mantenimiento: opcional, por mes, con tope de cambios. PENDIENTE (Giuli/Facu): confirmar el tope de 4 cambios. */
  mantenimiento: {
    linea: 'Mantenimiento opcional: US$ {precio}/mes',
  },
  /** Lo que traen todas las webs */
  creditos: {
    titulo: 'Todas incluyen',
    lista: [
      ['Diseño', 'Propio, hecho a mano'],
      ['Pantallas', 'Celu, tablet y compu'],
      ['Contacto', 'Botones a WhatsApp y formulario'],
      ['Cambios', 'Sin límite sobre lo acordado'],
      ['Entrega', 'En 1 a 2 semanas (Tienda, 2 a 4)'],
      ['Garantía', '30 días de arreglos después de publicarla'],
      ['Dónde vive tu web', 'Gratis en la mayoría de los casos'],
      ['Google', 'La preparamos para que Google la encuentre'],
      ['Todo a tu nombre', 'La dirección (tu .com), el lugar donde vive y la web'],
    ],
    aviso: 'Sin letra chica.',
  },
  /**
   * El precio real es en dólares; el interruptor muestra cuánto sale hoy en moneda local.
   * tipo: 'ars' (DolarApi, dólar oficial), 'brl' (Frankfurter) o '' (sin interruptor).
   */
  moneda: {
    tipo: 'ars',
    etiqueta: 'Ver cuánto sale hoy en pesos',
    hoy: 'Hoy: $ {valor}',
    /** Con la moneda prendida, el precio en pesos va grande y el de dólares queda chico debajo */
    simbolo: '$',
    sigla: 'ARS',
    referencia: 'Precio fijo: US$ {valor}',
    cotizacion: 'Dólar oficial $ {valor} · {fecha}',
  },
  pedir: 'Quiero esta',
  ejemplo: 'Por ejemplo, {titulo}',
  preguntas: [
    { p: '¿Tengo que pagar algo por mes?', r: ['En general, no. Pagás tu web una sola vez. El hosting, en la mayoría de los casos, es gratis, y el dominio (tumarca.com) se renueva una vez por año, a tu nombre.', 'La excepción son las tiendas con base de datos y pagos online: usan un hosting pago, a tu nombre, que le pagás directo al proveedor (normalmente entre US$ 5 y US$ 20 por mes, según el tráfico). Te lo avisamos antes de arrancar.', 'Si elegís una tienda en Shopify o Tiendanube, el plan de la plataforma lo pagás vos, a tu nombre, directo a ellos.', 'Si querés que sigamos actualizando tu web, hay un mantenimiento mensual totalmente opcional: Landing US$ 27, Multisección US$ 34 y Tienda US$ 48, con hasta 4 cambios por mes. Sin permanencia: lo das de baja cuando quieras.'] },
    { p: '¿Cómo se paga?', r: ['La mitad al arrancar y la otra mitad cuando te entregamos la web. En dólares o su equivalente en pesos.'] },
    { p: '¿Y si no me gusta cómo queda?', r: ['La cambiamos. No hay un límite de rondas de cambios sobre lo que acordamos: trabajamos hasta que quede perfecta para vos.', 'Si querés sumar algo nuevo (una sección, una página o una función que no estaba), te lo presupuestamos aparte antes de hacerlo.'] },
    { p: '¿Tengo que tener los textos y las fotos?', r: ['Lo ideal es que sí: nadie cuenta tu marca mejor que vos. Si no los tenés, podemos usar imágenes de internet y escribir los textos con inteligencia artificial.', 'En una Tienda, las fotos de los productos tienen que ser tuyas: la fotografía no está incluida.'] },
    { p: '¿La pasarela de pagos cobra algo?', r: ['Sí, una comisión por cada venta, que no es nuestra: según el país y el medio de pago, suele estar entre el 3% y el 7%. La cuenta (Mercado Pago, Stripe, PagSeguro u otra) la abrís vos, a tu nombre, y la plata de cada venta te llega directo.'] },
    { p: '¿Cómo funcionan los envíos?', r: ['Están incluidos en la Tienda. Tu cliente calcula el envío con su código postal, lo paga al terminar la compra y la etiqueta se genera sola.', 'Se conecta con el correo o la plataforma de envíos de tu país (Correo Argentino, Andreani, Correios/Melhor Envio, etc.). La cuenta va a tu nombre y necesita saldo para comprar las etiquetas.'] },
    {
      p: '¿Voy a aparecer primero en Google?',
      r: [
        'No de entrada, y desconfiá de quien te lo prometa. Lo que hacemos es SEO técnico e indexación: tu web sale rápida, con títulos y descripciones pensados para Google, y la damos de alta para que Google sepa que existe.',
        'Esa es la base, pero no te posiciona sola. Subir en búsquedas como “pastelería en Palermo” lleva tiempo, contenido y, muchas veces, publicidad.',
      ],
    },
    { p: '¿Y el dominio y el hosting?', r: planes.dominio.respuestas },
    { p: '¿Puedo actualizar la web yo?', r: ['Sí. En la Tienda el panel ya viene incluido: cargás tus productos, precios y stock cuando quieras. En Landing y Multisección, sumás el Panel propio y subís tus proyectos y novedades sin depender de nadie. Y si preferís que lo hagamos nosotros, está el mantenimiento opcional.'] },
  ],
  final: {
    titulo: '¿Hacemos la tuya?',
    texto: 'Contanos de tu marca y te decimos cuál te conviene.',
    cta: 'Hablemos',
    whatsapp: 'o escribinos por WhatsApp',
  },
};

/**
 * La página /marca-y-redes (solo en español): lo que hace Abru. Va aparte de las webs para no mezclar los trabajos.
 * Cada servicio arranca con la pregunta del cliente, que es lo que reconoce; el nombre del servicio viene después.
 */
export const marcaPagina = {
  meta: { titulo: 'Marca y redes — Roda', descripcion: 'Te hacemos el logo, te arreglamos el Instagram y te armamos las publicaciones. Desde US$ 170.' },
  titulo: ['Marca', 'y redes'],
  bajada: 'Te hacemos el logo, te arreglamos el Instagram y, si querés, también te armamos las publicaciones.',
  servicios: 'Servicios de marca y redes',
  incluye: 'Qué incluye {nombre}',
  lista: [
    { id: 'identidad', pregunta: '¿Estás creando tu marca?', nombre: 'Identidad', precio: 290, periodo: '', incluye: ['Logo e isotipo', 'Los colores y las letras de tu marca', 'Un manual corto para que sepas cómo usar todo', 'Foto de perfil y 5 portadas de destacadas', 'Tu perfil de Instagram listo para arrancar'], nota: '' },
    { id: 'perfil', pregunta: '¿Tenés marca pero no se nota?', nombre: 'Perfil', precio: 170, periodo: '', incluye: ['Tu perfil ordenado y con la imagen de tu marca', '10 portadas de destacadas', '5 plantillas que podés editar y publicar vos', 'Consejos para que lo que subas se vea bien'], nota: '' },
    { id: 'contenido', pregunta: '¿Querés que tu marca crezca?', nombre: 'Contenido', precio: 290, periodo: 'por mes, mínimo 3 meses', incluye: ['Un plan de qué publicar y qué día', '4 carruseles y 4 reels por mes', 'Los textos de cada publicación'], nota: 'Si querés hacer anuncios, los presupuestamos aparte.' },
  ],
  pedir: 'Quiero este',
  /** Cómo llega el mensaje, en el formulario */
  mensaje: 'Hola, quiero saber más sobre {nombre}.',
  aMedida: { pregunta: '¿No sabés por dónde empezar?', nombre: 'A medida', texto: 'Escribinos igual y vemos juntos qué te conviene hacer primero.', precio: 'A consulta', cta: 'Escribinos', mensaje: 'Hola, tengo una marca y no sé por dónde empezar.' },
  quien: { nombre: 'Abru', rol: 'Diseño de comunicación visual', texto: 'Identidad, editorial, ilustración, UX/UI y fotografía', alt: 'Retrato de Abru en trama de puntos' },
  condiciones: {
    titulo: 'Pagos y cambios',
    lista: [
      ['Identidad y Perfil', 'Pagás la mitad al arrancar y la otra mitad cuando te lo entregamos. Podés pedir todos los cambios que quieras sobre lo que acordamos.'],
      ['Contenido', 'Se paga al empezar cada mes. Podés pedir cambios hasta dos veces por publicación.'],
    ],
  },
  final: { titulo: '¿Empezamos?', cta: 'Hablemos', whatsapp: 'o escribinos por WhatsApp', mensajeWhatsapp: 'Hola! Quiero consultar por marca y redes.', web: '¿También te falta la web?', verWebs: 'Mirá los combos' },
};

/** El staff, en /nosotros debajo de la foto de Giuli y Facu (solo en español). El texto es el de Abru, textual de su portfolio: no reescribirlo. */
export const staff = {
  titulo: 'Staff de Roda',
  personas: [
    { nombre: 'Abru', rol: 'Diseño de comunicación visual', texto: 'Me interesa abordar el diseño desde una perspectiva integral, aportando creatividad y pensamiento estratégico para que cada marca pueda transmitir su esencia y generar una identidad con la que las personas se sientan identificadas.', alt: 'Abru sonriendo, apoyada en una puerta de persianas', link: 'Ver marca y redes' },
  ],
};

/**
 * La página /combos (solo en español): cada uno elige su web y le suma lo de marca que necesite. El precio es la suma.
 */
export const combos = {
  meta: { titulo: 'Combos — Roda', descripcion: 'Armá tu combo: elegí tu web, sumale identidad o perfil y mirá cuánto sale.' },
  titulo: ['Web', 'marca'],
  lector: 'Armá tu combo',
  bajada: 'Elegí tu web y sumale lo que te falte. Cuanto más sumás, menos pagás por cada cosa.',
  web: 'Tu web',
  marca: 'Lo que le sumás',
  /** Lo que viene elegido al entrar (ids de planes y de marcaPagina) */
  inicial: { web: 'multiseccion', marca: ['identidad'] },
  tuCombo: 'Tu combo',
  /** El % de descuento sobre el total, según cuántas cosas de marca suman (0, 1 o 2) */
  descuentos: [0, 10, 15],
  /** Las tres tiendas, que se abren al tocar Tienda. corto: en la lista; nombre: en el total y el mensaje. Los precios salen de planes */
  tiendas: {
    pregunta: '¿Dónde querés tu tienda?',
    shopify: { corto: 'Shopify', nombre: 'Tienda en Shopify' },
    tiendanube: { corto: 'Tiendanube', nombre: 'Tienda en Tiendanube' },
    cero: { corto: 'Desde cero', nombre: 'Tienda desde cero' },
  },
  /** Acá no se explica cada servicio: para eso están sus páginas */
  verWebs: 'Ver qué incluye cada web',
  verMarca: 'Ver qué incluye cada uno',
  /** Contenido se paga todos los meses: no entra en el combo, se contrata aparte */
  contenido: { pregunta: '¿También querés que te armemos las publicaciones?', link: 'Mirá Contenido, que es por mes' },
  menos: '{n}% menos',
  mensaje: 'Hola, quiero este combo: {combo}.',
  pedir: 'Quiero este combo',
  final: { titulo: '¿Empezamos?', cta: 'Hablemos', whatsapp: 'o escribinos por WhatsApp', mensajeWhatsapp: 'Hola! Quiero consultar por los combos de web y marca.' },
  /** La línea que lleva a los combos desde /precios */
  desdePrecios: { pregunta: '¿También te falta el logo o el Instagram?', link: 'Mirá los combos' },
};

/**
 * La página /contacto: un formulario corto para saber qué busca cada persona antes de hablar.
 * Se envía al mail de Roda con Web3Forms. Después de enviar, se puede agendar la llamada (Cal.com).
 */
export const contactoPagina = {
  rotulo: 'Contacto',
  titulo: ['Contanos', 'qué buscás'],
  bajada: 'Son dos minutos. Con esto llegamos a la charla sabiendo qué necesitás.',
  tipos: {
    pregunta: '¿Qué estás buscando?',
    opciones: [
      { id: 'web', nombre: 'Una web' },
      { id: 'tienda', nombre: 'Una tienda online' },
      { id: 'sistema', nombre: 'Un sistema' },
      { id: 'marca', nombre: 'Marca y redes' },
      { id: 'combo', nombre: 'Un combo' },
      { id: 'nose', nombre: 'Todavía no sé' },
    ],
  },
  ideas: { etiqueta: '¿Qué te gustaría resolver?', ayuda: 'Por ejemplo: hoy anoto los turnos en una planilla y se me pisan.' },
  nombre: { etiqueta: 'Tu nombre', placeholder: 'Cómo te llamás' },
  marca: { etiqueta: 'Tu marca, web o Instagram', placeholder: 'Opcional' },
  contacto: { etiqueta: 'Tu WhatsApp o mail', placeholder: 'Para poder responderte' },
  mensaje: { etiqueta: 'Contanos un poco, o preguntanos lo que quieras', placeholder: 'Qué hacés, qué necesitás, qué dudas tenés…' },
  /** La llamada se agenda en el "¡Listo!", después de enviar (Cal.com) */
  agenda: {
    cta: 'Agendar una llamada',
    otros: { titulo: '¿Querés adelantar la charla?', texto: 'Elegí un horario de 30 minutos y lo vemos juntos por videollamada.' },
    sistema: { titulo: 'Para pasarte un presupuesto, charlemos 30 minutos.', texto: 'Elegí el horario que te quede cómodo y entendemos bien lo que necesitás.' },
  },
  falta: 'Contanos qué buscás, tu nombre y cómo responderte.',
  faltan: { tipo: 'Elegí una opción.', nombre: 'Falta tu nombre.', contacto: 'Falta cómo responderte.' },
  enviarMail: 'Enviar',
  enviando: 'Enviando…',
  privacidad: { texto: 'Usamos tus datos solo para responderte.', link: 'Privacidad' },
  despues: {
    titulo: 'Qué pasa después',
    pasos: [
      'Leemos tu consulta y te respondemos por WhatsApp o mail.',
      'Si querés, charlamos 30 minutos por videollamada.',
      'Te pasamos la propuesta y, si te cierra, arrancamos.',
    ],
  },
  exito: {
    titulo: '¡Listo!',
    texto: 'Gracias, {nombre}. Ya nos llegó tu consulta: te escribimos pronto.',
    whatsapp: '¿Querés hablar ya? Abrí WhatsApp',
  },
  errorEnvio: 'No pudimos enviarlo. Probá de nuevo en un ratito: tus datos quedan cargados.',
  directo: '¿Preferís WhatsApp?',
  directoCta: 'Escribinos directo',
  /** Cómo llega el mensaje (WhatsApp y el resumen para Cal.com). Los mails a Roda van siempre en español. */
  lineas: {
    hola: '¡Hola Roda! Soy {nombre}{marca}.',
    holaMarca: ', de {marca}',
    busco: 'Busco: {tipo}.',
    resolver: 'Me gustaría resolver: {texto}',
    contacto: 'Me contactan por: {dato}',
  },
};

/** La crítica dice: los fragmentos de los testimonios en la home, antes de la cartelera */
export const laCritica = { titulo: 'Lo que dicen', completo: 'Lo que dicen nuestros clientes' };

export const nosotros = {
  bajo: 'Pareja y socios',
  grande: 'Nosotros',
  proceso: 'Cómo trabajamos',
  rotulo: ['Nosotros', 'Los créditos'],
  bajada: 'Somos Giuli y Facu. Somos pareja y hacemos webs juntos. Nos gusta que cada web sea distinta, por eso las diseñamos y las programamos desde cero. Si nos escribís, te contestamos nosotros.',
  /** {n}: cuántas webs hay en /proyectos. Los nombres salen de content/proyectos.ts */
  hicimos: { titulo: 'Lo que ya hicimos', texto: 'Publicamos {n} webs para marcas reales:', verTodos: 'Ver todos los proyectos' },
  foto: { alt: 'Giuliana y Facundo, abrazados y sonriendo, con un árbol detrás', pie: ['(Fotograma) Giuliana y Facundo', '2026'] },
  equipo: {
    titulo: 'Quiénes somos',
    personas: [
      { nombre: 'Giuli', rol: 'Diseño, desarrollo e inteligencia artificial', alt: 'Retrato de Giuli hecho de cuadraditos, sonriendo' },
      { nombre: 'Facu', rol: 'Diseño y desarrollo', alt: 'Retrato de Facu hecho de cuadraditos, sonriendo' },
    ],
  },
  filmamos: ['¿Hacemos', 'la tuya?'],
  cta: 'Hablemos',
};

/** La página de privacidad. **así** va en negrita y {mail} es el link al mail. */
export const privacidad = {
  rotulo: 'Privacidad',
  titulo: 'Tus datos, cuidados',
  parrafos: [
    'Cuando completás el formulario de contacto, nos llegan los datos que escribiste: tu nombre, tu WhatsApp o mail, tu marca, tu web y tu mensaje. Si agendás una llamada, Cal.com nos pasa tu nombre, tu mail y el horario elegido.',
    '**Los usamos solo para responderte** y, si trabajamos juntos, para hacer tu web. No los vendemos, no los compartimos con nadie para publicidad y no te sumamos a ninguna lista de correo.',
    'Para recibirlos usamos dos servicios: Web3Forms (el formulario nos llega por mail) y Cal.com (la agenda de reuniones). La web está alojada en Cloudflare. No usamos cookies de publicidad ni de seguimiento.',
    'Podés pedirnos ver, corregir o borrar tus datos cuando quieras escribiendo a {mail}. Es tu derecho según la Ley 25.326 de Protección de Datos Personales.',
  ],
};

/** La 404 */
export const error404 = {
  rotulo: 'Página no encontrada',
  titulo: ['Esta página', 'no existe ', 'o se mudó'],
  cta: 'Volver al inicio',
};

/**
 * La home nueva (rediseño 2026-10-25): la obra primero, texto llano y sin vocabulario de cine.
 * Va en este orden: la O (y la sección Estudio), la galería de trabajos, lo que dicen los clientes,
 * cómo trabajamos, escribí tu marca y el final.
 */
export const inicio = {
  hero: {
    marca: 'Roda',
    /** Lo que lee un lector de pantalla en el título (las letras grandes son el logo) */
    lector: 'Roda, estudio de diseño y desarrollo web',
    linea: 'Diseñamos y programamos webs a medida.',
    /** La ficha del hero: qué somos y quiénes (al lado va la hora de Buenos Aires) */
    ficha: 'Estudio de diseño y desarrollo web',
    firma: 'Giuli y Facu · Buenos Aires',
    hablemos: 'Hablemos',
    verTrabajos: 'Ver trabajos',
  },
  estudio: {
    titulo: '¿Tenés un negocio o un emprendimiento?',
    /** La respuesta (\n = salto de renglón en compu): cada {n} es una palabra que, al pasar el mouse o tocarla, muestra su nota abajo */
    frase: 'Una web es mucho más que algo lindo.\nEs {0}, {1} y {2}.',
    claves: [
      { palabra: 'confianza', nota: 'Te toman en serio desde el primer clic.' },
      { palabra: 'practicidad', nota: 'Encuentran todo sin tener que escribirte.' },
      { palabra: 'personalidad', nota: 'Se ve como tu marca, no como cualquiera.' },
    ],
    cta: 'Quiénes somos',
    foto: 'Giuliana y Facundo, abrazados y sonriendo, con un árbol detrás',
    /** Para lectores de pantalla: lo que pasa en el video del banner */
    video: 'Una persona hecha de píxeles trabaja en su escritorio: arma una web y termina diciendo Roda',
  },
  trabajos: { titulo: 'Trabajos', verTodos: 'Ver todos los trabajos' },
  /** Escribí tu marca: el que duda escribe el nombre de su marca y ve una portada con su nombre. Los datos son cosas que ya cumplimos. */
  probar: {
    titulo: 'Ninguna igual a otra',
    bajada: 'Son nuestras webs, funcionando. Scrolleá y tocá adentro de la pantalla.',
    elegir: 'Elegí una web',
    pantalla: 'Web funcionando',
    abrir: 'Abrir la web entera',
  },
  niveles: {
    titulo: 'Cuánto sale tu web',
    proceso: 'Nos contás qué necesitás: una web, un logo o las dos cosas. Te mostramos cómo va a quedar antes de hacerlo y lo ajustamos con vos.',
    verDetalle: 'Ver qué incluye cada una',
  },
  final: { titulo: '¿Hacemos la tuya?', cta: 'Hablemos', whatsapp: 'o escribinos por WhatsApp' },
};
