/* Testes da montagem da mensagem do WhatsApp.
   Executar: node --test tests/message.test.js  (Node 18+) */
const test = require('node:test');
const assert = require('node:assert');
const { buildMessage, whatsappUrl } = require('../js/message.js');
const { FORM_FIELDS, PRODUCTS, CATEGORIES } = require('../js/catalog.js');

test('encomenda completa segue o modelo e não traz campos vazios', () => {
  const msg = buildMessage({
    greeting: 'Olá, Ana! Tudo bem?', productName: 'Andorinhas de cerâmica', categoryKey: 'andorinhas', quantity: '3',
    nome: 'Rita', cidade: 'Moscavide, Lisboa', acabamento: 'Azul',
    extras: { tamanho: 'Conjunto de vários tamanhos', presente: 'Sim', entrega: 'Por envio (portes a cargo do comprador)' },
    observacoes: 'É para a minha mãe.', hasReference: false
  }, FORM_FIELDS.pecas);
  assert.match(msg, /^Olá, Ana! Tudo bem\?\n\nGostaria de fazer uma encomenda\.\n\n\*ENCOMENDA\*/);
  assert.match(msg, /Nome: Rita\.\nPeça escolhida: Andorinhas de cerâmica\.\nQuantidade: 3 unidades\./);
  assert.match(msg, /Cor pretendida: Azul\./);
  assert.match(msg, /Detalhes:\n- Tamanho: Conjunto de vários tamanhos\.\n- Para oferecer: Sim\.\n- Entrega: Por envio \(portes a cargo do comprador\)\./);
  assert.match(msg, /Local: Moscavide, Lisboa\./);
  assert.match(msg, /Observações:\nÉ para a minha mãe\./);
  assert.match(msg, /Gostaria de confirmar a disponibilidade e o valor com portes\.\n\nObrigado!$/);
  assert.doesNotMatch(msg, /undefined|null|: \.|\n\n\n|Medidas/);
});

test('lembranças para festas com várias peças e texto', () => {
  const msg = buildMessage({ productName: 'Lembranças para casamentos e batizados', categoryKey: 'festas', quantity: '50', nome: 'Inês', cidade: 'Lisboa',
    extras: { evento: 'Batizado', pecasEvento: ['Andorinhas', 'Corações de Viana'], texto: 'Batizado do Tomás' } }, FORM_FIELDS.festas);
  assert.match(msg, /Quantidade: 50 unidades\./);
  assert.match(msg, /- Evento: Batizado\.\n- Peças: Andorinhas, Corações de Viana\.\n- Nome ou mensagem: Batizado do Tomás\./);
});

test('pedido personalizado usa cabeçalho próprio e não repete o catálogo', () => {
  const msg = buildMessage({ productName: 'Pedido personalizado', categoryKey: 'personalizado', nome: 'Carla', cidade: 'Lisboa',
    acabamento: 'Outra cor', acabamentoOutro: 'azul-bebé', extras: { movel: '50 andorinhas', local: 'Casamento em junho' }, observacoes: 'Com etiqueta.', hasReference: true }, FORM_FIELDS.personalizado);
  assert.match(msg, /\*PEDIDO PERSONALIZADO\*/);
  assert.match(msg, /Peça desejada: 50 andorinhas\.\nOcasião: Casamento em junho\./);
  assert.match(msg, /Cor pretendida: Outra cor \(azul-bebé\)\./);
  assert.match(msg, /Descrição do pedido:\nCom etiqueta\./);
  assert.match(msg, /Imagem de referência/);
  assert.doesNotMatch(msg, /Peça escolhida|Referência do catálogo/);
});

test('link do WhatsApp codifica a mensagem', () => {
  const text = 'Olá, Ana!\n*Teste* & 100% ok?';
  const url = whatsappUrl('+351 912 345 678', text);
  assert.ok(url.startsWith('https://wa.me/351912345678?text='));
  assert.strictEqual(decodeURIComponent(url.split('text=')[1]), text);
});

test('catálogo: categorias com perguntas e imagens existentes', () => {
  const fs = require('node:fs'); const path = require('node:path');
  PRODUCTS.forEach((p) => {
    const c = CATEGORIES.find((x) => x.key === p.category);
    assert.ok(c && FORM_FIELDS[c.form], p.id);
    p.images.forEach((im) => {
      assert.ok(fs.existsSync(path.join(__dirname, '..', im.src)), im.src);
      assert.ok(fs.existsSync(path.join(__dirname, '..', im.sm)), im.sm);
    });
  });
});
