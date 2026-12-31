---
lead: Fatorar um número revela do que ele é feito. Fatorar uma matriz também. Este capítulo reúne as fatorações que todo programa científico usa, e demora na mais poderosa delas, a decomposição em valores singulares, que funciona para qualquer matriz.
- escolher a fatoração certa para cada problema
- explicar a SVD como rotação, escala e rotação
- aproximar uma matriz por outra de posto menor
- calcular o número de condição e dizer o que ele ameaça
---
## O mapa das fatorações

| Nome | Forma | Exige | Serve para |
| --- | --- | --- | --- |
| LU | $PA = LU$ | quadrada | resolver $A\mathbf{x} = \mathbf{b}$ |
| Cholesky | $A = LL^\dagger$ | hermitiana e positiva | o mesmo, com metade do custo; $H\mathbf{c} = ES\mathbf{c}$ |
| QR | $A = QR$ | qualquer | mínimos quadrados, ortogonalizar, autovalores |
| Espectral | $A = U\Lambda U^\dagger$ | normal: $AA^\dagger = A^\dagger A$ | energias e estados, funções de matriz |
| Schur | $A = UTU^\dagger$ | quadrada | autovalores de matrizes sem simetria |
| SVD | $A = U\Sigma V^\dagger$ | nada | posto, compressão, emaranhamento |
| Polar | $A = UP$ | quadrada | separar rotação de deformação |

Aqui $L$ é triangular inferior, $R$ e $T$ são triangulares superiores, $P$ em $PA$ é uma permutação e, na polar, $P$ é positiva. As matrizes $U$, $V$ e $Q$ têm colunas ortonormais.

:::steps Cholesky à mão
1. Tome $A = \begin{pmatrix}4&2\\2&5\end{pmatrix}$ e procure $L = \begin{pmatrix}a&0\\b&c\end{pmatrix}$ com $LL^T = A$.
? É a raiz quadrada triangular de uma matriz positiva.
2. $LL^T = \begin{pmatrix}a^2&ab\\ab&b^2 + c^2\end{pmatrix}$. Logo $a = 2$, $b = 1$ e $c = \sqrt{5 - 1} = 2$.
? Resolve-se em ordem, sem voltar.
3. Se no lugar do 5 houvesse um 0,5, seria preciso $\sqrt{0{,}5 - 1}$.
? A raiz de um negativo denuncia que a matriz não é positiva. É o teste que os programas usam.
:::

## A decomposição em valores singulares

Autovalores pedem uma matriz quadrada e bem comportada. A [[svd]] não pede nada: **toda** matriz, de qualquer formato, é uma rotação, uma escala ao longo dos eixos e outra rotação [@axler2024; @strang1993]:

:::eq svd-eq

Os números $\sigma_i \ge 0$, em ordem decrescente, são os valores singulares. A segunda forma diz tudo: a matriz é uma soma de parcelas simples, cada uma uma coluna vezes uma linha, e a mais importante vem primeiro. O posto é o número de $\sigma_i$ diferentes de zero.

:::deep De onde ela vem
A matriz $A^\dagger A$ é hermitiana, e os seus autovalores não são negativos, porque $\langle v|A^\dagger Av\rangle = \|Av\|^2$. Tome a base ortonormal $v_i$ de autovetores dela, com autovalores $\sigma_i^2$, e defina $u_i = Av_i/\sigma_i$ quando $\sigma_i \neq 0$.

Os $u_i$ também são ortonormais: $\langle u_i|u_j\rangle = \langle v_i|A^\dagger Av_j\rangle/(\sigma_i\sigma_j) = \delta_{ij}$. Então $Av_i = \sigma_iu_i$ para todo $i$, e multiplicar por $\sum_i v_iv_i^\dagger = I$ dá a soma.
:::

:::steps A SVD de uma matriz pequena
1. Tome $A = \begin{pmatrix}3&0\\4&5\end{pmatrix}$. Calcule $A^TA = \begin{pmatrix}25&20\\20&25\end{pmatrix}$.
? Uma matriz sem simetria virou uma simétrica.
2. Os autovalores são $45$ e $5$. Logo $\sigma_1 = 3\sqrt5 = 6{,}71$ e $\sigma_2 = \sqrt5 = 2{,}24$.
? O produto é $15$, igual ao módulo do determinante.
3. $v_1 = (1, 1)/\sqrt2$ e $u_1 = Av_1/\sigma_1 = (3, 9)/(\sqrt2\cdot3\sqrt5) = (1, 3)/\sqrt{10}$.
? O círculo de raio 1 vira uma elipse com semieixos 6,71 e 2,24, e $u_1$ é a direção do maior.
:::

