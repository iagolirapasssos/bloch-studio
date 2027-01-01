---
lead: Um único número diz se uma matriz pode ser desfeita, quanto ela estica volumes e se um conjunto de vetores é independente. O mesmo número, escrito com orbitais no lugar de números, impede dois elétrons de ocuparem o mesmo estado.
- calcular determinantes 2 × 2, 3 × 3 e maiores
- explicar o determinante como fator de volume com sinal
- usar as propriedades para evitar contas longas
- ligar o determinante ao princípio de Pauli
---
## Área com sinal

Uma matriz 2 × 2 leva o quadrado de lado 1 a um paralelogramo. A área dele é o [[determinant]]:

:::eq det2

:::sim grid2d

Compare os exemplos. A rotação tem determinante 1: gira sem mudar área. O cisalhamento também, porque só empurra. A reflexão tem $-1$: a área é a mesma, mas a letra F ficou do avesso. Na projeção, o quadrado foi achatado em um segmento, a área é zero e **não há volta**.

:::idea A pergunta que o determinante responde
$\det M \neq 0$ quer dizer, ao mesmo tempo: $M$ tem inversa, as colunas são independentes, o posto é máximo e $M\mathbf{x} = \mathbf{b}$ tem uma única solução. $\det M = 0$ nega tudo de uma vez.
:::

## Três propriedades que definem tudo

O determinante é a **única** função das colunas que obedece a três regras [@axler2024]:

- **É linear em cada coluna.** Dobrar uma coluna dobra o volume.
- **Muda de sinal quando duas colunas trocam de lugar.** Por isso é zero quando duas colunas são iguais: trocá-las não muda nada, e o único número igual ao seu oposto é zero.
- **A identidade tem determinante 1.** O cubo de lado 1 tem volume 1.

Delas sai a fórmula geral, uma soma sobre todas as permutações $\pi$ dos números de 1 a $n$:

:::eq leibniz

O sinal é $+1$ se a permutação se faz com um número par de trocas e $-1$ se for ímpar. Para $n = 3$ são 6 parcelas. Para $n = 20$ são $2{,}4\times10^{18}$. Ninguém calcula assim, mas a fórmula reaparece inteira na física dos elétrons.

## Como calcular

**Por cofatores**, para matrizes pequenas ou com muitos zeros. Escolha uma linha, multiplique cada elemento pelo determinante do que sobra ao riscar a sua linha e a sua coluna, e alterne os sinais $+\,-\,+$:

$$\begin{aligned}\det\begin{pmatrix}2&1&-1\\-3&-1&2\\-2&1&2\end{pmatrix} &= 2\begin{vmatrix}-1&2\\1&2\end{vmatrix} - 1\begin{vmatrix}-3&2\\-2&2\end{vmatrix} + (-1)\begin{vmatrix}-3&-1\\-2&1\end{vmatrix} \\ &= 2(-4) - (-2) - (-5) = -1\end{aligned}$$

**Por eliminação**, para todas as outras. Somar a uma linha um múltiplo de outra não muda o determinante, trocar duas linhas muda o sinal, e o determinante de uma triangular é o produto da diagonal:

:::check
No capítulo {ch:linear-systems}, esta mesma matriz virou uma escada com pivôs $2$, $\tfrac12$ e $-1$, sem trocas. O produto é $-1$, igual ao dos cofatores.
:::

## O que fazer com produtos e somas

:::eq det-rules

A primeira regra é quase óbvia pela geometria: se $B$ multiplica volumes por 3 e $A$ por 2, fazer as duas multiplica por 6. Dela saem as outras. A última merece atenção: **não existe regra para a soma**, e $\det(A + B)$ não é $\det A + \det B$ [@hefferon].

