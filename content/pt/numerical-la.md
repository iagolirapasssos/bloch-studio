---
lead: Um cálculo de materiais passa quase todo o tempo achando autovalores de matrizes. Este capítulo abre a caixa: como o computador arredonda, por que ele nunca resolve o polinômio característico e como achar 50 estados de uma matriz com um milhão de linhas sem escrevê-la.
- explicar o erro de arredondamento e evitar os casos perigosos
- descrever o método da potência, o QR e o de Lanczos
- escolher entre diagonalizar tudo e buscar poucos estados
- reconhecer esses métodos na entrada de um programa de DFT
---
## O computador arredonda

Um número real no computador tem 53 algarismos binários, cerca de 16 decimais. O erro relativo de cada operação é no máximo $1{,}1\times10^{-16}$ [@goldberg1991]. Parece nada, mas o número 0,1 já não cabe exatamente, e por isso $0{,}1 + 0{,}2$ dá $0{,}30000000000000004$.

O perigo é subtrair números quase iguais. Se dois números concordam em 12 algarismos, a diferença só tem 4 confiáveis. Energias de DFT são assim: a energia total do silício é de centenas de elétrons-volt, e o que interessa são diferenças de milésimos. É por isso que se pede uma convergência tão apertada.

Duas perguntas separadas decidem se um resultado presta:

- **O problema é sensível?** Quem responde é o [[condition-number]], e nenhum programa muda isso.
- **O algoritmo é estável?** Um bom algoritmo devolve a resposta exata de um problema quase igual ao seu.

Para matrizes hermitianas há uma ótima notícia: os autovalores são sempre bem condicionados. Um erro de tamanho $\epsilon$ na matriz desloca cada autovalor em no máximo $\epsilon$.

## O método da potência

A ideia mais simples: multiplique um vetor qualquer por $H$ muitas vezes, normalizando sempre. Na base de autovetores, a componente $n$ é multiplicada por $\lambda_n$ a cada vez. Depois de $k$ passos, a do maior autovalor em módulo domina, e o resto encolhe como

:::eq power-method

Se os dois maiores são 1 e 0,99, são precisos 460 passos para ganhar dois algarismos. O remédio é trocar a matriz: em $(H - \sigma I)^{-1}$, os autovalores são $1/(\lambda - \sigma)$, e o mais perto de $\sigma$ fica gigante. É a iteração inversa, que com um bom $\sigma$ converge em dois ou três passos.

## Todos os autovalores: o método QR

Para achar todos de uma vez, fatore $A_k = Q_kR_k$ e multiplique ao contrário:

:::eq qr-iteration

Cada passo é uma mudança de base ortogonal, então os autovalores não mudam. E a matriz vai ficando diagonal. Na prática, primeiro se reduz $A$ a uma forma tridiagonal, com só três diagonais, e depois se itera nela com deslocamentos. O custo total é de cerca de $10n^3$ operações: com $n = 1000$, segundos em um computador comum, e com $n = 100\,000$, um milhão de vezes mais. A história desses métodos está bem contada em uma revisão de Gene Golub e Henk van der Vorst [@golub2000].

:::check
Tome $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$. Um passo de QR dá $\begin{pmatrix}2{,}8&0{,}6\\0{,}6&1{,}2\end{pmatrix}$, e o segundo $\begin{pmatrix}2{,}976&0{,}220\\0{,}220&1{,}024\end{pmatrix}$. O traço continua 4, e a diagonal caminha para 3 e 1.
:::

## Poucos estados de uma matriz enorme

Um tight-binding com um milhão de átomos tem uma matriz de $10^{12}$ elementos, quase todos zero. Guarda-se só o que não é zero, em uma [[sparse-matrix]], e se faz uma única operação com ela: multiplicar por um vetor. Dela saem os vetores $v, Hv, H^2v, \ldots$, que formam o [[krylov-space]].

O método da potência usa só o último deles e joga o resto fora. Cornelius Lanczos propôs em 1950 aproveitar todos [@lanczos1950]: procure o melhor vetor **dentro** desse espaço, pelo princípio variacional. Ortogonalizando os vetores à medida que aparecem, a matriz nessa base sai tridiagonal:

:::eq lanczos-eq

:::sim krylov

Repare que os extremos do espectro convergem primeiro, e que um nível isolado converge muito mais depressa que níveis amontoados. O átomo diferente da simulação põe um nível fora da banda, em $-\sqrt{13} = -3{,}6056$, e 20 passos dão mais de seis algarismos. Ponha a energia dele em zero: na cadeia perfeita, 40 passos dão $-1{,}9987$ contra $-1{,}9998$. O miolo é o mais difícil, e quem quer estados no meio de um gap usa a iteração com deslocamento.

