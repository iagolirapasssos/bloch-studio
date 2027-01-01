---
lead: Por que o vidro é transparente, o ouro é amarelo e o silício é cinza? As três respostas estão nas bandas. A cor de um sólido é a lista das energias que os seus elétrons aceitam, com uma surpresa: elétron e buraco se atraem.
- prever a cor de um semicondutor pelo seu gap
- explicar por que o gap indireto absorve pouco
- estimar a energia e o tamanho de um éxciton
- tirar um gap de um espectro sem se enganar
---
## Três destinos para a luz

Parte da luz volta na superfície. Parte é absorvida no caminho. O resto sai do outro lado. Dois números descrevem isso, e os dois mudam com a cor: o índice de refração $n$ e o [[absorption-coefficient]].

:::eq beer-lambert

O silício reflete cerca de um terço da luz laranja, porque tem $n = 3{,}94$ a 600 nm [@pvsi]. É dali que vem o cinza metálico, e por isso toda célula solar leva uma camada antirreflexo. O que entra é absorvido em distâncias muito diferentes:

| luz | $\alpha$ (cm⁻¹) | $1/\alpha$ |
| --- | --- | --- |
| 400 nm, violeta | 95 200 | 0,1 µm |
| 600 nm, laranja | 4140 | 2,4 µm |
| 1000 nm, infravermelho | 64 | 160 µm |
| 1100 nm, infravermelho | 3,5 | 2,9 mm |

Fonte: valores a 300 K [@pvsi].

## O gap escolhe a cor

Um fóton só é absorvido se houver um estado vazio à distância certa. Abaixo do gap não há nenhum, e o cristal é transparente. O vidro tem um gap maior que toda a luz visível. O sulfeto de cádmio, com 2,4 eV, come o azul e fica amarelo. O silício, com 1,1 eV, come tudo o que vemos.

:::sim gapcolor

:::care Nem toda cor vem do gap
O rubi é óxido de alumínio, com um gap enorme, e o seu vermelho vem de uns poucos íons de crômio. Impurezas, defeitos e transições dentro de um átomo pintam cristais que seriam transparentes.
:::

## Reto para cima

:::steps Por que a transição é vertical
1. Um fóton de 2 eV tem $k = 2\pi/\lambda \approx 0{,}01\ \mathrm{nm^{-1}}$. A borda da zona do silício está em $2\pi/a = 11{,}6\ \mathrm{nm^{-1}}$.
? O fóton traz muita energia e quase nenhum momento.
2. Logo o elétron sobe sem mudar de $k$: uma linha vertical no diagrama de bandas.
? É a conservação do momento cristalino.
3. Perto de um gap direto, o número de pares disponíveis cresce como $\sqrt{\hbar\omega - E_g}$.
? É a densidade de estados de uma partícula em três dimensões, com a massa reduzida do par.
:::

No silício o fundo da condução está em outro $k$. Para chegar lá é preciso também um fônon, que traga o momento. Três corpos precisam se encontrar, e isso é raro. É o motivo da tabela acima: perto do gap, são milímetros para absorver a luz. O arseneto de gálio, de gap direto, faz o mesmo em cerca de um micrômetro [@sturge1962].

## O par que não se solta

Um elétron na condução e um buraco na valência têm cargas opostas. Eles se atraem e podem girar um em torno do outro. É o [[exciton]], descrito por Gregory Wannier em 1937 [@wannier1937]. Outra vez o átomo de hidrogênio, com massa e permissividade do cristal.

:::eq exciton-eq

Isso cria estados **abaixo** do gap, e linhas finas no espectro. Roger Elliott mostrou em 1957 que a atração reforça a absorção até acima dele [@elliott1957].

:::sim excit

| cristal | ligação | a 300 K |
| --- | --- | --- |
| GaAs | 4 meV | desfeito pelo calor |
| Cu₂O | cerca de 150 meV | sobrevive |
| folha de WS₂ | 320 meV [@chernikov2014] | manda no espectro |

