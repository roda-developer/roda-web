/**
 * Todo o texto do site, em português do Brasil. Adaptado (não traduzido ao pé da letra) de guion.ts: mesma forma,
 * mesmo humor, escrito como um brasileiro diria. {marcadores} são preenchidos com rellenar().
 */
import type * as ES from './guion';

export const loader: typeof ES.loader = {
  frase: 'Toda marca começa com uma história.',
  presenta: 'Roda apresenta',
};

export const metas: typeof ES.metas = {
  inicio: { titulo: 'Roda — Estúdio web', descripcion: 'A Roda é Giuliana e Facundo, um estúdio de design e desenvolvimento web de Buenos Aires. Criamos e programamos cada site do zero.' },
  precios: { titulo: 'Preços — Roda', descripcion: 'Landing US$ 400, Multipágina US$ 550, Loja a partir de US$ 650. Veja o que cada um inclui, sem letras miúdas.' },
  contacto: { titulo: 'Contato — Roda', descripcion: 'Conte o que você procura: uma landing, um site multipágina, uma loja online ou um sistema sob medida. Respondemos rapidinho.' },
  nosotros: { titulo: 'Sobre — Roda', descripcion: 'A Roda é Giuliana e Facundo: casal, sócios e desenvolvedores web de Buenos Aires.' },
  proyectos: { titulo: 'Projetos — Roda', descripcion: 'Sites que fizemos: MUDA, Emme Digital, Eber, Craft Studio, Fidalgo Select, Unik, The Magical Duo e Newave.' },
  privacidad: { titulo: 'Privacidade — Roda', descripcion: 'Quais dados a Roda guarda quando você nos escreve e para que usamos.' },
  caso: '{titulo} — Roda',
  error: 'Página não encontrada — Roda',
  empresa: 'Estúdio de design e desenvolvimento web de Buenos Aires, para clientes do mundo todo: landings, sites multipágina e lojas online.',
};

export const ui: typeof ES.ui = {
  principal: 'Principal',
  saltar: 'Pular para o conteúdo',
  navegacion: 'Menu',
  abrirMenu: 'Abrir menu',
  cerrarMenu: 'Fechar menu',
  volverInicio: 'Roda, voltar ao início',
  estudio: 'Roda — Estúdio web',
  desde: 'De Buenos Aires para o mundo',
  idioma: 'Idioma',
  subtitulos: 'Legendas',
  cambiarIdioma: 'Idioma: {idioma}. Mudar',
  creditosPie: 'Créditos',
  escribinos: 'Escreva pra gente',
  seguinos: 'Siga a gente',
  mira: 'Veja',
  contacto: 'Contato',
  privacidad: 'Privacidade',
  traducido: 'Traduzido do espanhol',
  leerMas: 'Ler mais',
  leerMenos: 'Ler menos',
  sonido: 'Som do site',
  webDe: 'Site de {marca}',
  estreno: 'Sua estreia',
};

export const nav: typeof ES.nav = {
  proyectos: 'Projetos',
  nosotros: 'Sobre',
  precios: 'Preços',
  atajo: 'Vamos falar',
};

export const proyectosPagina: typeof ES.proyectosPagina = {
  titulo: 'Projetos selecionados',
  palabra: 'Projetos',
  bajada: 'Cada um feito sob medida para a sua marca. Estes são alguns dos que já fizemos.',
  pregunta: 'O que você faz?',
  ayuda: 'Escolha seu ramo e mostramos primeiro o que está mais perto de você.',
  todos: 'Todos',
  cerca: 'Perto do seu',
  verCaso: 'Ver o case',
  verEnVivo: 'Ver no ar',
  otraPestana: '(abre em outra aba)',
  siguiente: 'Próximo projeto',
  quiero: { titulo: 'Quer um assim para a sua marca?', cta: 'Vamos falar', whatsapp: 'ou fale com a gente no WhatsApp' },
  volverAtras: 'Voltar',
  enCelular: '(No celular)',
  portadaDe: 'Página inicial do site da {titulo}',
  pantallaDe: '{titulo}, tela {n}',
  celularDe: '{titulo} no celular',
  mostrandoPrimero: 'Mostrando primeiro projetos de {rubro}',
  ficha: { rubro: 'Ramo', anio: 'Ano', rol: 'O que fizemos', genero: 'O que é' },
  secciones: { cliente: 'O cliente', desafio: 'O que precisava', solucion: 'O que fizemos', destacados: 'Detalhes', deCerca: 'A marca', resultado: 'Resultado' },

};