:::deep O defeito do Lanczos e como se conserta
Em aritmética exata, os vetores seriam ortogonais para sempre. Com arredondamento, assim que um autovalor converge, a direção dele volta a aparecer, e surgem cópias falsas do mesmo autovalor, os "fantasmas". Conserta-se reortogonalizando os vetores novos contra os antigos, ou recomeçando de tempos em tempos com os melhores vetores achados. É o que faz a biblioteca ARPACK, por trás do `eigsh` do SciPy.
:::

## Davidson e os programas de DFT

Em 1975, Ernest Davidson melhorou a receita para matrizes em que a diagonal domina, como as da química [@davidson1975]. Em vez de acrescentar $Hv$, calcula-se o resíduo $r = (H - \theta)v$, que diz o que ainda está errado, e cada componente é dividida por $\theta - H_{ii}$, uma estimativa barata da correção.

:::eq davidson-eq

Ondas planas de energia cinética alta têm diagonal grande, e a receita cai como uma luva para DFT. Quando você encontrar `diagonalization = 'david'` na entrada do Quantum ESPRESSO, ou "blocked Davidson" na saída do VASP, é disso que se trata. A escolha entre os métodos muda o tempo, e não a resposta. Se a resposta mudar, algum critério de convergência está frouxo.

## O que usar, e quando

| Problema | Tamanho | Método | SciPy / NumPy |
| --- | --- | --- | --- |
| $A\mathbf{x} = \mathbf{b}$ | até ~10 000 | LU | `numpy.linalg.solve` |
| $A\mathbf{x} = \mathbf{b}$, esparsa e positiva | milhões | gradiente conjugado | `scipy.sparse.linalg.cg` |
| todos os estados | até ~10 000 | tridiagonal + QR ou divisão e conquista | `numpy.linalg.eigh` |
| $H\mathbf{c} = ES\mathbf{c}$ | até ~10 000 | Cholesky e depois o de cima | `scipy.linalg.eigh(H, S)` |
| poucos estados | milhões | Lanczos, Davidson | `scipy.sparse.linalg.eigsh` |
| mínimos quadrados | qualquer | QR ou SVD | `numpy.linalg.lstsq` |

Os limites da coluna do meio são uma ordem de grandeza para um computador de mesa. A regra que vale sempre: use `eigh`, e não `eig`, se a matriz é hermitiana. É mais rápido, devolve autovalores reais em ordem e autovetores ortogonais.

```python
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sla
n = 1_000_000                      # um milhão de átomos em fila
H = sp.diags([-1.0, -1.0], [-1, 1], shape=(n, n), format="csr")
print(H.nnz)                       # só 1 999 998 números guardados
E, u = sla.eigsh(H[:2000, :2000], k=3, which="SA")
print(E)                           # três menores; exato: -2 cos(mπ/2001)
```

## Exercícios

1. Para $x$ pequeno, por que $1 - \cos x$ é ruim no computador, e que fórmula igual a ela é boa?
2. Quantas multiplicações por $H$ o método da potência pede para reduzir o erro mil vezes se $|\lambda_2/\lambda_1| = 0{,}9$?
3. Uma matriz hermitiana com $n = 20\,000$ leva 10 minutos para ser diagonalizada. Estime o tempo com $n = 40\,000$.

:::deep Respostas
1. Subtrai dois números quase iguais. Use $2\sin^2(x/2)$. Com $x = 10^{-8}$, a primeira dá 0 e a segunda, $5\times10^{-17}$.
2. $0{,}9^k = 10^{-3}$ dá $k = 66$.
3. O custo cresce com $n^3$: 8 vezes mais, 80 minutos, e 4 vezes mais memória.
:::

## Teste o que ficou

:::quiz
? Você quer os 20 estados mais baixos de um sistema com 500 mil orbitais. O que usar?
- Diagonalizar a matriz inteira | Ela teria 250 bilhões de elementos.
+ Lanczos ou Davidson com matriz esparsa | Certo. Só é preciso saber multiplicar por um vetor.
- Achar as raízes do polinômio característico | É instável já para matrizes de tamanho 20.
? Por que subtrair números quase iguais é perigoso?
+ Os algarismos em comum se cancelam, e sobram os que têm erro | Isso. O erro absoluto é o mesmo, e o relativo dispara.
- O computador não sabe subtrair | Cada subtração é feita com 16 algarismos.
- O resultado fica negativo | O sinal não é o problema.
? Dois métodos de diagonalização deram energias diferentes no mesmo cálculo de DFT. O que pensar?
- Um deles tem física melhor | Os dois resolvem a mesma equação.
- É normal, basta fazer a média | A média de dois números não convergidos não converge.
+ A convergência está frouxa em pelo menos um | Sim. Aperte o critério até concordarem.
:::
