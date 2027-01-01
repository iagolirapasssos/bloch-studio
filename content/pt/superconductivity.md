---
lead: Abaixo de certa temperatura, alguns metais perdem a resistência. Não quase: toda. Uma corrente posta para girar em um anel continua por anos sem bateria. É a mecânica quântica do tamanho da sua mão.
- dizer por que um supercondutor é mais que um condutor perfeito
- explicar o par de Cooper e o gap da teoria BCS
- usar o quantum de fluxo e o efeito Josephson
- avaliar com cuidado um anúncio de novo supercondutor
---
## Dois fatos

**Resistência zero.** Heike Kamerlingh Onnes a viu em 1911, no mercúrio, perto de 4 K [@nobel1972].

**Campo expulso.** Walther Meissner e Robert Ochsenfeld descobriram em 1933 que, ao esfriar em um campo magnético, o metal joga o campo para fora [@meissner1933]. Um condutor perfeito não faria isso: ele só congelaria o campo que já estivesse lá. O [[meissner-effect]] mostra que se trata de um estado da matéria, com o seu próprio equilíbrio.

:::steps O que os irmãos London deduziram
1. Suponha que os elétrons estejam todos em uma mesma função de onda, rígida, que um campo fraco não deforma [@london1935].
? O momento $m\mathbf v + q\mathbf A$ fica em zero, e sobra $\mathbf j = -\dfrac{nq^2}{m}\mathbf A$.
2. Ponha isso nas equações de Maxwell: $\nabla^2\mathbf B = \mathbf B/\lambda^2$.
? A única solução que não explode dentro do metal decai a partir da superfície.
3. $\lambda = \sqrt{m/\mu_0nq^2}$, dezenas de nanômetros.
? Uma corrente nessa pele cancela o campo no interior. É ela que faz o ímã levitar.
:::

## Como dois elétrons se juntam

Elétrons se repelem. Mas um elétron que passa puxa os íons, que são pesados e demoram a voltar. O próximo elétron encontra ali um excesso de carga positiva. Há uma atração, com atraso. A pista de que os íons participam veio em 1950: isótopos mais pesados do mercúrio ficam supercondutores em temperaturas um pouco menores [@maxwell1950].

Leon Cooper mostrou em 1956 que, sobre um mar de Fermi cheio, **qualquer** atração liga dois elétrons, por mais fraca que seja [@cooper1956]. É o [[cooper-pair]]: spins opostos, momentos opostos, tamanho de centenas de átomos. No ano seguinte, com John Bardeen e Robert Schrieffer, ele escreveu o estado em que todos os pares se formam juntos [@bcs1957].

:::eq bcs-eq

O expoente tem $1/(N_0V)$: nenhuma expansão em potências de $V$ chega lá. Foi por isso que levou 46 anos.

:::idea Por que a corrente não morre
Quebrar um par custa $2\Delta$. Desviar um par sem quebrá-lo o tiraria do estado comum em que estão bilhões de outros. Uma impureza ou um fônon frio não tem essa energia. Então os choques não freiam ninguém.
:::

## Ver o gap

Em 1960, Ivar Giaever pôs um filme isolante finíssimo entre dois metais e mediu a corrente de tunelamento [@giaever1960]. Com um deles supercondutor, não passava quase nada até que a tensão chegasse a $\Delta/e$.

:::sim bcsgap

A teoria prevê $2\Delta(0) = 3{,}53\,k_BT_c$ para qualquer metal. As medidas por tunelamento confirmam isso em muitos metais. O chumbo, porém, dá cerca de 4,3 [@townsend1962]. Nele a atração é forte, e é preciso uma teoria que leve o atraso a sério, a de Gerasim Eliashberg.

## Uma onda só

Todos os pares têm a mesma fase. Em um anel ela precisa fechar a volta, e por isso o fluxo magnético só entra em múltiplos de $h/2e$. O 2 é a assinatura do par.

Em 1962, Brian Josephson, aos 22 anos, previu que os pares atravessam uma barreira fina **sem** nenhuma tensão, com uma corrente que depende da diferença de fase entre os lados [@josephson1962].

:::eq josephson-eq

:::sim squid

- Com tensão, a corrente oscila a 483,6 MHz por microvolt [@codata2022]. É assim que o volt é mantido nos laboratórios de metrologia.
- Duas junções em um anel, o SQUID, medem campos bilhões de vezes menores que o da Terra.
- Uma junção com um capacitor é um átomo artificial, e a base de muitos computadores quânticos [@krantz2019].

