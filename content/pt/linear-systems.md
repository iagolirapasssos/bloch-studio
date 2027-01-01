---
lead: Achar as correntes de um circuito, as forças em uma ponte ou os coeficientes de um orbital é sempre a mesma tarefa: resolver um sistema de equações lineares. Aqui você aprende a escrevê-lo como uma única equação de matriz, a resolvê-lo à mão e a dizer, antes de terminar, se a solução existe.
- escrever um sistema como $A\mathbf{x} = \mathbf{b}$
- resolver por eliminação de Gauss
- prever pelo posto se há uma, nenhuma ou infinitas soluções
- resolver equações em que a incógnita é uma matriz
---
## Muitas equações em uma só

Este sistema tem três equações e três incógnitas:

$$\begin{aligned} 2x + y - z &= 8\\ -3x - y + 2z &= -11\\ -2x + y + 2z &= -3 \end{aligned}$$

Separe os coeficientes, as incógnitas e o lado direito, e ele vira uma linha:

:::eq axb

Há duas maneiras de olhar para isso [@strang]. **Por linhas**, cada equação é um plano, e a solução é o ponto em que os três planos se cruzam. **Por colunas**, a pergunta é: que combinação das colunas de $A$ dá $\mathbf{b}$? A segunda é a mais útil. Ela diz logo que **existe solução exatamente quando $\mathbf{b}$ está no gerado das colunas**.

## Eliminação de Gauss

Três operações sobre as linhas não mudam a solução: trocar duas linhas, multiplicar uma linha por um número diferente de zero e somar a uma linha um múltiplo de outra [@hefferon]. Com elas, transforme a matriz em uma escada, com zeros embaixo. Depois suba resolvendo.

:::sim elim

:::steps O sistema acima, à mão
1. Escreva a matriz aumentada $\left(\begin{array}{rrr|r}2&1&-1&8\\-3&-1&2&-11\\-2&1&2&-3\end{array}\right)$.
? As letras não participam da conta. Só os números importam, cada um no seu lugar.
2. Some 3/2 da linha 1 à linha 2, e some a linha 1 à linha 3: $\left(\begin{array}{rrr|r}2&1&-1&8\\0&\tfrac12&\tfrac12&1\\0&2&1&5\end{array}\right)$.
? O número 2 no canto é o primeiro [[pivot]]. Os fatores foram escolhidos para zerar o que está embaixo dele.
3. Subtraia 4 vezes a linha 2 da linha 3: $\left(\begin{array}{rrr|r}2&1&-1&8\\0&\tfrac12&\tfrac12&1\\0&0&-1&1\end{array}\right)$.
? A escada está pronta. A última linha tem uma incógnita só.
4. Suba: $z = -1$; $\tfrac12y + \tfrac12z = 1$ dá $y = 3$; $2x + y - z = 8$ dá $x = 2$.
? Chama-se substituição para trás. Confira na segunda equação original: $-6 - 3 - 2 = -11$.
:::

Na simulação, abra "Pivô zero". O primeiro elemento é 0, e não dá para dividir por ele. A saída é trocar de linha. Os programas trocam sempre, escolhendo o maior número da coluna, porque um pivô minúsculo amplifica os erros de arredondamento.

:::care Um pivô pequeno estraga a conta
Resolva $10^{-4}x + y = 1$ e $x + y = 2$ guardando só três algarismos. A resposta certa é $x \approx 1$ e $y \approx 1$. Usando $10^{-4}$ como pivô, o fator é $10^4$, a segunda linha vira $-10^4y = -10^4$, sai $y = 1$ e, voltando, $x = 0$. Errado por 100%. Trocando as linhas antes, tudo dá certo.
:::

## Uma, nenhuma ou infinitas

O número de pivôs é o [[rank]] da matriz, $r$. Ele conta quantas equações dizem algo novo e, junto com o lado direito, decide tudo:

