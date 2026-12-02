// Conteúdo de referência: Packs Girafinha PT-2, outubro de 2026.
// A publicação pode utilizar valores do CMS Supabase; sincronizar também cms_packages e cms_faqs.

export const packages = [
  {
    id: 1,
    name: 'Pack Essencial — manhã',
    price: '200 €',
    originalPrice: '250 €',
    isPromotion: true,
    schedules: ['2h30 · 10h30 às 13h00'],
    includes: [
      'Utilização exclusiva do espaço',
      'Playground interior com piscina de bolas, obstáculos, escorregas e baloiço',
      'Monitor/animador',
      'Lanche para até 20 crianças'
    ],
    extras: ['Hora extra: +70 €'],
    notes: ['É permitido trazer comida, decoração e bolo de aniversário', 'Campanha válida para festas realizadas até 31/12/2026']
  },
  {
    id: 2,
    name: 'Pack Essencial — tarde',
    price: '250 €',
    isPromotion: false,
    schedules: ['2h30 · 14h00 às 16h30 ou 17h00 às 19h30'],
    includes: [
      'Utilização exclusiva do espaço',
      'Playground interior com piscina de bolas, obstáculos, escorregas e baloiço',
      'Monitor/animador',
      'Lanche para até 20 crianças'
    ],
    extras: ['Hora extra: +70 €'],
    notes: ['É permitido trazer comida, decoração e bolo de aniversário']
  },
  {
    id: 3,
    name: 'Pack Completo',
    price: '400 €',
    isPromotion: false,
    schedules: ['3h · 10h00 às 13h00 ou 16h00 às 19h00'],
    includes: [
      'Tudo o que está incluído no Pack Essencial',
      'Decoração personalizada no tema à escolha',
      'Mais 30 minutos de diversão'
    ],
    extras: ['Hora extra: +70 €'],
    notes: ['É permitido trazer comida e bolo de aniversário']
  },
  {
    id: 4,
    name: 'Pack Premium',
    price: '550 €',
    isPromotion: true,
    schedules: ['3h · 10h00 às 13h00, 11h00 às 14h00 ou 16h00 às 19h00'],
    includes: [
      'Tudo o que está incluído no Pack Completo',
      'Catering para até 30 adultos e 20 crianças',
      'Bolo de aniversário personalizado oferecido na campanha de 2026'
    ],
    extras: ['Hora extra: +70 €'],
    notes: ['Oferta do bolo para festas realizadas até 31/12/2026', 'É permitido trazer comida e bolo de aniversário']
  }
];

export const foodOptions = [
  {
    id: 1,
    name: 'Lanche infantil — Essencial e Completo',
    includes: [
      'Pães de leite com fiambre e queijo', 'Batatas fritas', 'Gomas',
      'Pipocas', 'Gelatina', 'Torta de chocolate ou morango',
      'Água e sumo à descrição', '10 cápsulas de café'
    ]
  },
  {
    id: 2,
    name: 'Catering adultos + lanche infantil — Premium',
    subtitle: 'Ideal até 20 crianças e 30 adultos',
    includes: [
      'Batatas fritas', 'Gomas', 'Pipocas', 'Gelatina',
      'Pães de leite com fiambre e queijo', 'Água e sumo à descrição',
      '2 refrigerantes', '10 cápsulas de café', 'Salgadinhos',
      'Mini pizzas', 'Folhado misto XL', 'Mix de frutos secos',
      'Fruta laminada', 'Folhadinhos de chocolate', 'Bolo personalizado'
    ]
  }
];

