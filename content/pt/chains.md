---
lead: Nenhum átomo de um cristal vibra sozinho. Empurre um, e o vizinho sente. Uma fila de massas e molas já contém quase tudo o que importa: o som, uma frequência máxima, uma faixa proibida e os dois tipos de fônon.
- deduzir a relação de dispersão da corrente
- explicar por que existe uma frequência máxima
- distinguir o ramo acústico do óptico
- ligar a rigidez de uma mola à velocidade do som
---
## Uma fila de átomos iguais

Ponha átomos de massa $m$ em uma linha, a uma distância $a$ um do outro, ligados por molas de constante $C$. Chame de $u_n$ o quanto o átomo $n$ saiu do lugar. A força sobre ele só depende de quanto as duas molas vizinhas esticaram.

:::steps Da lei de Newton à curva
1. $m\ddot u_n = C(u_{n+1} - u_n) - C(u_n - u_{n-1}) = -C(2u_n - u_{n-1} - u_{n+1})$.
? Se todos andam juntos, nada estica e não há força.
2. Tente uma onda: $u_n = A\,e^{i(kna - \omega t)}$.
? A corrente é igual em cada átomo. Pelo teorema de Bloch, os modos têm de ser ondas, como no capítulo {ch:bloch}.
3. $m\omega^2 = C\left(2 - e^{ika} - e^{-ika}\right) = 2C(1 - \cos ka)$.
? O fator $A\,e^{i(kna-\omega t)}$ aparece dos dois lados e se cancela. Infinitas equações viraram uma.
4. Com $1 - \cos ka = 2\operatorname{sen}^2(ka/2)$, sai a raiz.
? É a [[dispersion]] da corrente [@tongphonon].
:::

:::eq mono-chain

Três coisas saltam da fórmula.

- **Ondas longas são som.** Com $ka$ pequeno, $\omega \approx a\sqrt{C/m}\;k$: a frequência é proporcional a $k$, e a velocidade $v = a\sqrt{C/m}$ é a mesma para todas.
- **Há uma frequência máxima**, $2\sqrt{C/m}$. Mais rápido que isso, a corrente não consegue acompanhar.
- **Na borda da zona a onda para.** Em $k = \pi/a$ cada átomo se move contra o vizinho, a inclinação é zero e nada se propaga. É a reflexão de Bragg, agora para o som.

:::sim chainpulse

:::idea Por que a onda sente os átomos
Uma onda com dezenas de átomos por ondulação enxerga um meio contínuo, como o ar. Com dois ou três, ela percebe que o meio é feito de pedaços. Por isso um pacote curto se desmancha: cada frequência dentro dele anda a uma velocidade.
:::

## Quantos modos existem

Uma corrente de $N$ átomos tem $N$ coordenadas, e portanto $N$ modos. Os valores de $k$ são espaçados de $2\pi/Na$, e cabem exatamente $N$ deles entre $-\pi/a$ e $\pi/a$. Fora dessa faixa não há nada novo: somar $2\pi/a$ a $k$ não muda o deslocamento de nenhum átomo.

## Dois átomos por célula

Agora alterne duas massas, ou duas molas. A célula tem dois átomos, e as incógnitas em cada $k$ são duas amplitudes. O problema vira uma matriz $2\times2$, com dois autovalores: **dois ramos**.

:::eq di-chain

:::sim chainvib

:::steps Os quatro cantos da figura
1. $k \to 0$, ramo de baixo: $\omega = 0$, os dois átomos com o mesmo deslocamento.
? É a corrente inteira andando. Chama-se [[acoustic-branch]], porque ali mora o som.
2. $k \to 0$, ramo de cima: $\omega^2 = 2C(1/m + 1/M)$, os dois em sentidos opostos.
? O centro de massa fica parado: $m u_1 + M u_2 = 0$. É o [[optical-branch]].
3. $k = \pi/a$, embaixo: $\omega^2 = 2C/M$. Só o pesado se mexe.
? Ele está entre dois leves parados, preso por duas molas.
4. $k = \pi/a$, em cima: $\omega^2 = 2C/m$. Só o leve se mexe.
? Entre os dois valores não há modo nenhum. É uma faixa proibida, como o gap dos elétrons.
:::

O nome "óptico" vem da luz. Se os dois átomos têm cargas opostas, como no sal, movê-los em sentidos contrários cria um dipolo que oscila, e a luz infravermelha o agarra.

A faixa proibida também serve à engenharia. Peças feitas com massas e molas repetidas, grandes o bastante para segurar na mão, barram o som em certas frequências. São os materiais fonônicos, e a sua história começa com Newton [@hussein2014].

:::check Um limite conhecido
Faça $m = M$ e molas iguais no laboratório. A faixa proibida some, e os dois ramos se encontram na borda. É a corrente de um átomo só, dobrada ao meio, porque você escolheu uma célula duas vezes maior que a necessária.
:::

## Quando os elétrons puxam a corda

Se a corrente é um metal com a banda cheia pela metade, algo estranho acontece. Aproximar os átomos em pares custa energia elástica, proporcional ao quadrado da distorção. Mas abre um gap exatamente onde estão os últimos elétrons, e eles descem. O ganho leva um logaritmo a mais e vence sempre, para distorções pequenas. O metal de uma dimensão se distorce sozinho e vira isolante: é a transição de Rudolf Peierls [@tongphonon]. A corrente de poliacetileno, com ligações curtas e longas alternadas, é o caso mais estudado [@ssh1979].

:::story As mesmas contas, duas vezes
Compare com o capítulo {ch:chain-tb}. Lá, a energia do elétron saiu de $\varepsilon - 2t\cos ka$. Aqui, o quadrado da frequência saiu de $2C/m - (2C/m)\cos ka$. É a mesma matriz, com outros nomes. Quem aprende uma onda em um cristal aprende todas.
:::

## Exercícios

1. A mola do silício no fônon óptico vale 214 N/m, e a massa do átomo, $4{,}66\times10^{-26}$ kg. Trate-o como uma corrente de átomos iguais com essa mola. Qual é a frequência máxima, em THz?
2. Trocar todos os átomos por um isótopo 4% mais pesado muda a velocidade do som em quanto?
3. No laboratório, com razão de massas 5, qual átomo se move mais no topo do ramo acústico? E no fundo do óptico?

:::deep Respostas
1. $2\sqrt{C/m}/2\pi = 21{,}6$ THz. O silício de verdade para em 15,5: as ligações dele não são uma fila.
2. Cai 2%, porque $v \propto 1/\sqrt m$ e as molas não mudam.
3. O pesado no topo do acústico; o leve no fundo do óptico. Na borda exata, só um deles se move.
:::

## Teste o que ficou

:::quiz
? Por que a frequência do modo acústico vai a zero quando $k \to 0$?
- Porque os átomos param | A amplitude pode ser qualquer uma.
+ Porque mover o cristal inteiro não estica mola nenhuma | Certo. Sem força de volta, não há oscilação.
- Porque a massa fica infinita | A massa não entra aqui.
? Um cristal com 3 átomos por célula em uma linha tem quantos ramos?
- Dois | Dois é para dois átomos.
+ Três: um acústico e dois ópticos | Isso. Só um modo move o cristal inteiro.
- Três: todos acústicos | Só um deles vai a zero em $k = 0$.
? O que acontece com um pacote de ondas com $k$ perto da borda da zona?
- Anda à velocidade do som | Isso vale para $k$ pequeno.
- Some | A energia fica, sem ir a lugar algum.
+ Quase não sai do lugar | Sim. A velocidade de grupo é a inclinação, que ali é zero.
:::
