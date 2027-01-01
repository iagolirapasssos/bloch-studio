---
lead: Por que um ímã e um líquido obedecem aos mesmos expoentes? Porque, vistos de longe, são o mesmo sistema. O grupo de renormalização transforma "olhar de longe" em uma conta que se pode repetir. É a ideia mais abstrata deste módulo e também a que mais mudou a física do século passado.
- descrever um passo de renormalização em palavras
- fazer a conta exata em uma dimensão
- calcular um expoente crítico a partir de um ponto fixo
- explicar por que os detalhes microscópicos somem
---
## Afastar-se da figura

Imagine a fotografia de um ímã, com cada spin em um ponto. Agora afaste-se até não distinguir mais os pontos. Você passa a ver manchas, e cada pedacinho da imagem é a média de vários spins. A figura borrada também parece um ímã, com outros spins, maiores, e outro acoplamento entre eles.

Em 1966, Leo Kadanoff propôs levar isso a sério: troque cada bloco de spins por um só, reescale a figura e pergunte que acoplamento descreve o novo sistema [@kadanoff1966]. Kenneth Wilson transformou a ideia em um método de cálculo, resumido na revisão de 1975 [@wilson1975], e recebeu o Nobel de 1982. Um passo tem três partes:

1. **Juntar:** some sobre os detalhes menores que um tamanho $b$.
2. **Encolher:** reduza as distâncias por $b$, para a rede voltar ao espaçamento original.
3. **Comparar:** escreva o resultado na mesma forma de antes, com parâmetros novos.

O passo leva um conjunto de parâmetros a outro. Repetido, desenha um caminho no espaço de todos os modelos possíveis. É esse caminho que interessa, e ele se chama *fluxo*.

:::sim blocks

Escolha $T = 2{,}10$ e olhe da esquerda para a direita. A cada passo, o sistema parece mais frio, mais ordenado. Em $T = 2{,}50$, parece mais quente. Em $2{,}27$, as figuras têm o mesmo jeito: manchas dentro de manchas. A última leitura traduz isso em números e deve ser lida com cuidado, pois os blocos são poucos no último quadro. Um sorteio só também pode enganar: sorteie de novo algumas vezes.

## A conta exata, em uma dimensão

Na corrente de Ising, o passo pode ser feito no papel. Some sobre um spin a cada dois. O que fica no meio se liga a dois vizinhos, e a soma sobre ele dá um acoplamento direto entre os que restaram:

:::eq decimation

:::steps Seguir o fluxo
1. Comece com $K = J/k_BT = 1$. O primeiro passo dá $K' = \tanh^{-1}(\tanh^2 1) = 0{,}6625$.
? Como a tangente hiperbólica é menor que 1, o quadrado dela é menor ainda.
2. Continue: 0,3501; 0,1137; 0,0128; 0,000164.
? Cada passo dobra a escala. Depois de cinco, cada spin representa 32 dos originais.
3. O acoplamento vai a zero. Visto de longe, o sistema é infinitamente quente.
? Isso vale para qualquer $K$ inicial finito. É outra prova de que a corrente não se ordena.
4. Verifique com o comprimento de correlação: $\xi' = \xi/2$.
? De $e^{-1/\xi} = \tanh K$ sai que elevar ao quadrado é dividir $\xi$ por 2. Encolher a figura encolhe o comprimento, como tinha que ser.
:::

## Pontos fixos

Há valores que o passo não muda. São os [[fixed-point|pontos fixos]]. Dois deles são sem graça: acoplamento zero, desordem total; e acoplamento infinito, ordem total. Em duas ou mais dimensões há um terceiro no meio, instável. Um sistema exatamente ali continua igual a cada afastamento. Como $\xi' = \xi/b$ e $\xi' = \xi$, só há duas possibilidades: $\xi = 0$ ou $\xi = \infty$. O ponto do meio é a transição.

E o que acontece bem perto dele? A distância até o ponto fixo é multiplicada por um fator $\Lambda$ a cada passo. Esse fator dá um expoente:

:::eq rg-nu