export const rubros: typeof ES.rubros = {
  gastronomia: 'Gastronomia',
  moda: 'Moda',
  salud: 'Saúde e bem-estar',
  servicios: 'Serviços profissionais',
  arte: 'Arte e design',
  otro: 'Outros',
};

export const creativos: typeof ES.creativos = {
  pregunta: 'Você faz design ou cuida de marcas?',
  cta: 'Vamos trabalhar juntos',
  mensaje: 'Faço design ou cuido de marcas e quero trabalhar com a Roda.',
};

export const creditos: typeof ES.creditos = {
  intro: 'A Roda é',
  nombres: [
    { nombre: 'Giuliana', rol: 'Direção · Desenvolvimento' },
    { nombre: 'Facundo', rol: 'Direção · Desenvolvimento' },
  ],
  y: 'e',
  lema: ['Casal e sócios.', 'Um mesmo olhar.'],
  ficha: [
    ['Design e desenvolvimento', 'Giuliana e Facundo'],
    ['Feito', 'À mão, sem templates'],
    ['Duração', 'O tempo que você levar rolando'],
  ],
};

export const cierre: typeof ES.cierre = {
  rotulo: ['05', 'A estreia'],
  pregunta: 'Qual é o nome da sua marca?',
  ayuda: 'Escreva e veja seu pôster de estreia.',
  placeholder: 'Sua marca',
  cta: 'Vamos falar',
  descargar: 'Baixar pôster',
  estiloEtiqueta: 'Estilo',
  estilos: { estreno: 'Estreia', cartel: 'Cartaz', autor: 'Autor' },
  colorEtiqueta: 'Cor',
  colores: { rosa: 'Rosa', amarillo: 'Amarelo', azul: 'Azul', rojo: 'Vermelho', verde: 'Verde' },
  compartir: 'Compartilhar',
  alternativa: 'ou escreva para',
  formulario: 'Ou conte mais no formulário',
  mail: {
    asunto: 'A história de {marca}',
    asuntoSinMarca: 'Minha história',
    cuerpo: 'Oi, Roda! Sou da {marca}. Queremos começar a contar a nossa história.',
    cuerpoSinMarca: 'Oi, Roda! Quero contar a minha história.',
  },
  descripcion: 'Pôster de estreia: Roda apresenta {marca}. {antes}. {genero}{estreno} {soloEn} {dominio}.',
  afiche: {
    presenta: 'apresenta',
    antes: 'Uma história que ainda não contamos',
    historiaPara: 'Uma história para que {objetivo}',
    paraQue: { escriba: 'te escrevam', compre: 'comprem de você', reserve: 'reservem com você', vea: 'vejam seu trabalho' },
    reestreno: 'Reestreia',
    genero: 'Gênero',
    vacio: 'Sua marca',
    creditos: [
      ['Uma produção', 'Roda'],
      ['Dirigido por', 'você'],
      ['Roteiro', 'sua história'],
      ['Design e desenvolvimento', 'Giuliana e Facundo'],
      ['Com participação especial de', 'seus clientes'],
    ],
    proximamente: 'Em breve',
    soloEn: 'só em',
    dominio: 'suamarca.com',
  },
  postCreditos: 'Se você chegou até aqui, já sabe que a gente adora um bom final. Vamos começar o seu.',
};

