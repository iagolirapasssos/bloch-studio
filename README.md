# Bloch Studio

Livro interativo e gratuito de física do estado sólido, em português, inglês e espanhol: dos primeiros conceitos até tight binding, DFT, simuladores e a publicação de um artigo.

- 102 capítulos, 112 simulações, 257 fórmulas explicadas e 524 fontes, nas três línguas. O último capítulo é um estudo inteiro, feito com o [VelloTB](https://github.com/iagolirapasssos/vello-tb); os programas estão em `calculos/`.
- Cada termo, fórmula e controle tem um botão "?" que diz o que é, em que unidade se mede e o que muda quando ele muda.
- As simulações resolvem as equações do texto no navegador. Os testes comparam os resultados com valores exatos e medidos.
- Cada capítulo lista as fontes abertas para escrevê-lo e diz quando só o resumo foi lido.

O texto foi escrito com ajuda de IA a partir das fontes citadas e ainda não passou por revisão de especialista. Achou um erro? Abra uma issue com o capítulo e a fonte.

## Rodar

```sh
npm ci
npm run build        # gera dist/
npm test             # montagem, links e física
npx serve dist       # ou qualquer servidor de arquivos
```

Teste no navegador: `npm i --no-save playwright && npx playwright install chromium && npm run test:browser`.

## Publicar no GitHub Pages

Em Settings, Pages, escolha **GitHub Actions** como origem. Depois disso, cada envio à `main` roda os testes e, se todos passarem, publica o site em https://iagolirapasssos.github.io/bloch-studio/.

## Escrever um capítulo

1. Crie `content/pt/<nome>.md`, `content/en/<nome>.md` e `content/es/<nome>.md`. A montagem recusa o capítulo se as três versões não tiverem as mesmas fórmulas, simulações, citações e perguntas.
2. Termos em `content/data/glossary.mjs`, símbolos em `symbols.mjs`, fórmulas em `equations.mjs`, fontes em `refs.mjs`.
3. Marque `ready: true` em `content/data/book.mjs` e rode `npm test`.

| Escreva | Para |
|---|---|
| `[[termo]]` ou `[[termo\|texto]]` | botão "?" de glossário |
| `[@fonte; @outra]` | citação |
| `{ch:nome}` e `{eq:nome}` | ligação para capítulo ou fórmula |
| `:::eq nome` e `:::sim nome` | fórmula e simulação |
| `:::steps Título` | exemplo resolvido, com `? motivo` em cada passo |
| `:::quiz` | perguntas, com `+` na resposta certa |
| `:::idea`, `:::care`, `:::story`, `:::vello`, `:::deep`, `:::check`, `:::try` | caixas |

## Licença

Grátis para uso não comercial, pela [PolyForm Noncommercial 1.0.0](LICENSE), que vale para o texto e o código: estudo, uso pessoal, pesquisa, escolas e outras instituições de ensino, ONGs e órgãos públicos podem usar, mudar e compartilhar. Para uso comercial, peça autorização ao autor, [Francisco Iago Lira Passos](https://github.com/iagolirapasssos).

A versão publicada até o commit 2b58692, de 31/12/2026, saiu com a licença MIT e continua com ela.

Partes de terceiros mantêm as próprias licenças: Hanken Grotesk e Source Serif 4 sob SIL OFL 1.1, Material Symbols sob Apache 2.0 e KaTeX sob MIT. Os textos estão em [fonts/licencas](fonts/licencas).
