---
lead: Uma matriz pode girar, esticar e misturar tudo. Mas existem direções em que ela só estica. Achá-las é descobrir as notas de uma corda, os modos de um prédio, a página mais importante da internet e as energias de um elétron.
- achar autovalores e autovetores de matrizes 2 × 2 e 3 × 3
- diagonalizar uma matriz e usá-la para calcular potências
- resolver osciladores acoplados com matrizes
- reconhecer uma matriz que não pode ser diagonalizada
---
## Direções especiais

Em geral a matriz muda a direção do vetor. Nas direções dos [[eigenvector|autovetores]] ela só estica, e o fator de cada um é o seu [[eigenvalue|autovalor]]:

:::eq eigen

:::sim eigen

Gire o vetor devagar até o ângulo entre $\mathbf{v}$ e $M\mathbf{v}$ ficar zero. Você achou um autovetor. Repare que os dois autovetores são perpendiculares: isso acontece porque a matriz da simulação é simétrica, e não vale para qualquer uma.

O comprimento de um autovetor não importa. Se $\mathbf{v}$ serve, $5\mathbf{v}$ e $-\mathbf{v}$ também servem. O costume é escolher comprimento 1.

## A equação característica

Reescreva a equação como $(M - \lambda I)\mathbf{v} = \mathbf{0}$. Um vetor diferente de zero só é levado a zero se a matriz $M - \lambda I$ não tiver inversa, isto é, se o seu [[determinant]] for nulo:

:::eq secular

É um polinômio de grau $n$ em $\lambda$, e por isso há $n$ autovalores, contando repetidos e complexos. Para 2 × 2, ele é sempre $\lambda^2 - (\mathrm{tr}\,M)\lambda + \det M = 0$. Duas conferências valem para qualquer tamanho:

:::eq trace-det

:::steps Uma matriz 3 × 3 do começo ao fim
1. Tome $M = \begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$, a matriz de três massas iguais ligadas por molas iguais entre duas paredes.
? É também o hamiltoniano de três átomos em fila, com energia 2 e salto $-1$.
2. Com $x = 2 - \lambda$, $\det\begin{pmatrix}x&-1&0\\-1&x&-1\\0&-1&x\end{pmatrix} = x(x^2 - 1) - x = x(x^2 - 2)$.
? Cofatores da primeira linha. Dar um nome a $2 - \lambda$ evita uma cúbica feia.
3. Logo $x = 0, \pm\sqrt2$, e $\lambda = 2 - \sqrt2,\ 2,\ 2 + \sqrt2$, ou $0{,}586$, $2$ e $3{,}414$.
? A soma é 6, igual ao traço. O produto é $2(4 - 2) = 4$, igual ao determinante.
4. Para $\lambda = 2 - \sqrt2$, a primeira linha dá $\sqrt2\,v_1 = v_2$, e a terceira, $\sqrt2\,v_3 = v_2$. O autovetor é $(1, \sqrt2, 1)/2$.
? Todas as massas andam para o mesmo lado. É o modo mais lento. Os outros são $(1, 0, -1)/\sqrt2$ e $(1, -\sqrt2, 1)/2$, com um e dois nós.
:::

:::care Para matrizes grandes, ninguém usa o determinante
As raízes de um polinômio de grau alto são instáveis: mudar um coeficiente na décima casa pode mover as raízes na primeira. Além disso, a partir do grau 5 não existe fórmula. Os programas fazem o caminho contrário: acham os autovalores por transformações sucessivas da matriz, como conta o capítulo {ch:numerical-la} [@golub2000].
:::

## Diagonalizar

Se há $n$ autovetores independentes, ponha-os nas colunas de uma matriz $B$. A mudança de base do capítulo {ch:linear-maps} deixa a matriz diagonal:

:::eq diagonalize

Autovetores de autovalores diferentes são sempre independentes, então $n$ autovalores distintos garantem a diagonalização. O prêmio vem na hora de repetir a matriz muitas vezes: em $M^k$, os $B^{-1}B$ do meio se cancelam, e só a diagonal é elevada à potência.

:::steps Para onde vai um processo que se repete
1. Todo dia, 10% dos elétrons presos em um nível A passam para B, e 20% dos de B voltam para A. A matriz é $W = \begin{pmatrix}0{,}9&0{,}2\\0{,}1&0{,}8\end{pmatrix}$.
? Cada coluna soma 1, porque nenhum elétron some. É uma matriz estocástica.
2. O traço é $1{,}7$ e o determinante $0{,}7$: $\lambda^2 - 1{,}7\lambda + 0{,}7 = 0$ dá $\lambda = 1$ e $\lambda = 0{,}7$.
? Toda matriz estocástica tem o autovalor 1.
3. O autovetor de $\lambda = 1$ obedece a $0{,}1\,a = 0{,}2\,b$. Normalizado para somar 1, é $(2/3, 1/3)$.
? É o estado final, qualquer que seja o começo.
4. A diferença para o final encolhe $0{,}7$ por dia. Depois de 10 dias sobra $0{,}7^{10} = 2{,}8\%$.
? O segundo autovalor diz a pressa. É a mesma ideia do capítulo {ch:master-equation}.
:::

