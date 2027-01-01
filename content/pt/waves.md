---
lead: Elétrons, vibrações e raios X têm uma coisa em comum: são ondas. Este capítulo ensina a descrever uma onda, a somar muitas delas e a descobrir de que ondas uma forma é feita.
- descrever uma onda pelo número de onda, pela frequência e pela fase
- usar números complexos para somar ondas sem trigonometria
- distinguir velocidade de fase de velocidade de grupo
- decompor uma função periódica em ondas e reconhecer por que isso revela um cristal
---
## Uma onda em quatro números

Balance a ponta de uma corda. Uma ondulação corre por ela. Para descrevê-la bastam quatro números: a altura, a distância entre duas cristas, o tempo entre duas cristas e onde a onda estava no começo.

:::eq wave

A distância entre cristas é o [[wavelength]] $\lambda$. O tempo entre cristas é o período $T_0$. Na física do estado sólido quase nunca se usa $\lambda$ diretamente. Usa-se o [[wavenumber]] $k = 2\pi/\lambda$, que diz quantos radianos a onda avança por metro, e a [[angular-frequency]] $\omega = 2\pi/T_0$, que diz quantos ela avança por segundo.

:::steps O som de uma nota
1. Um som de $1000\ \mathrm{Hz}$ viaja no ar a cerca de $340\ \mathrm{m/s}$. O comprimento de onda é $\lambda = 340/1000 = 0{,}34\ \mathrm{m}$.
? Em um segundo passam 1000 cristas, e a primeira já andou 340 m. As 1000 cristas dividem essa distância.
2. O número de onda é $k = 2\pi/0{,}34 = 18{,}5\ \mathrm{rad/m}$.
? Uma volta completa da fase vale $2\pi$ radianos e ocupa 0,34 m.
3. A frequência angular é $\omega = 2\pi\times1000 = 6283\ \mathrm{rad/s}$, e $\omega/k = 340\ \mathrm{m/s}$, como tinha que ser.
? Dividir "radianos por segundo" por "radianos por metro" dá metros por segundo. Conferir unidades pega a maior parte dos erros.
:::

A combinação $kx - \omega t + \varphi$ é a [[phase]]: ela diz em que ponto da ondulação estamos. Duas ondas com fases iguais se reforçam. Duas ondas com fases que diferem de $\pi$ se cancelam. Toda a difração, e boa parte da mecânica quântica, sai dessa frase.

## Números complexos: uma seta que gira

Somar senos e cossenos dá trabalho. Há um jeito melhor. Desenhe uma seta de comprimento 1 que gira no plano. A sombra dela no eixo horizontal é um cosseno, e a sombra no eixo vertical é um seno. Um [[complex-number]] guarda as duas sombras de uma vez:

:::eq euler

A letra $i$ é o número cujo quadrado é $-1$. Você pode pensar nela só como uma etiqueta: "esta parte vai no eixo vertical". Multiplicar por $e^{i\theta}$ gira a seta de um ângulo $\theta$, e é isso que torna as contas curtas. Somar duas ondas vira somar duas setas, ponta com cauda.

O comprimento da seta é o módulo. Se $z = a + ib$, então $|z|^2 = a^2 + b^2$, que também é $z$ vezes o seu conjugado $z^* = a - ib$. Em mecânica quântica, esse quadrado é uma probabilidade. Em difração, é o brilho de um ponto.

Com isso, uma onda que viaja em três dimensões tem uma forma compacta, a [[plane-wave]]:

:::eq plane-wave

O vetor $\mathbf{k}$ aponta para onde a onda vai, e o tamanho dele é $2\pi/\lambda$. Essa expressão vai aparecer centenas de vezes daqui para a frente [@zwiebach4].

## Duas velocidades

Some duas ondas quase iguais. O resultado é uma ondulação fina dentro de um envelope largo, como o som de duas cordas de violão um pouco desafinadas. A ondulação fina anda com a velocidade de fase, $\omega/k$. O envelope anda com outra velocidade:

:::eq group-velocity

A derivada $d\omega/dk$ é só a inclinação do gráfico de $\omega$ contra $k$. Esse gráfico chama-se [[dispersion]], e quase todo resultado deste livro será um deles.

:::sim packet

Compare as três regras. No som, a reta $\omega = vk$ tem a mesma inclinação em todo lugar, e as duas velocidades coincidem. Para um elétron livre, $\omega$ cresce com $k^2$, e o envelope anda ao dobro da ondulação. É o envelope que corresponde ao elétron que vemos se mover: para uma partícula livre, a velocidade de grupo é exatamente $p/m$ [@zwiebach4]. Na terceira opção, a onda vive em uma fila de átomos. Leve $k$ a 12: a velocidade de grupo vai a zero. Guarde essa imagem. Ela volta como "borda da zona de Brillouin".

## Montar qualquer forma com ondas

Joseph Fourier defendeu, no começo do século XIX, uma ideia que parecia exagerada: toda função que se repete pode ser escrita como soma de ondas simples. Se a função se repete a cada distância $a$, as únicas ondas que cabem são as que também se repetem a cada $a$:

:::eq fourier-series

Os números $f_n$ dizem quanto de cada onda entra. Para achá-los, multiplica-se a função pela onda correspondente e tira-se a média em um período [@mitfourier]:

:::eq fourier-coef

:::idea Por que isso funciona
A média de $e^{i2\pi nx/a}$ em um período é zero, a não ser que $n = 0$: a seta dá voltas inteiras e aponta para todos os lados igualmente. Ao multiplicar pela onda de índice $n$ com sinal trocado, todas as outras continuam girando e somem na média. Só sobra a parcela que parou de girar. É como um filtro que deixa passar uma nota.
:::

:::sim fourier

Na forma quadrada, some 40 ondas e olhe perto do degrau. Um pico teima em ficar, com cerca de 9% do tamanho do salto, por mais ondas que se somem. É o fenômeno de Gibbs [@mitgibbs]. Ele tem uma consequência prática que você vai reencontrar em DFT: formas com cantos vivos pedem ondas demais, e por isso os programas trocam o potencial pontudo do núcleo por um mais suave.

Agora escolha "Picos de um cristal". Uma fila de átomos é uma função periódica, e os seus coeficientes de Fourier aparecem em posições igualmente espaçadas, $k = 2\pi n/a$. Um experimento que mede esses coeficientes mede o cristal. É isso que um padrão de difração faz.

:::deep Conta: a onda quadrada
Tome $f(x) = 1$ na primeira metade do período e $-1$ na segunda. A média é zero, logo $f_0 = 0$. Para $n \neq 0$:

$f_n = \frac{1}{a}\left[\int_0^{a/2} e^{-i2\pi nx/a}\,dx - \int_{a/2}^{a} e^{-i2\pi nx/a}\,dx\right] = \frac{1 - e^{-i\pi n}}{i\pi n}$.

Como $e^{-i\pi n} = (-1)^n$, os $n$ pares somem e os ímpares valem $2/(i\pi n)$. Juntando $n$ e $-n$, sobra $f(x) = \frac{4}{\pi}\left[\sin\frac{2\pi x}{a} + \frac{1}{3}\sin\frac{6\pi x}{a} + \frac{1}{5}\sin\frac{10\pi x}{a} + \dots\right]$.

Confira na simulação: com 1, 3 e 5 ondas, as barras valem $4/\pi = 1{,}27$, $0{,}42$ e $0{,}25$.
:::

## Curto em um lugar, largo no outro

Para fazer um pulso estreito é preciso somar muitas ondas diferentes. Para usar poucas, o pulso fica largo. Não é defeito do método, é uma propriedade das ondas:

:::eq width-product

O produto das larguras nunca fica abaixo de 1/2, e isso vem da matemática de Fourier, e não da mecânica quântica [@zwiebach7]. A mecânica quântica só acrescenta que o momento de uma partícula é $\hbar k$. Com isso a relação vira o princípio da incerteza de Heisenberg.

## Quando só existem pontos

Num cristal, os átomos estão em posições $x = na$, com $n$ inteiro. Se uma onda só importa nesses pontos, ondas diferentes podem ser indistinguíveis:

:::eq alias

O fator $e^{i2\pi n}$ vale 1 para todo $n$ inteiro. Logo, $k$ e $k + 2\pi/a$ descrevem a mesma situação. É o efeito que faz a roda de um carro parecer girar ao contrário em um filme: o filme só vê instantes separados. Aqui, a consequência é enorme. Todos os valores de $k$ que importam cabem em um intervalo de largura $2\pi/a$, por exemplo de $-\pi/a$ a $\pi/a$ [@tongssp]. Esse intervalo é a [[brillouin-zone|primeira zona de Brillouin]] de uma fila de átomos.

:::check
Uma fila tem átomos a cada $0{,}25\ \mathrm{nm}$. Que número de onda dentro da primeira zona equivale a $k = 30\ \mathrm{rad/nm}$? O intervalo é $2\pi/0{,}25 = 25{,}1\ \mathrm{rad/nm}$. Subtraindo uma vez, $30 - 25{,}1 = 4{,}9\ \mathrm{rad/nm}$, que está entre $-12{,}6$ e $12{,}6$. Pronto.
:::

## Teste o que ficou

:::quiz
? Uma onda tem o comprimento de onda reduzido à metade. O que acontece com o número de onda k?
+ Dobra | Certo. Como k = 2π/λ, metade do comprimento dá o dobro de radianos por metro.
- Cai à metade | k e λ andam em sentidos opostos.
- Não muda | k depende só de λ, e λ mudou.
? Na simulação das duas ondas, qual velocidade corresponde ao movimento de um elétron livre?
- A de fase, ω/k | Ela seria metade da velocidade medida do elétron.
+ A de grupo, dω/dk | Sim. O envelope é onde o elétron tem chance de ser encontrado, e ele anda com p/m.
- As duas, porque são iguais | Elas só são iguais quando ω é proporcional a k, como no som.
? Por que bastam os valores de k entre −π/a e π/a para uma fila de átomos?
- Porque ondas mais curtas têm energia demais | Não é uma questão de energia.
+ Porque somar 2π/a a k não muda o valor da onda em nenhum átomo | Exato. Nos pontos x = na, as duas ondas são iguais.
- Porque a fila tem um tamanho finito | O argumento vale também para uma fila infinita.
:::