:::story Um átomo de dois micrômetros
Em 2014, Tomasz Kazimierczuk e colegas viram no óxido de cobre éxcitons com número quântico até $n = 25$. O maior deles passa de 2 micrômetros de ponta a ponta: um "átomo" do tamanho de uma bactéria, com centenas de bilhões de átomos de verdade dentro [@kazimierczuk2014].
:::

Em folhas de um átomo de espessura a ligação cresce muito, porque o par fica preso em um plano e há menos material para blindá-lo. Não é mais a série do hidrogênio: a blindagem depende da distância [@chernikov2014].

## Metais e o ouro

Em um metal há elétrons livres para acompanhar a luz e jogá-la de volta, até a frequência de plasma, que vimos em {ch:drude}. No alumínio ela está em 15 eV, muito além do visível: ele é um espelho. O ouro também seria prateado, se só isso contasse. Mas nele os elétrons $d$ absorvem já a partir do azul, e o que volta é amarelo. A culpa é da relatividade: perto de um núcleo com 79 prótons os elétrons são rápidos, o orbital $6s$ encolhe e se aproxima dos $5d$ [@pyykko2012].

E há o caso mais limpo de todos: uma folha de grafeno absorve $\pi e^2/(4\pi\varepsilon_0\hbar c) = \pi/137 = 2{,}3\%$ da luz visível, de qualquer cor [@nair2008]. Nenhum número do material entra.

## Medir e calcular

O método mais comum é o gráfico de Tauc: trace $(\alpha\hbar\omega)^2$ contra a energia, prolongue a reta e leia o gap no eixo. Para um gap indireto, use $(\alpha\hbar\omega)^{1/2}$.

:::care Três gaps com o mesmo nome
O **gap óptico** já desconta a ligação do éxciton. O **gap fundamental** é o de soltar elétron e buraco, medido por fotoemissão direta e inversa, ou por tunelamento. O **gap de Kohn e Sham** é o do cálculo comum de DFT, e costuma ser o menor (capítulo {ch:gap-problem}). Em uma folha de WS₂ os dois primeiros diferem em 0,3 eV. Diga sempre qual deles está na sua tabela.
:::

Para calcular um espectro com éxcitons, a receita é em três andares: DFT, depois GW para corrigir o gap, depois a equação de Bethe e Salpeter, que põe elétron e buraco para se atrair [@rohlfing2000]. É caro, e é o que dá para comparar com o laboratório.

## Exercícios

1. Que espessura de silício absorve 90% da luz de 600 nm que entra nele? E da de 1000 nm?
2. Estime a ligação do éxciton do GaAs, com $\mu = 0{,}058\,m$ e $\varepsilon_r = 12{,}9$. E o seu raio?
3. Quantas folhas de grafeno empilhadas deixam passar só metade da luz?

:::deep Respostas
1. $d = \ln(10)/\alpha$: 5,6 µm e 360 µm. Uma célula de silício tem de 100 a 200 µm e usa truques para prender a luz.
2. $13{,}6\times0{,}058/12{,}9^2 = 4{,}7$ meV e $0{,}053\times12{,}9/0{,}058 = 12$ nm.
3. $0{,}977^N = 0{,}5$, logo $N = 30$, ou 10 nm de grafite.
:::

## Teste o que ficou

:::quiz
? Um cristal puro é laranja. O seu gap está perto de...
- 1,1 eV | Esse absorve todo o visível.
+ 2,2 eV | Certo. O verde e o azul ficam, e o vermelho e o amarelo passam.
- 3,4 eV | Esse deixa passar toda a luz visível.
? Por que o silício precisa de um fônon para absorver luz de 1,2 eV?
+ Porque falta momento, que o fóton não traz | Isso.
- Porque falta energia | 1,2 eV já passa do gap.
- Porque o fônon tem carga | Ele não tem.
? Você mede absorção em uma folha de WS₂ e acha um pico a 2,0 eV. O gap fundamental é...
- exatamente 2,0 eV | O pico é do éxciton.
- menor | A ligação desloca o pico para baixo do gap.
+ maior, umas três décimas de elétron-volt | Sim: some a energia de ligação.
:::
