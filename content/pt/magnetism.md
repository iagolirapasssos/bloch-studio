---
lead: Um ímã de geladeira segura um papel porque trilhões de trilhões de elétrons giram do mesmo jeito, sem ninguém mandar. O motivo não é magnético. É a repulsão elétrica somada ao princípio de Pauli.
- distinguir diamagneto, paramagneto e ferromagneto
- usar a lei de Curie e a curva de Brillouin
- explicar por que a troca alinha os spins
- ler um laço de histerese
---
## Quase tudo responde, mas fraco

Aplique um campo $H$ a um material e meça a magnetização $M$. A razão é a [[susceptibility]] $\chi$. Há três comportamentos:

- **Diamagneto**, $\chi$ pequeno e negativo: o material se afasta do ímã. Água, cobre, silício, você.
- **Paramagneto**, $\chi$ pequeno e positivo: há spins soltos, que o campo alinha um pouco e o calor desalinha.
- **Ferromagneto**, magnetização mesmo **sem** campo: ferro, cobalto, níquel.

:::care Sem mecânica quântica, nada
Pela física clássica, a magnetização de qualquer material em equilíbrio é **zero**, sempre. O campo magnético não faz trabalho, e some da conta da energia. Niels Bohr e Hendrika van Leeuwen provaram isso separadamente. Todo ímã é um objeto quântico.
:::

## Spins soltos

Um íon com spin $S$ tem $2S+1$ níveis em um campo, separados por $g\mu_BB$. A distribuição de Boltzmann decide quantos íons ficam em cada um. O resultado só depende de $B/T$.

:::eq curie-law

Em 1952, Warren Henry mediu sais de crômio, ferro e gadolínio perto do hélio líquido, em campos de até 5 tesla [@henry1952]. Todos os pontos de cada íon caíram em uma só curva, com o teto em 3, 5 e 7 magnetons de Bohr: o número de elétrons desemparelhados.

:::sim paramag

## O que alinha os spins

:::steps Não é a força entre ímãs
1. Dois ímãs de um magneton, a 2,5 Å, interagem com $\mu_0\mu_B^2/4\pi r^3 = 5{,}5\times10^{-25}$ J.
? Dividido por $k_B$, são 0,04 K. Qualquer calor acima disso os desarruma.
2. O ferro fica ordenado até 1043 K [@wikicurie].
? Falta um fator de vinte mil. A força tem de ser outra.
3. Em 1928, Werner Heisenberg viu que era a **troca** [@heisenberg1928]: dois elétrons de mesmo spin se evitam, e com isso se repelem menos.
? É a conta do capítulo {ch:identical-particles}. A energia é elétrica, da ordem de elétron-volts.
:::

:::eq heisenberg-h

Com $J > 0$ os vizinhos ficam paralelos. Com $J < 0$, opostos: é o [[antiferromagnet]], cuja magnetização total é zero. Em óxidos, o sinal costuma ser esse, porque os elétrons ganham energia saltando por cima do oxigênio, e só saltam para onde há lugar para o seu spin. É a **supertroca**, proposta por Hendrik Kramers em 1934 e desenvolvida por Philip Anderson em 1950 [@anderson1950]. A ordem alternada foi vista em 1949, com nêutrons, no óxido de manganês: apareceram picos de Bragg novos, de uma célula duas vezes maior [@shull1949].

No ferro os elétrons magnéticos também conduzem, e a conta se faz com bandas. Virar spins custa energia cinética, porque é preciso ocupar estados mais altos, e poupa repulsão. Vale a pena quando há muitos estados no nível de Fermi. É o critério de Stoner, $I\,g(E_F) > 1$, e explica por que são ímãs justo os metais com um pico estreito de elétrons $3d$ ali.

A perda da ordem no quente é a transição de fase dos capítulos {ch:phase-transitions} e {ch:ising-2d}.

## Por que um prego não é um ímã

