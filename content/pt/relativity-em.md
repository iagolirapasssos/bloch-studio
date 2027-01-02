---
lead: O eletromagnetismo já era relativístico quarenta anos antes da relatividade. Quem anda ao lado de um fio vê campo elétrico onde você vê campo magnético, e os dois têm razão. Os campos E e B são pedaços de uma coisa só.
- escrever cargas e potenciais como quadrivetores
- transformar os campos de um observador para outro
- usar os dois invariantes
- calcular o campo de uma carga rápida
---
## Um fio, dois observadores

Um ímã se move perto de uma espira, ou a espira perto do ímã: a corrente é a mesma, e a explicação de 1900 era diferente em cada caso. Einstein abriu com isso o artigo de 1905 [@einstein1905em]. A saída foi levar a sério que as leis são iguais para todos os observadores em movimento uniforme, com o mesmo $c$. O tempo e o espaço se misturam pela [[lorentz-transformation]], e com eles as fontes e os campos. O livro de Edward Purcell ficou famoso por ensinar o magnetismo assim [@purcellmorin].

:::steps O magnetismo como efeito da relatividade
1. Um fio neutro leva corrente $I$. Uma carga $q$ anda com velocidade $v$ ao longo dele. Para você, a força é magnética, $qvB$.
? O fio é neutro: não há campo elétrico.
2. No referencial da carga, ela está parada, e uma força magnética sobre ela é impossível. Mas a densidade de carga do fio mudou: $\rho' = \gamma\left(\rho - \dfrac{vJ}{c^2}\right) = -\dfrac{\gamma vJ}{c^2}$.
? Cargas positivas e negativas andam a velocidades diferentes, e se contraem de modo diferente.
3. O fio carregado faz um campo elétrico $E' = \dfrac{\lambda'}{2\pi\varepsilon_0r} = -\dfrac{\gamma vI}{2\pi\varepsilon_0c^2r}$.
? É o campo de um fio com carga $\lambda'$ por metro.
4. O tamanho dele é $|E'| = \gamma v\,\dfrac{\mu_0I}{2\pi r} = \gamma vB$. A força é a mesma, com o fator $\gamma$ que as forças transversais ganham na mudança de referencial.
? Os elétrons de um fio andam a décimos de milímetro por segundo. O efeito é de uma parte em $10^{25}$, e mesmo assim move motores, porque a carga que quase se cancela é enorme.
:::

## Quadrivetores

Um [[four-vector]] é um conjunto de quatro números que muda como $(ct, \mathbf{r})$. Carga e corrente formam um. Os potenciais, no calibre de Lorenz, formam outro [@tongem; @landaufields]:

$$J^\mu = (c\rho,\ \mathbf{J}), \qquad A^\mu = (\varphi/c,\ \mathbf{A}), \qquad \partial_\mu J^\mu = 0$$

A conservação da carga vira uma linha só, igual para todos. Este livro usa a métrica $(+,-,-,-)$. Muitos textos usam a contrária, e os sinais mudam de lugar. Confira antes de copiar uma fórmula.

## O tensor do campo

Os campos são derivadas dos potenciais. Juntas, elas formam uma matriz antissimétrica $4\times4$, com seis números independentes: três de $\mathbf{E}$ e três de $\mathbf{B}$.

:::eq tensor-eq

E as equações de Maxwell ficam assim:

:::eq cov-maxwell

A força de Lorentz também cabe em uma linha, com $u^\nu$ a velocidade em quatro dimensões e $\tau$ o tempo próprio:

$$\frac{dp^\mu}{d\tau} = q\,F^{\mu\nu}u_\nu$$

## Trocar de observador

Transformar o tensor mistura os seis números:

:::eq boost-eq

A componente ao longo do movimento não muda. As outras trocam pedaços entre si. Em velocidade baixa, quem se move em um campo $\mathbf{B}$ sente um campo elétrico $\mathbf{v}\times\mathbf{B}$: está resolvida a coincidência de {ch:induction}. E um elétron rápido no campo elétrico de um núcleo sente um campo magnético, que age sobre o spin dele. É a origem do [[spin-orbit]].

