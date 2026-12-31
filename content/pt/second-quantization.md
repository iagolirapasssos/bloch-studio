---
lead: Em vez de perguntar "onde está o elétron número 7?", pergunte "quantos elétrons há neste estado?". Essa mudança de pergunta simplifica tanto a física de muitas partículas que quase todo artigo da área começa por ela.
- usar operadores de criação e destruição de férmions
- ler e escrever um hamiltoniano de tight binding em segunda quantização
- resolver o modelo de Hubbard com dois átomos
- explicar de onde vem o antiferromagnetismo
---
## Contar em vez de nomear

O determinante de Slater numera os elétrons e depois embaralha os números para apagá-los. É trabalho jogado fora. Basta dizer que estados estão ocupados: $|1, 0, 1, 1, 0, \ldots\rangle$ quer dizer "um elétron no estado 1, nenhum no 2, um no 3, um no 4". Esse é o [[fock-space]], com um rótulo $n_i$ para cada estado [@mora]. Para férmions, $n_i$ é 0 ou 1.

O operador $\hat c_i^\dagger$ põe um elétron no estado $i$, e $\hat c_i$ tira. São os $\hat a^\dagger$ e $\hat a$ do oscilador, com uma diferença: a ordem muda o sinal, como manda Pauli. Pascual Jordan e Eugene Wigner acharam a regra em 1928 [@jordan1928]:

:::eq anticomm

As chaves são o anticomutador, $\{A, B\} = AB + BA$. Com $i = j$, a segunda dá $\hat c_i^\dagger\hat c_i^\dagger = 0$: criar duas vezes no mesmo estado dá zero. O princípio de Pauli virou uma linha de álgebra.

| | Bósons | Férmions |
| --- | --- | --- |
| ocupação | $0, 1, 2, 3, \ldots$ | $0, 1$ |
| regra | $[\hat a_i, \hat a_j^\dagger] = \delta_{ij}$ | $\{\hat c_i, \hat c_j^\dagger\} = \delta_{ij}$ |
| trocar dois | $\hat a_1^\dagger\hat a_2^\dagger = \hat a_2^\dagger\hat a_1^\dagger$ | $\hat c_1^\dagger\hat c_2^\dagger = -\hat c_2^\dagger\hat c_1^\dagger$ |
| contar | $\hat n_i = \hat a_i^\dagger\hat a_i$ | $\hat n_i = \hat c_i^\dagger\hat c_i$ |

:::steps Em matrizes
1. Com um estado só, a base é $|0\rangle, |1\rangle$, e $c = \begin{pmatrix}0&1\\0&0\end{pmatrix}$, $c^\dagger = \begin{pmatrix}0&0\\1&0\end{pmatrix}$.
? Confira: $cc^\dagger + c^\dagger c = I$ e $c^2 = 0$.
2. Com dois estados, $c_1 = c \otimes I$ e $c_2 = \sigma_z \otimes c$.
? A $\sigma_z$ conta se há alguém no estado 1 e troca o sinal. Sem ela, os operadores comutariam em vez de anticomutar.
3. $c_1c_2 = c\sigma_z \otimes c$ e $c_2c_1 = \sigma_zc \otimes c$. Como $\sigma_zc = -c\sigma_z$, a soma é zero.
? É a transformação de Jordan-Wigner, usada até hoje para pôr elétrons em computadores quânticos.
:::

## Todo operador nesta escrita

Um operador que age em um elétron por vez, como a energia cinética, vira "tire de $j$ e ponha em $i$, com amplitude $h_{ij}$". A repulsão envolve dois: tira dois e põe dois.

:::eq second-h

O número $h_{ij}$ é o mesmo elemento de matriz de sempre. A novidade é que a fórmula vale para **qualquer** número de elétrons, sem mudar uma vírgula.

O tight binding do grafeno, por exemplo, se escreve $\hat H = t\sum_{\langle ij\rangle\sigma}(\hat c_{i\sigma}^\dagger\hat c_{j\sigma} + \hat c_{j\sigma}^\dagger\hat c_{i\sigma})$, em que $\langle ij\rangle$ quer dizer "vizinhos" e $\sigma$ é o spin. Sem repulsão, basta diagonalizar a matriz pequena $h_{ij}$ e encher os níveis de baixo para cima.

