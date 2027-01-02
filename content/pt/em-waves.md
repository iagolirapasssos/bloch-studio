---
lead: Junte as equações de Maxwell no vazio, sem carga nem corrente, e elas ainda têm soluções. São campos que se sustentam sozinhos e correm a 299 792 458 metros por segundo. Nós os chamamos de luz.
- deduzir a equação de onda
- descrever a polarização da luz
- calcular reflexão, ângulo de Brewster e reflexão total
- estimar quanto uma onda entra em um metal
---
## A luz sai da conta

:::steps Das equações de Maxwell à onda
1. No vácuo, aplique o rotacional à lei de Faraday: $\nabla\times(\nabla\times\mathbf{E}) = -\dfrac{\partial}{\partial t}(\nabla\times\mathbf{B}) = -\mu_0\varepsilon_0\dfrac{\partial^2\mathbf{E}}{\partial t^2}$.
? A última passagem usa a lei de Ampère com o termo de Maxwell.
2. Pela identidade do capítulo {ch:vector-calculus}: $\nabla\times(\nabla\times\mathbf{E}) = \nabla(\nabla\cdot\mathbf{E}) - \nabla^2\mathbf{E} = -\nabla^2\mathbf{E}$.
? Sem cargas, o divergente de $\mathbf{E}$ é zero.
3. Juntando: $\nabla^2\mathbf{E} = \mu_0\varepsilon_0\,\partial^2\mathbf{E}/\partial t^2$. A velocidade é $\dfrac{1}{\sqrt{1{,}2566\times10^{-6}\times8{,}8542\times10^{-12}}} = 2{,}998\times10^8\ \mathrm{m/s}$.
? Duas constantes medidas com bobinas e capacitores dão a velocidade da luz.
:::

:::eq wave-em

Uma onda plana $e^{i(\mathbf{k}\cdot\mathbf{r} - \omega t)}$ tem $\omega = ck$ e $\mathbf{k}\cdot\mathbf{E} = 0$: o campo elétrico é perpendicular à direção em que ela anda. O magnético é perpendicular aos dois, em fase, com $B = E/c$. Heinrich Hertz produziu e detectou essas ondas no laboratório em 1888 [@hertz1888]. Rádio, luz visível e raios X diferem só na frequência [@oswaves].

## Polarização

Sobram duas direções para o campo, e portanto duas polarizações [@bornwolf]:

$$\mathbf{E} = \mathrm{Re}\left[\left(E_x\,\hat{\mathbf{x}} + E_y\,\hat{\mathbf{y}}\right)e^{i(kz - \omega t)}\right]$$

Se $E_x$ e $E_y$ estão em fase, o campo oscila em uma linha: é a [[light-polarization]] linear. Se têm o mesmo tamanho e uma diferença de fase de 90°, a ponta do campo descreve um círculo. Dois números complexos descrevem tudo, exatamente como um spin ½. A esfera de Poincaré, da óptica, é a esfera de Bloch de {ch:time-evolution}.

## Na fronteira entre dois meios

Em um material transparente a luz anda a $c/n$, com $n = \sqrt{\varepsilon_r}$ se ele não for magnético. Na fronteira, as condições do capítulo {ch:dielectrics} precisam valer em todos os pontos e instantes. Isso fixa a frequência, a componente de $\mathbf{k}$ ao longo da superfície (a lei de Snell) e as amplitudes, dadas pelas fórmulas de Fresnel [@fey233; @bornwolf]:

:::eq fresnel-eq

:::sim emfresnel

- **De frente**, as duas polarizações refletem igual. Entre ar e vidro, $\left(\dfrac{1{,}5 - 1}{1{,}5 + 1}\right)^2 = 4\%$ em cada superfície. Uma lente com dez superfícies perderia um terço da luz se não fossem as camadas antirreflexo.
- **No ângulo de Brewster**, $\tan\theta_B = n_2/n_1$, a polarização p não reflete nada. Para o vidro, 56°. Por isso óculos polarizados cortam o brilho do asfalto e da água.
- **Saindo do vidro para o ar**, acima de $\sin\theta_c = n_2/n_1$ tudo reflete. Para o vidro, 42°. É o que segura a luz em uma fibra óptica.

:::deep O que há do outro lado da reflexão total
A componente $k_z = \sqrt{k_2^2 - k_\parallel^2}$ fica imaginária, e o campo decai como $e^{-\kappa z}$, em uma distância parecida com o comprimento de onda. É uma [[evanescent-wave]]. Ela não leva energia para longe, mas existe: encoste outro vidro a uma fração de onda e parte da luz passa [@fey233]. É o tunelamento de {ch:quantum}, feito com luz.
:::

## Dentro de um condutor

Em um metal há corrente $\mathbf{J} = \sigma\mathbf{E}$, e o número de onda fica complexo: $k^2 = \mu_0\varepsilon_0\omega^2 + i\mu_0\sigma\omega \approx i\mu_0\sigma\omega$. A raiz dá $k = \dfrac{1 + i}{\delta}$: a onda oscila e morre na mesma distância.

:::eq skin-eq

| Material e frequência | Profundidade |
|---|---|
| Cobre, 60 Hz | 8,4 mm |
| Cobre, 1 GHz | 2,1 μm |
| Água do mar, 10 kHz | 2,5 m |

É o [[skin-effect]]. Em alta frequência, só a casca do fio conduz, e a resistência sobe. Submarinos só recebem rádio de frequência muito baixa.

:::care Onde a fórmula termina
Ela supõe que o elétron colide muitas vezes em um ciclo. No infravermelho isso deixa de ser verdade, e vale o modelo de Drude completo: o metal reflete até a frequência de plasma e depois fica transparente, como se vê em {ch:scattering} e {ch:optics}. Em metais puros e frios, o livre caminho médio passa da profundidade calculada, e aparece o efeito pelicular anômalo.
:::

## Exercícios

1. Qual índice e qual espessura uma camada sobre o vidro precisa ter para anular a reflexão de frente?
2. Uma luz circular incide no ângulo de Brewster. Qual é a polarização da luz refletida?
3. Mostre que a energia de uma onda plana é metade elétrica e metade magnética.

:::deep Respostas
1. $n = \sqrt{n_1n_2} \approx 1{,}22$ e um quarto de onda dentro da camada. Não há sólido compacto comum com esse índice; usa-se fluoreto de magnésio, com 1,38, ou várias camadas.
2. Linear, só s.
3. $B^2/2\mu_0 = E^2/2\mu_0c^2 = \varepsilon_0E^2/2$.
:::

## Teste o que ficou

:::quiz
? O que muda quando a luz entra do ar no vidro?
- A frequência | Os dois lados precisam oscilar juntos na fronteira.
+ O comprimento de onda e a velocidade | Certo. Os dois caem pelo fator $n$.
- A cor | O olho e os detectores respondem à frequência, que não muda.
? Você olha a água em um ângulo de 53° e gira um polarizador até o reflexo sumir. O que ele bloqueia?
+ A polarização s, a única que reflete nesse ângulo | Isso. É o ângulo de Brewster da água.
- A polarização p | Nesse ângulo, ela não reflete.
- Toda a luz | O fundo continua visível.
? Um fio de cobre maciço e um tubo de cobre de mesmo diâmetro levam 1 GHz. A resistência
- do maciço é muito menor | O miolo não participa.
+ é praticamente a mesma | Certo, se a parede do tubo tiver mais que alguns micrometros.
- do tubo é zero | O cobre continua sendo resistivo.
:::