| Situação | Sinal na escada | Soluções |
| --- | --- | --- |
| posto igual ao número de incógnitas, sem contradição | um pivô em cada coluna | uma |
| linha $0 = c$, com $c \neq 0$ | o lado direito contradiz as linhas | nenhuma |
| colunas sem pivô, sem contradição | $n - r$ incógnitas livres | infinitas |

Compare "Infinitas" e "Nenhuma" na simulação: a matriz é a mesma, e só o último número do lado direito muda de 5 para 6.

Quando há infinitas soluções, elas têm sempre a mesma forma: **uma solução particular mais todas as soluções de $A\mathbf{x} = \mathbf{0}$** [@strang1993].

:::eq general-solution

:::check
No caso "Infinitas", a escada final diz $x - z = 2$ e $y + z = 1$. Com $z$ livre, $(x, y, z) = (2, 1, 0) + z\,(1, -1, 1)$. O vetor $(1, -1, 1)$ resolve o sistema com zeros do lado direito. Confira na primeira linha: $1 - 2 + 1 = 0$.
:::

:::idea O sistema com zero à direita é o que importa em quântica
$A\mathbf{x} = \mathbf{0}$ sempre tem a solução $\mathbf{x} = \mathbf{0}$, que não serve para nada. Ela só tem outra se $A$ não tiver inversa. A equação de Schrödinger em forma de matriz é $(H - E)\mathbf{c} = \mathbf{0}$, então as energias permitidas são os valores de $E$ que **estragam** a matriz $H - E$. O capítulo {ch:eigenvalues} parte daí.
:::

## Resolver sem inverter

Se $A$ tem inversa, a solução é $\mathbf{x} = A^{-1}\mathbf{b}$. No papel é bonito. Na prática, quase nunca se calcula a inversa, porque ela custa mais e erra mais. O que se guarda são os passos da eliminação. Eles formam duas matrizes triangulares:

:::eq lu

A $U$ é a escada. A $L$ guarda os fatores usados, com 1 na diagonal. Para o nosso sistema:

$$\begin{pmatrix}2&1&-1\\-3&-1&2\\-2&1&2\end{pmatrix} = \begin{pmatrix}1&0&0\\-\tfrac32&1&0\\-1&4&1\end{pmatrix}\begin{pmatrix}2&1&-1\\0&\tfrac12&\tfrac12\\0&0&-1\end{pmatrix}$$

Com $L$ e $U$ prontas, cada lado direito novo custa só duas substituições: desça em $L\mathbf{y} = \mathbf{b}$, suba em $U\mathbf{x} = \mathbf{y}$. Fatorar custa cerca de $\tfrac23n^3$ operações, e cada solução, cerca de $2n^2$. Para $n = 1000$, são 670 milhões contra 2 milhões.

## Equações em que a incógnita é uma matriz

O mesmo raciocínio resolve equações com matrizes inteiras. A regra é uma só: **multiplique sempre do mesmo lado, nos dois membros**.

| Equação | Solução | Cuidado |
| --- | --- | --- |
| $AX = B$ | $X = A^{-1}B$ | $BA^{-1}$ está errado |
| $XA = B$ | $X = BA^{-1}$ | é $A^TX^T = B^T$ disfarçada |
| $AXB = C$ | $X = A^{-1}CB^{-1}$ | cada inversa do seu lado |
| $X = A + BX$ | $X = (I - B)^{-1}A$ | junte os $X$ à esquerda |
| $AX + XB = C$ | sistema de $n^2$ equações (Sylvester) | não dá para isolar $X$ |

