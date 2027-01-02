---
lead: Até aqui cada problema teve o seu truque. Agora vem o método: resolva uma vez para uma fonte pontual, com as bordas que interessam, e todo o resto vira uma soma. A mesma ideia serve para a eletrostática, para as ondas e para os elétrons de um sólido.
- construir a função de Green de um problema
- usar harmônicos esféricos para separar fonte e observador
- entender de onde vem a condição de causalidade
- reconhecer funções de Green em mecânica quântica
---
## Uma fonte de cada vez

A equação de Poisson é linear. Uma distribuição de carga é uma soma de pontos, e a resposta é a soma das respostas. A [[green-function]] é a resposta a um ponto só [@jacksonbook; @zangwill]:

:::eq green-def

No espaço vazio, ela é $G_0 = \dfrac{1}{4\pi|\mathbf{r} - \mathbf{r}'|}$, a lei de Coulomb. Com bordas, some a ela uma solução de Laplace que acerte o valor na superfície. É exatamente a carga imagem de {ch:boundary-problems}. Com a função na mão, as cargas e as tensões entram em uma única fórmula:

:::eq green-sol

:::deep De onde vem a fórmula
Do teorema de Gauss aplicado a $\varphi\nabla G - G\nabla\varphi$. O volume dá $\int(\varphi\nabla^2G - G\nabla^2\varphi) = -\varphi(\mathbf{r}) + \tfrac{1}{\varepsilon_0}\int G\rho$. A superfície dá $\oint(\varphi\,\partial_nG - G\,\partial_n\varphi)$, e o segundo termo some porque $G = 0$ nela. Com outra condição, $\partial_nG$ constante na borda, a fórmula usa o campo na superfície em vez do potencial. É a de Neumann.
:::

Ela tem uma simetria útil: $G(\mathbf{r}, \mathbf{r}') = G(\mathbf{r}', \mathbf{r})$. Trocar a fonte e o detector de lugar não muda o sinal. Essa **reciprocidade** vale também para antenas, e só se quebra com um campo magnético ou com materiais que mudam no tempo.

:::steps Um disco a V volts em um plano aterrado
1. Para o semiespaço acima de um plano, $G = \dfrac{1}{4\pi}\left(\dfrac{1}{|\mathbf{r} - \mathbf{r}'|} - \dfrac{1}{|\mathbf{r} - \mathbf{r}'_{\mathrm{im}}|}\right)$, com a imagem do outro lado.
? Ela se anula no plano, como pede a condição.
2. No plano, para um observador no eixo à altura $z$, $-\dfrac{\partial G}{\partial n'} = \dfrac{z}{2\pi\,(s^2 + z^2)^{3/2}}$.
? $s$ é a distância ao centro do disco.
3. Sem cargas no volume, sobra a borda: $\varphi(z) = V\displaystyle\int_0^a\frac{z\,s\,ds}{(s^2 + z^2)^{3/2}} = V\left(1 - \frac{z}{\sqrt{z^2 + a^2}}\right)$.
? O $2\pi$ do anel cancela o do denominador.
4. Perto do disco, $\varphi \to V$. Longe, $\varphi \approx Va^2/2z^2$, o potencial de um dipolo.
? Nenhuma carga precisou ser calculada.
:::

## Separar fonte e observador

O potencial $1/|\mathbf{r} - \mathbf{r}'|$ mistura os dois pontos. Em coordenadas esféricas, ele se separa [@jacksonbook; @stratton]:

:::eq addition-eq

Para um observador longe de todas as cargas, $r_> = r$ e $r_< = r'$, e sai a expansão em multipolos inteira, com todos os termos:

$$\varphi(\mathbf{r}) = \frac{1}{\varepsilon_0}\sum_{lm}\frac{q_{lm}}{2l + 1}\,\frac{Y_{lm}(\theta, \varphi)}{r^{l+1}}, \qquad q_{lm} = \int Y_{lm}^*\,r'^{\,l}\,\rho(\mathbf{r}')\,d^3r'$$

São $2l + 1$ números por ordem: um para a carga, três para o dipolo, cinco para o quadrupolo. A mesma fórmula calcula a repulsão entre dois elétrons em um átomo, e é por ela que as integrais de Slater e os parâmetros do campo cristalino aparecem nos códigos de estrutura eletrônica.

## Ondas, e o sentido do tempo

Para fontes que oscilam, a equação é a de Helmholtz, $\left(\nabla^2 + \omega^2/c^2\right)G_\omega = -\delta^3(\mathbf{r})$. Ela tem duas soluções com simetria esférica, $e^{+ikr}/4\pi r$ e $e^{-ikr}/4\pi r$. A primeira é uma onda que sai da fonte. A segunda chega a ela de todos os lados, ajustada de antemão. Escolher a primeira é impor a [[causality]]:

:::eq green-ret

As equações de Maxwell não distinguem passado e futuro. Quem distingue são as condições iniciais: nunca vemos ondas convergirem sozinhas para uma lâmpada apagada. Na conta, a escolha aparece como um pedacinho imaginário na frequência, $\omega \to \omega + i0^+$. O mesmo $i0^+$ está em toda a teoria de muitos corpos.

## Modos, densidade de estados e elétrons

Se o operador tem autofunções $u_n$ com autovalores $\lambda_n$, a função de Green é

$$G(\mathbf{r}, \mathbf{r}'; \lambda) = \sum_n\frac{u_n(\mathbf{r})\,u_n^*(\mathbf{r}')}{\lambda_n - \lambda}$$