export const galleryImages = [
  { 
    id: 1, 
    src: "/gallery/playground-interior.jpg",
    alt: "Playground interior com escorrega e piscina de bolas", 
    category: "Espaço & Crianças felizes" 
  },
  { 
    id: 2, 
    src: "/gallery/sala-de-festas.jpg",
    alt: "Vista da sala de festas com mesas e playground", 
    category: "Espaço & Crianças felizes" 
  },
  { 
    id: 3, 
    src: "/gallery/zona-de-mesas.jpg",
    alt: "Zona de mesas e cadeiras do Espaço Girafinha", 
    category: "Espaço & Crianças felizes" 
  },
   { 
    id: 4, 
    src: "/gallery/cozinha-de-brincar.jpg",
    alt: "Criança de costas a brincar na cozinha de faz de conta", 
    category: "Espaço & Crianças felizes" 
  },
  { 
    id: 5, 
    src: "/gallery/circuito-de-obstaculos.jpg",
    alt: "Criança de costas no circuito de obstáculos do playground", 
    category: "Espaço & Crianças felizes" 
  },
 
  { 
    id: 6, 
    src: "/gallery/catering-folhado-fruta.jpg", 
    alt: "Folhados e fruta fresca para catering", 
    category: "Catering" 
  },
  { 
    id: 7, 
    src: "/gallery/catering-mini-pizzas-quiche.jpg", 
    alt: "Mini pizzas e quiches variadas", 
    category: "Catering" 
  },
  { 
    id: 8, 
    src: "/gallery/catering-charcutaria-queijos.jpg", 
    alt: "Charcutaria e queijos selecionados", 
    category: "Catering" 
  },
  { 
    id: 9, 
    src: "/gallery/catering-sandes-variadas.jpg", 
    alt: "Sandes variadas para adultos", 
    category: "Catering" 
  },
  { 
    id: 10, 
    src: "/gallery/catering-hotdogs-sandes.jpg", 
    alt: "Hotdogs e sandes para festas", 
    category: "Catering" 
  },
  { 
    id: 11, 
    src: "/gallery/decoracao-kpop.jpg", 
    alt: "Decoração Guerreiras K-pop", 
    category: "Decoração" 
  },
  { 
    id: 12, 
    src: "/gallery/decoracao-futebol.jpg", 
    alt: "Decoração Cristiano Ronaldo e Clubes Futebol", 
    category: "Decoração" 
  },
  { 
    id: 13, 
    src: "/gallery/festafundodomargabby5anos.jpg", 
    alt: "Decoração festa fundo do Mar Gabby", 
    category: "Decoração" 
  },
  { 
    id: 14, 
    src: "/gallery/Decoracaobarbie6anos.JPG", 
    alt: "Decoração festa 6 anos Barbie", 
    category: "Decoração" 
  },
  { 
    id: 15, 
    src: "/gallery/decoracao-30anos.jpg", 
    alt: "Decoração festa 30 Anos", 
    category: "Decoração" 
  }
];

export const galleryCategories = [
  { id: "all", name: "Todos" },
  { id: "espaco", name: "Espaço & Crianças felizes" },
  { id: "catering", name: "Catering" },
  { id: "decoracao", name: "Decoração" }
];

export const features = [
  {
    id: 1,
    title: "Espaço seguro e adaptado para crianças",
    description: "Instalações pensadas ao pormenor para a segurança dos mais pequenos, com áreas protegidas e supervisão constante",
    icon: "Shield"
  },
  {
    id: 2,
    title: "Ambiente privado para a sua festa",
    description: "Celebre em exclusivo! O espaço é totalmente privado durante a sua festa — sem partilhar com outros eventos",
    icon: "Lock"
  },
  {
    id: 3,
    title: "Diversão garantida com várias atividades",
    description: "Área de brincadeiras, jogos e animação que mantêm as crianças felizes e entretidas do início ao fim",
    icon: "PartyPopper"
  },
  {
    id: 4,
    title: "Sem stress para os pais — tratamos de tudo",
    description: "Relaxe e aproveite! Cuidamos da decoração, animação e limpeza. Você só precisa de curtir o momento especial",
    icon: "Heart"
  }
];

export const contactInfo = {
  phone: "+351930650082",
  whatsapp: "+351930650082",
  instagram: "espacogirafinha.silves",
  facebook: "https://www.facebook.com/p/Girafinha-decora%C3%A7%C3%A3o-61559630369569/",
  address: "Silves, Algarve, Portugal",
  whatsappMessage: "Olá! Gostaria de saber disponibilidade para uma festa no Espaço Girafinha."
};

