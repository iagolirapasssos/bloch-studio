---
lead: Uma medida de resistência em um pedaço de silício, com todos os seus defeitos, deu um número inteiro com muitas casas certas. Nada no material é tão perfeito. A explicação é geométrica, e abriu um novo jeito de classificar a matéria.
- explicar os degraus do efeito Hall quântico
- dizer o que é um número de Chern e como calculá-lo
- ligar o volume à borda de um material
- reconhecer isolantes topológicos e semimetais de Weyl
---
## Degraus perfeitos em um cristal imperfeito

No efeito Hall comum, a resistência transversal cresce em linha reta com o campo. Na noite de 4 para 5 de fevereiro de 1980, Klaus von Klitzing mediu uma camada fina de elétrons em silício, muito fria e em campo forte, e viu degraus [@vonklitzing1980; @klitzingpoincare]:

:::eq qhe-eq

Nos degraus, a resistência ao longo da amostra vai a zero. E o valor não depende do material, do tamanho, nem da sujeira. Hoje ele define o ohm nos laboratórios.

:::steps De onde vêm
1. Em um campo $B$, as órbitas dos elétrons em um plano só podem ter certas energias, os **níveis de Landau**.
? É o oscilador harmônico outra vez: $\hbar\omega_c(n+\tfrac12)$, com $\omega_c = eB/m$.
2. Cada nível guarda $eB/h$ elétrons por área: um por quantum de fluxo. Com $\nu$ níveis cheios, a densidade é $\nu eB/h$, e $R_H = B/ne = h/\nu e^2$.
? Isso explica o valor, mas só em campos exatos. Por que há um **degrau**?
3. A desordem alarga os níveis e prende a maioria dos elétrons. Os presos não conduzem. Mudar o campo enche e esvazia estados presos, e a corrente não nota.
? A sujeira é o que faz o degrau existir. Sem ela, a curva seria a reta clássica [@tongqhe].
:::

:::sim qhe

O modelo da tela ignora a separação entre spins, que no campo alto cria também os degraus ímpares.

## Por que um inteiro

Uma caneca tem um furo. Você pode deformá-la em uma rosquinha, mas não há meio furo no caminho. Um número que só pode ser inteiro não muda aos poucos. Em 1982, David Thouless, Mahito Kohmoto, Peter Nightingale e Marcel den Nijs mostraram que a condutância Hall é um número desse tipo [@tknn1982].

:::eq chern-eq

O que se integra é a curvatura de Berry, do capítulo {ch:symmetry-berry}: quanto a função de onda gira em torno de cada $\mathbf k$. Somada na zona toda, que é fechada como a superfície de uma rosquinha, ela dá $2\pi$ vezes um inteiro, o [[chern-number]]. Para mudá-lo é preciso **fechar o gap**.

## Sem campo nenhum

Em 1988, Duncan Haldane escreveu um modelo que faz o mesmo **sem** campo magnético médio [@haldane1988]. É o grafeno com um salto entre segundos vizinhos com uma fase $\phi$, e uma diferença de energia $M$ entre os dois átomos da célula. Na época ele achou improvável que alguém o realizasse.

:::eq haldane-eq

:::sim haldane

:::try Atravesse a fronteira
Comece dentro do lóbulo da direita e suba $M$ devagar. O gap diminui, fecha em $M = 3\sqrt3\,t_2\sin\phi$ e reabre. Do outro lado, as linhas que cruzavam a fita de uma banda à outra sumiram.
:::

Essas linhas são a [[bulk-boundary]]. O vácuo tem número zero. Para ir de 1 a 0 o gap tem de fechar em algum lugar, e fecha na borda. Ali passa uma corrente em um sentido só. Um defeito não a faz voltar, porque não há estado indo no sentido contrário.

O modelo saiu do papel duas vezes: em 2013, em um filme de isolante topológico com crômio, com a resistência no valor $h/e^2$ sem campo [@chang2013], e em 2014, com átomos frios em uma rede de luz [@jotzu2014].