## Vórtices

Campo forte demais destrói a supercondutividade. Nos materiais do **tipo I**, de uma vez. Nos do **tipo II**, Alexei Abrikosov mostrou em 1957 que o campo entra em fios finos, cada um com um quantum de fluxo, e o material segue supercondutor em volta [@abrikosov1957]. São esses que aguentam campos altos. Os ímãs do LHC chegam a 8,3 tesla com uma corrente de 11 080 ampères, sem aquecer [@cernmag]. Se os vórtices andam, há resistência. Por isso os fios são feitos com defeitos de propósito, para prendê-los.

## A corrida da temperatura

| ano | material | $T_c$ (K) | pressão |
| --- | --- | --- | --- |
| 1986 | La-Ba-Cu-O [@bednorz1986; @nobel1987] | 35 | ambiente |
| 1987 | Y-Ba-Cu-O [@wu1987] | 93 | ambiente |
| 1993 | Hg-Ba-Ca-Cu-O [@schilling1993] | 133 | ambiente |
| 2001 | MgB₂ [@nagamatsu2001] | 39 | ambiente |
| 2015 | H₃S [@drozdov2015] | 203 | milhões de atm |
| 2019 | LaH₁₀ [@drozdov2019; @somayazulu2019] | 250 | milhões de atm |
| 2023 | La₃Ni₂O₇ [@sun2023] | 80 | alta |
| 2026 | Hg-Ba-Ca-Cu-O [@deng2026] | 151 | ambiente, depois de pressão |

Os hidretos seguem a receita de BCS: o hidrogênio é leve e vibra rápido. A sua temperatura foi **prevista por cálculo** antes de ser medida. Já nos cupratos ninguém chegou a um acordo sobre a cola, quarenta anos depois. Eles nascem de isolantes de Mott, assunto do capítulo {ch:correlation}.

:::care Como ler um anúncio
Em 2020 a *Nature* publicou um supercondutor a 15 °C, sob pressão, e em 2022 o retirou: os autores tinham subtraído um fundo dos dados por um método que o artigo não descrevia [@snider2020; @snider2022]. Em 2023 o LK-99 correu o mundo como supercondutor em temperatura ambiente. Em semanas, outros grupos mostraram que impurezas de sulfeto de cobre explicavam a queda da resistência [@zhu2023; @garisto2023]. Antes de acreditar, procure quatro coisas: resistência **zero** dentro do ruído, expulsão do campo ao **esfriar** no campo, uma fração grande do volume, e outro laboratório.
:::

## Exercícios

1. O alumínio tem $T_c = 1{,}18$ K e $\theta_D = 428$ K. Que valor de $N_0V$ a fórmula de BCS pede?
2. Se $T_c \propto M^{-1/2}$, quanto muda o $T_c$ do mercúrio, 4,15 K, ao passar da massa 200 para 204?
3. Quantos quanta de fluxo o campo da Terra, 50 µT, põe em um anel de 1 mm²?

:::deep Respostas
1. $1/N_0V = \ln(1{,}13\times428/1{,}18) = 6{,}0$, logo $N_0V = 0{,}17$. Uma atração fraca, como a teoria supõe.
2. Cai 1%, ou 0,04 K. Pequeno, mas fácil de medir.
3. $5\times10^{-5}\times10^{-6}/2{,}07\times10^{-15} = 24\,000$. Um SQUID distingue um milionésimo de um deles.
:::

## Teste o que ficou

:::quiz
? Qual experimento separa um supercondutor de um condutor perfeito?
- Medir a resistência | Os dois dariam zero.
+ Esfriar já dentro de um campo e ver se ele é expulso | Certo.
- Ver se um ímã levita sobre ele, posto depois de frio | Um condutor perfeito também o faria.
? Por que o quantum de fluxo tem $2e$, e não $e$?
+ Porque quem carrega a corrente são pares | Isso.
- Por causa dos dois spins | O spin não muda a carga.
- Por convenção | É medido.
? Um artigo mostra a resistência caindo mil vezes a 280 K. É supercondutor?
- Sim | Outras transições também derrubam a resistência.
- Não, é impossível nessa temperatura | Nenhuma lei conhecida proíbe.
+ Não dá para dizer: faltam o zero e a expulsão do campo | Sim.
:::
