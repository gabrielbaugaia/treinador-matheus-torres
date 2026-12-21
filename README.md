# Site Matheus Torres (versão estática)

Cópia simples do site do Matheus Torres em HTML, CSS e JavaScript puros, feita fora da Lovable para não depender de créditos de build ou de hospedagem da plataforma.

## Arquivos

- `index.html`: página única com hero, passos, serviços, protocolos, sobre, perguntas frequentes, chamada final e rodapé.
- `styles.css`: tema escuro verde acinzentado, creme dourado claro como cor primária, Cormorant Garamond nos títulos e DM Sans no texto.
- `script.js`: modal de contato com chips de interesse, objetivo, nível e início, validação e abertura do WhatsApp com a mensagem pronta. Nada é salvo na página e não há banco de dados.

## Como hospedar de graça

Não há etapa de build. Basta publicar esta pasta em qualquer hospedagem de arquivos estáticos, no GitHub Pages:

1. Crie um projeto novo na hospedagem escolhida.
2. Envie o conteúdo desta pasta, incluindo `assets/`, como raiz do repositório.
3. Confira a página no endereço temporário da hospedagem.
4. Só depois aponte o domínio `treinadormatheustorres.com.br` e o `www` para a nova hospedagem, seguindo os registros que ela indicar no painel do Registro.br.

O formulário não precisa de servidor: ao enviar, ele abre `https://wa.me/5521973066098` com a mensagem preenchida para o visitante confirmar o envio no próprio WhatsApp.

## Fotos locais

As fotos estão em `assets/matheus-capa.webp`, `assets/matheus-treino.webp` e `assets/matheus-perfil.webp`. A imagem do Sobre é a montagem enviada por Baú em 2026-12-20, exibida inteira na proporção original. A página não carrega imagens da Lovable.

## Decisões de conteúdo

- A seção de depoimentos da versão da Lovable não foi incluída: os relatos eram exemplos fictícios criados pela plataforma e não devem ser publicados como resultados reais. O link "Resultados" também saiu do menu. Quando houver depoimentos reais autorizados, a seção pode voltar.
- Textos visíveis sem travessões.
- Instagram do rodapé: @matheustorress96.

## Para editar

- Textos e seções: `index.html`.
- Cores, fontes e espaçamentos: variáveis no topo de `styles.css`.
- Número de WhatsApp e formato da mensagem: topo de `script.js` (`WHATSAPP_NUMBER` e `buildLeadMessage`).
