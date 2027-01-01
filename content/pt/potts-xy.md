---
lead: E se um spin puder ter três cores, ou dez? E se for uma seta que gira? Duas mudanças pequenas no modelo de Ising mudam o tipo da transição. Em uma delas, a ordem salta. Na outra, a transição acontece sem que exista ordem nenhuma, e valeu um prêmio Nobel.
- calcular a temperatura crítica do modelo de Potts para qualquer q
- reconhecer uma transição de primeira ordem em um histograma
- explicar o que é um vórtice e por que eles se soltam
- dizer o que uma transição topológica tem de diferente
---
## Mais de duas opções

No modelo de Potts, cada lugar tem uma de $q$ cores. Vizinhos da mesma cor economizam $J$, e cores diferentes são todas igualmente diferentes:

:::eq potts

Com $q = 2$ é o Ising disfarçado. Com $q = 3$ descreve, por exemplo, átomos pousados em grafite que podem escolher entre três posições equivalentes. O modelo ganhou uma longa revisão de F. Y. Wu em 1982 [@wu1982], ainda hoje a porta de entrada. Fora da física, a mesma ideia serve para simular grãos em um metal, células em um tecido e regiões em uma imagem.

A temperatura crítica exata vem da dualidade, como no Ising. Atenção ao fator 2: por causa da definição, o $T_c$ de $q = 2$ aqui é 1,1346, metade do valor 2,269.

## A quinta cor muda tudo

Com mais cores, há mais maneiras de estar desordenado, e só $q$ de estar ordenado. A entropia ganha força. Para $q$ grande, a passagem deixa de ser contínua e o sistema salta.

Na rede quadrada, a fronteira é conhecida: contínua até $q = 4$, de primeira ordem a partir de $q = 5$. Os físicos sabem disso desde os anos 1970. As provas matemáticas completas são recentes: Hugo Duminil-Copin e colaboradores mostraram a continuidade para $q$ de 1 a 4 [@duminil2017] e o salto para $q > 4$ [@duminil2016]. O primeiro autor recebeu a Medalha Fields em 2022.

:::sim potts

Com $q = 3$ em $T_c$, o histograma da energia é um morro largo. Mude para $q = 10$ e aperte "Embaralhar". A rede continua desordenada, e o morro fica à direita da linha tracejada. Agora aperte "Uma cor só" na mesma temperatura: o sistema continua ordenado, e o morro aparece à esquerda. Em $T_c$, as duas situações são igualmente boas, e cada uma é estável por muito tempo. Os dois morros são as duas fases. Com paciência, você verá a rede saltar de um para o outro.

:::steps Quão forte é o salto?
1. Com $q = 10$, $T_c = 1/\ln(1 + \sqrt{10}) = 0{,}7012$.
? O logaritmo cresce devagar: cinco vezes mais cores baixam $T_c$ de 1,13 para 0,70.
2. A média entre as energias das duas fases em $T_c$ é exata: $-(1 + 1/\sqrt{q})J$. Para $q = 10$, $-1{,}316J$.
? Também vem da dualidade. É a linha tracejada do gráfico.
3. A simulação com $q = 10$ fica de um lado ou do outro dessa linha, e quase nunca em cima dela.
? Um valor médio que nunca ocorre é o sinal mais claro de primeira ordem.
4. Para $q = 5$, o salto existe, mas o comprimento de correlação chega a milhares de lugares.
? Ele cresce como $\exp(\pi^2/\sqrt{q-4})$ quando $q$ se aproxima de 4 [@duminil2016]. Em $q = 5$ isso é da ordem de $e^{9{,}9} \approx 2\times10^4$, a menos de uma constante na frente. Em qualquer rede que caiba na sua tela, a transição parece contínua. **O computador, aqui, engana.**
:::

## Setas que giram

Agora deixe o spin ser uma seta no plano, com qualquer ângulo. É o modelo XY:

:::eq xy

Ele descreve ímãs em que os spins ficam deitados em um plano, filmes de hélio superfluido e supercondutores finos, porque nos três o estado é dado por um ângulo.

Se cada seta gira um pouquinho em relação à vizinha, o custo é minúsculo. Ondas longas de rotação existem em qualquer temperatura e, em duas dimensões, bastam para destruir a ordem. O teorema de Mermin e Wagner diz que a magnetização é zero em qualquer temperatura acima de zero [@tongsft]. Parecia o fim da história: sem ordem, sem transição.

## Redemoinhos

