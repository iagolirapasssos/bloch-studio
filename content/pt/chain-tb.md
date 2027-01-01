---
lead: Uma cadeia com um átomo por célula e um elétron por átomo deveria ser metálica. Alterne as ligações, curta, longa, curta, longa, e abre-se um gap. Até aí, nada de novo. A surpresa está nas pontas, e só aparece se você contar direito quantas voltas uma seta dá.
- montar a matriz de uma célula com dois átomos
- calcular o gap do modelo SSH
- reconhecer um estado de ponta e o seu alcance
- explicar por que o número de voltas só muda se o gap fechar
---
## Dois átomos por célula

O poliacetileno é uma fila de carbonos com um elétron $\pi$ por átomo. Com ligações iguais, seria a cadeia do capítulo anterior, com a banda pela metade. Em 1979, Su, Schrieffer e Heeger propuseram o modelo em que as ligações se alternam [@ssh1979]. Ficou conhecido pelas iniciais, SSH.

Agora a célula tem dois átomos, A e B. O salto dentro da célula vale $v$, e o salto para a célula vizinha, $w$. O teorema de Bloch transforma a cadeia infinita em uma matriz de $2\times2$ para cada $k$:

:::eq ssh

:::steps Montar a matriz sem decorar
1. A está ligado ao B da mesma célula, com $v$. Essa parcela não tem fase.
? A fase conta quantas células o salto atravessa. Aqui, nenhuma.
2. A também está ligado ao B da célula à **esquerda**, com $w$. A fase é $e^{-ika}$.
? Na célula anterior a onda está atrasada de $ka$.
3. O elemento de A para B é a soma, $v + we^{-ika}$. O de B para A é o seu conjugado.
? O hamiltoniano é sempre [[hermitian|hermitiano]]. Se a sua matriz não for, há um erro na lista de vizinhos.
4. Com a diagonal igual a zero, $E = \pm|v + we^{ika}|$.
? Os autovalores de uma matriz assim são mais e menos o tamanho do elemento de fora da diagonal.
:::

O menor valor de $|v + we^{ika}|$ é $|v - w|$, em $k = \pi/a$. Daí o gap, e a outra fórmula que usaremos adiante:

:::eq ssh-gap

## Por que a cadeia se deforma

Alternar as ligações custa energia elástica, porque é preciso empurrar os átomos. Em troca, abre um gap justamente no nível de Fermi, e todos os elétrons perto dele descem. Em uma dimensão o ganho sempre vence para deformações pequenas. É a instabilidade de Peierls: uma cadeia metálica de um elétron por átomo prefere formar pares. O nome disso é [[dimerization]].

## As pontas

Corte a cadeia em um lugar qualquer. Há duas possibilidades, e o gap é o mesmo nas duas.

:::sim ssh

Com $v = 1{,}0$ e $w = 0{,}6$, os átomos formam pares dentro das células e ninguém sobra. Os níveis ficam fora do gap. Troque: $v = 0{,}6$, $w = 1{,}0$. Agora os pares ficam **entre** células, e em cada ponta sobra um átomo sem par. Dois níveis surgem no meio do gap, com energia quase zero. É um [[edge-state]].

Olhe o desenho de baixo. A amplitude mora em uma só [[sublattice]] em cada ponta, e cai por um fator $v/w$ a cada célula. Com 0,6, o alcance é de duas células. As duas pontas quase não se enxergam, e a energia não é exatamente zero por causa desse "quase": 0,00018 com 16 células, 0,011 com 8 e 0,086 com 4.

## Contar voltas

As duas cadeias infinitas têm as mesmas energias. O que as distingue? A função $h(k) = v + we^{ika}$ é uma seta no plano. Quando $k$ percorre a zona, a ponta dela desenha um círculo de raio $w$ centrado em $v$. Se $w > v$, o círculo envolve a origem. Se não, passa ao lado.

O número de voltas em torno da origem é o [[winding-number]]: 1 ou 0. É um inteiro, e um inteiro não muda aos poucos. Para ir de um caso ao outro, o círculo tem de passar **por cima** da origem, onde $h = 0$ e o gap fecha.

:::idea A primeira fase topológica
Um inteiro calculado no **interior** do cristal, com as bandas, prevê quantos estados existem na **ponta**. É a correspondência entre o interior e a borda. Você pode bagunçar os saltos à vontade: enquanto o gap não fechar e a simetria entre A e B se mantiver, os estados continuam lá. Um curso que parte deste exemplo é [@asboth].
:::

:::care O que protege, e o que não protege
A proteção exige que saltos liguem apenas A com B. Some um salto entre átomos da mesma sub-rede, ou uma energia diferente na ponta, e o estado sai do zero. Estados "topológicos" têm sempre uma condição escrita em letra miúda. Pergunte qual é.
:::

## No laboratório

A cadeia SSH deixou de ser só um modelo. Em 2018, dois grupos montaram, a partir de moléculas, fitas de grafeno com precisão atômica, com trechos de larguras diferentes. Cada emenda guarda um estado, e os estados vizinhos se acoplam por saltos alternados. É um SSH construído de propósito [@rizzo2018; @groning2018]. O poliacetileno, por sua vez, abriu o campo dos polímeros condutores, revisto pelos próprios autores em [@heeger1988].

:::vello Refazer a conta na IDE
No VelloTB, em **Estrutura**, escolha a rede **Cadeia com duas ligações (SSH)**. Em **Modelo**, use um orbital por átomo e a lei **Exponencial**, para que a ligação curta tenha um salto maior que a longa. Ligue **Bandas** e **Estados nos átomos**, e compare o gap com $2|v-w|$. Depois varra a distância entre os dois átomos com **Varredura do gap**: ele fecha quando as ligações ficam iguais.
:::

## Teste o que ficou

:::quiz
? Uma cadeia tem $v = 0{,}5$ e $w = 1{,}2$ eV. Qual o gap do cristal infinito?
- 0,7 eV | Falta o fator 2: há uma banda acima e outra abaixo de zero.
+ 1,4 eV | Certo. $2|v - w|$.
- 3,4 eV | Essa é a distância entre os extremos, $2(v + w)$.
? Você quer levar uma cadeia com estados de ponta a outra sem eles, mudando os saltos aos poucos. O que acontece no caminho?
+ O gap fecha em algum momento | Isso. É a única maneira de o inteiro mudar.
- Os estados somem devagar, com o gap aberto | O número de voltas é inteiro: não some devagar.
- Nada de especial | O círculo tem de cruzar a origem.
? Por que os dois estados de ponta de uma cadeia curta não têm energia zero?
- Porque a cadeia curta não tem gap | O gap continua lá.
- Por erro numérico | O efeito é real e tem fórmula.
+ Porque as amplitudes das duas pontas se tocam no meio | Sim. É a separação de dois níveis acoplados.
:::
