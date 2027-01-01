---
lead: O artigo não é um relatório do que você fez. É um argumento para convencer uma pessoa cansada e inteligente de que uma coisa é verdade. Escrever é onde se descobre que ainda faltava pensar.
- escrever na ordem que funciona, que não é a da leitura
- construir um resumo de cinco frases
- montar o arquivo em LaTeX
- cortar o que não serve
---
## Comece pelo fim

George Whitesides, químico de Harvard, ensina o grupo dele a escrever o esboço do artigo **no começo** da pesquisa, e não no fim [@whitesides2004]. Um esboço com a pergunta, as figuras que respondem e os buracos entre elas diz que cálculo fazer amanhã.

:::steps A ordem de escrever
1. **Uma frase.** O que se sabe agora que não se sabia?
? Se você tem duas, talvez sejam dois artigos.
2. **As figuras**, na ordem da história, com legendas completas.
? Três a cinco bastam para um primeiro artigo.
3. **Resultados.** Um parágrafo para cada coisa que a figura mostra.
? Diga o que se vê, com número, e só depois o que significa.
4. **Métodos.** Copie do caderno enquanto lembra.
? A lista está em {ch:reproducible}.
5. **Discussão**, e depois **introdução**.
? Só agora você sabe o que precisa ser apresentado.
6. **Resumo e título**, por último.
? São as partes mais lidas. Gaste nelas um dia inteiro.
:::

## Contexto, conteúdo, conclusão

Brett Mensh e Konrad Kording resumem a estrutura de qualquer coisa bem escrita em três tempos: **contexto, conteúdo, conclusão**. Vale para o artigo, para a seção e para o parágrafo [@mensh2017]. A primeira frase diz do que se trata, o meio traz o novo, e a última diz o que levar.

A introdução tem quatro parágrafos possíveis: por que o assunto importa; o que já se sabe, com citações; **o que falta**; o que este trabalho faz e o que achou. Não guarde o resultado para o final. Não é um romance policial.

:::check Um resumo de cinco frases
Com o projeto de {ch:project}: **(1)** Fitas estreitas de grafeno têm um gap que depende da largura. **(2)** Já se sabe que os saltos entre vizinhos explicam a forma da resposta ao estiramento; falta medir o erro do modelo mais simples e achar o menor conserto. **(3)** Calculamos o gap de fitas armchair de 12, 13 e 14 linhas entre −8% e +10% de deformação com um tight binding de um orbital. **(4)** O gap sobe e desce em zigue-zague, e, com ligações de borda 12% mais fortes, os extremos caem a até 1,6% de deformação dos valores publicados com DFT. **(5)** O modelo serve para escolher larguras antes de um cálculo caro.
:::

## Frases que aguentam peso

| em vez de | escreva |
| --- | --- |
| "excelente concordância" | "diferença máxima de 0,07 eV" |
| "é bem conhecido que" | a afirmação, com a fonte |
| "foi observado que o gap diminui" | "o gap diminui 150 meV a cada 1%" |
| "pela primeira vez" | nada, ou "não encontramos trabalho anterior" |
| "prova que" | "é compatível com", "sugere" |

Inglês é a língua dos artigos, e a sua primeira versão pode ser em português. Frases curtas traduzem bem e revisam-se bem.

## O arquivo

Em física, usa-se **LaTeX**. Você escreve texto com comandos, e o programa cuida de numeração, citações e fórmulas. O modelo da American Physical Society se chama REVTeX:

```
\documentclass[aps,prb,reprint]{revtex4-2}
\usepackage{graphicx}
\begin{document}
\title{Strain-driven gaps in armchair graphene nanoribbons}
\author{Your Name}
\affiliation{Your University, City, Country}
\begin{abstract} Five sentences. \end{abstract}
\maketitle
The gap closes near $\varepsilon = 6\%$ (Fig.~\ref{fig:gap}), against
7.3\% in density functional theory~\cite{sun2008}.
\begin{figure} \includegraphics[width=\columnwidth]{gap.pdf}
\caption{\label{fig:gap} Gap against strain.} \end{figure}
\bibliography{refs}
\end{document}
```

O Zotero exporta o `refs.bib`. O **Overleaf** compila no navegador, sem instalar nada.

:::vello Um rascunho de métodos
A aba **Artigo** escreve métodos, equações, parâmetros, resultados e limites **a partir do que foi calculado**, em três idiomas, e exporta em REVTeX com as figuras e as referências dos parâmetros. Use como lista de conferência: se algo está lá e não no seu texto, você esqueceu. A introdução, a discussão e as conclusões são suas: o programa não sabe por que você fez a pergunta [@vellotb].
:::

## Cortar

Espere dois dias. Imprima. Leia em voz alta: onde você tropeça, o leitor cai. Para cada parágrafo, pergunte o que se perde sem ele. Depois peça a alguém de fora do assunto que conte o artigo para você. O que a pessoa contar é o que está escrito, não o que você quis dizer.

## Exercícios

1. Escreva as cinco frases do resumo de {ch:vellotb-paper}, sem abrir o resumo original. Depois compare.
2. Conserte: "Os resultados mostram claramente uma boa concordância com a literatura."

:::deep Uma saída para a segunda
"Os gaps diferem em no máximo 0,07 eV dos de Sun e colaboradores, para as três larguras." Quem, quanto, em que casos.
:::

## Teste o que ficou

:::quiz
? O que se escreve primeiro?
- O resumo | Ele resume algo que ainda não existe.
+ A frase central e as figuras | Certo.
- As referências | Elas vêm com o texto.
? Onde contar o resultado principal pela primeira vez?
+ No título ou no resumo | Isso.
- Na conclusão, para criar suspense | O leitor já foi embora.
- No material suplementar | Quase ninguém abre.
? Um parágrafo bonito não ajuda o argumento. O que fazer?
- Deixar, deu trabalho | O trabalho foi seu; a atenção é do leitor.
- Mudá-lo para a introdução | Ele atrapalha lá também.
+ Cortar, e guardar em outro arquivo | Sim.
:::
