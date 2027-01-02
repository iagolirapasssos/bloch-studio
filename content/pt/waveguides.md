---
lead: Um fio espalha ondas para todo lado; um tubo de metal as conduz sem perder quase nada. Tampe as pontas e a onda fica presa. Aceleradores, radares, fornos e computadores quânticos usam a mesma matemática: um problema de autovalor na forma do metal.
- achar modos e frequências de corte
- distinguir velocidade de fase e de grupo
- calcular impedância e reflexão em uma linha
- estimar o fator de qualidade de uma cavidade
---
## Um autovalor na seção do tubo

Em um tubo de metal perfeito e seção constante, procure ondas que viajem sem mudar de forma, $e^{i(k_zz - \omega t)}$. Tudo sai de um único campo escalar na seção: $E_z$ ou $H_z$ [@jacksonbook; @wolski; @jensen].

:::eq guide-eq

São dois grupos de modos. Nos TM, $E_z$ é zero nas paredes. Nos TE, é a derivada de $H_z$ perpendicular à parede que é zero. É o mesmo problema do elétron em uma caixa e da pele de um tambor, e cada forma de seção tem a sua lista de $k_c$. Cada item da lista é um [[waveguide-mode]].

Abaixo da frequência $\omega_c = ck_c$, $k_z$ fica imaginário: a onda entra um pouco e morre. Foi o que o capítulo {ch:em-waves} chamou de [[evanescent-wave]]. É também por isso que a grade na porta do micro-ondas segura ondas de 12 cm e deixa passar a luz.

:::steps O guia padrão de 10 GHz
1. O guia WR-90 tem 2,286 cm por 1,016 cm. O modo mais baixo, TE₁₀, tem $f_c = \dfrac{c}{2a} = \dfrac{3\times10^8}{2\times0{,}02286} = 6{,}56\ \mathrm{GHz}$.
? Meia onda cabe na largura.
2. O seguinte começa no dobro, 13,1 GHz. Entre os dois só passa um modo.
? Com um modo só, um pulso não se divide em cópias que chegam em tempos diferentes.
3. A 10 GHz, $k_z = 2\pi\sqrt{f^2 - f_c^2}/c = 158\ \mathrm{rad/m}$. O comprimento de onda no tubo é $2\pi/k_z = 3{,}97\ \mathrm{cm}$, maior que os 3,0 cm do vácuo.
? A onda anda em zigue-zague, e as cristas se cruzam mais longe.
4. A 5 GHz, o campo cai a 37% em $1/\sqrt{k_c^2 - k^2} = 1{,}1\ \mathrm{cm}$.
? Um tubo curto abaixo do corte é um bom atenuador.
:::

:::sim emguide

## Mais rápido que a luz?

:::eq guide-vel

A velocidade de fase passa de $c$. Ela é a do ponto em que as cristas do zigue-zague tocam a parede, e nenhuma informação viaja com ele. A energia e o sinal vão com a velocidade de grupo, sempre menor que $c$ [@fey224]. No exemplo acima, $v_g = 0{,}755\,c$.

Repare na forma: $\omega^2 = \omega_c^2 + c^2k_z^2$ é a energia de uma partícula relativística, com $\hbar\omega_c/c^2$ no papel da massa. Prender a luz lhe dá massa. Essa frase volta em {ch:em-field-theory}.

## Linhas com dois condutores

Um tubo vazio não conduz corrente contínua. Dois condutores separados, sim: o cabo coaxial e as trilhas de um circuito têm um modo sem corte, com $\mathbf{E}$ e $\mathbf{B}$ ambos transversais, o TEM. Ele se descreve com indutância e capacitância por metro:

:::eq line-eq

