---
lead: Um grão em um copo de água treme sem parar, e nunca se cansa. O líquido o freia e o empurra ao mesmo tempo, e as duas coisas são uma só. Entender isso, em 1905, abriu caminho para as medidas que convenceram o mundo de que átomos existem. Hoje, é a base das simulações de quase tudo que é mole, vivo ou pequeno.
- escrever a equação de Langevin e dizer o que é cada termo
- usar a relação de Einstein com números reais
- distinguir voo reto de difusão
- ligar o ruído de uma partícula à equação de Fokker-Planck
---
## Atrito e ruído

Uma esfera de um mícron em água sofre cerca de $10^{19}$ choques por segundo. Ninguém vai descrevê-los um a um. Paul Langevin, em 1908, separou o efeito deles em dois: um freio, que é a média, e um ruído, que é o resto.

:::eq langevin

O [[white-noise]] tem média zero e não lembra o instante anterior. Repare no fator na frente dele. Ele não é livre. Se fosse maior, a partícula aqueceria sem parar. Se fosse menor, ela congelaria em um líquido morno. A exigência de que, no equilíbrio, $\langle\tfrac12mv^2\rangle = \tfrac12k_BT$ fixa a força do ruído em termos do atrito.

:::idea Flutuação e dissipação
O mesmo choque que freia é o que empurra. Por isso, medir como um sistema treme sozinho diz como ele responde quando é empurrado. O nome disso é teorema de flutuação e [[dissipation]]. Você já viu um caso: o calor específico lido nas flutuações de energia, em {ch:ensembles}. Outro é o ruído elétrico de um resistor, que permite medir a temperatura dele.
:::

## Voo reto, depois passeio

Há dois regimes, separados pelo tempo $1/\gamma$. Antes dele, a partícula ainda lembra a sua velocidade e anda em linha reta: a distância cresce com $t$. Depois, a memória acabou, e ela faz um [[random-walk]]: a distância cresce com $\sqrt t$. O coeficiente de [[diffusion]] do segundo regime é a relação de Einstein [@einstein1905]:

:::eq einstein-relation

:::sim brown

Aumente o atrito e veja o joelho da curva andar para a esquerda. As duas retas tracejadas são os dois regimes, e a curva exata passa suavemente de uma à outra. O programa usa a solução exata de cada passo, e por isso pode dar passos grandes sem erro.

:::steps Uma esfera de verdade
1. Diâmetro de $1\ \mathrm{\mu m}$ em água a 25 °C, com viscosidade $0{,}89\ \mathrm{mPa\,s}$. O atrito é $6\pi\eta_vR = 8{,}4\times10^{-9}\ \mathrm{kg/s}$.
? É a lei de Stokes para uma esfera que anda devagar em um líquido viscoso.
2. $D = k_BT/6\pi\eta_vR = 4{,}9\times10^{-13}\ \mathrm{m^2/s}$.
? Com $k_BT = 4{,}12\times10^{-21}\ \mathrm{J}$ a 298 K.
3. Em 1 segundo, ela anda $\sqrt{2Dt} = 0{,}99\ \mathrm{\mu m}$ em cada direção: o próprio diâmetro.
? É um tamanho que se vê em um microscópio de escola. Foi assim que Jean Perrin mediu a constante de Avogadro.
4. Supondo densidade de $2000\ \mathrm{kg/m^3}$, a memória da velocidade dura $1/\gamma = 1{,}2\times10^{-7}\ \mathrm{s}$, e a velocidade típica é $2\ \mathrm{mm/s}$.
? Entre dois quadros de um vídeo, a direção já mudou centenas de milhares de vezes. A "velocidade" que se vê no filme não é a velocidade.
:::

Einstein duvidava que se pudesse medir a velocidade instantânea. Em 2010, um grupo em Austin conseguiu, com uma esfera presa por luz em ar rarefeito, onde a memória dura muito mais [@li2010].

## Esquecer a inércia

Em um líquido, depois de alguns microssegundos a inércia não importa. A velocidade é simplesmente a força dividida pelo atrito, mais o ruído. É a versão *sobreamortecida*, a mais usada para coloides, proteínas e polímeros. A força pode vir de qualquer potencial $V(x)$.