Dois números não mudam:

:::eq invariants-eq

Eles dizem o que é possível:

- Se $\mathbf{E}\cdot\mathbf{B} = 0$ e $E < cB$, há um referencial sem campo elétrico. Ele anda com velocidade $E/B$, e nele a carga só gira. Visto daqui, ela gira **e** anda de lado. É a deriva do efeito Hall.
- Se $E > cB$, há um referencial sem campo magnético, e a carga é acelerada sem parar.
- Em uma onda plana, os dois invariantes são zero. Nenhum observador a transforma em campo estático.

## O campo de uma carga rápida

Comece com a carga parada, com o campo de Coulomb, e mude de referencial:

$$\mathbf{E} = \frac{q}{4\pi\varepsilon_0r^2}\,\frac{1 - \beta^2}{(1 - \beta^2\sin^2\theta)^{3/2}}\,\hat{\mathbf{r}}, \qquad \mathbf{B} = \frac{1}{c^2}\,\mathbf{v}\times\mathbf{E}$$

:::sim emboost

O campo aponta para onde a carga **está agora**, e não para onde estava quando o sinal saiu, desde que ela não tenha mudado de velocidade. Ele se achata: cresce $\gamma$ vezes de lado e cai por $\gamma^2$ à frente. Uma carga com $\gamma = 1000$ passa por um átomo como um clarão de luz, um pulso curtíssimo com $E$ e $cB$ quase iguais.

:::check
Um elétron solto em um campo de 1 MV/m: $x = \dfrac{mc^2}{qE}\left[\sqrt{1 + \left(\dfrac{qEt}{mc}\right)^2} - 1\right]$. A distância característica $mc^2/eE$ é 0,51 m. Antes dela vale a mecânica de Newton; depois, a velocidade encosta em $c$ e só a energia cresce.
:::

:::care Um fio neutro é neutro para quem?
"Neutro" depende do observador quando há corrente. A carga total de um objeto isolado, não: ela é a mesma para todos. O que muda é como ela se distribui em um circuito em movimento, com cargas a mais de um lado e a menos do outro.
:::

## Exercícios

1. Um capacitor de placas paralelas passa por você, com velocidade paralela às placas. Que campos você vê?
2. Mostre que $\partial_tB$ e $\nabla\times\mathbf{E}$ saem de $\partial_\mu\tilde F^{\mu\nu} = 0$, para $\nu = x$.
3. Uma onda plana é vista por alguém que foge dela a $v$. Como mudam $E$ e $\omega$?

:::deep Respostas
1. $E' = \gamma E$, porque as placas se contraem e a carga por área cresce, e $B' = \gamma vE/c^2$, das correntes que as placas em movimento formam.
2. $\nu = x$ dá $-\tfrac1c\left(\partial_tB_x + (\nabla\times\mathbf{E})_x\right) = 0$, a menos de um sinal global.
3. Os dois caem pelo mesmo fator $\sqrt{(1 - \beta)/(1 + \beta)}$. A razão entre a energia e $\omega$ não muda: é o que se espera de um número fixo de fótons.
:::

## Teste o que ficou

:::quiz
? Em um referencial há só campo elétrico. Pode haver outro com só campo magnético?
- Sim, basta andar depressa | O sinal de $B^2 - E^2/c^2$ não muda.
+ Não | Certo. O invariante é negativo em um e seria positivo no outro.
- Só para velocidades maiores que $c$ | Essas não existem para observadores.
? Por que o magnetismo de um fio é perceptível, se $v/c$ dos elétrons é tão pequeno?
+ Porque a quantidade de carga em movimento é gigantesca e a parte elétrica se cancela | Isso.
- Porque os elétrons andam quase à velocidade da luz | Andam a décimos de milímetro por segundo.
- Porque o fio é um ímã | Cobre não é.
? O campo elétrico de uma carga em movimento uniforme aponta
- para a posição que ela tinha quando o sinal partiu | Parece razoável, e está errado.
+ para a posição atual dela | Certo. A conta do atraso e a transformação de Lorentz concordam.
- na direção da velocidade | Só para quem está na frente.
:::