Para um cabo coaxial, $Z_0 = \dfrac{60\ \Omega}{\sqrt{\varepsilon_r}}\,\ln\dfrac{b}{a}$ com raios $a$ e $b$. Com $b/a = 3{,}5$ e polietileno, dá 50 Ω. No fim da linha, uma carga diferente de $Z_0$ devolve parte da onda. Um conector mal escolhido vira um eco. A fórmula de $\Gamma$ é a de Fresnel com outro nome: cada meio tem a sua [[impedance]], e a do vácuo é $\sqrt{\mu_0/\varepsilon_0} = 377\ \Omega$.

## Cavidades

Feche o tubo com duas tampas. Agora $k_z$ também é fixado, e só certas frequências existem. Em uma caixa:

$$\omega_{mnp} = \pi c\,\sqrt{\frac{m^2}{a^2} + \frac{n^2}{b^2} + \frac{p^2}{d^2}}$$

Uma cavidade cilíndrica de raio 10 cm tem o modo mais baixo em $f = \dfrac{2{,}405\,c}{2\pi R} = 1{,}15\ \mathrm{GHz}$. Nele, o campo elétrico aponta ao longo do eixo e é máximo no centro: é o que se usa para acelerar partículas.

Paredes reais gastam energia na camada pelicular, e o modo ganha uma vida:

:::eq cavity-q

:::check
Para essa cavidade, com altura $d = R$ e cobre à temperatura ambiente, a profundidade é 1,9 μm e $Q = \dfrac{1}{\delta}\,\dfrac{R}{1 + R/d} = \dfrac{0{,}1}{1{,}9\times10^{-6}\times2} = 2{,}6\times10^4$. Em palavras: o volume que guarda energia dividido pela camada que a gasta. Em nióbio supercondutor, $Q$ passa de $10^{10}$, e um toque dura segundos.
:::

A mesma conta, feita com linhas de alumínio supercondutor sobre silício, dá os ressonadores que leem qubits [@blais2021]. Ali a energia cabe em um fóton só, e o capítulo {ch:light-quanta} continua a história.

## Guiar sem metal

No visível, metais perdem muito. Uma fibra óptica guia pela reflexão total: um miolo de índice $n_1$ em uma casca de índice $n_2 < n_1$. O campo não zera na parede, e vaza um pouco para a casca. Ela leva um só modo quando $V = \dfrac{2\pi a}{\lambda}\sqrt{n_1^2 - n_2^2} < 2{,}405$, com $a$ o raio do miolo. O 2,405 é o mesmo da cavidade redonda: o primeiro zero da função de Bessel $J_0$.

## Exercícios

1. Por que não existe modo TEM em um tubo oco?
2. Qual é a frequência mais baixa de um cubo de 10 cm?
3. Uma linha de 50 Ω termina em 75 Ω. Que fração da potência volta?

:::deep Respostas
1. Os campos transversais seriam os de um problema eletrostático em duas dimensões. Com uma parede só, em um único potencial, a solução é campo zero.
2. $c\sqrt2/(2\times0{,}1) = 2{,}12\ \mathrm{GHz}$, três vezes degenerada.
3. $\Gamma = 25/125 = 0{,}2$, e voltam 4%.
:::

## Teste o que ficou

:::quiz
? Uma onda de 5 GHz chega a um guia cujo corte é 6,6 GHz. Ela
- passa, mais devagar | Abaixo do corte não há propagação.
+ decai em cerca de um centímetro e é refletida | Certo.
- aquece as paredes até sumir | Com paredes perfeitas ela também não passa.
? A velocidade de fase em um guia é maior que $c$. Isso
- viola a relatividade | Nenhum sinal anda com a fase.
+ não transporta sinal nem energia | Isso. Eles vão com a velocidade de grupo.
- é um erro da fórmula | É medido todos os dias.
? O Q de uma cavidade de cobre dobra quando se
- dobra a potência de entrada | O Q não depende dela.
+ corta a resistividade das paredes por quatro | Certo: a profundidade cai pela metade.
- pinta a cavidade por fora | O campo não chega lá.
:::