Em 1973, John Michael Kosterlitz e David Thouless mostraram que há uma transição, e que ela não quebra simetria nenhuma [@kosterlitz1973]. Trabalho parecido tinha sido feito antes por Vadim Berezinskii, e por isso ela é chamada de BKT. O personagem é o [[vortex]]: um ponto em torno do qual as setas dão uma volta completa. Ele não pode ser desfeito girando setas aos poucos, do mesmo modo que não se desfaz um nó só puxando a corda.

:::steps A conta que cabe em um guardanapo
1. A uma distância $r$ do centro, as setas giram $2\pi$ em um círculo de comprimento $2\pi r$. O custo de um vórtice em um sistema de lado $L$ é $\pi J\ln(L/a)$.
? A energia por área cai como $1/r^2$, e a integral no plano dá um logaritmo. $a$ é o espaçamento da rede.
2. Ele pode estar em $(L/a)^2$ lugares: a entropia é $2k_B\ln(L/a)$.
? É o argumento das paredes de domínio, agora com um ponto em duas dimensões.
3. $\Delta F = (\pi J - 2k_BT)\ln(L/a)$.
? Energia e entropia crescem com o **mesmo** logaritmo. O sinal do parêntese decide tudo.
4. Vórtices soltos aparecem acima de $k_BT = \pi J/2 = 1{,}57J$.
? O valor medido em simulações é $J/1{,}1199 = 0{,}893J$ [@hasenbusch2005]. A estimativa erra porque os pares de vórtices já presentes amolecem o sistema.
:::

Abaixo da transição, vórtices só existem em pares de sentidos opostos, bem juntos, que de longe se cancelam. Acima, os pares se separam e embaralham tudo.

:::sim xy

Aperte "Embaralhar" em $T = 0{,}3$ e observe. Vórtices nascem às dezenas, encontram os parceiros e somem. O último par às vezes demora muito. Depois leve a temperatura a 1,2: os pares se soltam e não param de nascer.

## A impressão digital

Que grandeza medir, se a magnetização é zero dos dois lados? A [[stiffness]] $\Upsilon$, o custo de torcer o sistema inteiro. Ela é positiva na fase fria e zero na quente, e não chega a zero aos poucos. Salta, a partir de um valor fixado pela própria temperatura:

:::eq kt

Nenhuma constante do material aparece na razão. Em um filme de hélio, $\Upsilon$ é proporcional à densidade do superfluido, e o salto foi medido nos anos 1970. Na simulação, compare as duas últimas leituras: em 0,85 a rigidez ainda está acima da linha universal, e em 1,0 já está abaixo dela. Em uma rede infinita, ela seria exatamente zero.

A fase fria também é estranha. As correlações não ficam constantes, como em uma fase ordenada, nem caem como uma exponencial, como em uma desordenada. Caem como uma potência, em toda a faixa abaixo da transição. É como se o sistema inteiro ficasse parado em um ponto crítico. E o comprimento de correlação, ao chegar por cima, diverge mais depressa que qualquer potência, como $\exp(c/\sqrt{T - T_{KT}})$ [@tongsft].

:::story De um filme de hélio a um ímã
Kosterlitz e Thouless dividiram o Nobel de 2016 com Duncan Haldane, por fases e transições topológicas. A ideia de contar voltas em vez de medir ordem é a mesma que organiza os materiais do capítulo {ch:topology}. Em 2021, um grupo fez crescer uma camada de CrCl₃ em que os spins ficam no plano e observou o comportamento de um ímã XY, com sinais de uma transição BKT de tamanho finito [@bedoya2021].
:::

## Teste o que ficou

:::quiz
? O histograma da energia tem dois morros separados, e a rede passa muito tempo em cada um. O que isso indica?
+ Uma transição de primeira ordem | Certo. São as duas fases convivendo.
- Uma transição contínua | Nela o histograma é um morro largo só.
- Falta de amostras | Mais amostras deixariam os dois morros mais nítidos.
? No modelo XY em duas dimensões, abaixo da transição, a magnetização de um sistema infinito é...
- 1 | Só em zero absoluto.
- 1/8 | Esse número é um expoente do Ising.
+ zero | Isso. As ondas longas destroem a ordem, e mesmo assim há uma transição.
? O que acontece na transição BKT?
- Os spins passam a apontar todos para o mesmo lado | Nunca, em temperatura finita.
+ Pares de vórtices se separam | Sim. Energia e entropia de um vórtice crescem com o mesmo logaritmo.
- O número de cores passa de quatro | Isso é do modelo de Potts.
:::