## Osciladores acoplados

Duas massas $m$ ligadas entre si e às paredes por três molas iguais de constante $K$ obedecem a duas equações misturadas:

$$m\begin{pmatrix}\ddot u_1\\\ddot u_2\end{pmatrix} = -K\begin{pmatrix}2&-1\\-1&2\end{pmatrix}\begin{pmatrix}u_1\\u_2\end{pmatrix}$$

Procure movimentos em que tudo oscila com a mesma frequência, $\mathbf{u}(t) = \mathbf{v}\cos\omega t$. Sobra um problema de autovalores:

:::eq normal-modes

Os autovalores da matriz são 1 e 3. No [[normal-mode|modo normal]] lento, $\omega = \sqrt{K/m}$, as massas andam juntas, $(1, 1)$, e a mola do meio nem percebe. No rápido, $\omega = \sqrt{3K/m}$, elas andam em sentidos opostos, $(1, -1)$. Todo movimento, por mais confuso que pareça, é uma soma dos dois. Com $10^{23}$ átomos no lugar de duas massas, os modos são os [[phonon|fônons]] do capítulo {ch:chains}.

## Um anel de átomos, sem calculadora

Agora um truque que vale por um capítulo inteiro. Ponha $N$ átomos iguais em um anel. Cada um tem energia $\varepsilon$ e está ligado aos dois vizinhos por um acoplamento $t$. A matriz é $N \times N$. Tente como autovetor uma onda, $c_n = e^{ikna}$. A linha $n$ da equação fica

:::eq ring

O fator $e^{ikna}$ some, e a onda serve para todas as linhas ao mesmo tempo. Para o anel fechar, $e^{ikNa} = 1$, logo $k = 2\pi m/(Na)$, com $m$ inteiro: são exatamente $N$ valores, um para cada autovalor. A matriz grande se resolveu sozinha porque a onda já "sabe" que os átomos são iguais. É o teorema de Bloch na forma mais simples, e a fórmula do anel é a sua primeira [[band|banda de energia]].

## Quando não dá para diagonalizar

A matriz $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ tem o autovalor 2 duas vezes, mas um único autovetor, $(1, 0)$. Falta um para formar a base, e a matriz se chama [[defective-matrix|defectiva]]. O número de vezes que $\lambda$ aparece no polinômio é a multiplicidade **algébrica**. O número de autovetores independentes é a **geométrica**, e ela nunca é maior.

O melhor que se consegue é a [[jordan-form]]: blocos com $\lambda$ na diagonal e 1 logo acima. Toda matriz complexa pode ser levada a ela [@axler2024]. Matrizes defectivas não aparecem como hamiltonianos, porque as hermitianas nunca são defectivas. Aparecem em sistemas com ganho e perda, nos chamados pontos excepcionais.

:::story
Arthur Cayley notou em 1858 que toda matriz obedece à sua própria equação característica: troque $\lambda$ por $M$ no polinômio, e o resultado é a matriz nula [@cayley1858]. Para 2 × 2, $M^2 - (\mathrm{tr}\,M)M + (\det M)I = 0$. Uma consequência útil: a inversa sai sem eliminação, $M^{-1} = [(\mathrm{tr}\,M)I - M]/\det M$.
:::

## Exercícios

1. Ache os autovalores da rotação de 90°, $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, e explique por que não são reais.
2. A sequência de Fibonacci obedece a $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix} = \begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix}$. Para que valor tende $F_{n+1}/F_n$?
3. Confira a fórmula do anel com $N = 3$.

:::deep Respostas
1. $\lambda^2 + 1 = 0$, logo $\lambda = \pm i$. Nenhuma direção do plano real fica parada em uma rotação de 90°. Os autovetores são $(1, \mp i)$.
2. Para o maior autovalor, $\lambda^2 - \lambda - 1 = 0$: $(1 + \sqrt5)/2 = 1{,}618$, a razão áurea.
3. $ka = 0$ e $\pm2\pi/3$ dão $\varepsilon + 2t$ e $\varepsilon - t$, duas vezes. A soma é $3\varepsilon$, igual ao traço.
:::

## Teste o que ficou

:::quiz
? Uma matriz 2 × 2 tem traço 6 e um autovalor 0,5. Qual é o outro?
- 4,5 | A soma tem que dar 6.
+ 5,5 | Certo. A soma dos autovalores é o traço.
- 12 | Esse é o traço dividido pelo autovalor.
? Um processo tem autovalores 1 e 0,99. O que isso diz?
+ Ele chega ao estado final muito devagar | Isso. A cada passo sobra 99% da diferença.
- Ele chega em um passo | Isso pediria um segundo autovalor igual a zero.
- Ele cresce sem parar | Seria preciso um autovalor maior que 1.
? Por que a onda plana resolve a matriz de um anel com qualquer número de átomos?
- Porque o acoplamento é pequeno | A fórmula vale para qualquer t.
- Porque o computador é rápido | A conta foi feita à mão.
+ Porque todos os átomos são equivalentes, e a mesma conta serve para todas as linhas | Sim. É a simetria que faz o trabalho.
:::
