# Vintage e Decor (Ana Santos) — site

Loja estática (HTML, CSS e JavaScript, sem dependências) em português de Portugal.
Catálogo de cerâmica portuguesa; a encomenda abre no WhatsApp já escrita.

## Editar
- Contactos e número de WhatsApp: `js/config.js`
- Peças, fotografias, cores e perguntas da encomenda: `js/catalog.js`
- Textos das secções: `index.html`

## Testar
```
node --test tests/message.test.js
```

## Publicar
Hostinger, site estático ligado ao ramo `main` deste repositório.
Depois de alterar CSS ou JS, aumente o `?v=` nos links de `index.html`.