Os polos dela são os autovalores. Troque o operador pelo hamiltoniano e tem-se $(E - \hat H)^{-1}$, a menos do sinal: a função de Green da mecânica quântica. A parte imaginária dela no ponto $\mathbf{r} = \mathbf{r}'$ conta os estados naquela energia e naquele lugar. Para elétrons, é a densidade local de estados que o microscópio de tunelamento mede. Para a luz, é a que decide com que rapidez um átomo emite, em {ch:light-quanta}.

A função também transforma uma equação diferencial em uma integral. Um objeto com $\varepsilon_r(\mathbf{r})$ espalha uma onda $\psi_0$ assim, para um campo escalar:

$$\psi = \psi_0 + \int G_\omega(\mathbf{r} - \mathbf{r}')\,\frac{\omega^2}{c^2}\left[\varepsilon_r(\mathbf{r}') - 1\right]\psi(\mathbf{r}')\,d^3r'$$

Trocar $\psi$ por $\psi_0$ dentro da integral é a aproximação de Born. Repetir a troca dá a série inteira, que se desenha com diagramas. É o primeiro passo da teoria de espalhamento, da luz aos raios X de {ch:diffraction}.

:::care O valor no próprio ponto
$G$ explode em $\mathbf{r} = \mathbf{r}'$. Para a energia de uma carga no seu próprio campo, isso é o infinito de {ch:electric-potential}. Para o campo vetorial, a singularidade ainda depende da forma do volume excluído. Quem programa equações integrais gasta boa parte do tempo nesse ponto.
:::

## Exercícios

1. Ache a função de Green de $-d^2/dx^2$ em $[0, L]$ com $G = 0$ nas pontas.
2. Mostre, com a fórmula da borda, que o potencial no centro de uma esfera sem cargas é a média na superfície.
3. Em duas dimensões, qual é a função de Green do laplaciano?

:::deep Respostas
1. $G = x_<(L - x_>)/L$. É a forma de uma corda presa, puxada em um ponto.
2. Com a fonte no centro, $G = (1/r - 1/R)/4\pi$, e $-\partial_rG = 1/4\pi R^2$ é igual em toda a superfície.
3. $-\ln|\mathbf{r} - \mathbf{r}'|/2\pi$. É o potencial de um fio.
:::

## Teste o que ficou

:::quiz
? O que muda na função de Green quando você muda as cargas?
- Tudo | Ela é a resposta a uma carga de tamanho 1.
+ Nada | Certo. Ela depende do operador e das bordas.
- Só a parte distante | Nem essa.
? Por que se escolhe $e^{+ikr}$, com $e^{-i\omega t}$?
- Porque a outra não resolve a equação | As duas resolvem.
+ Porque ela descreve ondas que saem da fonte | Isso. É a causalidade.
- Porque ela é menor longe | As duas caem com $1/r$.
? Os polos de uma função de Green, vista como função da energia, são
+ os autovalores do operador | Sim. É assim que se acham níveis e quase-partículas.
- as posições das cargas | Essas são singularidades no espaço.
- erros da aproximação | Eles são a física.
:::
