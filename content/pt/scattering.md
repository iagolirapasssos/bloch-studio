---
lead: Por que o vidro é transparente, o céu é azul, a nuvem é branca e o ouro em pó é vermelho? São quatro respostas a uma pergunta só: o que os elétrons fazem quando a luz os balança, e para onde vai a energia.
- calcular a permissividade de elétrons presos
- usar causalidade para ligar absorção e refração
- aplicar o teorema óptico
- passar de Rayleigh a Mie e aos plásmons
---
## Elétrons em molas

Prenda um elétron a uma mola, com um pouco de atrito, e empurre-o com a luz: $m\ddot x = -m\omega_0^2x - m\gamma\dot x - eE_0e^{-i\omega t}$. Ele oscila na frequência da luz, com atraso, e vira um dipolo. Somando $N$ deles por volume [@jacksonbook; @bohrenhuffman]:

:::eq lorentz-eps

:::sim emlorentz

- **Abaixo da ressonância**, os elétrons acompanham o campo e $\varepsilon_r > 1$. O índice cresce com a frequência: o azul desvia mais que o vermelho em um prisma.
- **Na ressonância**, a energia entra na mola e vira calor ou luz espalhada.
- **Logo acima**, eles balançam ao contrário, $\varepsilon_r$ fica negativo e a luz não entra: o material reflete.
- **Muito acima**, são pesados demais para acompanhar, e tudo fica transparente com $\varepsilon_r \approx 1 - \omega_p^2/\omega^2$.

Ponha $\omega_0 = 0$ e tem-se um metal, com a reflexão até $\omega_p$. Um sólido real é uma soma de muitas molas, uma para cada transição entre bandas. O modelo é clássico, e a mecânica quântica dá a mesma fórmula, com a força de cada mola calculada.

## A causa antes do efeito

A polarização de agora depende do campo de antes, e nunca do de depois: $\mathbf{P}(t) = \varepsilon_0\displaystyle\int_0^\infty\chi(\tau)\,\mathbf{E}(t - \tau)\,d\tau$. Só isso. Então $\chi(\omega) = \displaystyle\int_0^\infty\chi(\tau)\,e^{i\omega\tau}\,d\tau$ é uma soma só sobre $\tau > 0$, e continua finita se $\omega$ ganha uma parte imaginária positiva, porque $e^{-\omega''\tau}$ ajuda. Uma função analítica na metade de cima do plano complexo tem a parte real e a imaginária amarradas [@toll1956]:

:::eq kk-eq

É a [[causality]] vista no espectro. Consequências:

- Nenhum material pode atrasar a luz sem absorver em alguma frequência.
- Quem mede a absorção em toda a faixa calcula o índice, e vice-versa. Os pontos na simulação acima foram feitos assim.
- A área total da absorção é fixa, e conta os elétrons:

$$\int_0^\infty\omega\,\varepsilon''(\omega)\,d\omega = \frac{\pi}{2}\,\omega_p^2$$

:::care Em toda a faixa
A integral vai de zero a infinito, e as medidas, não. O que falta é completado com modelos, e o erro das pontas contamina o resultado. Desconfie de um índice obtido por Kramers-Kronig em uma janela estreita.
:::

## Seção de choque e a sombra

A potência espalhada, dividida pela intensidade que chega, é a [[cross-section]]. Para um elétron livre, ela é a de Thomson, $\sigma_T = \dfrac{8\pi}{3}r_e^2 = 6{,}65\times10^{-29}\ \mathrm{m^2}$. Para um objeto qualquer, a energia que falta no feixe precisa sair da interferência entre a onda que chega e a espalhada para a frente:

:::eq optical-thm

Vale para luz, elétrons e som, e é conservação de energia, sem aproximação. Uma esfera enorme e opaca tem seção de extinção igual a **duas** vezes a sua sombra: uma parte absorvida ou refletida, e outra igual desviada pela difração na borda.

## Rayleigh: o céu

:::steps Uma esfera muito menor que a onda
1. Ela sente um campo quase uniforme, e ganha o dipolo de {ch:dielectrics}: $\mathbf{p} = 4\pi\varepsilon_0a^3\,\dfrac{m^2 - 1}{m^2 + 2}\,\mathbf{E}$.
? $m$ é o índice, e $\varepsilon_r = m^2$.
2. O dipolo oscila e emite $P = \dfrac{\mu_0\omega^4|p|^2}{12\pi c}$.
? É a potência de {ch:radiation}, na média do tempo.
3. Divida pela intensidade: $\sigma_s = \dfrac{P}{\varepsilon_0cE_0^2/2}$.
? O campo se cancela, e sobra uma área.
:::

