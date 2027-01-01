---
lead: Em uma fila de spins não há ordem. Em um plano, há. Entre as duas situações está a solução exata mais famosa da física estatística e a melhor oportunidade que existe de ver uma transição de fase acontecer, porque ela cabe na sua tela.
- localizar a temperatura crítica exata da rede quadrada
- explicar o argumento da dualidade
- comparar uma simulação com a solução exata
- reconhecer o modelo em materiais de uma camada atômica
---
## O que muda ao ganhar uma dimensão

O modelo é o mesmo de {ch:ising-1d}. Só a rede mudou: agora cada spin tem quatro vizinhos em um quadriculado. O argumento das paredes já avisou que isso basta. Para inverter uma ilha de lado $L$, paga-se uma fronteira inteira, e não dois pontos. A frio, isso é caro demais, e a ordem sobrevive.

Então há uma temperatura em que ela se perde. Qual?

## A dualidade: adivinhar sem resolver

Em 1941, Hendrik Kramers e Gregory Wannier acharam a resposta sem calcular a função de partição [@kramers1941]. O argumento é bonito e curto.

A frio, os arranjos importantes são poucas ilhas em um mar ordenado, e a soma se organiza pelos contornos das ilhas. A quente, a soma se organiza por laços fechados de ligações. Desenhados, os dois conjuntos são as mesmas figuras, um no quadriculado e o outro no quadriculado deslocado de meia casa. Logo, um sistema quente é igual a um frio, com os acoplamentos trocados por $\sinh 2K\,\sinh 2K^* = 1$. Isso é a [[duality]].

:::steps Da simetria ao número
1. Se há uma única temperatura crítica, ela tem que ser a sua própria imagem: $K^* = K$.
? Se houvesse uma singularidade em $K$ e a imagem fosse outra, seriam duas transições, e não uma.
2. Então $\sinh^2 2K_c = 1$, ou $\sinh 2K_c = 1$.
? Basta pôr $K^* = K$ na relação.
3. $2K_c = \ln(1 + \sqrt2) = 0{,}8814$.
? É o arco seno hiperbólico de 1.
4. $k_BT_c/J = 1/K_c = 2{,}269$.
? O campo médio dava 4. A verdade é pouco mais da metade.
:::

:::eq onsager-tc

O passo 1 supõe que a transição é uma só. Quem provou que ela existe, e calculou a energia livre inteira, foi Lars Onsager, em 1944 [@onsager1944]. A solução passa por uma matriz de transferência de tamanho $2^L$, que ele conseguiu diagonalizar.

## O que a solução exata diz

A energia não salta em $T_c$: a transição é contínua. O calor específico cresce sem limite, mas muito devagar, como um logaritmo. E a magnetização abaixo de $T_c$, publicada por Chen Ning Yang em 1952 [@yang1952], é:

:::eq yang-m

O expoente $1/8$ é pequeno, e faz uma coisa surpreendente. Em $T = 2{,}2$, a apenas 3% da crítica, a magnetização ainda é 0,785. Ela só despenca no fim.

| $T$ | $m$ exata |
|---|---|
| 1,5 | 0,986 |
| 2,0 | 0,911 |
| 2,2 | 0,785 |
| 2,26 | 0,613 |
| 2,269 | 0,377 |
| $T_c = 2{,}26919$ | 0 |

## Na sua tela

:::sim ising

Siga este roteiro, com calma:

1. Em $T = 1{,}5$, aperte "Embaralhar". Manchas aparecem, crescem e se engolem. Às vezes o sistema para em duas faixas, e fica assim por muito tempo. Isso não é equilíbrio, é o caminho até ele.
2. Suba para $T = 3{,}5$. A figura vira um chuvisco. A energia medida bate com a exata, entre parênteses, em poucos segundos. A magnetização fica um pouco acima de zero, porque a rede é finita.
3. Ponha $T = 2{,}27$ e espere. Há manchas de todos os tamanhos, dentro de outras manchas. A magnetização passeia sem se decidir, e a média medida não bate com a exata. Não é defeito: a rede é finita, e a simulação ficou lenta.
4. Ainda ali, troque Metropolis por Wolff. A figura muda por inteiro a cada quadro. A diferença entre os dois algoritmos é assunto de {ch:criticality}.
5. Em $T = 1{,}8$, com tudo alinhado para cima, leve o campo a $-0{,}1$. O sistema resiste. De repente uma mancha para baixo passa de certo tamanho e toma tudo. É assim que uma gota se forma em um vapor, e que um disco magnético perde um bit.

:::check O programa está certo?
Este código foi comparado com a solução exata. Em uma rede de $48\times48$, com 1500 varreduras, obtivemos em $T = 1{,}8$ energia $-1{,}8586$ (exata: $-1{,}8593$) e magnetização 0,9564 (exata: 0,9569). Em $T = 2{,}1$, energia $-1{,}663$ (exata: $-1{,}662$). O teste roda de novo a cada mudança do site.
:::

:::care Rede pequena não tem quina
Em uma rede finita, a magnetização média com sinal é zero em qualquer temperatura, porque, dando tempo, o sistema inteiro troca de lado. Por isso medimos $|m|$. E $|m|$ nunca chega a zero acima de $T_c$: fica em torno de $1/L$. Quem lê o gráfico sem saber disso encontra ordem onde não há.
:::

## O modelo saiu do papel

Durante décadas, ímãs de uma única camada só existiram no papel ou presos à superfície de outro cristal. Em um plano, spins livres para girar em qualquer direção não podem se ordenar acima do zero absoluto, resultado conhecido como teorema de Mermin e Wagner [@tongsft]. Com interações de curto alcance, a saída é o cristal preferir um eixo. Restam então dois sentidos, e a transição passa a ser do tipo do modelo de Ising.

Em 2016, um grupo coreano mostrou que o FePS₃ mantém a ordem magnética até uma camada, com temperatura de cerca de 118 K, quase igual à do cristal grosso, e comparou os dados com a solução de Onsager [@lee2016]. Em 2017 veio o CrI₃: uma camada só é um ímã de Ising até 45 K, contra 61 K no cristal [@huang2017]. Hoje, esses materiais são candidatos a memórias e a dispositivos em que uma tensão elétrica controla o magnetismo, tema de {ch:two-d}.

:::care Um modelo não é um material
CrI₃ não é uma rede quadrada, e os seus spins não são literalmente $\pm1$. O que se transfere do modelo ao material são as propriedades gerais, como o tipo de transição. A temperatura crítica, não. Ela depende dos acoplamentos reais, que hoje se calculam com teoria do funcional da densidade e se colocam em uma simulação como a de cima.
:::

## Teste o que ficou

:::quiz
? A dualidade liga...
- spins para cima e spins para baixo | Essa é a simetria de inversão, que é outra.
+ o sistema a alta temperatura e o sistema a baixa temperatura | Certo. O ponto que é imagem de si mesmo é o crítico.
- redes de tamanhos diferentes | Isso é assunto da escala de tamanho finito.
? Em T = 2,2, só 3% abaixo da crítica, a magnetização exata é...
+ 0,785 | Sim. Com expoente 1/8, ela só despenca no fim.
- cerca de 0,17 | Seria algo assim com expoente 1/2.
- zero | Só em T_c e acima.
? Por que um ímã de uma camada precisa de um eixo preferido?
- Para ficar mais forte | A intensidade não é a questão.
- Porque uma camada tem poucos átomos | Uma camada grande tem átomos de sobra.
+ Porque, em duas dimensões, spins livres para girar não se ordenam acima de zero kelvin | Isso. O eixo troca o caso contínuo pelo de Ising.
:::
