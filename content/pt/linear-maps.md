---
lead: Uma transformação linear é uma ação, e a matriz é a descrição dessa ação em uma base. Trocar a base muda a matriz sem mudar a ação. Este capítulo separa as duas coisas, mostra o que uma transformação apaga e o que ela alcança, e dá a fórmula que você vai usar para diagonalizar tudo.
- escrever a matriz de uma transformação em uma base qualquer
- achar o núcleo e a imagem de uma matriz
- usar o teorema do núcleo e da imagem
- mudar de base e dizer o que não muda
---
## A ação e a sua descrição

Uma [[linear-map|transformação linear]] $T$ leva vetores a vetores e respeita as combinações: $T(\alpha\mathbf{u} + \beta\mathbf{v}) = \alpha T\mathbf{u} + \beta T\mathbf{v}$. "Girar 30°" é uma. "Derivar" é outra, porque a derivada de uma soma é a soma das derivadas.

Para obter a matriz, escolha uma base e pergunte para onde vai cada vetor dela. A resposta, escrita na mesma base, é uma coluna.

:::steps A derivada é uma matriz
1. No espaço dos polinômios de grau até 2, use a base $\{1, x, x^2\}$. O polinômio $5 + 4x + 3x^2$ é o vetor $(5, 4, 3)$.
? Escolhida a base, um polinômio vira uma lista de números.
2. Derive cada vetor da base: $1 \to 0$, $x \to 1$, $x^2 \to 2x$. As colunas são $(0,0,0)$, $(1,0,0)$ e $(0,2,0)$.
? Coluna $j$ = destino do vetor $j$ da base, sempre.
3. Logo $D = \begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$, e $D\begin{pmatrix}5\\4\\3\end{pmatrix} = \begin{pmatrix}4\\6\\0\end{pmatrix}$, que é $4 + 6x$.
? Certo: a derivada de $5 + 4x + 3x^2$ é $4 + 6x$. E $D^3 = 0$, porque derivar três vezes apaga tudo.
:::

Em mecânica quântica, o momento é um operador que deriva, e a energia cinética é um operador que deriva duas vezes. Uma vez escolhida uma base, os dois viram matrizes por esta mesma receita.

## O que se apaga e o que se alcança

Dois subespaços resumem uma transformação.

- O [[null-space]] é o conjunto dos vetores levados a zero. É a informação que a matriz **perde**.
- A [[range-space]] é o conjunto de tudo o que sai. É o gerado das colunas, e a dimensão dela é o [[rank]].

As duas dimensões se completam, e esta conta é o teorema central do assunto [@axler2024; @zw805la]:

:::eq rank-nullity

Leia como uma lei de conservação: cada dimensão de entrada ou sobrevive na saída, ou é apagada. No exemplo da derivada, $3 = 1 + 2$: apagam-se as constantes, e sai todo polinômio de grau até 1.

:::deep Prova
Tome uma base $\mathbf{u}_1, \dots, \mathbf{u}_k$ do núcleo e complete-a até uma base do espaço todo, com $\mathbf{w}_1, \dots, \mathbf{w}_r$. Então $k + r = n$.

Os vetores $M\mathbf{w}_j$ geram a imagem, porque os $M\mathbf{u}_i$ são zero. E são independentes: se $\sum c_jM\mathbf{w}_j = \mathbf{0}$, então $\sum c_j\mathbf{w}_j$ está no núcleo, logo é combinação dos $\mathbf{u}$. Como juntos eles formam uma base, todos os $c_j$ são zero. Portanto a imagem tem dimensão $r$.
:::

## Os quatro subespaços

Toda matriz real $m \times n$ de posto $r$ organiza dois espaços, o de entrada e o de saída, em duas partes perpendiculares cada um. Com números complexos, troque $M^T$ por $M^\dagger$. Gilbert Strang chama isso de teorema fundamental da álgebra linear [@strang1993]:

| Subespaço | Vive em | Dimensão | Perpendicular a |
| --- | --- | --- | --- |
| espaço das linhas | entrada | $r$ | núcleo |
| núcleo | entrada | $n - r$ | espaço das linhas |
| espaço das colunas | saída | $r$ | núcleo de $M^T$ |
| núcleo de $M^T$ | saída | $m - r$ | espaço das colunas |