export const planes: typeof ES.planes = {
  moneda: 'US$',
  desde: 'A partir de',
  lista: [
    { id: 'landing', nombre: 'Landing', precio: 400, incluye: 'Uma página só, que você percorre rolando: quem você é, o que faz e como falar com você. Ideal se você está começando ou lançando algo pontual.' },
    { id: 'multiseccion', nombre: 'Multipágina', precio: 550, incluye: 'Um site com menu e até 5 páginas. Por exemplo: Início, Serviços, Trabalhos, Sobre e Contato. Ideal se você tem vários serviços ou trabalhos para mostrar.' },
    { id: 'tienda', nombre: 'Loja', precio: 850, desde: 650, incluye: 'As pessoas escolhem, pagam online e você cadastra os produtos num painel. Do zero, ou na Shopify ou na Nuvemshop.' },
  ],
  todas: ['Design próprio', 'Ajustes sem limite sobre o combinado', 'No ar em 1 a 2 semanas (Loja, 2 a 4)', 'Manutenção opcional a partir de US$ 27/mês'],
  verTodo: 'Ver o que cada plano inclui',
  adicionales: {
    rotulo: 'Adicionais',
    titulo: 'Adicione o que precisar',
    lista: [
      { nombre: 'Painel próprio', detalle: 'Você sobe seus projetos, produtos e novidades sem depender de ninguém', nota: 'Para Landing e Multipágina. Na Loja já vem incluído.', precio: 200 },
      { nombre: 'Agendamentos', detalle: 'Reservam sozinhos, a qualquer hora', precio: 135 },
      { nombre: 'Outro idioma', detalle: 'Seu site também em inglês ou espanhol, ou no que você precisar', nota: 'Preço por idioma. Inclui os textos do site; os produtos de uma Loja são traduzidos à parte.', precio: 110 },
      {
        nombre: 'Envios automáticos',
        detalle: 'O cliente calcula o frete pelo CEP e a etiqueta é gerada sozinha quando ele paga.',
        nota: 'Para a Loja do zero. Integra com os Correios ou a plataforma de envios do seu país (Correios/Melhor Envio, Correo Argentino, Andreani etc.). O frete de cada envio é pago pelo comprador ao finalizar a compra. A conta na plataforma de envios fica no seu nome e precisa de saldo para comprar as etiquetas.',
        precio: 270,
      },
    ],
  },
  plataformas: [
    {
      id: 'shopify', nombre: 'Shopify', precio: 650,
      ideal: 'Ideal se você quer vender também fora do Brasil e crescer com o tempo.',
      clave: ['Design próprio, feito com código', 'Painel da Shopify para seus produtos'],
      detalle: 'Sua loja na Shopify com um design feito para a sua marca, não um modelo pronto. A gente te ensina a usar o painel.',
      aviso: 'Não inclui o plano da Shopify, que você paga à parte, no seu nome.',
      enlace: { texto: 'Ver planos da Shopify', url: 'https://www.shopify.com/br/precos' },
      mantenimiento: 40,
    },
    {
      id: 'tiendanube', nombre: 'Nuvemshop', precio: 650,
      ideal: 'Ideal se você vende no Brasil e quer pagar tudo em reais.',
      clave: ['Design próprio, feito com código', 'Painel da Nuvemshop para seus produtos'],
      detalle: 'Se você já vende na Nuvemshop, não precisa mudar: redesenhamos a sua loja e ficam seus produtos, clientes e pedidos.',
      aviso: 'Não inclui o plano da Nuvemshop, que você paga à parte, no seu nome. Para o design próprio é preciso um plano com acesso ao código.',
      enlace: { texto: 'Ver planos da Nuvemshop', url: 'https://www.nuvemshop.com.br/planos-e-precos' },
      mantenimiento: 40,
    },
  ],
  aMedida: {
    rotulo: 'Sob medida',
    titulo: 'O seu não cabe em nenhum plano?',
    texto: 'Sistemas para o seu negócio, como agendamentos com sinal, o estoque da sua loja ou um portal para acompanhar pedidos. Também sites com mais de 10 páginas.',
    /** La línea corta de la home (Cómo trabajamos) */
    corto: 'Sistemas para o seu negócio e sites com mais de 10 páginas. Pensamos juntos e mandamos um orçamento.',
    precio: 'Sob consulta',
    cta: 'Conte o que você precisa',
  },
  dominio: {
    pregunta: 'E o domínio e a hospedagem?',
    respuestas: [
      'Você compra o domínio (suamarca.com) e ele fica no seu nome. Custa em torno de US$ 10 a US$ 15 por ano (um .com.br, menos). A gente te orienta na compra.',
      'O e-mail com o seu domínio (voce@suamarca.com) é contratado à parte, no Google Workspace ou no Zoho, a partir de US$ 1 a US$ 7 por mês por caixa. A gente te ajuda a configurar.',
      'A hospedagem, onde o seu site mora, na maioria dos casos é grátis. Se o seu projeto precisar de mais, avisamos antes de começar.',
      'As lojas com banco de dados e pagamentos online usam uma hospedagem paga: fica no seu nome e você paga direto ao provedor, normalmente entre US$ 5 e US$ 20 por mês, conforme o tráfego. Avisamos antes de começar.',
    ],
  },
};