:::steps Resolver $AX = B$ e achar a inversa
1. Tome $A = \begin{pmatrix}1&2\\3&5\end{pmatrix}$ e procure $X$ com $AX = I$. Escreva $\left(\begin{array}{rr|rr}1&2&1&0\\3&5&0&1\end{array}\right)$.
? São dois sistemas com a mesma matriz. As duas colunas da direita andam juntas na eliminação.
2. Linha 2 menos 3 vezes a linha 1: $\left(\begin{array}{rr|rr}1&2&1&0\\0&-1&-3&1\end{array}\right)$.
? O pivô $-1$ mostra que a matriz tem inversa.
3. Troque o sinal da linha 2 e subtraia 2 vezes ela da linha 1: $\left(\begin{array}{rr|rr}1&0&-5&2\\0&1&3&-1\end{array}\right)$.
? Quando a esquerda vira a identidade, a direita é a inversa. A fórmula 2 × 2 dá o mesmo, com determinante $-1$.
:::

## Um circuito, do desenho à resposta

Duas malhas dividem um resistor de $2\ \Omega$. A primeira tem mais $4\ \Omega$ e uma bateria de $10\ \mathrm{V}$. A segunda tem mais $3\ \Omega$ e uma bateria de $5\ \mathrm{V}$ no sentido contrário ao da corrente. A lei das malhas dá

$$\begin{pmatrix}6&-2\\-2&5\end{pmatrix}\begin{pmatrix}I_1\\I_2\end{pmatrix} = \begin{pmatrix}10\\-5\end{pmatrix} \;\Rightarrow\; \begin{pmatrix}I_1\\I_2\end{pmatrix} = \frac{1}{26}\begin{pmatrix}5&2\\2&6\end{pmatrix}\begin{pmatrix}10\\-5\end{pmatrix} = \begin{pmatrix}1{,}54\\-0{,}38\end{pmatrix}\ \mathrm{A}$$

O sinal negativo só diz que a segunda corrente anda ao contrário do que foi suposto. Note a forma da matriz: na diagonal, a soma das resistências de cada malha; fora dela, a resistência compartilhada, com sinal trocado. Ela é simétrica. O hamiltoniano de uma molécula tem a mesma cara, com energias de átomos na diagonal e ligações fora dela.

```python
import numpy as np, scipy.linalg as la
A = np.array([[2., 1, -1], [-3, -1, 2], [-2, 1, 2]])
b = np.array([8., -11, -3])
print(np.linalg.solve(A, b))          # [ 2.  3. -1.]
fator = la.lu_factor(A)               # fatora uma vez
print(la.lu_solve(fator, b))          # e reusa para cada b
print(np.linalg.matrix_rank(A))       # 3
```

## Exercícios

1. Para que valor de $k$ o sistema $x + 2y = 3$, $2x + ky = 7$ não tem solução?
2. Resolva $x + y + z = 6$, $y + z = 5$, $x - z = -2$.
3. Isole $X$ em $2X + AX = B$.

:::deep Respostas
1. $k = 4$. A eliminação dá $(k - 4)y = 1$, que é impossível quando $k = 4$.
2. Primeira menos segunda: $x = 1$. Terceira: $z = 3$. Segunda: $y = 2$.
3. $X = (2I + A)^{-1}B$. O número 2 vira $2I$, porque não se soma número com matriz.
:::

## Teste o que ficou

:::quiz
? Um sistema tem 5 incógnitas e posto 3, sem contradição. Quantas incógnitas ficam livres?
+ 2 | Certo. São 5 − 3.
- 3 | Esse é o número de pivôs.
- Nenhuma | Seria preciso posto 5.
? Você vai resolver $A\mathbf{x} = \mathbf{b}$ para mil vetores $\mathbf{b}$. O que fazer?
- Refazer a eliminação mil vezes | Os mesmos fatores seriam recalculados.
+ Fatorar A = LU uma vez e fazer duas substituições por vetor | Isso. A parte cara é feita uma vez só.
- Calcular a inversa, que é mais precisa | Ela custa mais e costuma ser menos precisa.
? Em $XA = B$, com $A$ inversível, quem é $X$?
- $A^{-1}B$ | Isso resolve $AX = B$.
+ $BA^{-1}$ | Sim. O $A$ está à direita, e a inversa entra pela direita.
- $B/A$ | Divisão de matrizes não está definida, porque o lado importa.
:::
