---
lead: Feche ligações de uma rede ao acaso, uma por uma. Por muito tempo, nada acontece. Então, de repente, há um caminho de ponta a ponta. A percolação é a transição de fase mais simples que existe, e a sua versão com tempo descreve epidemias, incêndios e a chegada da turbulência.
- definir o limiar de percolação e o parâmetro de ordem
- usar expoentes exatos de duas dimensões
- explicar o que é um estado absorvente
- dizer o que é a classe da percolação dirigida e onde ela foi medida
---
## Quando surge um caminho

Pinte cada quadrado de uma folha de preto com probabilidade $p$. Quadrados pretos vizinhos formam ilhas. Com $p$ pequeno, há só ilhas pequenas. Com $p$ grande, uma ilha toma quase tudo. Em uma folha infinita, há um valor exato em que ela aparece: o limiar $p_c$. É o problema da [[percolation]].

Não há energia, temperatura ou força. Mesmo assim, há uma [[phase-transition|transição de fase]] completa. O [[order-parameter]] é $P_\infty$, a chance de um quadrado pertencer à ilha infinita. O tamanho típico das ilhas finitas faz o papel do [[correlation-length]].

:::sim perc

Arraste $p$ devagar entre 0,55 e 0,65 na rede maior. A ilha destacada cresce aos saltos, engolindo vizinhas, e troca de cor quando liga o topo à base. Sorteie de novo várias vezes em $p = 0{,}593$: cerca de metade das redes tem caminho, e metade não.

:::steps Onde fica o limiar
1. Em uma fila, um único buraco corta o caminho. A chance de não haver nenhum em $N$ lugares é $p^N$. Logo $p_c = 1$.
? É o mesmo destino da corrente de Ising: em uma dimensão, não há transição.
2. Em uma árvore em que cada ponto tem $z$ vizinhos, cada ponto alcançado abre $z - 1$ caminhos novos, e $p(z-1)$ seguem em média. O limiar é $p_c = 1/(z - 1)$.
? Com menos de 1 descendente em média, a família acaba. É a conta do número de reprodução de uma epidemia.
3. Ligando os lados do quadriculado, e não as casas, $p_c = 1/2$ exatamente.
? Vem de uma dualidade: ou há um caminho de ligações abertas de cima a baixo, ou há uma barreira de fechadas da esquerda à direita.
4. Para as casas do quadriculado, não se conhece fórmula. O melhor valor é $0{,}592\,746\,050\,792\,10(2)$ [@jacobsen2015].
? Catorze casas, por um método exato aplicado a faixas cada vez mais largas. Um problema de enunciado infantil, sem solução fechada.
:::

## Expoentes que se podem demonstrar

O limiar depende da rede. Os expoentes, não. Em duas dimensões eles são frações:

:::eq percolation

Em 2001, Stanislav Smirnov e Wendelin Werner os demonstraram para a rede triangular [@smirnov2001], a partir de curvas aleatórias que descrevem a borda das ilhas. O $\beta = 5/36 = 0{,}139$ é tão pequeno que a ilha infinita, mal aparece, já ocupa boa parte da folha.

:::idea Percolação e Potts
A percolação é o modelo de Potts no limite $q \to 1$. A ligação parece um truque, mas é útil: os aglomerados que Wolff e Swendsen-Wang viram são exatamente ilhas de uma percolação construída sobre os spins. A transição de Potts é a percolação desses aglomerados.
:::

Em materiais, isso é prático. Misture grafite em plástico. Abaixo de certa fração, a mistura isola. Um pouco acima, conduz. Quem projeta uma tinta condutora, um eletrodo de bateria ou um filme de nanotubos está procurando um limiar de percolação.

## Quando o caminho só vai para a frente

Agora dê uma direção às ligações, e chame essa direção de tempo. Cada ponto ativo tenta ativar os vizinhos no instante seguinte. É a *percolação dirigida*. Serve de modelo para um boato, um fogo, um vírus.

:::sim contagion

