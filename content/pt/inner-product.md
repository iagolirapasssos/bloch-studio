---
lead: Até aqui, vetores não tinham comprimento nem ângulo. O produto interno dá os dois, e com ele vêm a projeção, os mínimos quadrados e as matrizes unitárias. É também o que transforma um estado quântico em probabilidades.
- calcular produtos internos reais e complexos
- construir uma base ortonormal por Gram-Schmidt
- projetar e resolver sistemas com mais equações do que incógnitas
- dizer por que as matrizes unitárias conservam a probabilidade
---
## Comprimento e ângulo

O [[inner-product]] de dois vetores é um número. Com componentes complexas, a do primeiro entra conjugada:

:::eq inner

A conjugação não é enfeite. Sem ela, o vetor $(1, i)$ teria "comprimento" $1 + i^2 = 0$. Com ela, $\langle v|v\rangle = |1|^2 + |i|^2 = 2$, sempre positivo. A notação $\langle u|v\rangle$ é a de Dirac, e o capítulo {ch:dirac-notation} explica de onde ela vem.

Três regras definem um produto interno em qualquer espaço vetorial [@zw805la]: é linear no segundo vetor, trocar a ordem conjuga o resultado, $\langle v|u\rangle = \langle u|v\rangle^*$, e $\langle v|v\rangle$ é positivo, sendo zero só para o vetor nulo. O comprimento, ou [[norm]], é $\|v\| = \sqrt{\langle v|v\rangle}$. Dois vetores são [[orthogonal|ortogonais]] quando $\langle u|v\rangle = 0$.

:::eq schwarz

A desigualdade de Schwarz diz que o cosseno do ângulo não passa de 1, em qualquer dimensão. É dela que sai o princípio da incerteza.

:::deep Prova da desigualdade de Schwarz
Tire de $v$ a parte que aponta na direção de $u$: $w = v - \dfrac{\langle u|v\rangle}{\langle u|u\rangle}\,u$. Então $\langle u|w\rangle = 0$, e o quadrado do comprimento de $w$ não pode ser negativo:

$$0 \le \langle w|w\rangle = \langle v|v\rangle - \frac{|\langle u|v\rangle|^2}{\langle u|u\rangle}$$

Multiplique por $\langle u|u\rangle$. A igualdade só acontece quando $w = 0$, isto é, quando os vetores são paralelos.
:::

## Bases ortonormais

Uma base é [[orthonormal]] quando cada vetor tem comprimento 1 e é perpendicular aos outros: $\langle e_i|e_j\rangle = \delta_{ij}$. O ganho é enorme. Em uma base qualquer, achar as componentes exige resolver um sistema. Em uma ortonormal, basta um produto interno por componente:

:::eq expansion

Para fabricar uma base assim a partir de outra qualquer, usa-se o processo de [[gram-schmidt]]: tire de cada vetor a sombra dele sobre os anteriores e normalize o que sobrar [@axler2024].

:::steps Gram-Schmidt com três vetores
1. Comece com $a_1 = (1, 1, 0)$, $a_2 = (1, 0, 1)$ e $a_3 = (0, 1, 1)$. O primeiro só precisa ser normalizado: $e_1 = (1, 1, 0)/\sqrt2$.
? O comprimento é $\sqrt{1 + 1 + 0} = \sqrt2$.
2. $\langle e_1|a_2\rangle = 1/\sqrt2$. Tire a sombra: $a_2 - \tfrac12(1, 1, 0) = (\tfrac12, -\tfrac12, 1)$, e normalize: $e_2 = (1, -1, 2)/\sqrt6$.
? Confira: $(1, 1, 0)\cdot(1, -1, 2) = 0$.
3. De $a_3$, tire as sombras sobre $e_1$ e $e_2$: sobra $(-\tfrac23, \tfrac23, \tfrac23)$, e $e_3 = (-1, 1, 1)/\sqrt3$.
? $a_3 - \tfrac12(1,1,0) - \tfrac16(1,-1,2) = (-\tfrac23, \tfrac23, \tfrac23)$. É perpendicular aos dois.
:::

Guardar os fatores usados dá a fatoração $A = QR$: $Q$ tem as colunas ortonormais, e $R$ é triangular. Os programas de DFT fazem isso a cada passo com as funções de onda, e em sistemas grandes essa é uma das partes mais caras da conta [@polizzi2019].

## Projetar

:::sim project

Procure com os olhos o ponto da reta mais perto de $v$. É a sombra, e o que sobra é perpendicular à reta. Em símbolos, a sombra é $e\,\langle e|v\rangle$. Tirando o $v$, fica a matriz que projeta:

