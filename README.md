# Fio & Afeto

Vitrine digital de produtos artesanais em crochê. O site apresenta produtos e poderá direcionar visitantes para páginas oficiais de compra em marketplaces.

## Recursos

- Catálogo estático com busca e filtros por categoria
- Exibição de imagens, descrições e preços informativos
- Links individuais para Shopee e Mercado Livre, a configurar
- Layout responsivo
- Aviso de privacidade e termos de uso
- Escolha antes de carregar imagens externas do Unsplash
- Sem cadastro, carrinho, checkout, painel administrativo ou integração com WhatsApp

## Estrutura

- `index.html`: vitrine
- `css/style.css`: estilos
- `js/app.js`: filtros, catálogo e preferência de imagens
- `js/privacidade.js`: controle da preferência de imagens
- `dados/catalogo.js`: dados dos produtos e links
- `privacidade.html`: aviso de privacidade
- `termos.html`: termos de uso

## Links dos marketplaces

Os campos `shopeeUrl` e `mercadoLivreUrl` em `dados/catalogo.js` estão vazios intencionalmente. Preencha apenas com endereços HTTPS oficiais.

## Publicação

Configure GitHub Pages para publicar a branch principal na pasta raiz do repositório.

## Segurança e privacidade

O projeto é estático. Tudo que estiver no HTML, CSS e JavaScript público pode ser inspecionado. Não armazene senhas, tokens, chaves privadas ou dados pessoais desnecessários nesses arquivos.

O aviso de privacidade contém campos de identificação e contato que precisam ser preenchidos pelo responsável antes da publicação. A adequação à LGPD depende também das práticas reais, dos fornecedores utilizados e de eventuais funcionalidades futuras.
