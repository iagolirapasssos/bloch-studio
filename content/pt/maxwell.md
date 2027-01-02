---
lead: Até 1860 as leis da eletricidade e do magnetismo não fechavam: juntas, elas proibiam um capacitor de se carregar. Maxwell acrescentou um termo, e a luz apareceu na conta.
- mostrar por que a lei de Ampère estava incompleta
- ler as quatro equações como frases
- seguir a energia e o momento do campo
- escrever os campos com potenciais
---
## O termo que faltava

A carga se conserva em cada ponto. Se ela some daqui, é porque uma corrente a levou:

$$\frac{\partial\rho}{\partial t} + \nabla\cdot\mathbf{J} = 0$$

Tome agora o divergente da lei de Ampère. O lado esquerdo é o divergente de um rotacional: zero, sempre. Então $\nabla\cdot\mathbf{J} = 0$, e a carga não poderia se acumular em lugar nenhum. Um capacitor carregando contradiz isso [@fey218; @oswaves].

Maxwell somou à corrente o termo $\varepsilon_0\,\partial\mathbf{E}/\partial t$, a [[displacement-current]]. Com a lei de Gauss, o divergente passa a dar exatamente a conservação da carga.

:::steps Entre as placas de um capacitor
1. Entre as placas não passa carga nenhuma, mas o campo $E = \dfrac{Q}{\varepsilon_0A}$ cresce.
? É o campo de duas placas com carga $Q$.
2. A corrente de deslocamento que atravessa o espaço é $\varepsilon_0\dfrac{\partial E}{\partial t}\,A = \dfrac{dQ}{dt} = I$.
? Igual à corrente do fio. Nada se interrompe.
3. Em volta do espaço vazio há o mesmo campo que em volta do fio: $B = \dfrac{\mu_0I}{2\pi r}$.
? Com placas circulares e fora delas, pela simetria. Sem o termo novo, daria zero ou $\mu_0I$, conforme a superfície escolhida.
:::

## As quatro equações

:::eq maxwell-eq

Em palavras:

- Cargas são as nascentes do campo elétrico.
- Um campo magnético que muda faz o campo elétrico girar.
- O campo magnético não tem nascentes.
- Correntes, e campos elétricos que mudam, fazem o campo magnético girar.

Com a força de Lorentz e a lei de movimento, é toda a eletrodinâmica clássica. Maxwell publicou a teoria em 1865, com vinte equações e sem a notação vetorial, que só viria depois [@maxwell1865]. Dentro de um material, as mesmas equações se escrevem com $\mathbf{D}$ e $\mathbf{H}$, e as fontes passam a ser só as livres.

## Para onde vai a energia

Das equações sai uma lei de conservação para a energia do campo:

:::eq poynting-eq

O [[poynting-vector]] diz por onde ela corre, e às vezes a resposta surpreende [@poynting1883].

:::steps A energia entra pelos lados do fio
1. Um fio de raio $a$, comprimento $\ell$ e tensão $V$ tem, na superfície, $E = \dfrac{V}{\ell}, \quad B = \dfrac{\mu_0I}{2\pi a}$.
? O campo elétrico aponta ao longo do fio, e o magnético dá voltas nele.
2. O produto vetorial aponta **para dentro** do fio: $S = \dfrac{EB}{\mu_0} = \dfrac{VI}{2\pi a\ell}$.
? Regra da mão direita.
3. Somando na superfície lateral: $S\cdot2\pi a\ell = VI$.
? É exatamente o calor produzido. A energia não vem por dentro do cobre: ela vem pelo espaço em volta, guiada pelo fio.
:::

O campo também leva momento, $\mathbf{S}/c^2$ por volume. A força que ele faz se calcula com o tensor de Maxwell:

:::eq stress-eq

As linhas de campo se comportam como elásticos: puxam ao longo delas e empurram de lado. A 1 T, esse empurrão vale $B^2/2\mu_0 = 4\times10^5\ \mathrm{Pa}$, quatro atmosferas. Um eletroímã de 20 T precisa aguentar quatrocentas vezes isso, e é a resistência do aço que limita os ímãs, tanto quanto a supercondutividade.

