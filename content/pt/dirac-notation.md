---
lead: Os físicos escrevem a mecânica quântica com colchetes partidos ao meio. Por trás deles há só vetores e matrizes, que você já conhece. Este capítulo é um dicionário entre três escritas: a de Dirac, a de matrizes e a de funções de onda.
- traduzir qualquer expressão entre kets, matrizes e integrais
- calcular elementos de matriz e montar a matriz de um operador
- usar a identidade como soma de projetores para trocar de base
- diagonalizar um operador nas duas escritas
---
## O estado, antes de qualquer base

Uma cidade é a mesma no mapa em português e no mapa em japonês. O estado quântico também existe antes que alguém escolha como escrevê-lo. Paul Dirac criou em 1939 um símbolo para esse estado sem roupa [@dirac1939]: o [[ket]] $|\psi\rangle$. Dentro do ket vai qualquer rótulo que ajude: $|\psi\rangle$, $|{\uparrow}\rangle$, $|n = 3\rangle$, $|\text{gato}\rangle$.

Cada ket tem um par, o [[bra]] $\langle\psi|$, que é a máquina de medir na direção dele [@zw805bk]. Um bra encontra um ket e o colchete se fecha: $\langle\phi|\psi\rangle$ é um número complexo. Em inglês, *bracket*: daí os nomes.

## O dicionário

| Dirac | Matrizes | Funções de onda |
| --- | --- | --- |
| $\lvert\psi\rangle$ | coluna $\boldsymbol\psi$ | $\psi(x)$ |
| $\langle\psi\rvert$ | linha $\boldsymbol\psi^\dagger$ | $\psi^*(x)$, à espera de uma integral |
| $\langle\phi\vert\psi\rangle$ | $\boldsymbol\phi^\dagger\boldsymbol\psi$ | $\int\phi^*\psi\,dx$ |
| $\hat A\lvert\psi\rangle$ | $A\boldsymbol\psi$ | $\hat A\psi(x)$ |
| $\langle\phi\rvert\hat A\lvert\psi\rangle$ | $\boldsymbol\phi^\dagger A\,\boldsymbol\psi$ | $\int\phi^*\hat A\psi\,dx$ |
| $\lvert\phi\rangle\langle\psi\rvert$ | $\boldsymbol\phi\boldsymbol\psi^\dagger$, uma matriz | $\phi(x)\,\psi^*(x')$ |
| $\langle n\vert\psi\rangle$ | componente $\psi_n$ | $\int u_n^*\psi\,dx$ |
| $\langle x\vert\psi\rangle$ | uma componente por ponto | o valor $\psi(x)$ |

A última linha é a que une tudo: **a função de onda é a lista de componentes do ket na base das posições**.

:::sim kets

Mexa em $\theta$ e $\varphi$. O ket é um só, a seta. As três duplas de barras são três maneiras de decompô-lo. Repare que girar $\varphi$ não muda nada na base $z$: a fase relativa só aparece quando se olha por outra base.

## A identidade no meio da conta

Uma base ortonormal obedece a $\langle m|n\rangle = \delta_{mn}$ e à relação de completeza. Nesta escrita, ela é o truque que resolve metade dos problemas [@zw805la]:

:::eq dirac-identity

Quer as componentes? Enfie a identidade antes do ket: $|\psi\rangle = \sum_n|n\rangle\langle n|\psi\rangle$. Quer a matriz de um operador? Enfie duas, uma de cada lado:

:::eq matrix-element

O número $A_{mn} = \langle m|\hat A|n\rangle$ responde: "partindo do estado $n$, quanto o operador leva para $m$?". A primeira coluna da matriz é o que ele faz com o primeiro estado da base, a mesma regra do capítulo {ch:matrices}.

:::steps A mesma conta nas duas escritas
1. **Dirac.** Um elétron pode estar em dois átomos, $|1\rangle$ e $|2\rangle$, e saltar entre eles: $\hat H = -t\,(|1\rangle\langle2| + |2\rangle\langle1|)$.
? Leia da direita para a esquerda: $|1\rangle\langle2|$ tira o elétron de 2 e o põe em 1.
2. Teste $|+\rangle = \tfrac{1}{\sqrt2}(|1\rangle + |2\rangle)$: $\hat H|+\rangle = -\tfrac{t}{\sqrt2}(|2\rangle + |1\rangle) = -t\,|+\rangle$.
? É autoestado, com energia $-t$. A diferença, $|-\rangle$, tem energia $+t$.
3. **Matrizes.** $H = \begin{pmatrix}0&-t\\-t&0\end{pmatrix}$, e $\begin{pmatrix}0&-t\\-t&0\end{pmatrix}\tfrac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix} = -t\,\tfrac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$.
? $H_{12} = \langle1|\hat H|2\rangle = -t$, porque $\langle1|1\rangle\langle2|2\rangle = 1$.
4. **Forma espectral.** $\hat H = -t\,|+\rangle\langle+| + t\,|-\rangle\langle-|$.
? Na base dos autoestados a matriz é diagonal. É a ligação química mais simples que existe.
:::