export const testimonials = [
  {
    id: 1,
    text: "Foi uma excelente decisão! As crianças e os adultos divertiram-se sem preocupações, a comida estava ótima e a decoração estava um mimo. Espaço limpo e equipa muito profissional.",
    author: "Marta",
    location: "Lagoa",
    rating: 5
  },
  {
    id: 2,
    text: "Espaço fantástico! Decoração, catering e apoio durante a festa foram impecáveis. Muito fácil e tranquilo para os pais.",
    author: "Ana",
    location: "Portimão",
    rating: 5
  },
  {
    id: 3,
    text: "Não tenho nada a apontar! Desde a decoração ao atendimento, tudo foi excelente. As crianças adoraram e sentimos muito carinho em todos os detalhes.",
    author: "Amanda",
    location: "Tunes",
    rating: 5
  },
  {
    id: 4,
    text: "Um dia super feliz para o meu filho! A decoração, o espaço e todo o carinho fizeram a diferença. Recomendo a 100%.",
    author: "Jéssica",
    location: "Silves",
    rating: 5
  },
  {
    id: 5,
    text: "Adorámos tudo! As crianças divertiram-se imenso, ambiente excelente e equipa sempre disponível. Vamos voltar de certeza!",
    author: "Tânia",
    location: "Silves",
    rating: 5
  }
];

export const faqs = [
  { id: 1, question: 'Para que idades é indicado o Espaço Girafinha?', answer: 'Principalmente para crianças dos 1 aos 10 anos, com playground interior adaptado a estas idades.' },
  { id: 2, question: 'Qual é a capacidade do espaço?', answer: 'Recomendamos até 50 pessoas no total, incluindo as crianças.' },
  { id: 3, question: 'O espaço fica exclusivo para a nossa festa?', answer: 'Sim. O espaço fica reservado exclusivamente para a sua festa e para os seus convidados.' },
  { id: 4, question: 'Quanto tempo duram as festas?', answer: 'Os packs têm duração de 2h30 ou 3h. É possível adicionar tempo extra por 70 € por hora.' },
  { id: 5, question: 'Quanto tempo antes podemos entrar?', answer: 'Os pais ou responsáveis e o aniversariante podem entrar 30 minutos antes do início da festa.' },
  { id: 6, question: 'Há comida para os adultos?', answer: 'Sim, o buffet fica acessível a todos. Nos packs Essencial e Completo o lanche é mais infantil; o Premium inclui catering específico para até 30 adultos e 20 crianças.' },
  { id: 7, question: 'Podemos levar comida, bebidas e bolo?', answer: 'Sim. Podem trazer comida, bebidas e bolo de aniversário.' },
  { id: 8, question: 'Fazem bolos personalizados?', answer: 'Sim, trabalhamos com fornecedores selecionados. Para festas realizadas até 31/12/2026 o Pack Premium inclui a oferta promocional do bolo personalizado.' },
  { id: 9, question: 'Podemos escolher o tema da decoração?', answer: 'Sim. Nos packs Completo e Premium a decoração é personalizada no tema escolhido. Decorações mais elaboradas podem ser orçamentadas à parte.' },
  { id: 10, question: 'Há animação e acompanhamento?', answer: 'Sim. Um monitor acompanha as crianças e combina brincadeira livre com atividades orientadas adaptadas ao grupo.' },
  { id: 11, question: 'O que faz o monitor/animador durante a festa? Que atividades estão incluídas?', answer: 'O monitor acompanha as crianças e propõe atividades adaptadas à idade e ao grupo. As crianças podem brincar livremente no playground, piscina de bolas, escorregas, obstáculos, baloiço, cozinha de madeira e oficina, com jogos, tatuagens temporárias e pequenas atividades orientadas.' },
  { id: 12, question: 'O espaço tem área exterior?', answer: 'Sim. Existe uma zona exterior para os adultos acompanharem as crianças e outra área nas traseiras que pode receber atividades ou insuflável extra, mediante condições e orçamento.' },
  { id: 13, question: 'Como se faz a reserva?', answer: 'A data fica reservada com o sinal de 20% do total. Após pagamento, enviamos o formulário de dados da festa. O restante é pago no dia do evento.' },
  { id: 14, question: 'Com quanto tempo devo reservar?', answer: 'Recomendamos reservar com antecedência, sobretudo para fins de semana, uma vez que algumas datas são reservadas com vários meses de antecedência.' },
  { id: 15, question: 'Quem limpa o espaço após a festa?', answer: 'A limpeza final fica sempre a cargo da equipa do Espaço Girafinha.' },
  { id: 16, question: 'Onde fica o espaço?', answer: 'Rua Cândido dos Reis, n.º 1, Loja A, 8300-126 Silves. Existem lugares de estacionamento gratuito nas redondezas.' }
];