export const preciosPagina: typeof ES.preciosPagina = {
  rotulo: 'Preços',
  titulo: ['Quanto custa', 'o seu site'],
  bajada: 'Criamos todos do zero. O que muda de um para outro é o tamanho.',
  rotulos: {
    planes: ['01', 'Os planos'],
    extras: ['02', 'Adicionais'],
    preguntas: ['03', 'Perguntas'],
  },
  precio: 'Preço: {moneda} {precio}',
  fichas: {
    landing: { ideal: 'Ideal se você está começando ou lançando algo pontual.', clave: ['1 página que você percorre rolando'], mantenimiento: 27 },
    multiseccion: { ideal: 'Ideal se você tem vários serviços ou trabalhos para mostrar.', clave: ['Até 5 páginas com menu', 'Página extra US$ 40'], mantenimiento: 34 },
    tienda: { ideal: 'Ideal se você vende produtos.', clave: ['Carrinho', 'Pagamento online', 'Painel para cadastrar seus produtos'], detalle: 'No painel você cadastra seus produtos, preços, fotos, tamanhos ou cores e estoque. A gente te ensina a usar: testamos com produtos de exemplo e os reais você cadastra.', mantenimiento: 48 },
  },
  tienda: {
    opciones: 'Três formas de fazer',
    verMas: 'O que inclui',
    cerrar: 'Fechar',
    /** El mensaje que llega por WhatsApp desde el modal: ya dice qué tienda eligió */
    mensaje: 'Oi! Tenho interesse na loja: {nombre}.',
    propia: {
      id: 'propia', nombre: 'Do zero', precio: 850,
      ideal: 'Ideal se você quer algo que as plataformas não fazem, sem pagar o plano de uma.',
      aviso: 'Usa uma hospedagem paga no seu nome, normalmente entre US$ 5 e US$ 20 por mês conforme o tráfego.',
    },
  },
  mantenimiento: {
    linea: 'Manutenção opcional: US$ {precio}/mês',
  },
  creditos: {
    titulo: 'Todos incluem',
    lista: [
      ['Design', 'Próprio, feito à mão'],
      ['Telas', 'Celular, tablet e computador'],
      ['Contato', 'Botões de WhatsApp e formulário'],
      ['Ajustes', 'Sem limite sobre o combinado'],
      ['Entrega', 'Em 1 a 2 semanas (Loja, 2 a 4)'],
      ['Garantia', '30 dias de correções depois de publicar'],
      ['Onde seu site fica', 'Grátis na maioria dos casos'],
      ['Google', 'Deixamos pronto para o Google encontrar'],
      ['Tudo no seu nome', 'O endereço (seu .com), onde ele fica e o site'],
    ],
    aviso: 'Sem letras miúdas.',
  },
  moneda: {
    tipo: 'brl',
    etiqueta: 'Ver quanto custa hoje em reais',
    hoy: 'Hoje: R$ {valor}',
    simbolo: 'R$',
    sigla: 'R$',
    referencia: 'Preço fixo: US$ {valor}',
    cotizacion: 'US$ 1 = R$ {valor} · {fecha}',
  },
  pedir: 'Quero este',
  ejemplo: 'Por exemplo, {titulo}',
  preguntas: [
    { p: 'Tenho que pagar algo por mês?', r: ['Em geral, não. Você paga o seu site uma vez só. A hospedagem, na maioria dos casos, é grátis, e o domínio (suamarca.com) se renova uma vez por ano, no seu nome.', 'A exceção são as lojas com banco de dados e pagamentos online: usam uma hospedagem paga, no seu nome, que você paga direto ao provedor (normalmente entre US$ 5 e US$ 20 por mês, conforme o tráfego). Avisamos antes de começar.', 'Se você escolher uma loja na Shopify ou na Nuvemshop, o plano da plataforma você paga direto a elas, no seu nome.', 'Se você quiser que a gente continue atualizando o seu site, existe uma manutenção mensal totalmente opcional: Landing US$ 27, Multipágina US$ 34 e Loja US$ 48, com até 4 ajustes por mês. Sem fidelidade: cancela quando quiser.'] },
    { p: 'Como é o pagamento?', r: ['Metade no início e a outra metade quando entregamos o site. Em dólares ou o equivalente em reais.'] },
    { p: 'E se eu não gostar de como ficou?', r: ['A gente muda. Não tem limite de rodadas de ajustes sobre o que combinamos: trabalhamos até ficar perfeito para você.', 'Se você quiser incluir algo novo (uma seção, uma página ou uma função que não estava prevista), a gente orça à parte antes de fazer.'] },
    { p: 'Preciso ter os textos e as fotos?', r: ['O ideal é que sim: ninguém conta a sua marca melhor do que você. Se não tiver, podemos usar imagens da internet e escrever os textos com inteligência artificial.', 'Numa Loja, as fotos dos produtos precisam ser suas: a fotografia não está incluída.'] },
    { p: 'O meio de pagamento cobra alguma coisa?', r: ['Sim, uma taxa por venda, que não é nossa: dependendo do país e da forma de pagamento, costuma ficar entre 3% e 7%. A conta (Mercado Pago, Stripe, PagSeguro ou outra) é aberta por você, no seu nome, e o dinheiro de cada venda cai direto para você.'] },
    {
      p: 'Vou aparecer em primeiro no Google?',
      r: [
        'Não de cara, e desconfie de quem prometer isso. O que fazemos é SEO técnico e indexação: seu site sai rápido, com títulos e descrições pensados para o Google, e a gente cadastra para o Google saber que ele existe.',
        'Essa é a base, mas sozinha não posiciona. Subir em buscas como “confeitaria em Pinheiros” leva tempo, conteúdo e, muitas vezes, anúncios.',
      ],
    },
    { p: 'E o domínio e a hospedagem?', r: planes.dominio.respuestas },
    { p: 'Posso atualizar o site sozinho?', r: ['Pode. Na Loja o painel já vem incluído: você cadastra produtos, preços e estoque quando quiser. Na Landing e na Multipágina, é só adicionar o Painel próprio para subir seus projetos e novidades sem depender de ninguém. E se preferir que a gente faça, tem a manutenção opcional.'] },
  ],
  final: {
    titulo: 'Vamos fazer o seu?',
    texto: 'Conte sobre a sua marca e a gente diz qual combina com você.',
    cta: 'Vamos falar',
    whatsapp: 'ou fale com a gente no WhatsApp',
  },
};