:::steps Simular em uma linha
1. A cada passo de tempo $\Delta t$, faça $x \leftarrow x - \dfrac{V'(x)}{m\gamma}\Delta t + \sqrt{2D\,\Delta t}\;g$.
? $g$ é um número sorteado de uma curva normal de média 0 e variância 1. É o método de Euler-Maruyama.
2. O ruído leva $\sqrt{\Delta t}$, e não $\Delta t$.
? Variâncias se somam, desvios não. Trocar um pelo outro é o erro número um, e o resultado passa a depender do passo.
3. Escolha $\Delta t$ para que a força quase não mude em um passo.
? Refaça com metade do passo. Se a resposta muda, ele era grande demais.
4. Confira: o histograma de $x$ tem que chegar a $e^{-V(x)/k_BT}$.
? É o mesmo teste do capítulo de Monte Carlo. Dois métodos diferentes, a mesma distribuição final.
:::

:::care Quando o ruído depende do lugar
Se $D$ muda com a posição, por exemplo perto de uma parede, a linha acima fica ambígua: o ruído é calculado no começo ou no meio do passo? As convenções de Itô e de Stratonovich dão respostas diferentes, e é preciso um termo a mais para chegar ao equilíbrio certo. Desconfie de um artigo que não diz qual usou.
:::

## Da partícula à nuvem

Em vez de seguir uma partícula, siga a densidade de probabilidade. Com passos pequenos, a equação mestre de {ch:master-equation} vira a equação de Fokker-Planck:

:::eq fokker-planck

O primeiro termo é o morro abaixo; o segundo, o espalhamento. Ponha $\partial p/\partial t = 0$ e corrente nula: a solução é a de Boltzmann. A mesma equação, com outros nomes, aparece em finanças e na difusão de impurezas dentro de um transistor.

## Pular uma barreira

O problema mais útil de todos: uma partícula em um vale, com uma barreira de altura $\Delta V$. De quanto em quanto tempo ela pula? Hendrik Kramers mostrou em 1940 que, para barreiras altas, o ritmo tem a forma $k \propto e^{-\Delta V/k_BT}$, com um fator na frente que depende do atrito e do formato do vale. É a lei de Arrhenius, deduzida. Ela rege reações químicas, as vacâncias do capítulo {ch:defects} e bits que se apagam.

:::steps Dez anos de memória
1. Um bit magnético tenta virar $10^9$ vezes por segundo. Queremos que dure 10 anos, $3{,}2\times10^8\ \mathrm{s}$.
? $10^9$ por segundo é a ordem de grandeza usual para a frequência de tentativa em ímãs pequenos.
2. São $3{,}2\times10^{17}$ tentativas. É preciso $e^{-\Delta V/k_BT} \approx 3\times10^{-18}$.
? No máximo uma tentativa bem-sucedida em todo o período.
3. $\Delta V = 40\,k_BT \approx 1\ \mathrm{eV}$.
? $\ln(3{,}2\times10^{17}) = 40{,}3$. Projetistas usam valores maiores, porque um disco tem trilhões de bits, e nenhum pode falhar.
:::

## Onde a pesquisa está

A luz pode prender uma esfera e medir forças de piconewtons, e com isso a equação de Langevin virou instrumento. Ela é também a base da termodinâmica de uma partícula só, próximo passo deste módulo [@seifert2012]. E a ideia de acrescentar ruído e depois aprender a removê-lo está por trás dos geradores de imagens por difusão, uma equação de Fokker-Planck percorrida ao contrário.

## Teste o que ficou

:::quiz
? Por que a força do ruído não pode ser escolhida à vontade?
+ Porque ruído e atrito têm a mesma origem, e o equilíbrio exige uma relação entre eles | Certo. É a relação de flutuação e dissipação.
- Porque o ruído é sempre pequeno | Ele domina em escalas pequenas.
- Porque a massa é fixa | A massa não resolve a questão.
? Reduzir o raio de uma esfera à metade faz a difusão...
- cair à metade | O raio está no denominador.
+ dobrar | Sim: D = k_BT/(6πη R).
- ficar igual | O atrito de Stokes depende do raio.
? Ao simular com passo Δt, a parcela de ruído é proporcional a...
- Δt | Assim o ruído sumiria com passos pequenos.
+ √Δt | Isso, porque as variâncias é que se somam.
- 1/Δt | Isso explodiria com passos pequenos.
:::
