---
lead: Um ímã de geladeira aquecido perde a força cada vez mais depressa, até ela sumir em uma temperatura exata. Nada mudou nos átomos. Mudou o acordo entre eles. Este capítulo mostra como bilhões de partes tomam uma decisão conjunta, com uma teoria que cabe em meia página e que serve de ímãs a supercondutores.
- distinguir transições contínuas e de primeira ordem
- escolher um parâmetro de ordem e dizer qual simetria se quebra
- deduzir a temperatura crítica do campo médio
- usar a energia livre de Landau e saber onde ela falha
---
## Uma pergunta de sim ou não

Entre água e gelo não há meio-termo. Isso é estranho, porque a regra de Boltzmann é suave: cada peso $e^{-E/k_BT}$ muda aos poucos com a temperatura, e uma soma finita de funções suaves é suave. A saída está na palavra *finita*. Só no limite de infinitas partículas a soma pode ganhar uma quina. Uma [[phase-transition]] é, a rigor, um fenômeno do infinito. Com $10^{22}$ átomos, a diferença não se percebe. Em uma simulação com mil, ela se percebe muito, e o capítulo {ch:criticality} transforma essa dificuldade em ferramenta.

Há dois tipos de transição:

- **De [[first-order]].** Uma grandeza salta, há calor latente, e as duas fases convivem lado a lado, como gelo boiando na água.
- **[[continuous-transition|Contínua]].** Nada salta. A ordem nasce do zero, e as flutuações crescem até ocupar o sistema inteiro. É o caso do ferro ao perder o magnetismo.

## Parâmetro de ordem e simetria

Para descrever uma transição, procure uma grandeza que seja zero de um lado e diferente de zero do outro. É o [[order-parameter]]. No ímã, é a [[magnetization]] $m$, a média dos spins. No condensado, é a fração de átomos no nível mais baixo.

Olhe agora para as regras do ímã. Sem campo externo, trocar todos os spins de sinal não muda a energia. As regras não preferem cima nem baixo. O ímã frio, porém, aponta para um dos lados. As leis são simétricas, e o estado não é. Isso é a [[broken-symmetry]], uma das ideias mais férteis da física [@anderson1972]. Um cristal quebra a simetria de translação. Um ímã quebra a de rotação.

## Campo médio: cada um segue a média

Vamos montar o modelo mais simples de um ímã. Cada átomo tem um spin que vale $+1$ ou $-1$, e cada par de vizinhos iguais economiza uma energia $J$. O difícil é que cada spin depende dos vizinhos, que dependem dos vizinhos deles.

O truque de Pierre Weiss, de 1907, foi trocar os vizinhos reais pela média de todos. É o [[mean-field]]. Um spin com $z$ vizinhos passa a sentir um campo $zJm$, e a sua média, pela regra de Boltzmann, é uma tangente hiperbólica. Mas essa média tem que ser o próprio $m$:

:::eq mean-field

A equação se resolve pela figura. A reta $m$ e a curva $\tanh$ se cruzam sempre em zero. Se a curva sai da origem mais inclinada que a reta, há mais dois cruzamentos, e é neles que o sistema fica. Isso acontece quando $zJ/k_BT > 1$.

:::steps A magnetização a 90% da temperatura crítica
1. Com $h = 0$ e $T = 0{,}9\,T_c$, resolva $m = \tanh(m/0{,}9)$. Comece com o palpite $m = 0{,}9$.
? Dividir tudo por $T_c$ deixa a conta sem unidades e válida para qualquer material.
2. $\tanh(0{,}9/0{,}9) = 0{,}76$; $\tanh(0{,}76/0{,}9) = 0{,}69$; e assim por diante.
? Substituir o resultado de volta na equação e repetir é o método do ponto fixo. A teoria do funcional da densidade usa a mesma ideia, com uma densidade no lugar de $m$.
3. Os valores param em $m = 0{,}525$.
? A convergência fica lenta perto de $T_c$. É a primeira aparição de uma lentidão que vai nos perseguir nas simulações.
4. A aproximação de Landau, abaixo, daria $\sqrt{3(T_c-T)/T} = 0{,}577$.
? Ela é boa só quando $m$ é pequeno. Mais perto de $T_c$, as duas coincidem.
:::