A primeira perpendicularidade é imediata: $M\mathbf{x} = \mathbf{0}$ diz que cada linha vezes $\mathbf{x}$ dá zero. E a tabela traz uma surpresa escondida: o número de linhas independentes é sempre igual ao de colunas independentes.

:::idea Núcleo e átomos que sobram
Em uma rede com $N_A$ átomos de um tipo e $N_B$ do outro, em que cada átomo só salta para o tipo oposto e todos têm a mesma energia, tomada como zero, o hamiltoniano se resume a um bloco $N_A \times N_B$ e à sua adjunta. Pelo teorema, sobram pelo menos $|N_A - N_B|$ estados de energia zero. Foi assim que a vacância no grafeno, do capítulo {ch:tb-beyond}, ganhou o seu estado: tirar um átomo desequilibra a conta por 1.
:::

## Mudar de base

Ponha os vetores da base nova nas colunas de uma matriz $B$. Então $B$ traduz do novo para o velho: se $\mathbf{c}$ são as componentes novas, $\mathbf{v} = B\mathbf{c}$. Para aplicar $M$ a um vetor escrito na base nova, traduza, aplique e traduza de volta:

:::eq similarity

Leia da direita para a esquerda. Duas matrizes ligadas assim são [[similar-matrices|semelhantes]]: são a mesma ação vista de dois lugares.

:::steps Uma base em que a matriz fica diagonal
1. Tome $M = \begin{pmatrix}2&1\\1&2\end{pmatrix}$ e a base $(1, 1)$, $(1, -1)$. Então $B = \begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
? Os vetores da base nova são as colunas.
2. $\det B = -2$, e $B^{-1} = \tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
? É a fórmula 2 × 2: troque a diagonal, inverta os sinais, divida por $-2$.
3. $MB = \begin{pmatrix}3&1\\3&-1\end{pmatrix}$, e $B^{-1}MB = \begin{pmatrix}3&0\\0&1\end{pmatrix}$.
? Vista desta base, a matriz só estica cada eixo. Achar bases assim é o assunto do próximo capítulo sobre autovalores.
:::

O que **não** muda com a base é o que tem sentido físico: o [[trace]], o [[determinant]], o [[rank]] e os [[eigenvalue|autovalores]]. A prova do traço cabe em uma linha: $\mathrm{tr}(B^{-1}MB) = \mathrm{tr}(MBB^{-1}) = \mathrm{tr}\,M$.

:::care Vetores e matrizes mudam de jeitos diferentes
As componentes de um vetor mudam com $B^{-1}$, e a matriz, com $B^{-1}$ de um lado e $B$ do outro. Trocar $B$ por $B^{-1}$ é o erro mais comum em contas de mudança de base. O teste rápido: aplicada à primeira coluna da identidade, $B$ tem que devolver o primeiro vetor da base nova, escrito na velha.
:::

## Exercícios

1. Ache o núcleo de $\begin{pmatrix}1&2&1\\2&5&3\\1&3&2\end{pmatrix}$.
2. Uma matriz 4 × 7 tem posto 4. Quantas dimensões ela apaga?
3. Escreva a matriz da rotação de 90° na base $(1, 1)$, $(1, -1)$.

:::deep Respostas
1. A reta gerada por $(1, -1, 1)$. A matriz tem posto 2, e $3 - 2 = 1$.
2. Três: $7 - 4$.
3. A rotação leva $(1,1)$ a $(-1, 1) = -\mathbf{b}_2$ e $(1,-1)$ a $(1, 1) = \mathbf{b}_1$. A matriz é $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$. O traço continua 0 e o determinante continua 1.
:::

## Teste o que ficou

:::quiz
? Uma matriz 5 × 5 tem núcleo de dimensão 2. Qual é o seu posto?
+ 3 | Certo. As duas dimensões somam 5.
- 2 | Essa é a dimensão do que se apaga.
- 5 | Só se o núcleo fosse apenas o zero.
? Qual destas grandezas depende da base?
- O traço | Ele é invariante.
- O determinante | Ele também é invariante.
+ O elemento $M_{12}$ | Isso. Ele muda com a escolha, e por isso não se mede diretamente.
? O que há nas colunas da matriz de mudança de base $B$?
- Os vetores da base velha escritos na nova | Essa é a inversa.
+ Os vetores da base nova escritos na velha | Sim. Por isso $\mathbf{v} = B\mathbf{c}$.
- Os autovalores | Eles aparecem na matriz transformada, se a base for a certa.
:::