Compare com os autovalores desta mesma matriz, que são 3 e 5. Não são os mesmos números: autovalores e valores singulares só coincidem quando a matriz é hermitiana e positiva.

## Jogar fora o que não pesa

Corte a soma nas $r$ primeiras parcelas. O que sobra é a **melhor** matriz de posto $r$ possível, resultado de Carl Eckart e Gale Young de 1936 [@eckart1936]. O erro é o que foi cortado:

:::eq eckart-young

:::sim lowrank

Com uma parcela só, aparece o cristal perfeito: a rede quadrada é uma coluna vezes uma linha. O grão girado e a vacância pedem mais parcelas, porque estragam a ordem. A mesma ideia comprime imagens, limpa ruído de medidas e guarda estados quânticos de muitos corpos em redes de tensores.

Para matrizes enormes, calcular a SVD inteira sai caro. Desde os anos 2000, usa-se o acaso: multiplique a matriz por alguns vetores sorteados, e o resultado já revela as direções mais importantes. O custo cai de $O(mnr)$ para $O(mn\log r)$ [@halko2011].

## Resolver o que não tem solução

A SVD também dá uma inversa para quem não tem. A [[pseudo-inverse]] troca cada $\sigma_i$ por $1/\sigma_i$ e deixa os zeros em zero:

:::eq pinv

O vetor $\mathbf{x} = A^+\mathbf{b}$ é sempre uma boa resposta: se há uma solução, é ela; se não há, é a de mínimos quadrados; se há infinitas, é a mais curta.

## O número que avisa do perigo

O [[condition-number]] é a razão entre o maior e o menor valor singular:

:::eq condition

Ele diz quanto um erro no lado direito pode crescer na resposta. Se $\kappa = 10^6$, perdem-se até 6 algarismos dos 16 que o computador guarda. Orbitais muito parecidos entre si fazem a matriz $S$ ter $\kappa$ enorme, e é esse o aviso de "linear dependence" que os programas de química dão quando a base é grande demais.

:::check
A matriz $\begin{pmatrix}1&1\\1&1{,}0001\end{pmatrix}$ tem determinante $0{,}0001$ e $\kappa \approx 4\times10^4$. Com $\mathbf{b} = (2, 2)$ a solução é $(2, 0)$. Com $\mathbf{b} = (2;\ 2{,}0001)$, é $(1, 1)$. Mudar a quarta casa de um número mudou a resposta por completo.
:::

## Exercícios

1. Quais são os valores singulares de uma matriz unitária?
2. Ache a pseudo-inversa da coluna $\begin{pmatrix}3\\4\end{pmatrix}$.
3. Uma matriz $1000 \times 1000$ de posto 10 pode ser guardada com quantos números?

:::deep Respostas
1. Todos iguais a 1, porque $U^\dagger U = I$. O número de condição é 1, o melhor possível.
2. $\sigma = 5$, $u = (3, 4)/5$, $v = 1$. Logo $A^+ = (3, 4)/25$, e $A^+A = (9 + 16)/25 = 1$.
3. $10\,(1000 + 1000 + 1) = 20\,010$, em vez de um milhão.
:::

## Teste o que ficou

:::quiz
? Que matrizes têm SVD?
- Só as quadradas | Os autovalores é que pedem isso.
- Só as hermitianas | Essas têm até mais: uma base só.
+ Todas | Certo. De qualquer formato e posto.
? O número de condição da sua matriz é $10^{14}$. O que esperar da solução?
+ Só um ou dois algarismos confiáveis | Isso. Dos 16 algarismos, até 14 se perdem.
- Nada de especial | Números altos assim são um aviso sério.
- Que não existe solução | Ela existe, mas é muito sensível.
? Por que o cristal perfeito da simulação cabe em uma parcela só?
- Porque tem poucos átomos | O número de átomos não importa.
+ Porque a densidade é um padrão em x vezes um padrão em y | Sim. Uma coluna vezes uma linha tem posto 1.
- Porque a figura é pequena | Uma foto do mesmo tamanho pediria muitas.
:::