## A paisagem de Landau

Lev Landau percebeu que os detalhes não importam perto da transição. Ali $m$ é pequeno, e a energia livre pode ser escrita como um polinômio. A simetria escolhe quais termos entram: sem campo, $m$ e $-m$ têm que dar o mesmo, e as potências ímpares somem [@tongsft].

:::eq landau

Quando $T > T_c$, o coeficiente de $m^2$ é positivo e há um vale só, em $m = 0$. Quando $T < T_c$, ele troca de sinal, e o centro vira um morro com um vale de cada lado. Minimizando, $m = \pm\sqrt{a(T_c - T)/b}$: a ordem nasce como uma raiz quadrada.

:::sim landau

Deixe o campo em zero e abaixe a temperatura devagar. Depois fixe $T = 0{,}8$ e leve o campo de negativo a positivo. Ao cruzar o zero, a bolinha pula de um vale para o outro. O mesmo ímã tem uma transição contínua na temperatura e uma de primeira ordem no campo. A linha das transições de primeira ordem termina exatamente no ponto crítico, como a linha entre líquido e vapor termina no ponto crítico da água.

:::idea Por que tão pouco serve para tanto
A dedução não usou spins. Usou só um parâmetro de ordem e uma simetria. Trocando $m$ pela diferença de densidade entre líquido e vapor, ou por um número complexo que descreve pares de elétrons, a mesma conta descreve a água no ponto crítico e um supercondutor. Isso é um primeiro sinal da [[universality]].
:::

## Onde o campo médio erra

Trocar os vizinhos pela média ignora as flutuações, isto é, as manchas em que os spins discordam da média. O erro depende da dimensão do espaço, porque ela decide quantos caminhos levam uma influência de um lugar a outro.

| Rede | $k_BT_c/J$ no campo médio | Valor melhor | Razão |
|---|---|---|---|
| Corrente, $z = 2$ | 2 | 0 (exato) | 0 |
| Quadrada, $z = 4$ | 4 | 2,269 (exato) [@onsager1944] | 0,57 |
| Cúbica, $z = 6$ | 6 | 4,5115 (simulação) [@ferrenberg2018] | 0,75 |

Em uma dimensão, o campo médio erra até no tipo da resposta: prevê uma transição que não existe. Em três, dá uma temperatura 33% alta demais e erra também os expoentes. A magnetização real não nasce como uma raiz quadrada, com expoente $1/2$, e sim com expoente $0{,}326$ em três dimensões e $1/8$ em duas [@tongsft]. Só a partir de quatro dimensões os expoentes do campo médio ficam corretos.

:::care Para que ele serve, então
O campo médio é a primeira conta a fazer, sempre. Ele mostra que fases existem, dá uma temperatura da ordem certa e avisa onde olhar. O que ele não faz é dar números finais em sistemas de baixa dimensão. Em materiais de uma camada só, desconfie de qualquer $T_c$ calculada assim: ela tende a ser alta demais.
:::

Para fazer melhor, é preciso um modelo que se possa resolver de verdade. É o próximo capítulo.

## Teste o que ficou

:::quiz
? Um sistema com mil átomos pode ter uma transição de fase rigorosamente brusca?
- Sim, se for frio o bastante | A temperatura não muda o argumento.
+ Não, porque uma soma finita de funções suaves é suave | Certo. A quina só aparece no limite infinito.
- Só se for um cristal perfeito | A perfeição não ajuda: falta tamanho.
? Na energia livre de Landau sem campo, por que não aparece um termo em m³?
- Porque m é pequeno | Então m³ seria maior que m⁴, e deveria entrar antes.
+ Porque trocar m por −m não pode mudar a energia livre | Sim. É a simetria que o proíbe.
- Porque ele é difícil de medir | O motivo não é experimental.
? O campo médio costuma errar mais em...
+ redes de baixa dimensão, com poucos vizinhos | Isso. Com poucos vizinhos, a média é um substituto ruim.
- redes com muitos vizinhos | Aí ele melhora.
- cristais muito grandes | O tamanho não é o problema.
:::