:::deep Mudar de base muda os operadores
Se $|k\rangle = \sum_n U_{nk}|n\rangle$, então $\hat c_k^\dagger = \sum_n U_{nk}\hat c_n^\dagger$: os operadores de criação se transformam como os kets. Para uma cadeia, $\hat c_k^\dagger = \tfrac{1}{\sqrt N}\sum_n e^{ikna}\hat c_n^\dagger$, e o hamiltoniano vira $\sum_k E(k)\,\hat c_k^\dagger\hat c_k$. Diagonalizar é achar os operadores em que $\hat H$ só conta. As regras de anticomutação continuam valendo porque $U$ é unitária.
:::

## O modelo de Hubbard

Guarde da repulsão só o pedaço maior, o de dois elétrons no mesmo átomo. Sobram dois números, $t$ e $U$ [@hubbard1963]:

:::eq hubbard-eq

Parece inofensivo, e ninguém sabe resolvê-lo em duas dimensões. Com dois átomos e dois elétrons, dá para fazer à mão.

:::steps Dois átomos, dois elétrons
1. Com spin total zero há três estados: o singleto com um elétron em cada átomo, $|s\rangle$, e os dois com o par em um átomo só, $|20\rangle$ e $|02\rangle$.
? O tripleto não pode saltar, porque Pauli proíbe. A sua energia é zero.
2. Com $|+\rangle = (|20\rangle + |02\rangle)/\sqrt2$, a matriz entre $|s\rangle$ e $|+\rangle$ é $\begin{pmatrix}0&-2t\\-2t&U\end{pmatrix}$.
? O fator 2 vem das duas maneiras de saltar e das duas parcelas do singleto.
3. $E = \tfrac12\left(U - \sqrt{U^2 + 16t^2}\right)$. Com $U = 4t$, $E = -0{,}83\,t$.
? É a fórmula dos dois níveis.
4. Com $U \gg t$: $E \approx -4t^2/U$. O singleto fica abaixo do tripleto por $J = 4t^2/U$.
? Só spins opostos podem fazer a visita rápida ao vizinho que baixa a energia. Daí o antiferromagnetismo de tantos óxidos.
:::

:::sim dimer

Acompanhe a primeira leitura enquanto aumenta $U$. Em $U = 0$, os elétrons dividem o mesmo átomo metade do tempo. Em $U = 12t$, menos de 3%. Eles deixaram de ser uma nuvem compartilhada e viraram dois ímãs, um em cada átomo. Em um cristal, essa passagem transforma um metal em isolante: é o isolante de Mott, que a teoria de bandas sozinha não prevê.

## Exercícios

1. Mostre que $\hat n_i^2 = \hat n_i$ para férmions.
2. O que é $\hat c_2^\dagger\hat c_1\,|1, 0\rangle$? E $\hat c_2^\dagger\hat c_1\,|1, 1\rangle$?
3. Quantos estados tem o modelo de Hubbard com 16 átomos, e quantos com 8 elétrons ↑ e 8 ↓?

:::deep Respostas
1. $\hat c^\dagger\hat c\hat c^\dagger\hat c = \hat c^\dagger(1 - \hat c^\dagger\hat c)\hat c = \hat c^\dagger\hat c$, porque $\hat c\hat c = 0$. Logo os autovalores são 0 e 1.
2. $|0, 1\rangle$, e zero: o estado 2 já está ocupado.
3. $4^{16} \approx 4{,}3\times10^9$. Com os números fixos, $\binom{16}{8}^2 = 1{,}66\times10^8$. É perto do limite do que o Lanczos resolve em um bom computador.
:::

## Teste o que ficou

:::quiz
? O que faz o termo $t\,\hat c_3^\dagger\hat c_2$?
- Cria um elétron em 2 e destrói em 3 | É o contrário: leia da direita para a esquerda.
+ Leva um elétron do estado 2 para o 3 | Certo. Se 2 está vazio ou 3 está cheio, dá zero.
- Conta os elétrons em 2 e 3 | Contar pede o mesmo índice nos dois.
? Por que dois spins vizinhos opostos têm energia menor no modelo de Hubbard?
+ Porque podem saltar um para o outro por um instante | Isso. Com spins iguais, Pauli fecha a porta.
- Porque se atraem como ímãs | Não há força magnética no modelo.
- Porque U é negativo | U é uma repulsão, positiva.
? Quando a teoria de bandas basta?
- Sempre | Ela erra nos isolantes de Mott.
- Quando U é muito maior que t | É aí que ela falha.
+ Quando a repulsão local é pequena diante da largura da banda | Sim. É o caso do silício e do grafeno, em boa aproximação.
:::
