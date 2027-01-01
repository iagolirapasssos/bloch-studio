---
lead: Um gato vivo e morto ao mesmo tempo nunca foi visto, mas elétrons em dois lugares são rotina. O que separa os dois casos é uma matriz, e o que acontece com os números fora da diagonal dela.
- escrever a matriz densidade de estados puros e misturados
- reconhecer e medir emaranhamento
- explicar o que a violação de Bell prova
- descrever a decoerência com T1 e T2
---
## Quando você não sabe o estado

Um forno solta spins ao acaso: metade ↑, metade ↓. Isso é diferente do estado $\tfrac{1}{\sqrt2}(|\uparrow\rangle + |\downarrow\rangle)$. Medidos em $z$, os dois dão meio a meio. Medidos em $x$, o segundo dá sempre $+$, e o primeiro continua meio a meio. É preciso um objeto que descreva os dois casos, e John von Neumann o criou: a [[density-operator|matriz densidade]].

:::eq density-def

| | $\hat\rho$ | $\mathrm{Tr}\,\hat\rho^2$ |
| --- | --- | --- |
| estado puro $\tfrac{1}{\sqrt2}(\vert\uparrow\rangle + \vert\downarrow\rangle)$ | $\begin{pmatrix}\tfrac12&\tfrac12\\\tfrac12&\tfrac12\end{pmatrix}$ | $1$ |
| mistura meio a meio | $\begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix}$ | $\tfrac12$ |
| equilíbrio térmico | $e^{-\hat H/k_BT}/Z$ | entre os dois |

A diagonal guarda as chances. Os números fora dela, as **coerências**, guardam a capacidade de interferir. Um estado puro tem $\hat\rho^2 = \hat\rho$, e a matriz é um projetor.

:::check
Para qualquer grandeza, $\langle A\rangle = \mathrm{Tr}(\hat\rho\hat A)$. Com $\sigma_x$: a primeira matriz dá $\tfrac12 + \tfrac12 = 1$, e a segunda, $0$. É a diferença que a medida em $x$ mostrou.
:::

A evolução sai da de Schrödinger em uma linha, $i\hbar\,\dfrac{d\hat\rho}{dt} = [\hat H, \hat\rho]$, com o sinal trocado em relação à de Heisenberg.

## Um pedaço de um estado puro

A mistura também aparece sem ignorância nenhuma. Pegue dois spins no singleto, um estado perfeitamente conhecido, e olhe só para o primeiro. Some sobre tudo o que o segundo poderia estar fazendo, com o [[partial-trace]]:

:::eq reduced-density

:::steps O singleto visto por um lado só
1. $|s\rangle = \tfrac{1}{\sqrt2}(|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle)$. Escreva os coeficientes como matriz: linha, o primeiro spin; coluna, o segundo: $C = \tfrac{1}{\sqrt2}\begin{pmatrix}0&1\\-1&0\end{pmatrix}$.
? Todo estado de duas partes cabe em uma matriz assim.
2. $\rho_A = CC^\dagger = \begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix}$.
? A soma sobre o índice da coluna é o traço parcial.
3. O todo é puro, e cada parte é a mistura máxima.
? Isso não tem paralelo clássico: saber tudo do conjunto e nada das partes. É a definição de [[entanglement]].
4. A decomposição em valores singulares de $C$ dá uma base especial em cada lado, e os valores ao quadrado, $p_i$, medem o emaranhamento: $S = -\sum_ip_i\log_2p_i = 1$ bit.
? É a mesma SVD que comprime fotos, com o nome de decomposição de Schmidt [@tongtqm5].
:::

## O teste de Bell

Talvez os spins já saiam com as respostas combinadas, como um par de luvas em caixas separadas. John Bell mostrou em 1964 que essa ideia tem consequência medível. A versão usada nos laboratórios, de Clauser, Horne, Shimony e Holt, é de 1969. Alice escolhe entre dois ângulos, $a$ ou $a'$. Bob, longe, entre $b$ e $b'$. Cada resposta é $\pm1$.

:::eq chsh

