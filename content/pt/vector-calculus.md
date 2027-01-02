---
lead: O eletromagnetismo inteiro cabe em quatro linhas, e as quatro são escritas com três derivadas: o gradiente, o divergente e o rotacional. Quem entende o que cada uma mede lê as equações de Maxwell como frases.
- calcular gradiente, divergente e rotacional
- dizer com palavras o que cada um mede
- usar os teoremas de Gauss e de Stokes
- lidar com a singularidade de uma carga pontual
---
## Campos: um valor em cada ponto

A temperatura de uma sala é um campo escalar: um número em cada ponto. O vento é um campo vetorial: uma seta em cada ponto. O eletromagnetismo usa os dois tipos, e pergunta sempre a mesma coisa: como o campo muda de um ponto para o vizinho?

Para um campo escalar, a resposta é o [[gradient]] [@strangcalc]:

:::eq grad-eq

Em um mapa de altitudes, o gradiente aponta ladeira acima, pelo caminho mais íngreme. Andando de lado, sobre uma curva de nível, a altura não muda. Por isso o gradiente é sempre perpendicular às superfícies em que o campo é constante.

## O divergente: quanto nasce aqui

Imagine uma caixa minúscula em um rio. Se sai mais água do que entra, há uma nascente dentro dela. O [[em-flux]] que sai, dividido pelo volume da caixa, é o [[divergence]]. Somando muitas caixas vizinhas, o que sai de uma entra na outra, e sobra só a superfície de fora. Esse é o teorema de Gauss:

:::eq div-thm

:::steps Conferir o teorema em um cubo
1. Tome $\mathbf{F} = (x^2,\ y,\ 0)$ no cubo de lado 1, com um vértice na origem.
? Um campo simples, para as duas contas caberem aqui.
2. O divergente é $2x + 1$. A soma no volume é $\int_0^1(2x + 1)\,dx = 1 + 1 = 2$.
? Só há dependência em $x$; as outras duas integrais dão 1.
3. Na face $x = 1$ sai $1$. Na face $y = 1$ sai $1$. Nas outras quatro, a componente perpendicular é zero.
? Em $x = 0$ e $y = 0$ o campo perpendicular se anula, e nas faces $z$ ele não existe.
4. O fluxo total é 2, igual à soma de dentro.
? Duas contas diferentes, um número só.
:::

## O rotacional: quanto gira aqui

Agora ponha uma rodinha de pás no rio. Se a água passa mais depressa de um lado que do outro, a roda gira, mesmo que o rio seja reto. O [[curl]] mede esse giro: a circulação em uma curva minúscula, dividida pela área. O teorema de Stokes soma os giros:

:::eq stokes-thm

Um disco que gira com velocidade angular $\omega$ tem $\mathbf{v} = \boldsymbol\omega\times\mathbf{r} = (-\omega y,\ \omega x,\ 0)$, e o rotacional é $2\omega$, igual em todo ponto.

:::sim emfields

Escolha "Fio com carga" e leve o quadrado para longe do centro: o fluxo cai a zero, embora o campo continue lá. O que entra por um lado sai pelo outro. Com "Fio com corrente", a mesma coisa acontece com a circulação. O campo existe em toda parte; a fonte, só no fio.

:::care Curva não é giro
As linhas de um "Fio com corrente" são círculos, e mesmo assim o rotacional é zero fora do fio. As linhas de "Desliza" são retas, e o rotacional não é zero. Olhe para a rodinha de pás, e não para o desenho das linhas.
:::

## Duas identidades que trabalham o livro todo

Duas combinações dão sempre zero [@strangcalc]:

- $\nabla\times(\nabla f) = 0$: um gradiente não gira. Se um campo não gira em lugar nenhum de uma região sem buracos, ele é o gradiente de algum escalar. É daí que vem o potencial elétrico.
- $\nabla\cdot(\nabla\times\mathbf{F}) = 0$: um rotacional não tem nascentes. Se um campo não tem nascentes, ele pode ser escrito como rotacional. É daí que vem o potencial vetor.

Uma terceira, $\nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F}$, vai transformar as equações de Maxwell em uma equação de onda.

:::idea Basta saber as fontes
O teorema de Helmholtz diz que um campo que some no infinito depressa o bastante é determinado pelo seu divergente e pelo seu rotacional [@griffithsem; @zangwill]. Por isso as equações de Maxwell são exatamente isto: o divergente e o rotacional de $\mathbf{E}$ e de $\mathbf{B}$.
:::

## Coordenadas esféricas e a carga pontual

Com simetria esférica, as áreas crescem com $r^2$, e as derivadas precisam descontar isso:

$$\nabla\cdot\left(F_r\,\hat{\mathbf{r}}\right) = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2F_r\right), \qquad \nabla^2f(r) = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial f}{\partial r}\right)$$

Ponha $F_r = 1/r^2$, o campo de uma carga. O divergente é zero em todo ponto com $r \neq 0$. Mas o fluxo por qualquer esfera é $4\pi$. Os dois fatos só combinam se toda a fonte estiver na origem, em um ponto: $\nabla\cdot\left(\hat{\mathbf{r}}/r^2\right) = 4\pi\,\delta^3(\mathbf{r})$. É a [[delta-function]] do capítulo {ch:function-spaces}, agora em três dimensões.

## Exercícios

1. Calcule o gradiente de $f = 1/r$.
2. Um campo $\mathbf{F} = (y, x, 0)$ tem potencial? Qual?
3. Mostre que o volume de um corpo é $\tfrac13\oint\mathbf{r}\cdot d\mathbf{A}$.

:::deep Respostas
1. $-\hat{\mathbf{r}}/r^2$. Aponta para dentro, onde $f$ cresce.
2. Sim: o rotacional é $\partial_xx - \partial_yy = 1 - 1 = 0$, e $f = xy$.
3. $\nabla\cdot\mathbf{r} = 3$, e o teorema de Gauss faz o resto.
:::

## Teste o que ficou

:::quiz
? O divergente de um campo é zero em toda uma região. Então
- o campo é zero nela | O campo uniforme tem divergente zero.
+ tudo o que entra em qualquer volume dela também sai | Isso. Não há nascentes nem ralos.
- as linhas são retas | O campo de um fio com corrente tem divergente zero e linhas circulares.
? Por que o gradiente é perpendicular às curvas de nível?
+ Porque ao longo delas o campo não muda | Certo: $df = 0$ pede produto escalar zero.
- Porque o rotacional dele é zero | É verdade, mas a razão é outra.
- Só é perpendicular em mapas | Vale para qualquer campo suave.
? O campo $\hat{\mathbf{r}}/r^2$ tem divergente
- zero em todo lugar | O fluxo pela esfera seria zero, e não é.
- $4\pi$ em todo lugar | Fora da origem ele é zero.
+ zero fora da origem e uma delta nela | Sim. A fonte é um ponto.
:::
