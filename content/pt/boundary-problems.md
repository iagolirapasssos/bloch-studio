---
lead: Na prática ninguém diz onde estão as cargas. Diz-se que esta placa está a 5 volts e aquela está aterrada, e as cargas que se virem. Este capítulo ensina a achar o campo a partir das bordas.
- reconhecer quando a solução é única
- usar cargas imagem
- separar variáveis em caixas e esferas
- escrever o campo distante com poucos números
---
## Laplace e a média dos vizinhos

Onde não há carga, o potencial obedece à equação de Laplace, $\nabla^2V = 0$. Ela tem uma leitura simples: o valor em cada ponto é a média dos valores em volta. Em uma grade, a receita cabe em uma linha: troque cada número pela média dos quatro vizinhos e repita até parar de mudar.

:::sim emlaplace

Com a ponta, as cores se apertam no bico e o campo cresce. Com a caixa oca, o campo dentro é zero, seja qual for a tensão. É a mesma conta nos dois casos; só mudou a [[boundary-condition]].

:::idea A licença para adivinhar
Dadas as tensões em todas as bordas, a solução é **única** [@griffithsem; @tongem]. A prova: se houvesse duas, a diferença entre elas também obedeceria a Laplace e seria zero nas bordas. Como não pode ter máximo nem mínimo no meio, ela é zero em toda parte. Consequência: não importa como você achou a solução. Se ela serve nas bordas e na equação, é ela.
:::

## Cargas imagem

Uma carga $q$ está a uma distância $d$ de uma placa de metal aterrada. As cargas da placa se arrumam de um jeito complicado. Em vez de procurá-las, esqueça a placa e ponha uma carga $-q$ do outro lado, à mesma distância. No plano do meio, os dois potenciais se cancelam. A borda está certa; logo, do lado de cá, a solução está certa [@fey206]:

:::eq image-eq

:::steps Um elétron perto de um metal
1. Um elétron a 1 nm da superfície sente $F = -\dfrac{e^2}{16\pi\varepsilon_0d^2} = -0{,}36\ \mathrm{eV/nm} = -58\ \mathrm{pN}$.
? É a atração pela imagem, que está a $2d$ dele.
2. A energia é $U = -\dfrac{e^2}{16\pi\varepsilon_0d} = -0{,}36\ \mathrm{eV}$, metade da de um par de cargas de verdade à distância $2d$.
? Ao afastar o elétron, a imagem também anda, e só um dos dois lados tem campo.
3. Somada a um campo externo que puxa o elétron para fora, essa energia abaixa a barreira da superfície.
? É o efeito Schottky. Ele ajuda os elétrons a sair do metal em um contato ou em um filamento.
:::

Perto demais, a receita falha: abaixo de cerca de 0,2 nm a superfície não é um plano, e a energia da fórmula iria a menos infinito. Aí é preciso mecânica quântica.

Para uma esfera aterrada de raio $R$ com uma carga a uma distância $d$ do centro, a imagem vale $-qR/d$ e fica a $R^2/d$ do centro.

## Separar variáveis

Em uma caixa retangular, procure soluções que sejam um produto, $X(x)\,Y(y)$. A equação se parte em duas, e cada uma tem senos ou exponenciais como resposta. Para uma fenda de largura $a$ com as duas paredes aterradas:

$$V(x, y) = \sum_n C_n\,\sin\frac{n\pi x}{a}\;e^{-n\pi y/a}$$

Os $C_n$ saem da série de Fourier da tensão no fundo da fenda. Repare na exponencial: um detalhe de tamanho $a/n$ morre a uma distância $a/n\pi$. O potencial **esquece os detalhes** da borda, e os menores primeiro. É por isso que um microscópio de força eletrostática precisa chegar perto.

Em uma esfera, com simetria em volta de um eixo, a mesma ideia dá polinômios de Legendre:

:::eq legendre-eq

:::steps Uma esfera de metal em um campo uniforme
1. Longe dela o campo é o de antes: $V \to -E_0\,r\cos\theta$.
? Só o termo $l = 1$ cresce. Os outros $A_l$ são zero.
2. A borda esférica mistura apenas $l$ iguais: $V = -E_0\,r\cos\theta + \dfrac{B_1}{r^2}\cos\theta$.
? A condição na superfície precisa valer em todos os ângulos ao mesmo tempo.
3. Em $r = R$ o metal tem $V = 0$: $B_1 = E_0R^3$, e $V = -E_0\left(r - \dfrac{R^3}{r^2}\right)\cos\theta$.
? É o campo antigo mais o de um dipolo $p = 4\pi\varepsilon_0R^3E_0$.
4. O campo na superfície é $E_r(R) = 3E_0\cos\theta$, e a carga, $\sigma = 3\varepsilon_0E_0\cos\theta$.
? No polo, o campo triplica, qualquer que seja o tamanho da esfera.
:::

## Visto de longe

De longe, os detalhes se perdem e sobram poucos números. A expansão em multipolos os põe em ordem:

:::eq multipole-eq

O primeiro é a carga total. Se ela é zero, manda o [[electric-dipole]], com campo

$$\mathbf{E}_{\mathrm{dip}} = \frac{1}{4\pi\varepsilon_0r^3}\left[3(\mathbf{p}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}} - \mathbf{p}\right]$$

Se ele também é zero, o [[quadrupole]]. A molécula de água tem dipolo de $6{,}2\times10^{-30}\ \mathrm{C\,m}$, e é por isso que ela dissolve sal. A de gás carbônico é reta e simétrica: não tem dipolo, só quadrupolo [@fey206]. Um núcleo alongado também tem quadrupolo, e a energia dele no gradiente do campo elétrico do cristal é o que a ressonância quadrupolar mede.

:::care O dipolo depende da origem?
Só quando a carga total não é zero. O primeiro momento diferente de zero não depende da origem; os seguintes, sim. Ao ler "o dipolo desta molécula carregada", pergunte em relação a quê.
:::

## Exercícios

1. Uma carga está na quina de duas placas aterradas em ângulo reto. Quantas imagens são necessárias?
2. Qual é o momento de dipolo e o de quadrupolo de três cargas em linha, $+q$, $-2q$, $+q$, separadas por $a$?
3. Mostre, pela média dos vizinhos, que o potencial no centro de um cubo com uma face a 60 V e as outras a zero é 10 V.

:::deep Respostas
1. Três: duas com sinal trocado e uma, na diagonal, com o sinal original.
2. Dipolo zero. No eixo, $Q_{zz} = 2qa^2(3 - 1) = 4qa^2$.
3. Some seis problemas girados: com as seis faces a 60 V o centro está a 60 V, e cada face contribui igual.
:::

## Teste o que ficou

:::quiz
? Você achou uma função que obedece a Laplace e tem os valores certos nas bordas. Ela
+ é a solução, mesmo que tenha sido um palpite | Isso. O teorema de unicidade garante.
- pode ser uma entre várias | Com o potencial dado em toda a borda, só há uma.
- precisa ser conferida com as cargas | As cargas saem dela, por $\sigma = \varepsilon_0E$.
? Onde está a carga imagem de verdade?
- No interior do metal | Lá dentro o campo é zero.
+ Em lugar nenhum: ela representa a carga espalhada na superfície | Certo. Ela só serve do lado de fora.
- No infinito | É a conta que a põe atrás do espelho.
? Um objeto neutro tem dipolo zero. O campo dele, longe, cai com
- $1/r^2$ | Isso seria uma carga.
- $1/r^3$ | Isso seria um dipolo.
+ $1/r^4$ ou mais depressa | Sim. O quadrupolo vem em seguida.
:::
