---
lead: Um elétron não é uma bolinha nem uma onda infinita. É um pacote, que anda, se espalha e, diante de uma parede, se divide em dois. Neste capítulo, a posição e o momento viram duas bases do mesmo espaço, e a equação de Schrödinger se move na sua tela.
- passar da função de onda em $x$ para a função de onda em $p$
- escrever $\hat x$ e $\hat p$ nas duas bases
- calcular a velocidade e o espalhamento de um pacote
- estimar a chance de atravessar uma barreira
---
## Uma base com um ket para cada ponto

O spin tem dois resultados possíveis. A posição tem infinitos, um para cada ponto. As somas viram integrais e o delta de Kronecker vira a [[delta-function]]; o resto continua igual [@zw805bk]:

:::eq position-basis

| | Dois estados | Posição | Momento |
| --- | --- | --- | --- |
| componente | $\langle n\vert\psi\rangle$ | $\langle x\vert\psi\rangle = \psi(x)$ | $\langle p\vert\psi\rangle = \tilde\psi(p)$ |
| identidade | $\sum_n\lvert n\rangle\langle n\rvert$ | $\int\lvert x\rangle\langle x\rvert\,dx$ | $\int\lvert p\rangle\langle p\rvert\,dp$ |
| $\hat x$ | não há | multiplicar por $x$ | $i\hbar\,d/dp$ |
| $\hat p$ | não há | $-i\hbar\,d/dx$ | multiplicar por $p$ |

Repare na simetria das duas últimas linhas. Cada operador é simples na sua própria base, e uma derivada na outra.

A ponte entre elas é $\langle x|p\rangle = e^{ipx/\hbar}/\sqrt{2\pi\hbar}$. Enfie uma identidade, e aparece a transformada de Fourier [@zw805unc]:

:::eq momentum-wf

:::deep O comutador mais famoso, e por que ele não cabe em matrizes finitas
Aplique as duas ordens a uma função: $\hat x\hat p f = -i\hbar xf'$, e $\hat p\hat xf = -i\hbar(xf)' = -i\hbar f - i\hbar xf'$. A diferença é $[\hat x, \hat p]f = i\hbar f$.

Com matrizes $N \times N$, o traço de $AB - BA$ é sempre zero, e o de $i\hbar I$ é $i\hbar N$. Não há solução. Quando um programa usa uma malha finita, a regra vale para funções suaves e falha nas bordas.
:::

## O momento é o gerador do movimento

O operador $\hat T(a) = e^{-i\hat pa/\hbar}$ empurra o estado inteiro por uma distância $a$. A prova é a série de Taylor: $e^{-a\,d/dx}f(x) = f(x) - af'(x) + \tfrac{a^2}{2}f''(x) - \cdots = f(x - a)$. O momento está para o espaço como a energia está para o tempo.

Em um cristal, só as translações por um vetor da rede deixam tudo igual. Os autovalores delas são $e^{-ika}$, e é daí que nasce o número $k$ do teorema de Bloch.

## Um pacote que anda e se alarga

Comece com um sino de largura $\sigma$ na posição. No momento, ele também é um sino, de largura $\hbar/2\sigma$: o produto é $\hbar/2$, o menor possível. Livre de forças, cada componente $p$ gira com a frequência $p^2/2m\hbar$. O resultado, exato:

:::eq packet-spread

O centro anda com a velocidade de grupo, $p_0/m$, como uma partícula comum. A largura cresce porque as componentes têm velocidades diferentes. Quanto mais apertado no começo, mais depressa se espalha.

:::check
Um elétron com $\sigma = 1\ \mathrm{nm}$: $\hbar/(2m) = 0{,}0579\ \mathrm{nm^2/fs}$, e a largura cresce 41% em $\sigma^2/(\hbar/2m) = 17\ \mathrm{fs}$. Uma bola de 1 g com $\sigma = 1\ \mathrm{\mu m}$ levaria $2\times10^{19}\ \mathrm{s}$, mais que a idade do universo.
:::

## Contra a parede

:::sim tunnelpack

O pacote chega, interfere consigo mesmo enquanto bate, e se parte em dois: um que volta e outro que passou. O elétron não se dividiu. Uma medida o encontra inteiro, de um lado **ou** do outro, com as probabilidades que a simulação mostra.

Para uma energia só, a conta das ondas dos dois lados tem resultado exato:

:::eq barrier-t

:::steps O que decide a passagem
1. Elétron com $E = 0{,}6\ \mathrm{eV}$, parede de $0{,}8\ \mathrm{eV}$ e $0{,}5\ \mathrm{nm}$. $\kappa = \sqrt{0{,}2/0{,}0381} = 2{,}29\ \mathrm{nm^{-1}}$.
? $\hbar^2/2m = 0{,}0381\ \mathrm{eV\,nm^2}$ para o elétron.
2. $\sinh(\kappa w) = \sinh 1{,}146 = 1{,}41$. $T = 1/\left(1 + \dfrac{0{,}64\times1{,}99}{4\times0{,}6\times0{,}2}\right) = 0{,}27$.
? A simulação, com um pacote de 2,5 nm, dá o mesmo dentro de 0,2 ponto.
3. Com o dobro da largura, $T = 0{,}030$. Com o quádruplo, $0{,}0003$.
? Para paredes largas, $T \propto e^{-2\kappa w}$. Essa sensibilidade é o que faz o microscópio de tunelamento enxergar átomos [@zwiebachw].
:::

## Exercícios

1. Mostre que $\langle\hat p\rangle = 0$ para qualquer função de onda real.
2. O que $e^{ikx}$ faz com o momento médio quando multiplica $\psi(x)$?
3. Na simulação, ponha a altura em $-1$ eV. Por que parte do pacote ainda volta?

:::deep Respostas
1. $-i\hbar\int\psi\psi'\,dx = -\tfrac{i\hbar}{2}[\psi^2] = 0$ nas pontas. Uma onda real é uma soma igual de ondas que vão e que voltam.
2. Soma $\hbar k$, porque a derivada do fator traz $ik$. É assim que a simulação lança o pacote.
3. A onda reflete em qualquer mudança brusca do meio, até quando o meio fica "melhor", como a luz no vidro.
:::

## Teste o que ficou

:::quiz
? O que é $\tilde\psi(p)$?
- Outra função de onda, de outro estado | O estado é o mesmo; mudou a base.
+ As componentes do mesmo ket na base do momento | Certo. É a transformada de Fourier de ψ(x).
- A derivada de ψ(x) | A derivada aparece no operador, não na mudança de base.
? Dois pacotes de elétrons livres começam com 1 nm e 5 nm. Qual se espalha mais depressa?
+ O de 1 nm | Isso. Posição apertada pede muitas velocidades.
- O de 5 nm | Ele tem momento mais definido, e se mantém.
- Os dois igual | O tempo típico cresce com σ².
? Depois de bater na parede, 27% do pacote está do outro lado. O que um detector lá vê?
- 27% de um elétron | Nunca se mede uma fração de elétron.
- Um elétron com 27% da energia | A energia do que passou é a mesma.
+ Um elétron inteiro, em 27% das repetições | Sim. É a regra de Born.
:::
