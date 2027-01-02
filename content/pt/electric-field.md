---
lead: Duas cargas se empurram ou se puxam através do vazio. A ideia que organizou tudo foi trocar essa força a distância por um campo, que existe no espaço mesmo quando não há ninguém para senti-lo.
- calcular forças e campos de cargas dadas
- desenhar e ler linhas de campo
- usar a lei de Gauss quando há simetria
- dizer com que precisão a lei do inverso do quadrado foi testada
---
## A carga

A carga elétrica tem dois sinais, conserva-se sempre e vem em múltiplos de $e = 1{,}602\times10^{-19}\ \mathrm{C}$ nas partículas livres. Quase nunca notamos a enormidade dela, porque a matéria comum é neutra com uma precisão espantosa.

Entre o próton e o elétron do hidrogênio, a uma distância de um raio de Bohr, a força é $\dfrac{e^2}{4\pi\varepsilon_0a_0^2} = 8{,}24\times10^{-8}\ \mathrm{N}$. A atração gravitacional entre os dois é $2\times10^{39}$ vezes menor. Toda a química e toda a física dos sólidos são a parte que sobra quando essas forças quase se cancelam.

## Da força ao campo

A força sobre uma carga de prova é proporcional a ela. Dividindo por ela, sobra algo que só depende das outras: o campo elétrico. E os campos se somam [@osgauss; @tongem]:

:::eq coulomb-e

Essa soma é a [[superposition]] em ação, e é um fato experimental, não uma obviedade. Ela diz que a presença de uma terceira carga não altera a força entre as duas primeiras.

As [[field-line|linhas de campo]] tornam isso visível. Elas saem das cargas positivas, chegam às negativas e nunca se cruzam, porque em cada ponto o campo tem uma direção só.

:::sim emcharges

Comece com $+1$ e $-1$. Depois iguale os sinais e procure o ponto de campo zero entre as duas. Ponha $+3$ e $-1$: duas em cada três linhas escapam para longe, como se ali houvesse uma carga $+2$.

## A lei de Gauss

O campo cai com $1/r^2$, e a área de uma esfera cresce com $r^2$. O produto é constante: o fluxo de uma carga é o mesmo por qualquer superfície que a envolva, redonda ou amassada.

:::eq gauss-em

A forma da direita sai da esquerda pelo teorema de Gauss do capítulo {ch:vector-calculus}. Ela é uma das quatro equações de Maxwell e, ao contrário da lei de Coulomb, continua valendo quando as cargas se movem.

:::steps Uma bola com carga uniforme
1. Por simetria, o campo é radial e só depende de $r$. Escolha uma esfera de raio $r$.
? Girar a bola não muda nada, então o campo não pode preferir uma direção.
2. Dentro da bola: $E\cdot4\pi r^2 = \dfrac{1}{\varepsilon_0}\,\rho\,\dfrac{4\pi r^3}{3}$, e $E = \dfrac{\rho\,r}{3\varepsilon_0}$.
? Só conta a carga envolvida. A casca de fora não faz campo nenhum ali.
3. Fora dela, a carga toda está dentro: $E = \dfrac{Q}{4\pi\varepsilon_0r^2}$.
? De fora, a bola não se distingue de um ponto.
4. O campo cresce em linha reta até a superfície e depois cai com $1/r^2$.
? Os dois valores combinam em $r = R$.
:::

O mesmo truque dá os outros dois resultados que vale saber de cor: $\lambda/(2\pi\varepsilon_0r)$ para um fio comprido com carga $\lambda$ por metro, e $\sigma/(2\varepsilon_0)$ para um plano com carga $\sigma$ por área, que nem depende da distância.

:::care A lei vale sempre, o truque não
A lei de Gauss é verdadeira para qualquer superfície. Mas ela só entrega o campo quando a simetria permite tirá-lo da integral. Para um cubo com carga, o fluxo é fácil e o campo não é.
:::

## Quanta carga cabe em uma superfície

O ar seco deixa de isolar perto de $3\times10^6\ \mathrm{V/m}$. Na superfície de um condutor, $E = \sigma/\varepsilon_0$, e portanto $\sigma = \varepsilon_0E = 8{,}85\times10^{-12}\times3\times10^6 = 2{,}7\times10^{-5}\ \mathrm{C/m^2}$. Parece pouco, e é: um elétron a mais para cada 6000 nm², quando a superfície tem cerca de dez átomos por nm². Basta um átomo em cada sessenta mil ganhar um elétron para o ar faiscar. Em um transistor, campos centenas de vezes maiores, dentro de um isolante sólido, conseguem o que o ar não permite.

## O expoente é mesmo 2?

Se a força fosse com $1/r^{2+q}$, haveria campo dentro de uma casca condutora carregada. Procurar esse campo é um teste muito mais sensível que medir a força com uma balança. Em 1971, Edwin Williams, James Faller e Henry Hill acharam $q$ igual a $(2{,}7 \pm 3{,}1)\times10^{-16}$: compatível com zero [@williams1971]. A mesma ideia pode ser lida como um limite para a massa do fóton, e hoje os melhores limites vêm do campo magnético no sistema solar [@goldhaber2010]. Voltamos a isso em {ch:em-field-theory}.

## Exercícios

1. Duas cargas $+q$ estão a uma distância $2a$. Qual é o campo no meio? E em um ponto do plano médio, a uma distância $x$?
2. Qual é o fluxo por uma face de um cubo com uma carga $q$ no centro? E se a carga estiver em um vértice?
3. Dois planos paralelos têm cargas $+\sigma$ e $-\sigma$. Ache o campo entre eles e fora deles.

:::deep Respostas
1. Zero no meio. No plano, $\dfrac{2qx}{4\pi\varepsilon_0(x^2 + a^2)^{3/2}}$, para fora.
2. $q/6\varepsilon_0$. No vértice, oito cubos dividem a carga, e só três faces de cada um recebem fluxo: $q/24\varepsilon_0$ em cada uma dessas três e zero nas que tocam a carga.
3. $\sigma/\varepsilon_0$ entre eles e zero fora.
:::

## Teste o que ficou

:::quiz
? Uma superfície fechada não tem carga dentro. O campo sobre ela
- é zero | Cargas de fora fazem campo na superfície.
+ pode não ser zero, mas o fluxo total é | Certo. O que entra sai.
- é uniforme | Nada obriga a isso.
? Por que as linhas de campo não se cruzam?
- Porque se repelem | Linhas são desenhos, e não objetos.
+ Porque em cada ponto o campo tem uma só direção | Isso.
- Elas se cruzam onde há carga negativa | Ali elas terminam.
? Você dobra o raio de uma esfera gaussiana em volta de uma carga. O fluxo
- cai por quatro | O campo cai por quatro, mas a área cresce por quatro.
- dobra | A área e o campo se compensam.
+ não muda | Sim. É o conteúdo da lei de Gauss.
:::