:::check
A luz do Sol chega com 1361 W/m². Com $S = \tfrac12\varepsilon_0cE_0^2$: $E_0 = \sqrt{\dfrac{2S}{\varepsilon_0c}} = 1{,}0\ \mathrm{kV/m}$ e $B_0 = E_0/c = 3{,}4\ \mu\mathrm{T}$. Quem a absorve sente uma pressão de $S/c = 4{,}5\ \mu\mathrm{Pa}$. É pouco, mas empurra a cauda dos cometas e desvia satélites ao longo de meses.
:::

:::deep Qual é o momento da luz dentro do vidro?
Duas respostas disputaram o século XX: $n$ vezes o do vácuo (Minkowski) ou $1/n$ (Abraham). A revisão de Robert Pfeifer e colegas explica o desfecho: a divisão do momento total entre "campo" e "matéria" é uma escolha, e toda escolha completa prevê as mesmas medidas [@pfeifer2007].
:::

## De novo os potenciais

Como $\nabla\cdot\mathbf{B} = 0$ continua valendo, $\mathbf{A}$ continua existindo. Mas $\mathbf{E}$ agora pode girar, e precisa dos dois potenciais:

$$\mathbf{B} = \nabla\times\mathbf{A}, \qquad \mathbf{E} = -\nabla\varphi - \frac{\partial\mathbf{A}}{\partial t}$$

Duas das equações de Maxwell viram identidades. As outras duas ficam bem simples no calibre de Lorenz, $\nabla\cdot\mathbf{A} + \dfrac{1}{c^2}\dfrac{\partial\varphi}{\partial t} = 0$: cada potencial obedece a uma equação de onda com a sua fonte. É o ponto de partida do capítulo {ch:radiation}.

## Exercícios

1. Um capacitor de placas circulares de raio $R$ recebe corrente $I$. Ache $B$ entre as placas a uma distância $r < R$ do eixo.
2. Como ficariam as equações se existissem cargas magnéticas?
3. Mostre que, em um condutor de condutividade $\sigma$, uma carga posta no interior some em um tempo $\varepsilon_0/\sigma$.

:::deep Respostas
1. $\mu_0Ir/2\pi R^2$, como dentro de um fio grosso.
2. $\nabla\cdot\mathbf{B} = \mu_0\rho_m$ e $\nabla\times\mathbf{E} = -\partial_t\mathbf{B} - \mu_0\mathbf{J}_m$. Ficariam simétricas.
3. $\partial_t\rho = -\nabla\cdot(\sigma\mathbf{E}) = -\sigma\rho/\varepsilon_0$. No cobre a conta dá $10^{-19}$ s, menor que o tempo entre colisões, e por isso a lei de Ohm já não vale: o tempo real é maior, mas ainda minúsculo.
:::

## Teste o que ficou

:::quiz
? O que obrigou Maxwell a somar o termo novo?
- Uma medida de campo entre placas | Ela veio muito depois.
+ A conservação da carga | Certo. Sem ele, as equações se contradizem.
- A velocidade da luz | Ela saiu como consequência.
? Por onde a energia chega a um resistor ligado por fios a uma pilha?
- Por dentro dos fios, com os elétrons | Eles andam a menos de um milímetro por segundo, e o campo lá dentro é fraco.
+ Pelo campo no espaço em volta dos fios | Isso. O vetor de Poynting entra pelos lados.
- Pelo polo positivo apenas | O fluxo de energia sai da pilha em volta dos dois fios.
? Na região entre as placas de um capacitor que carrega há campo magnético?
+ Sim, porque o campo elétrico está mudando | Certo. A corrente de deslocamento o produz.
- Não, porque não passa corrente | Foi essa a falha corrigida.
- Só se houver um dielétrico | No vácuo também.
:::
