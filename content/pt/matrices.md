---
lead: Pergunte a um programa de estrutura eletrônica o que ele faz, e a resposta honesta é curta: monta uma matriz e trabalha com ela. Este capítulo explica o que uma matriz é, como se faz conta com ela e quais são os tipos que você vai encontrar, cada um com o seu nome e a sua utilidade.
- ler uma matriz pelas colunas e pelas linhas
- multiplicar matrizes e dizer por que a ordem importa
- usar transposta, adjunta, traço e inversa
- reconhecer os tipos especiais de matriz e onde aparecem na física
---
## Uma máquina que transforma vetores

Uma [[matrix]] $m \times n$ é uma tabela com $m$ linhas e $n$ colunas. Ela recebe um [[vector]] de $n$ componentes e devolve um de $m$:

:::eq matvec

A conta pode ser lida de dois jeitos, e vale a pena treinar os dois.

- **Por linhas.** A componente $i$ da saída é a linha $i$ vezes o vetor. O elemento $M_{ij}$ é "quanto do $j$ vai parar no $i$". Se $M_{ij} = 0$, os dois não conversam. Em tight binding, $M_{ij}$ será a facilidade com que o elétron salta do átomo $j$ para o átomo $i$.
- **Por colunas.** A saída é uma combinação das colunas, com os pesos dados pelo vetor. Em particular, $M(1, 0, \dots)$ é a primeira coluna. **As colunas de uma matriz dizem para onde vão os vetores da base.**

$$\begin{pmatrix}2&1\\1&3\end{pmatrix}\begin{pmatrix}4\\5\end{pmatrix} = 4\begin{pmatrix}2\\1\end{pmatrix} + 5\begin{pmatrix}1\\3\end{pmatrix} = \begin{pmatrix}13\\19\end{pmatrix}$$

:::sim grid2d

Passe pelos seis exemplos. As retas continuam retas, as paralelas continuam paralelas e a origem não sai do lugar: isso é ser [[linear-map|linear]]. Em símbolos, $M(\alpha\mathbf{u} + \beta\mathbf{v}) = \alpha M\mathbf{u} + \beta M\mathbf{v}$. É por isso que saber o destino de dois vetores basta para saber o do plano inteiro.

## Multiplicar é fazer uma coisa depois da outra

Aplique $B$ e depois $A$. O resultado também é uma matriz, e ela se chama $AB$:

:::eq matmul

A conta só existe se o número de colunas de $A$ for igual ao número de linhas de $B$: uma $m \times n$ vezes uma $n \times p$ dá uma $m \times p$.

:::steps A ordem importa
1. Tome $A = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$, que gira 90°, e $B = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$, que espelha no eixo $x$.
? Leia as colunas: $A$ leva $(1,0)$ para $(0,1)$ e $(0,1)$ para $(-1,0)$.
2. Elemento 1,1 de $AB$: linha 1 de $A$ vezes coluna 1 de $B$, $0\cdot1 + (-1)\cdot0 = 0$. Fazendo os quatro, $AB = \begin{pmatrix}0&1\\1&0\end{pmatrix}$.
? Espelhar e depois girar é refletir na diagonal $y = x$.
3. Na outra ordem, $BA = \begin{pmatrix}0&-1\\-1&0\end{pmatrix}$, que é outra reflexão.
? Vestir a meia e depois o sapato não é o mesmo que o contrário.
4. A diferença $AB - BA = \begin{pmatrix}0&2\\2&0\end{pmatrix}$ chama-se [[commutator]], $[A, B]$.
? Em mecânica quântica, é o comutador que decide se duas grandezas podem ser conhecidas ao mesmo tempo.
:::

O produto não comuta, mas é associativo, $(AB)C = A(BC)$, e distribui sobre a soma. Duas armadilhas não existem com números e existem aqui: $AB$ pode ser zero sem que $A$ ou $B$ seja zero, e $AB = AC$ não permite cortar o $A$.

$$\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}0&1\\0&0\end{pmatrix} = \begin{pmatrix}0&0\\0&0\end{pmatrix}$$