## Trocar de base

A troca de base é outra identidade enfiada no lugar certo. As componentes novas são $\langle a|\psi\rangle = \sum_n\langle a|n\rangle\langle n|\psi\rangle$. A tabela $\langle a|n\rangle$ é uma matriz unitária, porque as duas bases são ortonormais:

:::eq basis-change

A mais famosa de todas liga posição e momento. A componente do estado de momento $p$ na posição $x$ é uma onda plana, $\langle x|p\rangle = e^{ipx/\hbar}/\sqrt{2\pi\hbar}$, e a "matriz de troca de base" entre as duas é a transformada de Fourier. O capítulo {ch:position-momentum} parte daí.

## Adjuntos sem susto

Para tomar o adjunto de qualquer expressão, inverta a ordem e troque cada peça pelo seu par: $|\psi\rangle \leftrightarrow \langle\psi|$, $\hat A \leftrightarrow \hat A^\dagger$, $c \leftrightarrow c^*$. Por exemplo:

$$\left(c\,\hat A\hat B\,|\psi\rangle\right)^\dagger = c^*\,\langle\psi|\,\hat B^\dagger\hat A^\dagger, \qquad \langle\phi|\hat A|\psi\rangle^* = \langle\psi|\hat A^\dagger|\phi\rangle$$

:::care Erros comuns
**O bra de $c|\psi\rangle$ é $c^*\langle\psi|$**, e não $c\langle\psi|$. **O que está dentro do ket é nome, e não número**: $|2x\rangle$ não é $2|x\rangle$. **$|\psi\rangle\langle\phi|$ não é $\langle\phi|\psi\rangle$**: o primeiro é uma matriz e o segundo, um número. **Dois kets lado a lado**, $|a\rangle|b\rangle$, só fazem sentido para dois sistemas diferentes: é o produto tensorial.
:::

## Um cristal nesta escrita

O modelo de tight binding de uma cadeia cabe em uma linha:

$$\hat H = \sum_n \varepsilon\,|n\rangle\langle n| + t\sum_n\big(|n\rangle\langle n{+}1| + |n{+}1\rangle\langle n|\big), \qquad |k\rangle = \frac{1}{\sqrt N}\sum_n e^{ikna}|n\rangle$$

E o cálculo da banda, em mais uma: $\hat H|k\rangle = (\varepsilon + te^{ika} + te^{-ika})|k\rangle$. Compare com a matriz $N \times N$ do capítulo {ch:eigenvalues}: é a mesma conta, sem desenhar a tabela. Essa economia é a razão de a notação ter vencido.

## Exercícios

1. Com $|\psi\rangle = \tfrac{1}{5}(3|1\rangle + 4i|2\rangle)$, calcule $\langle\psi|\psi\rangle$ e escreva $\langle\psi|$ como linha.
2. Escreva $\hat\sigma_y$ com kets e bras.
3. Mostre que $\hat P = |\psi\rangle\langle\psi|$ obedece a $\hat P^2 = \hat P$.
4. Calcule $\langle\psi|\hat H|\psi\rangle$ para o estado do exercício 1 e o $\hat H$ de dois átomos.

:::deep Respostas
1. $(9 + 16)/25 = 1$, e $\langle\psi| \to \tfrac15(3, -4i)$.
2. $-i|{\uparrow}\rangle\langle{\downarrow}| + i|{\downarrow}\rangle\langle{\uparrow}|$.
3. $|\psi\rangle\langle\psi|\psi\rangle\langle\psi| = |\psi\rangle\langle\psi|$, porque o colchete do meio vale 1.
4. $-\tfrac{t}{25}\,(3\cdot4i - 4i\cdot3) = 0$. Com fase relativa $i$, os dois termos se cancelam.
:::

## Teste o que ficou

:::quiz
? O que é $|a\rangle\langle b|$?
- Um número | Esse é ⟨b|a⟩, com o bra na frente.
+ Um operador, que leva b em a | Certo. Coluna vezes linha dá uma matriz.
- Um estado de duas partículas | Para isso seriam dois kets, |a⟩|b⟩.
? O que é a função de onda $\psi(x)$ na notação de Dirac?
+ $\langle x|\psi\rangle$ | Isso. A componente do ket na base das posições.
- $|\psi\rangle$ | O ket não depende de base nenhuma.
- $\langle\psi|x|\psi\rangle$ | Essa é a posição média.
? Qual é o adjunto de $i\hat A|\psi\rangle$?
- $i\langle\psi|\hat A^\dagger$ | Falta conjugar o i.
- $-i\hat A^\dagger\langle\psi|$ | A ordem também se inverte.
+ $-i\langle\psi|\hat A^\dagger$ | Sim. Conjugue, troque e inverta.
:::