Se o ferro se ordena sozinho, por que um prego não atrai outro? Porque ele se divide em **domínios**, cada um todo alinhado, apontando para lados diferentes. Assim o campo não sai do material, e poupa energia. Um campo externo faz crescer os domínios a favor. Para que o prego lembre, é preciso que eles não voltem.

O modelo mais simples dessa memória é o de Edmund Stoner e Peter Wohlfarth, de 1948 [@stoner1948]: um grão pequeno demais para se dividir, com uma direção preferida, a **anisotropia**. Virar a magnetização exige passar por cima de uma barreira.

:::sim hyst

Um material **macio**, para transformadores, quer um laço fino. Um **duro**, para motores, quer um laço largo e alto. Os campeões juntam ferro, que dá o momento, com terras-raras, que dão a anisotropia, como o Nd₂Fe₁₄B [@coey2011].

## Ondas de spin

Virar um spin sozinho custa caro: ele briga com todos os vizinhos. Sai mais barato espalhar o desvio por muitos, cada um um pouco girado. É uma onda, e o seu quantum é o [[magnon|mágnon]].

:::eq magnon-eq

:::sim magnon

Como as ondas longas custam quase nada, o calor sempre cria algumas, e a magnetização cai com $T^{3/2}$ já no frio. Em duas dimensões elas são tantas que destruiriam a ordem em qualquer temperatura, se todas as direções fossem iguais. O CrI₃ tem uma camada só e é um ímã até 45 K, porque a sua anisotropia impõe um custo mínimo às ondas [@huang2017].

## O magnetismo de hoje

- **Magnetorresistência gigante.** Em 1988, o grupo de Albert Fert empilhou camadas finas de ferro e crômio e viu a resistência cair quase pela metade quando um campo alinhava os ferros [@baibich1988]. Peter Grünberg achou o mesmo. Em 1997 isso já lia discos rígidos [@nobel2007].
- **Skyrmions.** Redemoinhos de spin que não se desfazem com uma deformação suave. Em 2009 foram vistos formando uma rede no MnSi [@muhlbauer2009].
- **Altermagnetos.** Um terceiro tipo de ordem: magnetização total zero, como no antiferromagneto, mas com bandas separadas por spin, como no ferromagneto [@smejkal2022]. Em 2024 essa separação foi medida por fotoemissão no MnTe [@krempasky2024].

## Exercícios

1. Que fração da saturação alcança um sal de Gd³⁺ a 300 K em 5 tesla? Use a lei de Curie, com $J = 7/2$ e $g = 2$.
2. Em um pó de grãos de Stoner e Wohlfarth, com eixos em todas as direções, por que a remanência é 1/2?
3. Você calcula o MnO por DFT com uma célula de dois átomos e obtém um ferromagneto. O que está errado?

:::deep Respostas
1. $M/M_s = g(J+1)\mu_BB/3k_BT = 2\times4{,}5\times0{,}672\times(5/300)/3 = 3{,}4\%$.
2. Sem campo, cada grão volta ao seu eixo, do lado do campo. A média de $\cos\theta$ em meia esfera é $\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta = 1/2$.
3. A célula tem um só manganês, e repetida só pode dar spins iguais. Use uma célula com pelo menos dois, e compare as energias.
:::

## Teste o que ficou

:::quiz
? Qual energia mantém os spins do ferro alinhados?
- A força entre ímãs minúsculos | Ela perde para o calor acima de 0,04 K.
+ A repulsão elétrica, reduzida quando os spins são iguais | Certo: é a troca.
- A gravidade | Ela é desprezível entre elétrons.
? Um antiferromagneto perfeito gruda na geladeira?
+ Não: os momentos se cancelam, embora haja ordem | Isso.
- Sim, mais forte que o ferro | Não sobra momento.
- Só no quente | No quente a ordem some.
? Para o núcleo de um transformador, você quer um laço de histerese...
- largo | Cada volta gastaria a área do laço em calor.
- que não exista | Sem ferromagnetismo o núcleo não ajuda.
+ fino e alto | Sim: muita magnetização, pouca perda.
:::