Há um detalhe que muda tudo. Se em um instante nenhum ponto está ativo, nenhum volta a ficar. É um [[absorbing-state]]: entra-se, e não se sai. Nenhum sistema em equilíbrio térmico tem um estado assim, porque o balanço detalhado exige que toda porta abra para os dois lados. Esta é, então, uma transição de fase **genuinamente fora do equilíbrio** [@hinrichsen2000].

Exatamente no limiar, a atividade não some depressa nem se estabiliza. Ela cai como uma potência:

:::eq directed-decay

:::check O nosso programa acerta o expoente?
Rodamos 12 sorteios de uma rede com 8000 pontos, no limiar conhecido $p_c = 0{,}644\,700\,185(5)$. A queda entre os tempos 50 e 1000 deu $\delta = 0{,}158$. O valor de Iwan Jensen, por expansões em série, é $0{,}159\,464(6)$ [@jensen1999]. A percolação dirigida em $1+1$ dimensões não tem solução exata, embora pareça mais simples que o Ising 2D.
:::

| | Ilhas em 2D | Dirigida em 1 + 1 |
|---|---|---|
| Limiar (ligações, quadriculado) | 1/2 | 0,6447 |
| $\beta$ | 5/36 | 0,2765 |
| Comprimento no espaço | 4/3 | 1,0969 |
| Comprimento no tempo | não há | 1,7338 |
| Expoentes demonstrados | sim | não |

## Uma classe à espera de um experimento

Nos anos 1980, Hans-Karl Janssen e Peter Grassberger sugeriram que quase toda transição contínua para um único estado absorvente, com interações de curto alcance e sem simetria especial, cai nessa mesma classe. Seria então a coisa mais comum do mundo. E, durante mais de vinte anos, ninguém conseguiu medi-la com clareza [@hinrichsen2000].

Em 2007, Kazumasa Takeuchi e colegas encontraram-na em um cristal líquido agitado por uma tensão elétrica. Duas formas de turbulência competem, e uma nunca nasce espontaneamente dentro da outra: um estado absorvente quase perfeito. O conjunto de expoentes bateu com a previsão em $2+1$ dimensões [@takeuchi2007].

Depois veio um problema de 150 anos: como a água em um cano passa de um fluxo liso a um turbulento? Perto da passagem, a turbulência existe em manchas, que se dividem ou morrem. O fluxo liso é o estado absorvente. A ligação com a percolação dirigida foi construída aos poucos, com experimentos e modelos [@hof2023]. Em 2024, um trabalho mediu a interação entre as manchas em um tubo e concluiu que a transição pertence a essa classe, com uma fase logo acima em que as manchas se engarrafam, como carros [@lemoult2024].

:::care Um modelo de epidemia não é uma epidemia
O modelo acima põe as pessoas em uma fila e contagia só os vizinhos. Redes de contato reais têm atalhos e pessoas com milhares de contatos, e isso muda o limiar e os expoentes [@pastor2015]. Em algumas redes muito desiguais, o limiar tende a zero. Use o modelo para entender o que é um limiar, e não para prever um surto.
:::

## Teste o que ficou

:::quiz
? Qual é o parâmetro de ordem da percolação?
- A probabilidade p | Esse é o botão de controle, como a temperatura.
+ A chance de um lugar pertencer à ilha infinita | Certo. É zero abaixo de p_c.
- O número de ilhas | Ele não some em nenhuma das fases.
? O que é um estado absorvente?
+ Um estado do qual o sistema não consegue sair | Sim. Por isso a transição é fora do equilíbrio.
- O estado de menor energia | Aqui nem há energia.
- Um estado que absorve calor | O nome não tem a ver com calor.
? Duas redes 2D diferentes têm limiares de percolação 0,5 e 0,593. Os expoentes delas são...
- proporcionais aos limiares | Não há essa relação.
- diferentes, porque as redes são diferentes | O limiar muda, os expoentes não.
+ iguais | Isso. É a universalidade outra vez.
:::
