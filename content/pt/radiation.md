---
lead: Uma corrente constante tem um campo que a acompanha. Uma corrente que muda solta parte do campo, e essa parte nunca mais volta. Aqui se vê por que toda antena funciona, por que o átomo clássico morreria em um instante e por que o rádio chega tão longe.
- escrever potenciais com o atraso da luz
- separar o campo próximo do campo que se solta
- usar a fórmula de Larmor
- calcular a potência de uma antena pequena
---
## O passado, visto daqui

No calibre de Lorenz, as equações de Maxwell viram quatro equações de onda iguais, como $\left(\nabla^2 - \dfrac{1}{c^2}\dfrac{\partial^2}{\partial t^2}\right)\varphi = -\dfrac{\rho}{\varepsilon_0}$. Com a função de Green causal de {ch:green-functions}, a solução é imediata [@fey221; @jacksonbook]:

:::eq retarded-eq

São as fórmulas da eletrostática e da magnetostática, com uma mudança: cada pedaço da fonte é visto como era quando a luz saiu dele. O Sol que você vê é o de oito minutos atrás.

:::care Não ponha atraso em Coulomb e Biot-Savart
O atraso entra nos **potenciais**. Ao derivá-los, a derivada também age sobre $t_r$, e surgem termos novos, com $\dot\rho$ e $\dot{\mathbf{J}}$. São eles que dão a radiação. Quem põe $t_r$ direto na lei de Coulomb os perde.
:::

## O dipolo que oscila

Uma fonte muito menor que o comprimento de onda se resume, na primeira ordem, ao seu dipolo elétrico.

:::steps Do dipolo à potência
1. Para uma fonte pequena, $\int\mathbf{J}\,d^3r' = \dot{\mathbf{p}}$, e $\mathbf{A} = \dfrac{\mu_0}{4\pi r}\,\dot{\mathbf{p}}(t - r/c)$.
? Sai da conservação da carga. O atraso dentro da fonte é desprezado.
2. Longe, só interessa o que cai com $1/r$. A derivada precisa agir no atraso: $\mathbf{B} = \nabla\times\mathbf{A} \approx \dfrac{\mu_0}{4\pi cr}\,\ddot{\mathbf{p}}\times\hat{\mathbf{n}}$.
? Derivar o $1/r$ daria $1/r^2$, que some na distância.
3. $\mathbf{E} = c\,\mathbf{B}\times\hat{\mathbf{n}}$, e a energia que passa por área é $EB/\mu_0$, proporcional a $\sin^2\theta/r^2$.
? O $1/r^2$ cancela a área da esfera: a mesma energia passa em todas elas. É isso que "solta" quer dizer.
4. Somando em todas as direções, $\displaystyle\int\sin^2\theta\,d\Omega = \dfrac{8\pi}{3}$.
? E sai a potência total.
:::

:::eq dipole-rad

:::sim emdipole

Perto do centro as linhas saem de uma ponta e entram na outra, como em um dipolo parado, e a energia vai e volta. Mais longe, elas se fecham em si mesmas e partem. O campo completo de um dipolo que oscila mostra as duas partes:

$$\mathbf{E} = \frac{1}{4\pi\varepsilon_0}\left\{\frac{k^2}{r}\left(\hat{\mathbf{n}}\times\mathbf{p}\right)\times\hat{\mathbf{n}} + \left(\frac{1}{r^3} - \frac{ik}{r^2}\right)\left[3\hat{\mathbf{n}}(\hat{\mathbf{n}}\cdot\mathbf{p}) - \mathbf{p}\right]\right\}e^{ikr}$$

Os termos se igualam em $r = 1/k = \lambda/2\pi$. Mais perto é o [[near-field]]. Uma etiqueta de pagamento por aproximação, a 13,56 MHz, tem $\lambda/2\pi = 3{,}5\ \mathrm{m}$: ela funciona a centímetros, no campo próximo, sem emitir quase nada.

## Larmor, e o átomo que não devia existir

Para uma carga só, $\ddot{\mathbf{p}} = q\dot{\mathbf{v}}$:

:::eq larmor

Toda carga acelerada emite. Um elétron em órbita está acelerado, e portanto deveria perder energia e cair no núcleo. A conta dá, para o hidrogênio, $t = \dfrac{a_0^3}{4r_e^2c} = 1{,}6\times10^{-11}\ \mathrm{s}$. O fato de a matéria durar foi um dos motivos para inventar a mecânica quântica.

:::steps Quanto tempo um átomo brilha?
1. Um elétron preso por uma mola perde energia a um ritmo $\gamma = \tau_0\omega^2, \quad \tau_0 = \dfrac{e^2}{6\pi\varepsilon_0m_ec^3} = 6{,}3\times10^{-24}\ \mathrm{s}$.
? Divida a potência de Larmor média por $m\omega^2x_0^2/2$ [@fey132].
2. Na luz amarela do sódio, $\omega \approx 3{,}2\times10^{15}\ \mathrm{rad/s}$, e $\gamma = 6{,}3\times10^{-24}\times(3{,}2\times10^{15})^2 = 6\times10^7\ \mathrm{s^{-1}}$.
? São 16 ns.
3. A luz dura uns $5\times10^7$ radianos de oscilação, e a linha tem essa largura relativa, minúscula.
? O valor medido no sódio também é perto de 16 ns. Nem sempre a conta clássica acerta assim: a versão quântica, em {ch:light-quanta}, troca a carga vezes amplitude por um elemento de matriz.
:::

## Antenas

Em um pedaço de fio de comprimento $\ell \ll \lambda$ com corrente $I_0\cos\omega t$, $\ddot p = \omega I_0\ell$. A potência cabe em um resistor equivalente:

:::eq rad-res

Para 3 cm e 300 MHz, $R_{\mathrm{rad}} = 80\pi^2\times(0{,}03)^2 = 0{,}71\ \Omega$. A resistência do próprio fio e dos contatos pode ser parecida, e aí metade da potência vira calor. Por isso antenas têm, sempre que dá, perto de meia onda: nesse tamanho a resistência sobe a 73 Ω, próxima da dos cabos.

Se o dipolo elétrico é zero ou parado, sobram o magnético e o quadrupolo, com potência menor por um fator da ordem de $(\ell/\lambda)^2$. Para um átomo emitindo luz, isso é um milhão de vezes menos. É por esse motivo que se fala em transições proibidas.

## Exercícios

1. Uma esfera carregada pulsa, mudando de raio. Ela emite?
2. Duas antenas iguais, a meia onda uma da outra, oscilam em fase. Em que direção não chega nada?
3. Por que a potência de uma antena curta cresce com $\omega^2$, se a corrente é a mesma, e a de um dipolo de amplitude fixa cresce com $\omega^4$?

:::deep Respostas
1. Não. Fora dela o campo é sempre o de uma carga pontual. Não há radiação de monopolo.
2. Ao longo da linha que as une: as ondas chegam com meia onda de diferença.
3. $\ddot p = \omega I\ell$ com corrente fixa, e $\omega^2p_0$ com dipolo fixo. O quadrado dá $\omega^2$ e $\omega^4$.
:::

## Teste o que ficou

:::quiz
? O campo de radiação cai com $1/r$. Por que isso importa?
- Ele fica mais forte que o estático perto da fonte | Perto, é o contrário.
+ A energia que passa por uma esfera não depende do raio dela | Certo. Ela vai embora para sempre.
- Ele viaja mais depressa | Tudo viaja a $c$.
? Em que direção uma antena vertical emite mais?
- Para cima | Ao longo dela não sai nada.
+ Para os lados | Isso: $\sin^2\theta$ é máximo a 90°.
- Igual em todas | Nenhum dipolo faz isso.
? Uma carga com velocidade constante no vácuo emite?
+ Não | Certo. Visto dela, ela está parada.
- Sim, se for rápida | A velocidade não basta. Em um material, acima da velocidade da luz ali, há a luz de Cherenkov.
- Sim, pouco | É exatamente zero.
:::