:::deep Calcular o número sem escolher fases
O computador devolve cada autovetor com uma fase qualquer, e derivar isso não faz sentido. Takahiro Fukui, Yasuhiro Hatsugai e Hiroshi Suzuki deram a saída em 2005 [@fukui2005]: em cada quadradinho da malha, multiplique os quatro produtos $\langle u_1|u_2\rangle\langle u_2|u_3\rangle\langle u_3|u_4\rangle\langle u_4|u_1\rangle$ e tome o ângulo. As fases soltas se cancelam, e a soma, dividida por $2\pi$, dá um inteiro exato, mesmo em malhas grosseiras. É o que a simulação faz.
:::

## Com reversão no tempo

Um número de Chern diferente de zero exige quebrar a simetria de reversão no tempo. Em 2005, Charles Kane e Eugene Mele juntaram dois modelos de Haldane, um para cada spin, com sinais opostos [@kane2005]. O total é zero, mas na borda os spins para cima vão para um lado e os para baixo, para o outro. É o **isolante topológico**. A ligação entre spin e órbita faz o papel da fase $\phi$.

- **2006 e 2007.** Andrei Bernevig, Taylor Hughes e Shou-Cheng Zhang previram o efeito em poços de HgTe [@bernevig2006], e o grupo de Laurens Molenkamp o mediu no ano seguinte [@konig2007].
- **2008.** Em três dimensões, a superfície inteira conduz, com um cone de Dirac. Foi visto por fotoemissão em ligas de bismuto e antimônio [@hsieh2008].
- **2015.** Nos semimetais de Weyl, como o TaAs, são pontos do volume que carregam carga topológica, ligados na superfície por arcos abertos [@xu2015].

Seriam raridades? Um levantamento por computador de 26 938 compostos conhecidos concluiu que cerca de um quarto dos materiais é topológico [@vergniory2019].

## Frações

Em 1982, Daniel Tsui, Horst Störmer e Arthur Gossard viram um degrau em $1/3$ [@tsui1982]. Nenhum elétron sozinho explica isso. É um líquido de muitos elétrons, cujas excitações têm um terço da carga. Em 2023, duas folhas torcidas de MoTe₂ mostraram degraus fracionários, $2/3$ e $3/5$, sem campo nenhum [@park2023].

## Exercícios

1. Um gás de elétrons tem $3\times10^{15}$ elétrons por m². Em que campo há exatamente 2 níveis cheios?
2. No modelo de Haldane com $t_2 = 0{,}1$ e $\phi = \pi/2$, qual é o gap com $M = 0$? E o $M$ em que a fase muda?
3. Dois isolantes têm bandas iguais no papel, mas números de Chern 0 e 1. Que medida os distingue?

:::deep Respostas
1. $B = nh/2e = 3\times10^{15}\times4{,}136\times10^{-15}/2 = 6{,}2$ T.
2. Gap: $6\sqrt3\,t_2 = 1{,}04$. A fase muda em $M = 3\sqrt3\,t_2 = 0{,}52$.
3. A resistência Hall sem campo, que vale $h/e^2$ em um deles. Ou um microscópio que veja a corrente na borda. As bandas sozinhas não contam: o que importa são os autovetores.
:::

## Teste o que ficou

:::quiz
? Um número de Chern pode passar de 1 a 0 sem que o gap feche?
+ Não: enquanto houver gap, ele não muda | Certo. É isso que o protege.
- Sim, se a mudança for lenta | Lenta ou rápida, um inteiro não muda aos poucos.
- Só em temperatura alta | O número é do estado de energia mínima.
? Por que a corrente na borda de um isolante de Chern não é freada por um defeito?
- Porque não há defeitos na borda | Há, e muitos.
- Porque é um supercondutor | Não há pares nem expulsão de campo.
+ Porque não existe estado para voltar | Isso.
? O que a desordem faz no efeito Hall quântico?
- Estraga a precisão | O valor do degrau não muda.
+ Cria a largura dos degraus | Sim, ao prender os elétrons entre os níveis.
- Nada | Sem ela não haveria degrau.
:::
