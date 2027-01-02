---
lead: Um campo vetorial tem três números por ponto. O campo elétrico parado precisa de um só. Esse número, o potencial, é o que os voltímetros medem e o que entra na equação de Schrödinger.
- passar do campo ao potencial e voltar
- calcular a energia de um arranjo de cargas
- explicar por que o campo é zero dentro de um condutor
- estimar capacitâncias e campos perto de pontas
---
## Por que existe um potencial

O campo de uma carga parada não gira: $\nabla\times\mathbf{E} = 0$. Somas de campos assim também não giram. Logo, pela identidade do capítulo {ch:vector-calculus}, há um escalar cujo gradiente é o campo. Ele é o [[voltage]] [@tongem]:

:::eq potential-em

O sinal de menos é uma escolha: o campo aponta ladeira abaixo, e uma carga positiva solta "cai" para potenciais menores. O trabalho entre dois pontos não depende do caminho. Só diferenças se medem, e o zero é onde você quiser, em geral no infinito.

As superfícies de mesmo potencial são as [[equipotential|equipotenciais]]. Andar sobre elas não custa nada, e o campo as atravessa em ângulo reto.

:::care Potencial não é energia
$V$ é energia por unidade de carga. Um elétron, com carga negativa, tem energia $-eV$ e cai para potenciais **maiores**. Metade dos erros de sinal em física de semicondutores nasce aqui.
:::

## Onde mora a energia

Para juntar cargas é preciso trabalho. Somando tudo, sem contar cada par duas vezes:

:::eq es-energy

As duas formas dão o mesmo total, mas contam histórias diferentes. A primeira põe a energia nas cargas; a segunda, no campo. Com campos parados não há como decidir. Com ondas, só a segunda sobrevive, porque a luz leva energia por onde não há carga.

Uma bola de raio $R$ com carga uniforme guarda $U = \dfrac{3}{5}\,\dfrac{Q^2}{4\pi\varepsilon_0R}$. Se $R \to 0$, a energia explode. A carga pontual com energia infinita é um defeito real da teoria clássica, e vai voltar em {ch:moving-charges}.

## Condutores

Em um metal há cargas livres. Se houvesse campo dentro dele, elas andariam. Em equilíbrio, não andam. Daí sai tudo [@osgauss; @fey206]:

- O campo dentro é zero, e o condutor inteiro está no mesmo potencial.
- Pela lei de Gauss, não há carga no interior: todo o excesso fica na superfície.
- Logo fora, o campo é perpendicular à superfície e vale $\sigma/\varepsilon_0$.
- Uma cavidade vazia dentro dele não sente nada do que se passa fora. É a [[faraday-cage]].

:::deep Por que a cavidade vazia tem campo zero
A parede da cavidade é uma equipotencial. Se houvesse um ponto lá dentro com potencial maior que o da parede, existiria um máximo no vazio. Mas onde não há carga, $\nabla^2V = 0$, e isso proíbe máximos e mínimos: o valor em cada ponto é a média dos vizinhos. Então o potencial é constante e o campo, zero. O raciocínio não usou a forma da caixa.
:::

O mesmo argumento dá o teorema de Earnshaw: nenhuma carga fica presa em equilíbrio estável só com campos elétricos parados. Por isso um cristal iônico precisa da repulsão quântica entre as nuvens, e uma armadilha de íons precisa de campos que oscilam.

## Capacitores

Dois condutores com cargas opostas formam um capacitor [@oscap]:

:::eq capacitor-eq

Duas placas de 1 cm² separadas por 1 mm têm quase 0,9 pF. O farad é uma unidade enorme. O flash de uma câmera usa algo como 100 μF a 300 V, e guarda 4,5 J.

:::steps Até que tensão se pode carregar uma esfera?
1. Uma esfera de 10 cm de raio a 100 kV tem $Q = 4\pi\varepsilon_0RV = 1{,}1\times10^{-6}\ \mathrm{C}$.
? O potencial na superfície é o de uma carga pontual no centro.
2. O campo na superfície é $E = V/R = 10^6\ \mathrm{V/m}$.
? Divida $Q/4\pi\varepsilon_0R^2$ por $Q/4\pi\varepsilon_0R$.
3. O ar aguenta cerca de $3\times10^6\ \mathrm{V/m}$, e o máximo é $V_{\max} = E_{\max}R = 3\times10^6\times0{,}1 = 300\ \mathrm{kV}$.
? Para ir mais longe, aumente o raio. É por isso que os geradores de Van de Graaff têm cúpulas grandes.
:::

O campo no limite da faísca guarda só $\tfrac12\varepsilon_0E^2 = 40\ \mathrm{J/m^3}$. A gasolina guarda perto de um bilhão de vezes mais por volume. Capacitores ganham em rapidez, e não em energia.

## Pontas

Ligue por um fio duas esferas de raios diferentes. O potencial é igual, e como $E = V/R$, a menor tem o maior campo. Uma ponta é uma esfera de raio minúsculo. Com um raio de 100 nm e alguns milhares de volts, o campo passa de alguns V/nm e arranca elétrons do metal, ou ioniza átomos de gás da vizinhança. Foi com isso que se fizeram as primeiras imagens de átomos individuais, no microscópio de íons de campo [@fey206].

## Exercícios

1. Ache o potencial no centro de um anel de raio $a$ e carga $Q$. E o campo ali?
2. Dois capacitores, $C_1$ e $C_2$, são ligados em série. Qual é a capacitância?
3. Um capacitor carregado é desligado da bateria, e a distância entre as placas dobra. O que acontece com a energia, e de onde ela vem?

:::deep Respostas
1. $Q/4\pi\varepsilon_0a$ e campo zero. Potencial alto não quer dizer campo alto.
2. $C_1C_2/(C_1 + C_2)$: a carga é a mesma e as tensões se somam.
3. Dobra: $U = Q^2/2C$ e $C$ caiu pela metade. Ela vem de quem puxou as placas, que se atraem.
:::

## Teste o que ficou

:::quiz
? Um elétron é solto em repouso em um campo elétrico. Ele vai
- para potenciais menores | Isso vale para carga positiva.
+ para potenciais maiores | Certo: a energia $-eV$ diminui.
- ao longo de uma equipotencial | O campo é perpendicular a ela.
? Uma caixa de metal oca é posta perto de uma carga. Dentro dela
+ não há campo, e as cargas da parede se rearrumaram | Isso.
- não há campo, e a parede segue sem carga | A parede ganha carga dos dois sinais na face de fora.
- há um campo fraco | Em equilíbrio, é zero.
? O campo é zero em um ponto. O potencial ali
- é zero | O centro de um anel carregado é um contraexemplo.
+ pode ter qualquer valor | Certo. O campo é a inclinação, e não a altura.
- é máximo | Pode ser um ponto de sela.
:::