export const contactoPagina: typeof ES.contactoPagina = {
  rotulo: 'Contato',
  titulo: ['Conte', 'o que você precisa'],
  bajada: 'Leva dois minutos. Com isso, chegamos na conversa já sabendo o que você precisa.',
  tipos: {
    pregunta: 'O que você procura?',
    opciones: [
      { id: 'landing', nombre: 'Landing' },
      { id: 'multiseccion', nombre: 'Site multipágina' },
      { id: 'tienda', nombre: 'Loja online' },
      { id: 'sistema', nombre: 'Sistema sob medida' },
      { id: 'nose', nombre: 'Ainda não sei' },
    ],
  },
  ideas: { etiqueta: 'O que você gostaria de resolver?', ayuda: 'Por exemplo: hoje anoto os agendamentos numa planilha e eles se atropelam.' },
  nombre: { etiqueta: 'Seu nome', placeholder: 'Como você se chama' },
  marca: { etiqueta: 'Sua marca ou negócio', placeholder: 'Opcional' },
  contacto: { etiqueta: 'Seu WhatsApp ou e-mail', placeholder: 'Para podermos responder' },
  web: { etiqueta: 'Seu site ou Instagram, se tiver', placeholder: 'Opcional' },
  mensaje: { etiqueta: 'Conte um pouco, ou pergunte o que quiser', placeholder: 'O que você faz, o que precisa, quais dúvidas tem…' },
  agenda: {
    cta: 'Agendar uma conversa',
    otros: { titulo: 'Quer adiantar a conversa?', texto: 'Escolha um horário de 30 minutos e conversamos por videochamada.' },
    sistema: { titulo: 'Para mandar um orçamento, vamos conversar 30 minutos.', texto: 'Escolha o horário que for melhor para você e entendemos bem o que você precisa.' },
  },
  falta: 'Conte o que você procura, seu nome e como te responder.',
  faltan: { tipo: 'Escolha uma opção.', nombre: 'Falta seu nome.', contacto: 'Falta como te responder.' },
  enviarMail: 'Enviar',
  enviando: 'Enviando…',
  avisoMail: 'Chega na hora pra gente. Respondemos por WhatsApp ou e-mail, como você preferir.',
  privacidad: { texto: 'Usamos seus dados só para responder você.', link: 'Privacidade' },
  despues: {
    titulo: 'O que acontece depois',
    pasos: [
      'Lemos a sua mensagem e respondemos por WhatsApp ou e-mail.',
      'Se quiser, conversamos 30 minutos por videochamada.',
      'Mandamos a proposta e, se fizer sentido para você, começamos.',
    ],
  },
  exito: {
    titulo: 'Pronto!',
    texto: 'Obrigado, {nombre}. Sua mensagem chegou: a gente te escreve em breve.',
    whatsapp: 'Quer conversar agora? Abra o WhatsApp',
  },
  errorEnvio: 'Não conseguimos enviar. Tente de novo daqui a pouco: seus dados continuam preenchidos.',
  directo: 'Prefere WhatsApp?',
  directoCta: 'Fale direto com a gente',
  lineas: {
    hola: 'Oi, Roda! Sou {nombre}{marca}.',
    holaMarca: ', da {marca}',
    busco: 'Procuro: {tipo}.',
    resolver: 'Gostaria de resolver: {texto}',
    web: 'Meu site ou Instagram: {web}',
    contacto: 'Podem falar comigo por: {dato}',
  },
};

