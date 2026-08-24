# Introdução à Inteligência Artificial (pt-BR)

Aula de introdução à IA em português, roteirizada a partir da transcrição da aula
"Introduction to Artificial Intelligence" de Ryan Urbanowicz e traduzida/reestruturada
em 129 slides, cobrindo: panorama e definições de IA, conceitos fundamentais,
representação do conhecimento, lógica formal e raciocínio (dedutivo, indutivo,
abdutivo, analógico) — encerrando com 19 perguntas de revisão.

## Ver a aula

Depois de ativar o GitHub Pages (veja abaixo), a aula fica em:
`https://<seu-usuário>.github.io/<nome-do-repo>/`

- Setas do teclado ou scroll do mouse para navegar
- No celular: toque na metade direita da tela para avançar, na esquerda para voltar

## Ativar o GitHub Pages

Settings → Pages → Deploy from a branch → `main` / `/ (root)`.

## Estrutura

- `index.html` — redireciona para a aula
- `lectures/intro-ai.pt-br.js` — o conteúdo da aula (o arquivo que vale a pena olhar)
- `lectures/index.html`, `utils.js`, `index.js` — motor de apresentação (mecanismo de
  slides, navegação, helpers de layout)
- `sfig/` — biblioteca de apresentação SVG/JavaScript ([sfig](https://github.com/percyliang/sfig),
  por Percy Liang), usada para renderizar os slides
- `lectures/images/` — só os 7 ícones genéricos que esta aula usa

## Créditos

- Framework de apresentação: [sfig](https://github.com/percyliang/sfig) e o motor de
  slides do site do curso [CS221 da Stanford](https://github.com/stanford-cs221/autumn2019)
  (Percy Liang e Dorsa Sadigh) — reaproveitados aqui só como infraestrutura de renderização,
  sem nenhum conteúdo de aula da Stanford.
- Conteúdo da aula: roteirizado a partir da transcrição de Ryan Urbanowicz, traduzido e
  adaptado para português.
