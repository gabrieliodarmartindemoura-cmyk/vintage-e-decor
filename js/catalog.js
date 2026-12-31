/* ==========================================================================
   CATÁLOGO, GALERIA E PERGUNTAS DA ENCOMENDA — Vintage e Decor (Ana Santos)
   --------------------------------------------------------------------------
   Textos em português de Portugal. Peças e fotografias tiradas dos anúncios
   da Ana no Marketplace. As descrições dizem apenas o que está nos anúncios
   e o que se vê nas fotografias. Sem preços: o valor é confirmado na conversa.
   Para acrescentar uma peça: imagens em assets/img (grande + "-sm") e um
   item em PRODUCTS.
   ========================================================================== */
(function (root) {
  'use strict';

  /* Categorias. "form" define que perguntas a encomenda mostra. */
  const CATEGORIES = [
    { key: 'andorinhas',    label: 'Andorinhas e passarinhos', singular: 'Andorinhas e passarinhos', form: 'pecas' },
    { key: 'flores',        label: 'Flores de cerâmica',       singular: 'Flores de cerâmica',       form: 'flores' },
    { key: 'portugal',      label: 'Lembranças de Portugal',   singular: 'Lembrança de Portugal',    form: 'pecas' },
    { key: 'festas',        label: 'Lembranças para festas',   singular: 'Lembrança para festas',    form: 'festas' },
    { key: 'natal',         label: 'Natal',                    singular: 'Peça de Natal',            form: 'pecas' },
    { key: 'personalizado', label: 'Pedidos personalizados',   singular: 'Pedido personalizado',     form: 'personalizado' }
  ];

  const img = (name, alt) => ({ src: `assets/img/${name}.webp`, sm: `assets/img/${name}-sm.webp`, alt });

  const PRODUCTS = [
    {
      id: 'andorinhas-ceramica',
      name: 'Andorinhas de cerâmica',
      category: 'andorinhas',
      featured: true,
      short: 'Em três tamanhos — pequena, média e grande — e em muitas cores.',
      description: 'Andorinhas de cerâmica para pendurar na parede, à venda soltas ou em conjunto de três (pequena, média e grande). Nas fotografias, a variedade de cores disponível.',
      features: ['Pequena, média e grande', 'Muitas cores', 'Soltas ou em conjunto de três'],
      images: [
        img('andorinhas-cores', 'Andorinhas de cerâmica em muitas cores sobre madeira, com girassóis'),
        img('andorinhas-cores-2', 'Filas de andorinhas de cerâmica coloridas')
      ]
    },
    {
      id: 'conjunto-andorinhas',
      name: 'Conjunto de 3 andorinhas',
      category: 'andorinhas',
      short: 'Pequena, média e grande, na mesma cor.',
      description: 'Conjunto de três andorinhas de cerâmica — pequena, média e grande. Na fotografia, um conjunto em azul-turquesa.',
      features: ['Três tamanhos', 'Mesma cor', 'Para pendurar na parede'],
      images: [img('andorinhas-turquesa', 'Três andorinhas de cerâmica azul-turquesa em tamanhos diferentes')]
    },
    {
      id: 'ninho-andorinhas',
      name: 'Ninho de andorinhas',
      category: 'andorinhas',
      short: 'Ninho em barro com andorinha e crias, para a parede.',
      description: 'Ninho de andorinhas em cerâmica, com a andorinha à frente e três crias de bico aberto.',
      features: ['Peça de parede', 'Andorinha e crias', 'Novo'],
      images: [img('ninho-andorinhas', 'Ninho de andorinhas em cerâmica com andorinha preta e crias')]
    },
    {
      id: 'passarinhos',
      name: 'Passarinhos de cerâmica',
      category: 'andorinhas',
      featured: true,
      short: 'Para decorar ou oferecer, em várias cores.',
      description: 'Passarinhos de cerâmica, vendidos à unidade, para decoração ou para oferecer. Na fotografia, passarinhos em várias cores.',
      features: ['À unidade', 'Várias cores', 'Para decorar ou oferecer'],
      images: [img('passarinhos-cores', 'Passarinhos de cerâmica em várias cores')]
    },
    {
      id: 'passarinhos-pintados',
      name: 'Passarinhos pintados',
      category: 'andorinhas',
      short: 'Passarinhos brancos com desenhos em cor.',
      description: 'Passarinhos de cerâmica brancos com desenhos pintados em rosa, amarelo e azul.',
      features: ['Fundo branco', 'Desenhos em cor', 'À unidade'],
      images: [img('passarinhos-pintados', 'Passarinhos de cerâmica brancos com desenhos rosa, amarelo e azul')]
    },
    {
      id: 'flores-pintadas',
      name: 'Flores de cerâmica pintadas à mão',
      category: 'flores',
      featured: true,
      short: 'Flores com haste, pintadas à mão, em muitas cores.',
      description: 'Flores de cerâmica pintadas à mão, com haste, vendidas à unidade. Nas fotografias, papoilas e outras flores em muitas cores.',
      features: ['Pintadas à mão', 'Com haste', 'À unidade'],
      images: [
        img('flores-papoilas', 'Flores de cerâmica pintadas à mão em azul, amarelo, laranja e vermelho'),
        img('flores-cesto', 'Cesto com flores de cerâmica coloridas')
      ]
    },
    {
      id: 'jarros',
      name: 'Jarros de cerâmica',
      category: 'flores',
      short: 'Jarros brancos com haste verde.',
      description: 'Flores de cerâmica em forma de jarro, brancas com o centro amarelo e haste verde.',
      features: ['Brancos', 'Com haste', 'À unidade'],
      images: [img('flores-jarros', 'Jarros de cerâmica brancos com haste verde')]
    },
    {
      id: 'flores-vaso',
      name: 'Flores com vaso',
      category: 'flores',
      short: 'Um ramo de flores de cerâmica num vaso.',
      description: 'Flores de cerâmica num vaso de cerâmica. Vasos e flores vendem-se à unidade, para montar o ramo que quiser.',
      features: ['Vaso de cerâmica', 'Flores à escolha', 'Para oferecer'],
      images: [img('flores-vaso', 'Flores de cerâmica vermelha, azul e branca num vaso vermelho')]
    },
    {
      id: 'sardinhas',
      name: 'Sardinhas de cerâmica',
      category: 'portugal',
      featured: true,
      short: 'Sardinhas com padrão azul e a palavra “Portugal”.',
      description: 'Sardinhas de cerâmica com padrão azul e branco, cabeça colorida e a palavra “Portugal”, vendidas à unidade.',
      features: ['Padrão azul e branco', 'Cabeça colorida', 'À unidade'],
      images: [img('sardinhas', 'Sardinhas de cerâmica com padrão azul e cabeças coloridas')]
    },
    {
      id: 'casa-tradicional',
      name: 'Casa tradicional',
      category: 'portugal',
      short: 'Casa portuguesa em cerâmica, pintada à mão.',
      description: 'Casa tradicional em cerâmica pintada à mão, com telhado, varanda, escada, poço e galo de Barcelos.',
      features: ['Pintada à mão', 'Muitos detalhes', 'Peça decorativa'],
      images: [img('casa-tradicional', 'Casa tradicional portuguesa em cerâmica pintada à mão')]
    },
    {
      id: 'base-galo',
      name: 'Base “galo de Barcelos”',
      category: 'portugal',
      short: 'Base de bambu e cerâmica com o galo de Barcelos.',
      description: 'Base de bambu e cerâmica com decoração “galo de Barcelos” sobre azulejos e a palavra “Portugal”.',
      features: ['Bambu e cerâmica', 'Galo de Barcelos', 'Decoração “Portugal”'],
      images: [img('base-galo', 'Base com galo de Barcelos, azulejos e a palavra Portugal')]
    },
    {
      id: 'base-peixe',
      name: 'Base em forma de peixe',
      category: 'portugal',
      short: 'Base de 30 cm com guitarra e decoração “Portugal”.',
      description: 'Base em formato de peixe com decoração “Portugal”, com 30 cm de comprimento. Na fotografia, com guitarra portuguesa e flores.',
      features: ['30 cm de comprimento', 'Decoração “Portugal”', 'Com argola para pendurar'],
      images: [img('base-peixe', 'Base em forma de peixe com guitarra portuguesa e a palavra Portugal')]
    },
    {
      id: 'azeitoneira',
      name: 'Azeitoneira',
      category: 'portugal',
      short: 'Com azulejos, elétrico e a palavra “Portugal”.',
      description: 'Azeitoneira em cerâmica com duas divisões, decorada com azulejos, sardinhas, a Torre de Belém, o elétrico e a palavra “Portugal”.',
      features: ['Duas divisões', 'Decoração de Lisboa', 'Cerâmica'],
      images: [img('azeitoneira', 'Azeitoneira em cerâmica com azulejos, elétrico e a palavra Portugal')]
    },
    {
      id: 'compoteira-couve',
      name: 'Compoteira modelo couve',
      category: 'portugal',
      short: 'Compoteira ou molheira em forma de couve.',
      description: 'Compoteira/molheira em cerâmica verde, modelo couve, com tampa e prato.',
      features: ['Modelo couve', 'Com tampa e prato', 'Cerâmica verde'],
      images: [img('compoteira-couve', 'Compoteira em cerâmica verde em forma de couve')]
    },
    {
      id: 'cabeca-touro',
      name: 'Cabeça de touro',
      category: 'portugal',
      short: 'Peça de parede com 29 cm de corno a corno.',
      description: 'Cabeça de touro preta para pendurar na parede, com 29 cm de corno a corno.',
      features: ['29 cm de corno a corno', 'Preta', 'Para a parede'],
      images: [img('cabeca-touro', 'Cabeça de touro preta pendurada na parede')]
    },
    {
      id: 'lembrancas-festas',
      name: 'Lembranças para casamentos e batizados',
      category: 'festas',
      featured: true,
      short: 'Andorinhas, passarinhos, flores, corações de Viana e borboletas.',
      description: 'Andorinhas, passarinhos, flores, corações de Viana e borboletas em cerâmica para lembrança de casamentos, batizados ou outros eventos. Na fotografia, andorinhas com etiqueta.',
      features: ['Casamentos, batizados e outros eventos', 'Várias peças à escolha', 'Com etiqueta'],
      images: [img('lembrancas-andorinhas', 'Andorinhas de cerâmica em tons pastel, uma delas com etiqueta')]
    },
    {
      id: 'canecas-personalizadas',
      name: 'Canecas personalizadas',
      category: 'festas',
      short: 'Canecas com nomes ou mensagens.',
      description: 'Canecas de cerâmica personalizadas com nomes ou mensagens. Na fotografia, canecas em barro com flores pintadas.',
      features: ['Com nome ou mensagem', 'Cerâmica', 'Para oferecer'],
      images: [img('canecas', 'Canecas de cerâmica cor de barro com flores pintadas')]
    },
    {
      id: 'coracao-viana',
      name: 'Coração de Viana perfumado',
      category: 'festas',
      short: 'Peça perfumada em forma de coração de Viana.',
      description: 'Peça perfumada em forma de coração de Viana, com fita dourada. Pode vir num saquinho.',
      features: ['Perfumada', 'Fita dourada', 'Saquinho opcional'],
      images: [img('coracao-viana', 'Coração de Viana branco perfumado com fita dourada')]
    },
    {
      id: 'arvores-natal',
      name: 'Árvores de Natal em cerâmica',
      category: 'natal',
      featured: true,
      short: 'Verde, branca, prateada ou vermelha.',
      description: 'Árvores de Natal em cerâmica, com relevo de neve. Na fotografia, em verde, branco, cinzento e vermelho.',
      features: ['Várias cores', 'Relevo de neve', 'Peça decorativa'],
      images: [img('arvores-natal', 'Árvores de Natal em cerâmica verde, branca, cinzenta e vermelha')]
    },
    {
      id: 'bola-presepio',
      name: 'Bola de Natal com presépio',
      category: 'natal',
      short: 'Bola com os Reis Magos em relevo e fita dourada.',
      description: 'Bola de Natal em cerâmica com os Reis Magos em relevo e fita dourada.',
      features: ['Reis Magos em relevo', 'Fita dourada', 'Peça de Natal'],
      images: [img('bola-natal', 'Bola de Natal em cerâmica com os Reis Magos em relevo')]
    },
    {
      id: 'presepio-noz',
      name: 'Presépio em forma de noz',
      category: 'natal',
      short: 'Presépio pequeno dentro de uma noz.',
      description: 'Presépio pequeno em formato de noz, com a Sagrada Família.',
      features: ['Tamanho pequeno', 'Formato de noz', 'Sagrada Família'],
      images: [img('presepio-noz', 'Presépio pequeno dentro de uma noz')]
    },
    {
      id: 'pedido-personalizado',
      name: 'Pedido personalizado',
      category: 'personalizado',
      short: 'Outra peça, outra cor ou uma quantidade grande? Diga-nos.',
      description: 'Para peças que não estão no catálogo, cores especiais ou quantidades para eventos: descreva o que procura e a Ana responde pelo WhatsApp.',
      features: ['Quantidades para eventos', 'Cores à escolha', 'Resposta pelo WhatsApp'],
      images: [
        img('lembrancas-andorinhas', 'Exemplo de lembranças em cerâmica'),
        img('flores-papoilas', 'Exemplo de flores de cerâmica')
      ]
    }
  ];

  /* Cores (amostras ilustrativas) */
  const FINISHES = [
    { value: 'Azul', cls: 'sw-blue' },
    { value: 'Verde', cls: 'sw-green' },
    { value: 'Amarelo', cls: 'sw-yellow' },
    { value: 'Vermelho', cls: 'sw-red' },
    { value: 'Rosa', cls: 'sw-pink' },
    { value: 'Branco', cls: 'sw-white' },
    { value: 'Preto', cls: 'sw-black' },
    { value: 'Cores variadas', cls: 'sw-mixed' },
    { value: 'Outra cor', cls: 'sw-other' },
    { value: 'Ainda não decidi', cls: 'sw-undecided' }
  ];

  const ENTREGA = { id: 'entrega', type: 'chips', label: 'Como prefere receber?', msg: 'Entrega', options: ['Por envio (portes a cargo do comprador)', 'Combinar na conversa'] };

  /* Perguntas específicas por tipo de peça.
     type: 'chips' (uma opção) | 'multi' (várias) | 'text' | 'number'
     label: pergunta exibida | msg: rótulo usado na mensagem do WhatsApp */
  const FORM_FIELDS = {
    pecas: [
      { id: 'tamanho', type: 'chips', label: 'Tamanho (se houver)', msg: 'Tamanho', options: ['Pequeno', 'Médio', 'Grande', 'Conjunto de vários tamanhos'] },
      { id: 'presente', type: 'chips', label: 'É para oferecer?', msg: 'Para oferecer', options: ['Sim', 'Não'] },
      ENTREGA
    ],
    flores: [
      { id: 'vaso', type: 'chips', label: 'Quer também vaso?', msg: 'Vaso', options: ['Sim', 'Não'] },
      { id: 'presente', type: 'chips', label: 'É para oferecer?', msg: 'Para oferecer', options: ['Sim', 'Não'] },
      ENTREGA
    ],
    festas: [
      { id: 'evento', type: 'chips', label: 'Para que evento?', msg: 'Evento', options: ['Casamento', 'Batizado', 'Aniversário', 'Outro'] },
      { id: 'pecasEvento', type: 'multi', label: 'Que peças prefere?', msg: 'Peças', options: ['Andorinhas', 'Passarinhos', 'Flores', 'Corações de Viana', 'Borboletas'] },
      { id: 'texto', type: 'text', label: 'Nome ou mensagem a colocar', msg: 'Nome ou mensagem', placeholder: 'Ex.: Maria & João, 12/06' },
      ENTREGA
    ],
    personalizado: [
      { id: 'movel', type: 'text', label: 'Que peça procura?', msg: 'Peça pretendida', placeholder: 'Ex.: 50 andorinhas para um casamento' },
      { id: 'local', type: 'text', label: 'Para que ocasião?', msg: 'Ocasião', placeholder: 'Ex.: casamento em junho' },
      ENTREGA
    ]
  };

  const api = { CATEGORIES, PRODUCTS, FINISHES, FORM_FIELDS };
  root.PM_CATALOG = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