:::deep Por que o limite clássico é 2
Se as respostas já existem, cada par leva quatro números, $A, A', B, B'$, todos $\pm1$. Então $AB - AB' + A'B + A'B' = A(B - B') + A'(B + B')$. Ou $B = B'$, e o primeiro parêntese some, ou $B = -B'$, e some o segundo. O que sobra vale $\pm2$. A média de números entre $-2$ e $2$ não passa de 2.

Quântico: $E(a, b) = -\cos(a - b)$ para o singleto. Com $a = 0°$, $a' = 90°$, $b = 45°$, $b' = 135°$, cada termo contribui com $-\tfrac{\sqrt2}{2}$, e $|S| = 2\sqrt2 = 2{,}83$.
:::

:::sim bell

Mexa na pureza do par e procure a faixa em que o emaranhamento existe mas o teste de Bell já não o acusa. São perguntas diferentes.

Em 2015, um grupo em Delft fez o teste com dois spins de elétrons em diamantes a 1,3 km um do outro, longe demais para que a luz levasse um recado a tempo. Em 245 rodadas, achou $S = 2{,}42 \pm 0{,}20$, com chance de 3,9% de um modelo clássico fazer igual [@hensen2015]. Outros grupos repetiram no mesmo ano com muito mais dados.

:::care Emaranhamento não manda mensagens
O que Bob faz não muda $\rho_A$. Alice vê caras e coroas ao acaso, haja o que houver do outro lado. A correlação só aparece quando os dois comparam as listas, e isso exige um telefonema comum.
:::

## Por que não vemos gatos assim

Nenhum sistema está isolado. Se o ar em volta bate em um objeto e fica diferente conforme ele está à esquerda ou à direita, objeto e ar se emaranham. Some sobre o ar, e as coerências do objeto somem. É a [[decoherence]] [@zurek2003]. Ela não escolhe um resultado: só transforma a superposição em algo que se comporta como mistura. Por que vemos **um** resultado é uma pergunta de interpretação ainda aberta.

Em um [[qubit]], o estrago se resume a dois tempos. $T_1$: quanto leva para o nível de cima cair. $T_2$: quanto dura a coerência. Perder a energia também apaga a fase, e por isso $T_2 \le 2T_1$. A equação mais geral desse tipo, sem memória do passado, foi achada em 1976 por Göran Lindblad e, de forma independente, por Gorini, Kossakowski e Sudarshan [@lindblad1976]:

:::eq lindblad-eq

O primeiro termo é Schrödinger. Cada $\hat L_k$ descreve um tipo de salto causado pelo ambiente, como $\sqrt{1/T_1}\,|0\rangle\langle1|$. Na física do estado sólido, essa conta aparece nos tempos de spin, na emissão de pontos quânticos e nos computadores quânticos.

## Exercícios

1. Uma matriz densidade é $\begin{pmatrix}0{,}7&0{,}3\\0{,}3&0{,}3\end{pmatrix}$. É pura? Quanto vale $\langle\sigma_z\rangle$?
2. O estado $\tfrac12(|00\rangle + |01\rangle + |10\rangle + |11\rangle)$ é emaranhado?
3. Um qubit tem $T_1 = 100\ \mu\mathrm{s}$ e $T_2 = 150\ \mu\mathrm{s}$. É possível? Depois de $100\ \mu\mathrm{s}$, quanto resta da coerência?

:::deep Respostas
1. $\mathrm{Tr}\,\rho^2 = 0{,}49 + 0{,}09 + 2 \times 0{,}09 = 0{,}76 < 1$: é mistura. $\langle\sigma_z\rangle = 0{,}4$.
2. Não: é $|+\rangle|+\rangle$. A matriz dos coeficientes tem posto 1.
3. Sim, porque $T_2 \le 2T_1$. Resta $e^{-100/150} = 51\%$.
:::

## Teste o que ficou

:::quiz
? O que distingue uma superposição de uma mistura?
- As chances na diagonal | Podem ser idênticas.
+ As coerências, fora da diagonal | Certo. Elas aparecem ao medir em outra base.
- O traço da matriz | É 1 nos dois casos.
? O que a violação da desigualdade de Bell exclui?
+ Respostas já combinadas na partida, sem influência à distância | Isso. Exclui o par realismo e localidade.
- A relatividade | Não há mensagem mais rápida que a luz.
- A própria mecânica quântica | Ela prevê o resultado com exatidão.
? A decoerência explica por que não vemos superposições grandes porque
- destrói a energia do objeto | A fase some muito antes da energia.
- obriga o objeto a escolher um lado | Ela não escolhe, só apaga a interferência.
+ espalha a fase pelo ambiente, onde ninguém a recupera | Sim. O todo continua puro; o pedaço, não.
:::
