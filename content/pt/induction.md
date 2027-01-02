---
lead: Em 1831, Michael Faraday ligou e desligou uma corrente, e um galvanômetro em outro circuito se mexeu. Quase toda a energia elétrica do mundo ainda é gerada por esse efeito.
- calcular a tensão induzida e o sentido dela
- saber quando a regra do fluxo engana
- usar indutância e energia magnética
- achar a ressonância e a largura de um circuito RLC
---
## O fluxo que muda

Faraday descobriu que nenhuma corrente aparece enquanto tudo está parado [@faraday1832; @osind]. Aproxime um ímã de uma espira, e há corrente. Deixe-o lá, e ela some. O que conta é a **mudança** do fluxo magnético:

:::eq faraday-eq

O sinal é a lei de Lenz: a corrente induzida faz um campo que se opõe à mudança. Se ajudasse, o fluxo cresceria sozinho e a energia viria do nada.

:::steps Um gerador de bolso
1. Uma bobina de 100 voltas e 100 cm² gira a 60 voltas por segundo em um campo de 0,5 T.
? O fluxo por volta é $BA\cos\omega t$.
2. A amplitude da tensão é $\mathcal{E}_{\max} = NBA\,\omega = 100\times0{,}5\times0{,}01\times2\pi\times60 = 190\ \mathrm{V}$.
? Derivar o cosseno traz o $\omega$ para fora: girar mais depressa dá mais tensão.
3. Ligue uma lâmpada, e fica mais difícil girar a manivela.
? A corrente na bobina sente uma força que freia. É dali que sai a energia da lâmpada.
:::

## Dois efeitos em uma regra só

A regra do fluxo esconde duas físicas diferentes [@fey217]:

- **O circuito se move** em um campo parado. Quem empurra as cargas é a força magnética, $\oint(\mathbf{v}\times\mathbf{B})\cdot d\mathbf{l}$.
- **O campo muda** e o circuito está parado. Aí aparece um campo elétrico de verdade, que gira: $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$. Ele existe mesmo sem circuito nenhum.

O fato de os dois darem o mesmo número intrigou Einstein e abre o artigo de 1905 sobre a relatividade [@einstein1905em]. Em {ch:relativity-em} a coincidência acaba.

:::care O campo induzido não tem potencial
A circulação dele não é zero. A "tensão entre dois pontos" passa a depender do caminho, e dois voltímetros ligados aos mesmos pontos, por lados diferentes de um transformador, mostram valores diferentes. Os dois estão certos.
:::

A regra também falha quando o material do circuito troca no caminho, como no disco de Faraday, em que há tensão com fluxo constante [@fey217]. Em caso de dúvida, volte à força de Lorentz e à lei local.

Em um bloco de metal, as correntes induzidas fecham-se dentro dele. São as correntes de Foucault: freiam trens, aquecem panelas e fazem perder energia em transformadores, e por isso os núcleos são feitos de lâminas isoladas.

## Indutância e energia

Uma corrente faz fluxo no próprio circuito. Se ela muda, induz uma tensão que resiste à mudança:

:::eq inductor-eq

Um solenoide de 1000 voltas, com 20 cm de comprimento e 1 cm de raio, tem $L = \dfrac{\mu_0N^2A}{\ell} = \dfrac{1{,}26\times10^{-6}\times10^6\times3{,}14\times10^{-4}}{0{,}2} = 2{,}0\ \mathrm{mH}$. Com 2 A, guarda $U = \tfrac12LI^2 = 3{,}9\ \mathrm{mJ}$. Um indutor é para a corrente o que a massa é para a velocidade: não a proíbe de mudar, mas cobra por isso. Abra o circuito de repente, e a tensão sobe até saltar uma faísca.

:::check
Em um ímã de ressonância de 3 T, cada metro cúbico guarda $\dfrac{B^2}{2\mu_0} = \dfrac{9}{2\times1{,}26\times10^{-6}} = 3{,}6\times10^6\ \mathrm{J/m^3}$. É perto da energia de um quilo de dinamite. Quando a bobina supercondutora aquece e deixa de ser supercondutora, essa energia ferve o hélio em segundos.
:::

## O circuito que ressoa

Junte um capacitor, um indutor e um resistor. A energia vai e volta entre o campo elétrico e o magnético, e o resistor a gasta aos poucos:

:::eq rlc-eq

Para correntes que oscilam como $e^{-i\omega t}$, cada peça vira um número complexo, a [[impedance]]:

$$Z_R = R, \qquad Z_L = -i\omega L, \qquad Z_C = \frac{i}{\omega C}$$

Em série, somam-se: $Z = R - i\left(\omega L - \dfrac{1}{\omega C}\right)$. Na ressonância, as partes imaginárias se cancelam e só o resistor limita a corrente. Os livros de engenharia usam $e^{+j\omega t}$, e lá os sinais de $i$ aparecem trocados.

:::steps Sintonizar uma rádio
1. Com $L = 250\ \mu\mathrm{H}$ e $C = 100\ \mathrm{pF}$: $f_0 = \dfrac{1}{2\pi\sqrt{2{,}5\times10^{-4}\times10^{-10}}} = 1{,}007\ \mathrm{MHz}$.
? Está na faixa AM.
2. Com $R = 10\ \Omega$, o [[quality-factor]] é $Q = \dfrac{\omega_0L}{R} = \dfrac1R\sqrt{\dfrac LC} = \dfrac{1581}{10} = 158$.
? São uns $158/2\pi \approx 25$ ciclos até a energia cair a 37%.
3. A largura do pico é $f_0/Q = 6{,}4\ \mathrm{kHz}$.
? Duas estações separadas por 10 kHz ficam distinguíveis, por pouco.
:::

:::sim emrlc

Essa curva tem a mesma forma em toda a física: a linha de absorção de um átomo, a ressonância de um núcleo, o modo de uma cavidade. Estreita quer dizer pouca perda e muita memória.

## Exercícios

1. Uma barra de comprimento $\ell$ desliza com velocidade $v$ sobre trilhos, em um campo $B$ perpendicular. Ache a tensão pelos dois efeitos.
2. Uma corrente em um circuito RL é desligada. Qual é o tempo de queda?
3. Um campo uniforme em um cilindro cresce a um ritmo $\dot B$. Qual é o campo elétrico a uma distância $r$ do eixo, dentro dele?

:::deep Respostas
1. $B\ell v$, tanto pela força $evB$ sobre cada carga quanto pela área que cresce.
2. $L/R$. Para 2 mH e 10 Ω, 0,2 ms.
3. $r\dot B/2$, em círculos. É o campo que acelera elétrons em um bétatron.
:::

## Teste o que ficou

:::quiz
? Um ímã cai dentro de um tubo de cobre e desce devagar. Por quê?
- O cobre é magnético | Ele não é atraído por ímãs.
+ As correntes induzidas no tubo fazem um campo que freia a queda | Isso. É a lei de Lenz.
- O ar fica preso | Um cilindro de madeira cairia depressa.
? Na ressonância, a corrente em um RLC em série é limitada por
- L | O efeito dele cancela o do capacitor.
- C | O efeito dele cancela o do indutor.
+ R | Certo. Sobra só a perda.
? Há um campo elétrico em volta de um solenoide cuja corrente está crescendo?
+ Sim, mesmo onde B é zero | Isso. O fluxo lá dentro muda, e o campo elétrico circula do lado de fora.
- Não, porque B é zero fora dele | A lei fala do fluxo cercado, e não do campo no fio.
- Só se houver uma espira | A espira só revela o campo.
:::
