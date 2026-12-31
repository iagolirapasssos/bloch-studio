---
lead: Quanto calor cabe em um sólido? A física clássica dava uma resposta única para todos, e os cristais frios a desmentiam. A explicação, de 1907, foi a primeira vez que a mecânica quântica entrou na matéria sólida.
- explicar a lei de Dulong e Petit e por que ela falha no frio
- deduzir as fórmulas de Einstein e de Debye
- separar a parte dos elétrons e a das vibrações em dados reais
- calcular o calor específico a partir dos fônons de um material
---
## Vinte e cinco para todos

Aqueça um mol de átomos de chumbo, de alumínio ou de tungstênio em um grau, em temperatura ambiente. O custo é quase o mesmo: perto de 25 joules. Pierre Dulong e Alexis Petit notaram a regra em 1819. A física clássica a explica em uma linha: cada átomo oscila em três direções, cada direção guarda $k_BT$, metade em movimento e metade nas molas.

$$C = 3N_Ak_B = 3R = 24{,}94\ \mathrm{J/(mol\,K)}$$

Não entra a massa, nem a mola, nem o material. E é aí que está o problema: a 100 K o chumbo ainda guarda 24,4, mas o silício, só 7,3 [@janaf]. A regra clássica não tem botão nenhum que possa girar para explicar isso.

## Einstein: degraus

Em 1907, Albert Einstein levou a ideia de Planck da luz para os átomos [@einstein1907]. Suponha que todos oscilem com a mesma frequência, e que a energia só mude em degraus de $\hbar\omega$. Se o degrau é muito maior que $k_BT$, quase nenhum oscilador consegue subir o primeiro. Ele **congela**: não recebe calor.

:::steps A fórmula de Einstein
1. Cada oscilador guarda, em média, $\dfrac{\hbar\omega}{e^{\hbar\omega/k_BT}-1}$, além do ponto zero.
? É a energia de um degrau vezes o número médio de degraus.
2. Derive em relação a $T$ e multiplique por $3N_A$ osciladores.
? Calor específico é quanto a energia cresce por grau.
3. Com $x = \theta_E/T$ e $\theta_E = \hbar\omega/k_B$: $C = 3R\,\dfrac{x^2e^x}{(e^x-1)^2}$.
? No quente, $x \to 0$ e sobra $3R$. No frio, cai como $e^{-\theta_E/T}$.
:::

Átomos leves presos por ligações duras têm $\omega$ grande e congelam cedo. É por isso que o diamante, mesmo em temperatura ambiente, está "frio".

## Debye: ondas de todos os tamanhos

Muito perto do zero absoluto, a curva de Einstein cai rápido demais. O erro está em dar a todos a mesma frequência. As ondas longas têm frequência quase zero, e para elas **nenhum** frio é frio o bastante. Peter Debye consertou isso em 1912 [@debye1912]: tratou o cristal como um meio elástico, com $\omega = vk$, e parou de contar quando chegou a $3N$ modos.

:::eq debye-cv

:::steps De onde sai o cubo
1. No frio, só estão acordados os modos com $\hbar\omega \lesssim k_BT$.
? Os outros estão congelados, como em Einstein.
2. São os que cabem em uma esfera de raio $k = k_BT/\hbar v$.
? Porque $\omega = vk$.
3. O número deles cresce com $k^3 \propto T^3$, e cada um guarda cerca de $k_BT$.
? A energia vai com $T^4$, e a sua derivada, com $T^3$.
:::

:::sim cvsolid

A [[debye-temperature]] resume a rigidez de um material em um número. Repare no alumínio quente: os pontos passam de $3R$. Não é erro. As tabelas dão o calor a **pressão** constante, que inclui o trabalho de dilatar, e em metais entram também os elétrons.

## Ler um metal com uma régua

Em um metal bem frio somam-se duas contribuições: a dos elétrons, proporcional a $T$ (capítulo {ch:sommerfeld}), e a das vibrações, a $T^3$.

:::eq low-t-cv

O truque é dividir por $T$ e fazer o gráfico contra $T^2$. Vira uma reta. Eis o tungstênio, com valores de referência [@white1984]:

| $T$ (K) | $C$ (mJ/mol K) | $C/T$ | $T^2$ |
| --- | --- | --- | --- |
| 1 | 1,04 | 1,040 | 1 |
| 2 | 2,29 | 1,145 | 4 |
| 4 | 6,25 | 1,563 | 16 |
| 5 | 9,37 | 1,874 | 25 |

:::steps Dois números de uma reta
1. Inclinação entre 1 e 4 K: $\beta = (1{,}563-1{,}040)/15 = 0{,}0348\ \mathrm{mJ/(mol\,K^4)}$.
? Entre 2 e 5 K dá 0,0347. Os pontos estão mesmo em uma reta.
2. $\theta_D = \left(\dfrac{12\pi^4R}{5\beta}\right)^{1/3} = 382\ \mathrm{K}$.
? É a temperatura de Debye do frio, a que conhece a velocidade do som.
3. Cruzamento em $T = 0$: $\gamma = 1{,}040 - 0{,}035 = 1{,}005\ \mathrm{mJ/(mol\,K^2)}$.
? São os elétrons. A 1 K, eles respondem por 97% do calor específico do tungstênio.
:::

:::care Uma temperatura, dois valores
No laboratório, a curva do tungstênio inteira pede $\theta_D$ perto de 315 K, e não 382. Os dois estão certos. O frio só vê as ondas longas; o quente vê todos os modos, e a curva real se achata antes da reta de Debye. Ao citar uma temperatura de Debye, diga em que faixa ela foi tirada.
:::

## Hoje: somar os fônons de verdade

Com as frequências do capítulo {ch:phonons} não é preciso supor nada. Some a fórmula de Einstein sobre todos os modos, cada um com a sua frequência. Para o silício calculado neste livro:

| $T$ (K) | fônons calculados | Debye, 645 K | NIST-JANAF |
| --- | --- | --- | --- |
| 100 | 7,52 | 5,71 | 7,27 |
| 200 | 15,76 | 15,60 | 15,64 |
| 300 | 19,89 | 20,01 | 20,05 |

Nenhum número experimental entrou na primeira coluna. Ela saiu do número atômico e da massa do silício, da LDA e da mecânica quântica.

## Exercícios

1. Estime $\theta_D$ do silício pela velocidade do som, $\theta_D = (\hbar v/k_B)(6\pi^2n)^{1/3}$, com $v = 6{,}35$ km/s e $n = 5{,}0\times10^{28}\ \mathrm{m^{-3}}$.
2. Em que temperatura elétrons e vibrações do tungstênio contribuem igualmente?
3. Em um cristal de duas dimensões, com $\omega = vk$, que potência de $T$ aparece no frio?

:::deep Respostas
1. Cerca de 700 K. O valor usual, 645, é de outra média das velocidades e dos modos.
2. $\gamma T = \beta T^3$, logo $T = \sqrt{\gamma/\beta} = \sqrt{1{,}005/0{,}0348} = 5{,}4$ K.
3. $T^2$: os modos acordados cabem em um círculo, e não em uma esfera.
:::

## Teste o que ficou

:::quiz
? Por que o silício guarda menos calor que o chumbo a 100 K, por mol de átomos?
- Porque tem menos átomos | A comparação é por mol.
+ Porque os seus modos têm frequências mais altas, e muitos ainda estão congelados | Certo.
- Porque não é um metal | Os elétrons quase não contam a 100 K.
? O que Debye mudou em relação a Einstein?
- Usou a mecânica clássica | Os dois usam degraus de energia.
- Incluiu os elétrons | Isso veio depois, com Sommerfeld.
+ Deu a cada onda a sua frequência, começando do zero | Isso. São as ondas longas que salvam o frio.
? Em um gráfico de $C/T$ contra $T^2$, uma reta que passa pela origem indica o quê?
+ Que não há elétrons livres: é um isolante | Sim. O cruzamento é a parte eletrônica.
- Que o cristal não vibra | Então a reta seria horizontal.
- Que a medida falhou | É o que se espera do silício puro.
:::