:::deep Três outras leituras do produto
- **Colunas:** a coluna $j$ de $AB$ é $A$ aplicada à coluna $j$ de $B$.
- **Coluna vezes linha:** $AB = \sum_k (\text{coluna } k \text{ de } A)(\text{linha } k \text{ de } B)$, uma soma de matrizes de posto 1. É a leitura que dá a SVD e, em Dirac, a relação de completeza.
- **Blocos:** divida as matrizes em blocos de tamanhos compatíveis e multiplique como se cada bloco fosse um número, respeitando a ordem. Os programas usam isso para aproveitar a memória rápida.
:::

:::story
Pela definição, multiplicar duas matrizes 2 × 2 custa 8 multiplicações. Em 1969, Volker Strassen mostrou que 7 bastam [@strassen1969]. Usado em blocos, o truque faz o custo de matrizes grandes crescer como $N^{2{,}81}$ em vez de $N^3$. Em 2022, um programa de aprendizado por reforço achou receitas ainda mais curtas para alguns tamanhos, como 4 × 4 em aritmética de dois elementos [@fawzi2022]. Ninguém sabe qual é o menor expoente possível.
:::

## Transposta, adjunta e traço

Três operações sobre uma única matriz aparecem em toda parte.

- A **transposta** $M^T$ troca linhas por colunas: $(M^T)_{ij} = M_{ji}$.
- A [[adjoint]] $M^\dagger$ faz isso e ainda conjuga: $(M^\dagger)_{ij} = M_{ji}^*$. É a transposta certa para números complexos.
- O [[trace]] é a soma da diagonal: $\mathrm{tr}\,M = \sum_i M_{ii}$.

Todas invertem ou giram a ordem de um produto:

:::eq adjoint-rules

:::deep Prova: o traço é cíclico
$\mathrm{tr}(AB) = \sum_i\sum_k A_{ik}B_{ki} = \sum_k\sum_i B_{ki}A_{ik} = \mathrm{tr}(BA)$. Só trocamos a ordem de duas somas de números.

Uma consequência: $\mathrm{tr}[A, B] = 0$ para matrizes finitas. Então a relação $[x, p] = i\hbar$, cujo lado direito tem traço diferente de zero, **não pode** ser obedecida por matrizes finitas. Posição e momento exigem dimensão infinita.
:::

## A inversa

A [[inverse-matrix]] $M^{-1}$ desfaz o que $M$ fez: $M^{-1}M = MM^{-1} = I$, em que $I$ é a identidade, com 1 na diagonal e 0 no resto. Só matrizes quadradas podem ter inversa, e nem todas têm: uma que achata o plano em uma reta não pode ser desfeita. No caso 2 × 2 existe uma fórmula que vale decorar:

:::eq inverse2

Troque a diagonal, inverta o sinal do resto e divida pelo [[determinant]]. A inversa de um produto também inverte a ordem, $(AB)^{-1} = B^{-1}A^{-1}$: para desfazer, comece pelo último passo.

:::check
A inversa de $\begin{pmatrix}2&1\\1&1\end{pmatrix}$ é $\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$, porque o determinante vale $2 - 1 = 1$. Confira a linha 1 vezes a coluna 1: $2\cdot1 + 1\cdot(-1) = 1$. Linha 1 vezes coluna 2: $2\cdot(-1) + 1\cdot2 = 0$.
:::

## O dicionário das matrizes

Volte a esta tabela sempre que um nome aparecer. As provas das propriedades estão nos próximos capítulos.

| Tipo | Definição | O que garante | Onde aparece |
| --- | --- | --- | --- |
| Diagonal | $M_{ij} = 0$ se $i \neq j$ | os autovalores são a própria diagonal | o hamiltoniano na base certa |
| Triangular | zero abaixo (ou acima) da diagonal | determinante é o produto da diagonal | eliminação de Gauss, LU |
| Simétrica | $M^T = M$ | se real, autovalores reais | molas, tensões, inércia |
| Hermitiana | $M^\dagger = M$ | autovalores reais, base ortonormal | grandezas que se medem |
| Antissimétrica | $M^T = -M$ | diagonal nula | rotações pequenas, campo magnético |
| Ortogonal | $M^TM = I$ | conserva comprimentos e ângulos | rotações e reflexões de um cristal |
| Unitária | $M^\dagger M = I$ | conserva a probabilidade | evolução no tempo, troca de base |
| Projetor | $P^2 = P = P^\dagger$ | autovalores 0 e 1 | medida, estados ocupados |
| Permutação | um único 1 por linha e coluna | é ortogonal | partículas idênticas |
| Nilpotente | $M^k = 0$ para algum $k$ | todos os autovalores são 0 | operadores que criam e destroem elétrons |
| Positiva definida | $\mathbf{v}^\dagger M\mathbf{v} > 0$ para todo $\mathbf{v} \neq \mathbf{0}$ | autovalores positivos | sobreposição $S$, estabilidade |
| Tridiagonal | só três diagonais | autovalores rápidos de achar | cadeia de átomos, poço em uma malha |
| Circulante | cada linha é a anterior deslocada | ondas planas são os autovetores | anel de átomos, teorema de Bloch |
| Estocástica | elementos $\ge 0$, colunas somam 1 | um autovalor é 1 | cadeias de Markov |
| Esparsa | quase tudo é zero | custo cresce com $N$, não com $N^2$ | tight binding com muitos átomos |

