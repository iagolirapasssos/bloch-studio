---
lead: Dois elétrons não vivem em dois espaços lado a lado. Vivem em um espaço só, muito maior, feito do produto dos dois. É aqui que nascem o emaranhamento, a tabela-verdade do computador quântico e a razão pela qual a física de muitos elétrons é tão difícil.
- calcular produtos de Kronecker de vetores e matrizes
- montar o hamiltoniano de dois sistemas juntos
- reconhecer um estado emaranhado pela SVD
- calcular um traço parcial
---
## Bras: os vetores que medem

Antes do produto, uma ideia curta que a notação de Dirac usa o tempo todo. Uma linha de números é uma máquina que recebe uma coluna e devolve um número. O conjunto dessas máquinas lineares é o [[dual-space]], e ele tem a mesma dimensão do original [@zw805bk].

Com um produto interno, cada vetor ganha a sua máquina: a coluna $|v\rangle$ vira a linha $\langle v|$, com os números conjugados, e aplicá-la a $|w\rangle$ é calcular $\langle v|w\rangle$. Na matéria condensada, o par mais famoso são os vetores da rede direta e os da [[reciprocal-lattice|rede recíproca]]: um é o dual do outro.

## Juntar dois sistemas

Uma moeda tem dois resultados. Duas moedas têm quatro: CC, CK, KC, KK. Os números de possibilidades **se multiplicam**. Com espaços vetoriais é igual: se o primeiro sistema tem base $e_i$, com $m$ vetores, e o segundo $f_j$, com $n$, o [[tensor-product]] tem base $e_i \otimes f_j$, com $mn$ [@axler2024].

Em números, usa-se o produto de Kronecker: cada elemento da primeira matriz é multiplicado pela segunda matriz inteira.

:::eq kron

:::steps Dois vetores e duas matrizes
1. $\begin{pmatrix}1\\2\end{pmatrix}\otimes\begin{pmatrix}3\\4\end{pmatrix} = \begin{pmatrix}1\cdot3\\1\cdot4\\2\cdot3\\2\cdot4\end{pmatrix} = \begin{pmatrix}3\\4\\6\\8\end{pmatrix}$.
? A ordem importa: trocar os dois dá $(3, 6, 4, 8)$.
2. $\sigma_z \otimes I = \mathrm{diag}(1, 1, -1, -1)$ e $I \otimes \sigma_z = \mathrm{diag}(1, -1, 1, -1)$.
? A primeira mede o primeiro spin e ignora o segundo. A segunda faz o contrário.
3. O produto delas é $\sigma_z \otimes \sigma_z = \mathrm{diag}(1, -1, -1, 1)$.
? Vale $+1$ quando os spins concordam: é a energia do modelo de Ising, com o sinal trocado.
:::

Três regras bastam para quase tudo:

:::eq kron-rules

A primeira diz que cada matriz age no seu lado. A última diz por que duas partes que não interagem têm energias que se somam: se $H = H_1 \otimes I + I \otimes H_2$, os autovalores são $E_i + E'_j$.

:::idea Uma rede quadrada é um produto
O elétron que salta em uma rede quadrada pode andar em $x$ ou em $y$, sem que um movimento atrapalhe o outro. A matriz é $H = T \otimes I + I \otimes T$, com $T$ a matriz da cadeia. As energias são somas: $E = 2t\cos k_xa + 2t\cos k_ya$. Você acabou de resolver um cristal de duas dimensões com uma conta de uma.
:::

## Estados que não se separam

Nem todo vetor de $V \otimes W$ é um produto $a \otimes b$. Um produto tem $m + n - 1$ números livres, e o espaço tem $mn$. A maioria dos estados é soma de produtos e não pode ser escrita de outro jeito. Eles são [[entanglement|emaranhados]].

O teste usa o que você já sabe. Arrume os coeficientes $c_{ij}$ em uma matriz e calcule a [[svd]]. O resultado é a decomposição de Schmidt [@tongtqm5]:

:::eq schmidt

Se só um $\sigma$ é diferente de zero, o estado é um produto. Se há dois ou mais, há emaranhamento, e ele é máximo quando todos são iguais.

:::check
Para $\tfrac{1}{\sqrt2}(|00\rangle + |11\rangle)$, a matriz é $\tfrac{1}{\sqrt2}\begin{pmatrix}1&0\\0&1\end{pmatrix}$, com $\sigma = 0{,}71$ e $0{,}71$: emaranhamento máximo. Para $\tfrac12(|00\rangle + |01\rangle + |10\rangle + |11\rangle)$, a matriz é $\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$, de posto 1: é só $\tfrac{1}{\sqrt2}(|0\rangle + |1\rangle)$ duas vezes, sem emaranhamento algum.
:::

## Olhar só para uma parte

Se você só tem acesso ao primeiro sistema, some sobre todos os estados do segundo. É o [[partial-trace]]:

:::eq partial-trace-eq

Com o estado emaranhado de antes, sobra $\tfrac12I$: metade de chance para cada resultado, qualquer que seja a direção da medida. O par está em um estado perfeitamente definido, e cada membro, visto sozinho, parece puro acaso. O capítulo {ch:density-matrix} tira daí a entropia de emaranhamento.

## A parede exponencial

Dez spins pedem $2^{10} = 1024$ números. Cinquenta pedem $2^{50} \approx 10^{15}$, que não cabem na memória de um supercomputador comum: a 16 bytes cada um, são 18 petabytes. Com 300, haveria mais coeficientes que átomos no universo visível.

Toda a parte de DFT deste livro, que começa em {ch:many-body}, existe para contornar essa parede: em vez da função de onda de todos os elétrons, usa-se a densidade, que mora no espaço comum de três dimensões.

## Exercícios

1. Calcule $\sigma_x \otimes \sigma_x$ e diga o que ela faz com $|00\rangle$.
2. O estado $\tfrac{1}{\sqrt2}(|00\rangle + |01\rangle)$ é emaranhado?
3. $H_1$ tem energias 0 e 1; $H_2$ tem 0 e 3. Quais são as energias do conjunto sem interação?

:::deep Respostas
1. É a matriz 4 × 4 com 1 na antidiagonal. Ela vira os dois spins: $|00\rangle \to |11\rangle$.
2. Não: é $|0\rangle \otimes \tfrac{1}{\sqrt2}(|0\rangle + |1\rangle)$.
3. 0, 1, 3 e 4.
:::

## Teste o que ficou

:::quiz
? Um sistema tem 3 estados e outro tem 4. Quantos números descrevem um estado do conjunto?
- 7 | As dimensões se multiplicam, não se somam.
+ 12 | Certo. Um para cada par de estados.
- 81 | Isso seria 3 elevado a 4: quatro sistemas de 3 estados.
? Como saber se um estado de dois sistemas é emaranhado?
+ Pelo posto da matriz dos coeficientes: maior que 1, há emaranhamento | Isso. É a decomposição de Schmidt.
- Contando quantos coeficientes não são zero | Quatro coeficientes iguais dão um estado de produto.
- Medindo a energia | O emaranhamento é uma propriedade do estado, não da energia.
? O que faz a matriz $I \otimes A$?
- Age nos dois sistemas | A identidade deixa o primeiro como está.
- Age só no primeiro | Esse seria A ⊗ I.
+ Age só no segundo | Sim. A posição no produto diz a quem ela se dirige.
:::
