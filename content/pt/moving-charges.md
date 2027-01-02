---
lead: Uma carga quase tão rápida quanto a luz, ao fazer uma curva, acende um farol à sua frente. Com esse farol se vê a estrutura das proteínas e dos cristais. E a pergunta que sobra, o que a luz emitida faz com a própria carga, a teoria clássica nunca respondeu por inteiro.
- usar os campos de Liénard-Wiechert
- explicar por que a radiação aponta para a frente
- estimar a potência e a cor da luz de um síncrotron
- dizer o que há de errado com a força de Abraham-Lorentz
---
## O atraso de uma fonte que corre

Ponha uma carga pontual nos potenciais retardados. Parece que bastaria dividir por $R$, mas a carga anda enquanto o sinal sai, e um observador à frente recebe espremido o que ela emitiu em um tempo maior: $\dfrac{dt}{dt_r} = 1 - \hat{\mathbf{n}}\cdot\boldsymbol\beta$. Esse fator entra em tudo [@fey221; @jacksonbook]:

:::eq lw-eq

- O primeiro termo só depende da velocidade e cai com $1/R^2$. É o campo achatado de {ch:relativity-em}.
- O segundo só existe com aceleração e cai com $1/R$. É a radiação.

Os dois têm o denominador $(1 - \hat{\mathbf{n}}\cdot\boldsymbol\beta)^3$, que fica minúsculo quando a carga vem na sua direção. Tudo se concentra em um cone de meia abertura $1/\gamma$.

:::sim emsynch

Suba a velocidade devagar. A 50% de $c$ o lóbulo já pende para a frente. A 99%, ele é uma agulha.

A potência total é a fórmula de Larmor com a relatividade dentro:

:::eq lienard-eq

Para a mesma aceleração, $P_\parallel \propto \gamma^6\dot v^2, \qquad P_\perp \propto \gamma^4\dot v^2$. Mas a comparação justa é com a mesma **força**. Aí a curva ganha, por um fator $\gamma^2$: em um acelerador reto de elétrons quase não há perda, e em um anel ela domina o projeto.

## Luz síncrotron

:::steps A cor da luz de um anel
1. O cone de abertura $1/\gamma$ varre o observador enquanto a carga anda $\Delta t_r \approx \dfrac{2\rho}{\gamma c}$.
? O farol gira com ela, em uma curva de raio $\rho$ [@fey134].
2. Para o observador, esse tempo é comprimido: $\Delta t = (1 - \beta)\,\Delta t_r \approx \dfrac{1}{2\gamma^2}\cdot\dfrac{2\rho}{\gamma c} = \dfrac{\rho}{\gamma^3c}$.
? Com $1 - \beta \approx 1/2\gamma^2$.
3. Um pulso dessa duração contém frequências até $\omega \sim \gamma^3c/\rho$.
? É a largura de Fourier. O cálculo completo, de Julian Schwinger, dá o fator 3/2 [@schwinger1949].
:::

:::eq synch-eq

:::check
Um anel de 3 GeV, como o Sirius, em Campinas, tem $\gamma \approx 5900$. Em um ímã com raio de curva de 10 m, a energia crítica é 6,0 keV, raios X com comprimento de onda perto da distância entre átomos. Se a volta inteira tivesse esse raio, cada elétron perderia 0,72 MeV por volta. Com 100 mA circulando, seriam 72 kW de luz, repostos pelas cavidades de {ch:waveguides}.
:::

A luz foi vista pela primeira vez em 1947, em uma máquina da General Electric com tubo transparente [@elder1947]. De incômodo ela virou o propósito. Nos anéis modernos, fileiras de ímãs alternados, os onduladores, fazem o elétron serpentear com período $\lambda_u$. As ondas de cada curva se somam em fase quando

$$\lambda = \frac{\lambda_u}{2\gamma^2}\left(1 + \frac{K^2}{2}\right)$$

com $K$ uma medida da força dos ímãs. Com $\lambda_u = 2\ \mathrm{cm}$, $K = 1$ e 3 GeV, sai 0,44 nm. A [[synchrotron-radiation]] também é um problema: aquece as câmaras de vácuo e arranca gás das paredes [@suetsugu].

## A carga sente a própria luz

Se a luz leva energia, algo freia a carga. Que força é essa? Para velocidades baixas, a conservação da energia em média pede $m\tau_0\ddot{\mathbf{v}}$, a força de Abraham-Lorentz:

:::eq ll-eq

É a única força fundamental com a derivada da aceleração, e ela dá soluções absurdas. Sem força externa nenhuma, $\dot{\mathbf{v}} = \dot{\mathbf{v}}_0\,e^{t/\tau_0}$: a carga dispara sozinha. Se você proíbe essas soluções, a carga passa a se mover um tempo $\tau_0$ **antes** de a força chegar.

O problema tem raiz na carga pontual. Faça a conta com uma bolinha de raio $a$, somando a força de cada pedaço sobre os outros [@fey228]. O primeiro termo é uma massa, $m_{\mathrm{em}} \sim \dfrac{e^2}{4\pi\varepsilon_0ac^2}$, infinita quando $a \to 0$. O segundo é o de Abraham-Lorentz e não depende de $a$. Os seguintes somem. Dirac refez a dedução com a relatividade em 1938 e absorveu o infinito na massa medida [@dirac1938]. As soluções que disparam continuaram lá.

A saída moderna é reconhecer que a equação já era uma aproximação. Como a correção é pequena, pode-se usar $m\dot{\mathbf{v}} \approx \mathbf{F}_{\mathrm{ext}}$ dentro dela. O resultado é a equação de Landau e Lifshitz, sem disparos nem premonições [@landaufields; @griffiths2010]. Em 2009, Samuel Gralla, Abraham Harte e Robert Wald deduziram a correção com rigor, a partir de um corpo extenso que encolhe junto com a sua carga e a sua massa. Eles concluem que a forma reduzida é a que se justifica [@gralla2009].

## Medir a reação

A [[radiation-reaction]] é minúscula em campos comuns. Ela disputa com a força de Lorentz quando $\gamma E$ chega perto do campo crítico da eletrodinâmica quântica, $E_c = \dfrac{m_e^2c^3}{e\hbar} = 1{,}3\times10^{18}\ \mathrm{V/m}$. Em 2018, dois experimentos jogaram elétrons de centenas de MeV a 2 GeV contra pulsos de laser intensos e viram os elétrons saírem com menos energia [@cole2018; @poder2018]. Os dados de Jason Cole e colegas são compatíveis com uma descrição com correções quânticas e a favorecem, mas com pouca significância estatística. Há uma razão para esperá-las: a teoria clássica deixa o elétron emitir fótons com mais energia do que ele tem. Distinguir bem os modelos ainda é um problema em aberto.

## Exercícios

1. Mostre que a fórmula de Liénard dá $\gamma^4$ na curva e $\gamma^6$ na freada.
2. Por que se usam prótons, e não elétrons, nos anéis de maior energia?
3. Estime $\tau_0c$ para o elétron e compare com o raio clássico.

:::deep Respostas
1. Perpendicular: $\dot\beta^2(1 - \beta^2) = \dot\beta^2/\gamma^2$. Paralelo: o produto vetorial é zero.
2. A perda vai com $\gamma^4$. Com a mesma energia, $\gamma$ é 1836 vezes menor, e a perda, $10^{13}$ vezes.
3. $\tau_0c = 1{,}9\times10^{-15}\ \mathrm{m}$, dois terços do raio clássico. Muito antes dessa escala, a mecânica quântica já manda: o comprimento de Compton reduzido é 200 vezes maior.
:::

## Teste o que ficou

:::quiz
? Por que a luz de um síncrotron chega em pulsos tão mais curtos que o tempo da curva?
- Porque os ímãs pulsam | Eles são constantes.
+ Porque o cone é estreito e a carga corre quase junto com a luz que emite | Certo. Sai o fator $\gamma^{-3}$.
- Porque os elétrons são pequenos | O tamanho não entra.
? A solução que dispara, $e^{t/\tau_0}$, mostra que
- cargas livres aceleram sozinhas | Nunca se viu isso.
+ a equação de Abraham-Lorentz foi usada fora da sua validade | Isso. A correção deveria ser pequena.
- a energia não se conserva | O erro é da equação, e não da natureza.
? Dobrar a energia dos elétrons em um anel de mesmo raio multiplica a energia perdida por volta por
- 4 | Cresce mais depressa.
- 8 | Isso é a energia dos fótons.
+ 16 | Certo: $\gamma^4$.
:::