:::steps Um expoente com lápis e papel
1. Na rede triangular, junte spins em trios e decida cada bloco pela maioria. Em 1973, Niemeijer e van Leeuwen fizeram essa conta em aproximações sucessivas [@niemeijer1973]. A primeira dá $K' = 2K\left(\frac{e^{3K} + e^{-K}}{e^{3K} + 3e^{-K}}\right)^2$.
? O 2 conta as ligações entre blocos vizinhos. A fração é o acordo médio de um spin do bloco com a maioria do bloco.
2. O ponto fixo é $K^* = \tfrac14\ln(1 + 2\sqrt2) = 0{,}3356$.
? Ponha $K' = K$ e chame $x = e^{4K}$. Sobra $\frac{x+1}{x+3} = \frac{1}{\sqrt2}$. O valor exato é $\tfrac14\ln 3 = 0{,}2747$.
3. A derivada ali é $\Lambda = dK'/dK = 1{,}624$.
? Você pode obtê-la com uma diferença numérica: calcule $K'$ em dois pontos vizinhos de $K^*$.
4. Cada bloco tem 3 spins em um plano: $b = \sqrt3$. Logo $\nu = \ln\sqrt3/\ln 1{,}624 = 1{,}13$.
? O valor exato é 1. O campo médio dava 0,5. Meia página de conta já chegou a 13% da verdade.
:::

## Por que os detalhes somem

Um modelo real tem muitos parâmetros além de $K$: acoplamentos entre segundos vizinhos, interações de quatro spins, impurezas. No ponto fixo, cada direção desse espaço tem o seu fator. Se ele é maior que 1, a perturbação cresce a cada passo, e se diz [[relevant]]. Se é menor que 1, ela encolhe e some.

No ponto crítico de Ising, só duas direções são relevantes: a temperatura e o campo. Todas as outras são irrelevantes. Um material e um modelo de brinquedo começam em lugares muito distantes, e o fluxo leva os dois ao mesmo ponto [@tongsft]. **É essa a explicação da [[universality]].** A química está escrita nas direções que desaparecem.

:::idea O teorema central do limite era isto
Tome variáveis de média zero, some-as aos pares e reescale por $\sqrt2$. Repita. Quase toda distribuição de variância finita caminha para o mesmo ponto fixo: a curva em sino. Os detalhes do sorteio original são irrelevantes, no sentido técnico da palavra. O capítulo {ch:probability} já tinha um grupo de renormalização escondido [@sethna].
:::

## Quatro menos épsilon

Fazer a conta em três dimensões é difícil, porque os blocos geram interações novas a cada passo. Wilson e Michael Fisher contornaram o problema com uma ousadia: tratar a dimensão como um número contínuo. Em $d = 4$, o campo médio fica correto. Logo abaixo, em $d = 4 - \epsilon$, o ponto fixo está perto, e dá para expandir em $\epsilon$. Em primeira ordem [@tongsft]:

:::eq epsilon

Ponha $\epsilon = 1$ e obtenha $\nu = 0{,}58$, $\beta = 0{,}33$ e $\gamma = 1{,}17$. Os valores precisos são 0,630, 0,326 e 1,237.

:::care Uma série que não converge
O bom resultado com $\epsilon = 1$ não é garantido. A série não converge, e mais termos a pioram a partir de certo ponto, a não ser que se usem técnicas de ressoma. É um caso em que se sabe usar uma ferramenta melhor do que se sabe justificá-la.
:::

## Hoje

O fluxo não é só uma lembrança dos anos 1970. Ele é a linguagem com que se decide se uma interação importa em um metal, tema que volta em {ch:correlation}. E ganhou uma pergunta nova: dá para descobrir o bom bloco sem que ninguém o escolha? Em 2018, Maciej Koch-Janusz e Zohar Ringel treinaram uma rede neural para guardar, de cada bloco, a informação mais útil sobre o resto do sistema. Sem conhecer a física, ela reencontrou os blocos de Kadanoff e o expoente do Ising [@koch2018].

## Teste o que ficou

:::quiz
? O que é um ponto fixo do grupo de renormalização?
- A temperatura mais baixa possível | Essa é outra ideia.
+ Um conjunto de parâmetros que não muda quando o sistema é visto de mais longe | Certo. O crítico é o que tem ξ infinito.
- Um spin que não se move | O nome se refere aos parâmetros, não aos spins.
? Por que materiais diferentes têm os mesmos expoentes?
+ Porque as diferenças entre eles estão em direções irrelevantes, que encolhem a cada passo | Sim. Todos chegam ao mesmo ponto fixo.
- Porque têm a mesma temperatura crítica | Eles não têm.
- Porque são feitos dos mesmos elétrons | O argumento vale até para modelos sem elétrons.
? Na corrente de Ising, o fluxo leva todo K finito para zero. O que isso significa?
- Que a corrente é um ímã | O contrário.
- Que a conta tem um erro | Ela é exata.
+ Que, vista de longe, a corrente é sempre desordenada | Isso. Não há transição em uma dimensão.
:::
