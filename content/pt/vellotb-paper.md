---
lead: Refazer um artigo é o melhor treino que existe. Você já tem a resposta certa e descobre, linha por linha, o que o texto não diz. O exemplo aqui é um trabalho brasileiro de 2017, sobre fitas de carbono montadas com pedaços de C60 aberto. Vamos repetir as bandas, os gaps e a tendência com a largura.
- extrair de um artigo tudo o que um cálculo exige
- montar o cálculo ligando só o necessário
- comparar números de modo que a comparação diga algo
- classificar uma diferença antes de acusar alguém
---
## O artigo

O carbono forma o C60, uma bola de 60 átomos com hexágonos e pentágonos. Abra a bola, estenda-a no plano, e ligue várias cópias lado a lado: surgem fitas e folhas novas. F. I. Lira Passos e colaboradores calcularam a estrutura eletrônica de várias delas em 2017 com DFT, e usaram um tight binding de um orbital por átomo para entender os resultados [@lira2017].

É uma boa escolha para treinar. O sistema é incomum, e por isso você não pode copiar a resposta de um livro. O modelo é simples. E há duas contas a comparar: a sua com o tight binding do artigo, e o tight binding com a DFT.

## Antes de calcular: a ficha

| O que preciso saber | O que o artigo dá |
|---|---|
| Estrutura | Fitas de C60 aberto, com nomes como l-AB, t-AB, o-AA e o-AB |
| Bordas | Fechadas com hidrogênio ([[passivation]]) |
| Modelo | Um orbital $\pi$ por carbono, salto de $-3\ \mathrm{eV}$ entre primeiros vizinhos |
| O hidrogênio entra no modelo? | Não: ele não tem orbital $\pi$ |
| O que comparar | Gap, tipo de gap, forma das bandas, gap contra largura |

Preencha essa ficha para qualquer artigo. Se uma linha ficar vazia, procure no material suplementar, depois nas referências, e só então escreva aos autores. **A linha vazia é, muitas vezes, o motivo de o resultado não bater.**

## O que ligar e o que desligar

:::steps Bandas e estados de uma fita
1. **Novo > Fita de C60 aberto**. O projeto abre com a fita l-AB, a mais estreita: $\mathrm{C_{20}H_8}$, 28 átomos.
? Conte: 20 carbonos, e portanto 20 orbitais e 20 bandas. Se aparecer outro número, a estrutura não é essa.
2. Em **Modelo**, confira o salto de $-3\ \mathrm{eV}$ e o alcance de primeiros vizinhos.
? O modelo padrão do grafeno usa 2,7. Aqui não serve: estamos refazendo o artigo, não melhorando.
3. Em **Estudo**, ligue **Bandas** e **Estados nos átomos**. Desligue **Varredura do gap**.
? São as duas coisas que a figura do artigo mostra.
4. **Rodar**.
? Aqui levou 2,4 segundos: gap de 1,247 eV, direto, em $\Gamma$. O tight binding do artigo dá 1,27 eV, e a causa dos 0,02 eV não foi achada: anote. Nível de Fermi em $-0{,}261\ \mathrm{eV}$.
:::

:::steps O gap contra a largura
1. No mesmo projeto, ligue **Varredura do gap**: a largura, de 1 a 10, passo 1.
? São dez cálculos seguidos, divididos entre os núcleos do seu computador.
2. Desligue **Luz**, **Condutância** e **Densidade de estados**.
? Nenhuma delas entra na comparação, e todas custam tempo.
3. Repita para as outras fitas, trocando o tipo em **Estrutura > Forma > C60 aberto**.
? Anote o nome de cada uma como o artigo escreve.
4. Para as folhas, use **Novo > Folha de C60 aberto**, com **Bandas** e **Mapa da zona**.
? Compare também o **caminho** na zona. As letras do artigo podem não ser as do programa.
:::

## Comparar

Gaps em elétron-volts. A linha de cima de cada par é o tight binding refeito aqui; a de baixo, a DFT do artigo:

| Fita | Largura 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| l-AB, tight binding | 1,25 | 0,51 | 0,23 | 0,13 |
| l-AB, DFT | 1,30 | 0,48 | 0,17 | 0,05 |
| o-AA, tight binding | 0,68 | 0,23 | 0,07 | 0,003 |
| o-AA, DFT | 0,74 | 0,18 | 0,01 | |
| t-AB (α-β), tight binding | 1,12 | 0,87 | 0,76 | 0,71 |
| t-AB (α-β), DFT | 1,23 | 1,05 | 0,96 | 0,91 |
| t-AB (β-β), tight binding | 1,12 | 0,99 | 0,93 | 0,89 |
| t-AB (β-β), DFT | 1,23 | 0,99 | 0,90 | 0,85 |