:::eq projector

É uma coluna vezes uma linha: um número vira uma matriz só por trocar a ordem. Projetar duas vezes é o mesmo que projetar uma, e por isso $P^2 = P$. Para projetar em um subespaço com base ortonormal $e_1, \dots, e_k$, some os projetores. Se a base for do espaço todo, a soma é a identidade:

:::eq completeness

Esta é a [[completeness|relação de completeza]]. Ela permite enfiar uma identidade no meio de qualquer conta, e é o truque mais usado da mecânica quântica.

## Mais equações do que incógnitas

Você mediu 15 pontos e quer uma reta. São 15 equações e 2 incógnitas, e não há solução. Pergunte então pela melhor aproximação: a que deixa o erro $\|A\mathbf{x} - \mathbf{b}\|$ o menor possível. É uma projeção! O erro tem que ser perpendicular a todas as colunas de $A$, isto é, $A^T(\mathbf{b} - A\mathbf{x}) = \mathbf{0}$:

:::eq normal-eq

:::sim fitpoly

:::steps Uma reta por três pontos
1. Os pontos são $(0, 6)$, $(1, 0)$ e $(2, 0)$. Queremos $y = c + dx$. Então $A = \begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$ e $\mathbf{b} = (6, 0, 0)$.
? Cada linha de $A$ é um ponto: 1 para a constante e $x$ para a inclinação.
2. $A^TA = \begin{pmatrix}3&3\\3&5\end{pmatrix}$ e $A^T\mathbf{b} = \begin{pmatrix}6\\0\end{pmatrix}$.
? O sistema 3 × 2 sem solução virou um 2 × 2 com solução.
3. Resolvendo, $c = 5$ e $d = -3$. A reta é $y = 5 - 3x$, e os erros são $1$, $-2$ e $1$.
? O vetor $(1, -2, 1)$ é perpendicular às colunas $(1, 1, 1)$ e $(0, 1, 2)$. Confira: $1 - 2 + 1 = 0$ e $0 - 2 + 2 = 0$.
:::

:::care Errar pouco nos pontos não é acertar
Suba o grau do polinômio até 14. O erro nos pontos vai a zero, e a curva enlouquece entre eles. O erro contra a curva verdadeira tem um mínimo perto do grau 3, que é o grau com que os pontos foram gerados. É o [[overfitting]], e ele aparece do mesmo jeito ao ajustar parâmetros de tight binding.
:::

## Matrizes unitárias

Uma matriz é [[unitary]] quando $U^\dagger U = I$. As colunas dela formam uma base ortonormal, e a inversa sai de graça: é a adjunta. A propriedade que interessa é esta:

:::eq unitary-keeps

Nem comprimentos nem ângulos mudam. Se $|\psi|^2$ é uma probabilidade, então toda mudança que a natureza faz em um estado isolado tem que ser unitária, senão a soma das chances deixaria de ser 1. As rotações são o caso real.

## Exercícios

1. Calcule $\langle u|v\rangle$ e $\langle v|u\rangle$ para $u = (1, i)$ e $v = (2, 1)$.
2. Escreva o projetor na direção $(1, i)/\sqrt2$.
3. Se $P$ é projetor, o que é $I - P$?

:::deep Respostas
1. $\langle u|v\rangle = 1\cdot2 + (-i)\cdot1 = 2 - i$. O outro é o conjugado, $2 + i$.
2. $\frac12\begin{pmatrix}1\\i\end{pmatrix}\begin{pmatrix}1&-i\end{pmatrix} = \frac12\begin{pmatrix}1&-i\\i&1\end{pmatrix}$. O traço é 1.
3. Também é projetor, no subespaço perpendicular: $(I - P)^2 = I - 2P + P^2 = I - P$.
:::

## Teste o que ficou

:::quiz
? Qual é o comprimento do vetor $(3, 4i)$?
+ 5 | Certo: $\sqrt{9 + 16}$, porque $|4i|^2 = 16$.
- $\sqrt{-7}$ | Isso esquece de conjugar.
- 7 | Comprimentos não se somam assim.
? Na solução de mínimos quadrados, o vetor de erros é
- zero | Só se os pontos já estivessem na curva.
+ perpendicular a todas as colunas de A | Isso. É a condição de projeção.
- paralelo a b | O erro é o que sobra de b depois da projeção.
? Por que a evolução de um estado quântico isolado é unitária?
- Porque a matriz é pequena | O tamanho não importa.
- Porque as energias são reais | Isso é consequência de H ser hermitiana.
+ Porque a probabilidade total tem que continuar 1 | Sim. Só as unitárias conservam a norma de todo vetor.
:::
