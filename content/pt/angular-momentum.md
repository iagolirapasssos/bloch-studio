---
lead: Por que existem orbitais s, p, d e f, e não outros? Por que o spin vale meio? Por que dois elétrons formam um singleto ou um tripleto? Tudo sai de uma única relação de comutação, com a mesma escada do capítulo anterior.
- deduzir os valores permitidos de $j$ e $m$
- escrever as matrizes de momento angular para $j = \tfrac12$ e $j = 1$
- somar dois momentos angulares
- calcular $\mathbf{S}_1\cdot\mathbf{S}_2$ e $\mathbf{L}\cdot\mathbf{S}$
---
## Girar em $x$ e depois em $y$

Pegue um livro. Gire-o 90° em torno de um eixo e depois 90° em torno de outro. Repita na ordem inversa. Ele termina em posições diferentes. As rotações não comutam, e os operadores que as geram também não [@zw805ang]:

:::eq am-algebra

Vale para o momento angular orbital $\mathbf{L} = \mathbf{r} \times \mathbf{p}$, para o spin e para a soma dos dois. A letra $\mathbf{J}$ serve para qualquer um. Como $\hat J^2$ comuta com $\hat J_z$, os estados levam dois rótulos, $|j, m\rangle$ [@zw805spin].

Defina $\hat J_\pm = \hat J_x \pm i\hat J_y$. A conta é a do oscilador: eles sobem e descem $m$ de um em um, sem mexer em $j$.

:::eq am-ladder

:::steps Por que $j$ é inteiro ou meio inteiro
1. A sombra de um vetor em um eixo não passa do seu comprimento. Logo a subida de $m$ tem que parar, em cima e embaixo.
? Aqui a escada tem dois fins, e a do oscilador tinha um só.
2. Ela para em cima quando $j(j+1) = m(m+1)$, isto é, $m = j$. E embaixo em $m = -j$.
? É onde a raiz da fórmula se anula.
3. De $-j$ a $j$ há um número inteiro de degraus: $2j = 0, 1, 2, 3, \ldots$
? Os valores são $j = 0, \tfrac12, 1, \tfrac32, \ldots$, cada um com $2j + 1$ estados.
4. Para o movimento orbital, a onda $e^{im\varphi}$ tem que se fechar depois de uma volta, e só servem os inteiros: s, p, d, f são $\ell = 0, 1, 2, 3$.
? O spin não é um movimento no espaço, e por isso pode valer ½.
:::

## As matrizes de $j = 1$

Para $j = \tfrac12$ saem as matrizes de Pauli vezes $\hbar/2$. Para $j = 1$, use a fórmula da escada na base $m = 1, 0, -1$:

:::eq spin1

:::check
$J_x^2 + J_y^2 + J_z^2$ dá $2\hbar^2I$, que é $j(j+1)\hbar^2$ com $j = 1$. Os três autovalores de $J_x$ são $1, 0, -1$, os mesmos de $J_z$: nenhum eixo é especial.
:::

Os orbitais $p_x$, $p_y$ e $p_z$ da química são outra base do mesmo espaço de três dimensões. Neles, $m$ não é definido, exceto no $p_z$, que tem $m = 0$. Os programas de tight binding usam essa base, porque as funções são reais.

## Somar dois spins

Dois spins ½ vivem em um espaço de $2 \times 2 = 4$ dimensões, com base $|{\uparrow\uparrow}\rangle, |{\uparrow\downarrow}\rangle, |{\downarrow\uparrow}\rangle, |{\downarrow\downarrow}\rangle$. O spin total é $\mathbf{S} = \mathbf{S}_1 \otimes I + I \otimes \mathbf{S}_2$. Comece por cima, com $|{\uparrow\uparrow}\rangle$, que tem $m = 1$, e desça a escada:

:::eq singlet-triplet

Três estados com spin total 1, o [[triplet]], e um que sobra, com spin 0, o [[singlet]]. Troque os dois spins de lugar: o tripleto fica igual, e o singleto muda de sinal. Essa diferença de simetria é a origem do magnetismo, como mostra o capítulo {ch:identical-particles}.

Em geral, somar $j_1$ e $j_2$ dá $j = |j_1 - j_2|, \ldots, j_1 + j_2$, de um em um [@zw805add]. Confira a contagem para um elétron p: $\ell = 1$ e $s = \tfrac12$ dão $j = \tfrac12$ (2 estados) e $j = \tfrac32$ (4 estados), e $3 \times 2 = 6$.

## O truque do quadrado

Energias da forma $\mathbf{S}_1\cdot\mathbf{S}_2$ e $\mathbf{L}\cdot\mathbf{S}$ aparecem em toda parte. Não monte matrizes: eleve a soma ao quadrado.

:::eq square-trick

Para dois spins ½, $\mathbf{S}_1\cdot\mathbf{S}_2$ vale $\tfrac12(2 - \tfrac34 - \tfrac34) = +\tfrac14$ no tripleto e $\tfrac12(0 - \tfrac32) = -\tfrac34$ no singleto, em unidades de $\hbar^2$. Com $H = J\,\mathbf{S}_1\cdot\mathbf{S}_2/\hbar^2$, a separação entre eles é exatamente $J$.

:::sim twospins

Aumente o campo. O tripleto se abre em três, e em $g\mu_BB = J$ o estado $|{\uparrow\uparrow}\rangle$, em que a seta marca o sentido do ímã de cada elétron, passa a ser o de menor energia: o par antiferromagnético vira um ímã de repente. Ligue agora a diferença de campo entre os dois spins. O singleto e o tripleto do meio se misturam. Em pares de pontos quânticos, essa mistura controlada serve de qubit.

## Exercícios

1. Quantos estados tem um elétron d com spin, e que valores de $j$ aparecem?
2. Calcule $\mathbf{L}\cdot\mathbf{S}$ para um elétron p nos dois valores de $j$.
3. Mostre que o singleto é emaranhado.

:::deep Respostas
1. $5 \times 2 = 10$: $j = \tfrac32$ (4 estados) e $j = \tfrac52$ (6 estados).
2. $\tfrac12[j(j+1) - 2 - \tfrac34]\hbar^2$: $+\tfrac12\hbar^2$ em $j = \tfrac32$ e $-\hbar^2$ em $j = \tfrac12$. A média com os pesos 4 e 2 é zero.
3. A matriz de coeficientes é $\tfrac{1}{\sqrt2}\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, com dois valores singulares iguais. Emaranhamento máximo.
:::

## Teste o que ficou

:::quiz
? Um momento angular tem $j = \tfrac32$. Quantos resultados pode dar uma medida em um eixo?
- 3 | Conte: 3/2, 1/2, −1/2, −3/2.
+ 4 | Certo. São 2j + 1.
- Infinitos | Os degraus são discretos.
? Que diferença há entre $(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle)/\sqrt2$ e $(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle)/\sqrt2$?
+ O primeiro tem spin total 1, e o segundo, 0 | Isso. O sinal decide.
- Nenhuma, pois as probabilidades são as mesmas | São as mesmas só na base z.
- O segundo tem spins paralelos | Nos dois casos, z é oposto.
? Dois spins com $J > 0$ e campo zero. Qual é o estado fundamental?
- O tripleto, com energia J/4 | Ele fica J acima.
- ↑↓, com energia −J/4 | Ele não é autoestado; a superposição ganha mais.
+ O singleto, com energia −3J/4 | Sim.
:::