Todos os valores, bandas e estados estão na [página de resultados](https://iagolirapasssos.github.io/vello-tb/results/) do projeto [@vellotb]. Leia a tabela em três níveis:

- **Tendência:** as famílias l e o fecham o gap com a largura, e a t não fecha. O modelo de um parâmetro acerta isso, mas na t-AB (α-β) fica até 0,20 eV abaixo da DFT. As letras gregas dizem como as unidades de naftaleno vizinhas se ligam: α-β fecha um pentágono, β-β, um hexágono.
- **Número:** na l-AB a diferença típica é de 0,06 eV. É menor que a incerteza da própria DFT, que costuma errar gaps por muito mais.
- **Erro relativo:** na largura 4, 0,13 contra 0,05 é um fator de quase três. Perto de zero, o erro absoluto pequeno esconde uma previsão ruim.

:::care O que essa concordância prova
Que a física dessas fitas perto do nível de Fermi está nos orbitais $\pi$ e na forma da rede de ligações. **Não** prova que os gaps medidos seriam esses. A DFT do artigo e o tight binding podem errar juntos, e DFT com funcionais comuns subestima gaps. Concordar com outra teoria não é concordar com a natureza.
:::

## Quando não bate

Antes de dizer que alguém errou, percorra esta lista, da causa mais comum à mais rara:

1. **A grandeza é outra.** Gap direto ou o menor gap? Por célula ou por átomo?
2. **A estrutura é outra.** Relaxada ou ideal? Com que hidrogênios?
3. **O modelo é outro.** Um sinal, uma unidade, um vizinho a mais, uma convenção de $V(x,x)$ ou de $V_{pp\sigma}$.
4. **Não convergiu.** O seu, ou o deles.
5. **Há um erro de impressão.** Acontece até em tabelas famosas.
6. **Há um erro de física.** Só agora.

Os casos difíceis existem. Na validação do VelloTB, um nível do silício em X de uma tabela de 1983 é 1,13 eV no artigo e 1,63 no cálculo com os parâmetros **do próprio artigo**, enquanto dezesseis materiais concordam em $\Gamma$ até 0,01 eV [@vogl1983; @vellotbval]. A conta deste livro também dá 1,63. O caminho certo é registrar a diferença, dizer o que foi testado, e não escolher em silêncio o número mais bonito.

:::idea Refazer é publicar metade
Um artigo refeito, com o arquivo do projeto, a tabela de comparação e a lista de diferenças, já é um começo de pesquisa. A pergunta seguinte aparece sozinha: e se eu trocar um átomo da borda? E se esticar a fita? Mude **uma** coisa, e você tem um resultado que ninguém tem. A última parte do livro mostra como transformá-lo em artigo.
:::

:::check
Calcule o erro quadrático médio da linha l-AB. As diferenças são $-0{,}05$, $0{,}03$, $0{,}06$ e $0{,}08\ \mathrm{eV}$. A soma dos quadrados é $0{,}0134$, e a raiz da média, $0{,}058\ \mathrm{eV}$. O maior erro é 0,08 eV. São os dois números que devem ir para o texto.
:::

## Teste o que ficou

:::quiz
? O artigo usa salto de $-3\ \mathrm{eV}$, e você prefere 2,7 porque é mais comum. Ao refazer o artigo, use...
+ $-3\ \mathrm{eV}$ | Certo. Primeiro reproduza, depois mude e diga que mudou.
- 2,7 eV | Todos os gaps sairiam 10% menores, e você não saberia por quê.
- a média | Não corresponderia a nenhum trabalho.
? O seu gap é 1,247 e o da DFT, 1,30. O que escrever?
- "Concordância perfeita" | Diga o número. O leitor julga.
- "A DFT está errada" | Nada nesta comparação mostra isso.
+ "Diferença de 0,05 eV, com um único parâmetro" | Isso. O tamanho do erro e o custo do modelo, juntos.
? O modelo e a DFT concordam nas tendências. Isso garante os valores medidos?
- Sim, dois métodos independentes concordam | Eles têm aproximações em comum, e os dois são teoria.
- Sim, se a diferença for menor que 0,1 eV | O tamanho não muda a natureza da comparação.
+ Não: os dois podem errar do mesmo jeito | Certo. Só uma medida testa os valores.
:::