:::steps Usar propriedades em vez de força
1. Calcule $D = \det\begin{pmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{pmatrix}$.
? É o determinante de Vandermonde. Ele aparece ao ajustar um polinômio a pontos.
2. Se $a = b$, duas colunas ficam iguais e $D = 0$. O mesmo vale para $a = c$ e $b = c$.
? Logo $D$ é divisível por $(b-a)$, por $(c-a)$ e por $(c-b)$.
3. $D$ tem grau 3, e o produto dos três fatores também. Então $D = K(b-a)(c-a)(c-b)$.
? O termo da diagonal é $b\,c^2$, com coeficiente 1, e no produto ele também aparece com 1. Logo $K = 1$.
:::

## Regra de Cramer e a inversa pelos cofatores

A solução de $A\mathbf{x} = \mathbf{b}$ pode ser escrita só com determinantes. Seja $A_i$ a matriz $A$ com a coluna $i$ trocada por $\mathbf{b}$:

:::eq cramer

A inversa também: $A^{-1} = C^T/\det A$, em que $C$ é a matriz dos cofatores. São fórmulas excelentes para **demonstrar** e péssimas para calcular: para $n = 10$, a eliminação é mais de cem mil vezes mais rápida que Cramer por cofatores. Use Cramer em 2 × 2, em 3 × 3 e quando houver letras em vez de números.

:::deep Por que a regra de Cramer funciona
Escreva $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \dots$, em que $\mathbf{a}_j$ são as colunas de $A$. Ponha $\mathbf{b}$ no lugar da coluna 1 e use a linearidade:

$$\det(\mathbf{b}, \mathbf{a}_2, \dots) = x_1\det(\mathbf{a}_1, \mathbf{a}_2, \dots) + x_2\det(\mathbf{a}_2, \mathbf{a}_2, \dots) + \dots = x_1\det A$$

Todas as parcelas, menos a primeira, têm duas colunas iguais e se anulam.
:::

## O determinante e os elétrons

Aqui a matemática encontra a química. Trocar dois elétrons tem que inverter o sinal da função de onda, e isso é o [[pauli-principle]]. O determinante faz isso de graça. Heisenberg e Dirac já tinham escrito isso em 1926. Em 1929, John Slater fez do determinante a ferramenta para vários elétrons, e ele ficou com o seu nome [@slater1929]:

:::eq slater2

Cada linha é um elétron, cada coluna é um orbital. Trocar os elétrons troca as linhas, e o sinal vira. Pôr os dois no mesmo orbital faz duas colunas iguais, e a função de onda é zero: a situação não existe. O capítulo {ch:identical-particles} usa isso o tempo todo.

O volume da célula de um cristal também é um determinante, com os três vetores da rede nas colunas: $V_c = |\det(\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3)|$.

## Exercícios

1. Uma matriz 3 × 3 tem determinante 5. Qual é o de $2A$? E o de $A^{-1}$?
2. Mostre que uma matriz ortogonal tem determinante $\pm1$.
3. Os vetores primitivos da rede cfc são $\frac{a}{2}(0,1,1)$, $\frac{a}{2}(1,0,1)$ e $\frac{a}{2}(1,1,0)$. Qual é o volume da célula?

:::deep Respostas
1. $2^3\cdot5 = 40$, porque cada uma das três colunas dobra. O da inversa é $1/5$.
2. De $M^TM = I$ sai $(\det M)^2 = 1$. O sinal $+$ é de uma rotação, e o $-$, de uma reflexão, sozinha ou combinada com uma rotação, como a inversão.
3. O determinante dos inteiros vale 2, e o fator é $(a/2)^3$. Logo $V = a^3/4$: um quarto do cubo, como se espera de quatro pontos por cubo.
:::

## Teste o que ficou

:::quiz
? $\det A = 0$. O que se pode dizer de $A\mathbf{x} = \mathbf{0}$?
- Não tem solução | O vetor nulo é sempre solução.
- Só tem a solução nula | Isso vale quando o determinante não é zero.
+ Tem infinitas soluções | Certo. É essa a condição que dá as energias em quântica.
? Trocar duas linhas de uma matriz faz o quê com o determinante?
+ Muda o sinal | Isso. É a mesma regra que a troca de dois elétrons obedece.
- Nada | Isso acontece ao somar a uma linha um múltiplo de outra.
- Zera | Zero exigiria linhas dependentes.
? $\det A = 2$ e $\det B = 3$, matrizes 2 × 2. Quanto vale $\det(A + B)$?
- 5 | O determinante não respeita somas.
- 6 | Esse é o do produto AB.
+ Não dá para saber | Sim. Depende das matrizes, e não só dos determinantes.
:::
