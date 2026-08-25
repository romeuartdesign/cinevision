/* ======================================================================
   CINE VISION — TEXTOS DA LANDING
   Centralizados para edicao sem mexer nos componentes.
   ====================================================================== */

export const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#pacotes', label: 'Pacotes' },
  { href: '#drone', label: 'Drone' },
  { href: '#contato', label: 'Contato' },
];

export const HERO = {
  titulo: 'CINE',
  tituloDestaque: 'VISION',
  portfolio: 'Portfólio 2026',
  servicos: ['Fotografia', 'Filmagem', 'Drone'],
  tagline: '"Transformamos momentos em histórias inesquecíveis."',
  cta: 'Fale conosco',
  ctaHref: '#contato',
};

export const SOBRE = {
  tag: 'Sobre a CineVision',
  titulo: ['SOMOS APAIXONADOS', 'POR CONTAR', 'HISTÓRIAS REAIS.'],
  texto:
    'Cada clique e cada cena são feitos com propósito, sensibilidade e excelência, através das lentes — para que você reviva seu melhor dia sempre que assistir.',
  destaque: ['MAIS QUE REGISTROS,'],
  destaqueEnfase: 'CRIAMOS MEMÓRIAS.',
};

export const IMPACTO = {
  frase: 'Os detalhes também ',
  fraseDestaque: 'contam a história.',
};

export const CENAS = [
  {
    id: 'casais',
    tag: 'Casais',
    frame: 'CENA 01',
    titulo: ['DOIS OLHARES.', 'UMA HISTÓRIA.'],
    quote:
      'Ensaios e registros de casal com direção leve, natural e cinematográfica.',
    texto:
      'Da timidez do primeiro olhar à intimidade de um gesto guardado a dois — conduzimos cada ensaio sem poses forçadas, com tempo para o casal simplesmente existir em frente às lentes. O resultado é um registro que parece lembrança, não fotografia.',
    tema: 'theme-dark',
  },
  {
    id: 'casamentos',
    tag: 'Casamentos',
    frame: 'CENA 02',
    titulo: ['CASAMENTOS'],
    quote: 'Do instante mais íntimo à dimensão de toda a celebração.',
    tema: 'theme-light alt',
  },
  {
    id: 'eventos',
    tag: 'Eventos & Ensaios',
    frame: 'CENA 03',
    titulo: ['PRESENÇA & ATMOSFERA'],
    quote: '15 anos · Formaturas · Aniversários · Eventos sociais · Ensaios',
    tema: 'theme-light',
  },
];

export const PACOTES = {
  tag: 'Investimento',
  titulo: 'NOSSOS PACOTES',
  nota: '*Drone sujeito às condições climáticas, segurança do local e autorizações necessárias.',
  planos: [
    {
      nome: 'Cine Essencial',
      preco: 'R$ 1.290',
      destaque: false,
      itens: [
        'Cobertura fotográfica',
        'Até 4 horas de evento',
        'Fotos tratadas em alta resolução',
        'Galeria online',
        'Entrega em até 7 dias',
      ],
    },
    {
      nome: 'Cine Experience',
      preco: 'R$ 1.590',
      destaque: true,
      selo: 'Mais escolhido',
      itens: [
        'Fotografia + vídeo cinematográfico',
        'Até 5 horas de cobertura',
        'Filme Highlight',
        'Fotos tratadas em alta resolução',
        'Galeria online',
        'Entrega em até 7 dias',
      ],
    },
    {
      nome: 'Cine Premium',
      preco: 'R$ 1.990',
      destaque: false,
      itens: [
        'Fotografia + filmagem',
        'Edição cinematográfica completa',
        'Até 6 horas de cobertura',
        'Drone incluso*',
        'Galeria online',
        'Entrega em até 7 dias',
      ],
    },
  ],
};

export const DRONE = {
  titulo: 'DRONE',
  preco: 'A partir de R$ 450',
  texto:
    'Imagens aéreas que elevam o nível da sua produção, com planos cinematográficos e perspectivas únicas.',
  badges: ['Planos cinematográficos', 'Equipamento profissional', 'Segurança'],
};

export const FECHAMENTO = {
  titulo: 'SUA HISTÓRIA. ',
  destaque: 'NOSSA MISSÃO.',
};

export const CONTATO = {
  tag: 'Vamos contar sua história?',
  titulo: ['ENTRE EM', 'CONTATO'],
  instagram: { label: '@cinevisionma', href: 'https://instagram.com/cinevisionma' },
  whatsapp: { label: '(98) 98713-7861', href: 'https://wa.me/5598987137861' },
  botao: 'Fazer meu orçamento →',
};

export const RODAPE = {
  slogan: 'Filmes que marcam. Momentos que ficam.',
  local: 'São Luís — MA',
};