export const laCritica: typeof ES.laCritica = { titulo: 'O que dizem', completo: 'O que dizem nossos clientes' };

export const nosotros: typeof ES.nosotros = {
  bajo: 'Casal e sócios',
  grande: 'Sobre nós',
  proceso: 'Como trabalhamos',
  rotulo: ['Sobre nós', 'Os créditos'],
  bajada: 'Somos Giuli e Facu. Somos um casal e fazemos sites juntos. Gostamos que cada site seja diferente, por isso desenhamos e programamos do zero. Se você escrever, quem responde somos nós.',
  hicimos: { titulo: 'O que já fizemos', texto: 'Publicamos {n} sites para marcas reais:', verTodos: 'Ver todos os projetos' },
  foto: { alt: 'Giuliana e Facundo abraçados e sorrindo, com uma árvore atrás', pie: ['(Fotograma) Giuliana e Facundo', '2026'] },
  equipo: {
    titulo: 'Quem somos',
    personas: [
      { nombre: 'Giuli', rol: 'Design, desenvolvimento e inteligência artificial', alt: 'Retrato da Giuli feito de quadradinhos, sorrindo' },
      { nombre: 'Facu', rol: 'Design e desenvolvimento', alt: 'Retrato do Facu feito de quadradinhos, sorrindo' },
    ],
  },
  filmamos: ['Vamos fazer', 'o seu?'],
  cta: 'Vamos falar',
};