:::eq rayleigh-eq

O azul, em 450 nm, espalha $(650/450)^4 = 4{,}4$ vezes mais que o vermelho, em 650 nm [@rayleigh1899; @fey132]. O céu é azul, e o Sol poente, que perdeu o azul pelo caminho, é vermelho. E o volume entra ao quadrado: uma gota com o dobro do raio espalha 64 vezes mais.

Um cristal perfeito, porém, quase não espalha luz visível: as contribuições de átomos vizinhos se cancelam em todas as direções, menos para a frente. O ar espalha porque as suas moléculas estão ao acaso.

## Mie: a nuvem

Quando a esfera chega ao tamanho da onda, é preciso resolver Maxwell por inteiro. Gustav Mie fez isso em 1908, expandindo os campos em harmônicos esféricos vetoriais [@mie1908; @bohrenhuffman]:

:::sim emmie

Comece com 0,05 μm: a curva cola na reta tracejada, e o azul espalha 4,3 vezes mais. Com 0,5 μm, a razão cai para 2 e a luz vai quase toda para a frente. Acima de alguns micrometros, a eficiência oscila em torno de 2 e a cor some. Uma nuvem é branca porque as gotas dela têm dez micrometros.

## Plásmons: o vitral

O fator $(\varepsilon_r - 1)/(\varepsilon_r + 2)$ explode quando $\varepsilon_r = -2$. Um dielétrico nunca chega lá; um metal, sim. Os elétrons da esfera inteira balançam juntos: é um [[plasmon]]. No modelo de Drude sem perdas, isso ocorre em $\omega_p/\sqrt3$. No ouro, os elétrons d mudam a conta e levam a ressonância para perto de 520 nm, no verde: partículas de dezenas de nanômetros tornam o vidro vermelho [@johnsonchristy; @novotny].

Em uma superfície plana de metal com o ar, a onda presa tem

$$k = \frac{\omega}{c}\sqrt{\frac{\varepsilon_r}{\varepsilon_r + 1}}$$

Para $\varepsilon_r < -1$, $k$ é maior que o da luz livre: o campo fica mais apertado que o comprimento de onda e decai para os dois lados. É o que permite sensores que notam uma única camada de moléculas. O preço é a absorção do metal, que mata a onda em micrometros.

## Exercícios

1. Mostre que, longe acima de todas as ressonâncias, Kramers-Kronig dá a regra da soma.
2. Um material tem uma única linha de absorção estreita em $\omega_0$. Ache $\varepsilon'(0)$.
3. A fórmula de Rayleigh com $m$ real diz que há espalhamento, e $f(0)$ calculado com ela é real. Onde está o erro?

:::deep Respostas
1. Para $\omega$ enorme, $\varepsilon' \to 1 - \tfrac{2}{\pi\omega^2}\int\omega'\varepsilon''d\omega'$, que precisa ser igual a $1 - \omega_p^2/\omega^2$.
2. $1 + \omega_p^2/\omega_0^2$: o valor estático é a soma das absorções, pesada por $1/\omega$.
3. Falta ao dipolo a reação da própria radiação, que dá à polarizabilidade uma pequena parte imaginária, de ordem $k^3\alpha^2$. Com ela, o teorema óptico fecha.
:::

## Teste o que ficou

:::quiz
? Um filme é perfeitamente transparente em todas as frequências. O índice dele é
- o que se quiser | Kramers-Kronig não deixa.
+ 1 | Certo. Sem absorção em lugar nenhum, $\varepsilon'$ é 1.
- infinito | A integral é zero.
? O que mais muda quando partículas de 50 nm se juntam em grãos de 5 μm?
+ O espalhamento perde a cor e vai para a frente | Isso. É a passagem de Rayleigh a Mie.
- A luz deixa de ser espalhada | Grãos grandes espalham bastante.
- O índice do material | Ele é o mesmo.
? A cor vermelha de um vitral com ouro vem
- da cor do ouro maciço | O ouro maciço é amarelo.
+ de uma oscilação coletiva que absorve e espalha o verde | Certo. É o plásmon.
- de impurezas de ferro | O vidro comum com ferro é verde.
:::