:::idea Toda matriz tem uma parte hermitiana
Qualquer matriz quadrada é uma soma única $M = A + iB$, com $A = (M + M^\dagger)/2$ e $B = (M - M^\dagger)/2i$ hermitianas. É o análogo de separar um número complexo em parte real e parte imaginária. As hermitianas fazem o papel dos números reais, e as unitárias, o dos números de módulo 1.
:::

## No computador

```python
import numpy as np
A = np.array([[0, -1], [1, 0]])
B = np.array([[1, 0], [0, -1]])
print(A @ B)              # produto de matrizes
print(A * B)              # cuidado: isto multiplica elemento a elemento
print(A.conj().T)         # adjunta
print(np.trace(A @ B), np.trace(B @ A))
print(np.linalg.inv(A))
```

O engano mais comum é usar `*` no lugar de `@`. O programa não reclama, e o resultado sai errado em silêncio.

## Exercícios

1. Mostre que a matriz que gira por $\theta$, com colunas $(\cos\theta, \sin\theta)$ e $(-\sin\theta, \cos\theta)$, é ortogonal.
2. Se $A$ e $B$ são hermitianas, quando $AB$ também é?
3. Calcule $\begin{pmatrix}1&1\\0&1\end{pmatrix}^{10}$.

:::deep Respostas
1. O produto da transposta pela matriz tem na diagonal $\cos^2\theta + \sin^2\theta = 1$, e fora dela $-\cos\theta\sin\theta + \sin\theta\cos\theta = 0$.
2. $(AB)^\dagger = B^\dagger A^\dagger = BA$. Só é igual a $AB$ quando as duas comutam.
3. $\begin{pmatrix}1&10\\0&1\end{pmatrix}$. Escreva a matriz como $I + N$, com $N^2 = 0$: então $(I + N)^{10} = I + 10N$.
:::

:::story
A palavra "matriz" é de James Sylvester, e as regras de conta foram organizadas por Arthur Cayley em 1858 [@cayley1858]. Em 1925, Werner Heisenberg chegou a uma multiplicação estranha, em que a ordem importava, ao tentar calcular intensidades de luz [@heisenberg1925]. Max Born reconheceu ali as matrizes que tinha aprendido na faculdade, e com Pascual Jordan escreveu a primeira mecânica quântica completa nessa linguagem [@bornjordan1925].
:::

## Teste o que ficou

:::quiz
? A segunda coluna de uma matriz 2 × 2 é (3, 4). O que isso diz?
+ Que (0, 1) é levado para (3, 4) | Certo. As colunas são os destinos dos vetores da base.
- Que (3, 4) é um autovetor | Isso depende da matriz inteira.
- Que o determinante é 12 | O determinante mistura as duas colunas.
? Qual é a adjunta de $ABC$?
- $A^\dagger B^\dagger C^\dagger$ | A ordem precisa ser invertida.
+ $C^\dagger B^\dagger A^\dagger$ | Isso. Vale também para a transposta e para a inversa.
- $CBA$ | Falta conjugar cada fator.
? Uma matriz é ao mesmo tempo hermitiana e unitária. Que autovalores ela pode ter?
- Qualquer número real | A parte unitária exige módulo 1.
+ Só 1 e −1 | Sim: reais e de módulo 1. As matrizes de Pauli são assim.
- Só 0 e 1 | Esses são os de um projetor.
:::