export const privacidad: typeof ES.privacidad = {
  rotulo: 'Privacidade',
  titulo: 'Seus dados, bem cuidados',
  parrafos: [
    'Quando você preenche o formulário de contato, recebemos os dados que escreveu: seu nome, seu WhatsApp ou e-mail, sua marca, seu site e sua mensagem. Se você agenda uma conversa, o Cal.com nos passa seu nome, seu e-mail e o horário escolhido.',
    '**Usamos só para responder você** e, se trabalharmos juntos, para fazer o seu site. Não vendemos, não compartilhamos com ninguém para publicidade e não colocamos você em nenhuma lista de e-mails.',
    'Para receber esses dados usamos dois serviços: Web3Forms (o formulário chega por e-mail) e Cal.com (a agenda de reuniões). O site está hospedado na Cloudflare. Não usamos cookies de publicidade nem de rastreamento.',
    'Você pode pedir para ver, corrigir ou apagar seus dados quando quiser, escrevendo para {mail}. É um direito seu pela Lei 25.326 de Proteção de Dados Pessoais da Argentina.',
  ],
};

export const error404: typeof ES.error404 = {
  rotulo: 'Página não encontrada',
  titulo: ['Esta página', 'não existe ', 'ou mudou de lugar'],
  cta: 'Voltar ao início',
};

export const inicio: typeof ES.inicio = {
  hero: {
    marca: 'Roda',
    lector: 'Roda, estúdio de design e desenvolvimento web',
    linea: 'Criamos e programamos sites sob medida.',
    ficha: 'Estúdio de design e desenvolvimento web',
    firma: 'Giuli e Facu · Buenos Aires',
    hablemos: 'Vamos falar',
    verTrabajos: 'Ver trabalhos',
  },
  estudio: {
    titulo: 'Você tem um negócio ou um empreendimento?',
    frase: 'Um site é muito mais do que algo bonito.\nÉ {0}, {1} e {2}.',
    claves: [
      { palabra: 'confiança', nota: 'Te levam a sério desde o primeiro clique.' },
      { palabra: 'praticidade', nota: 'Encontram tudo sem precisar te escrever.' },
      { palabra: 'personalidade', nota: 'Parece a sua marca, e não qualquer uma.' },
    ],
    cta: 'Quem somos',
    foto: 'Giuliana e Facundo, abraçados e sorrindo, com uma árvore atrás',
    video: 'Uma pessoa feita de pixels trabalha na mesa, monta um site e termina escrevendo Roda',
  },
  trabajos: { titulo: 'Trabalhos', verTodos: 'Ver todos os trabalhos' },
  probar: {
    titulo: 'Nenhum igual ao outro',
    bajada: 'São os nossos sites, funcionando. Role e toque dentro da tela.',
    elegir: 'Escolha um site',
    pantalla: 'Site funcionando',
    abrir: 'Abrir o site inteiro',
  },
  niveles: {
    datos: [
      { nombre: 'Você fala com Giuli e Facu', texto: 'Da primeira mensagem à entrega, sem intermediários.' },
      { nombre: 'Ajustes sem limite', texto: 'Dentro do combinado, até ficar do jeito que você quer.' },
      { nombre: 'Metade e metade', texto: 'Metade no começo e o resto na entrega.' },
      { nombre: 'Tudo no seu nome', texto: 'O domínio, a hospedagem e o site são seus.' },
    ],
    titulo: 'Quanto custa o seu site',
    proceso: 'Escutamos, mostramos como vai ficar antes de fazer, fazemos e publicamos. Alterações sem limite dentro do combinado.',
    verDetalle: 'Ver o que cada um inclui',
  },
  final: { titulo: 'Vamos fazer o seu?', cta: 'Vamos falar', whatsapp: 'ou fale com a gente no WhatsApp' },
};
