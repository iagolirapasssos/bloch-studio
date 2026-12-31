---
lead: Um cristal de molas perfeitas não se dilataria, e conduziria calor sem nenhuma resistência. Tudo o que é interessante neste capítulo vem da imperfeição das molas. E o silício, no frio, faz o contrário do que se espera.
- explicar a dilatação pela assimetria do poço
- usar o parâmetro de Grüneisen, inclusive quando é negativo
- estimar a condutividade térmica de um cristal
- identificar o que freia os fônons em cada temperatura
---
## A mola que não é simétrica

Aproximar dois átomos é difícil; afastá-los fica fácil depois de certo ponto. O poço de energia é íngreme de um lado e deitado do outro. Um átomo quente passeia mais, e passa mais tempo do lado deitado. A distância média cresce.

:::sim anharm

:::steps Quanto a média se desloca
1. Perto do fundo, $V(x) \approx \tfrac12Kx^2 - \tfrac13 g x^3$.
? O termo cúbico é a assimetria. Com $g > 0$, o lado de fora é mais mole.
2. A força média é zero: $\langle -Kx + gx^2\rangle = 0$.
? Um átomo preso não vai embora, e por isso a força se cancela no tempo.
3. $\langle x\rangle = \dfrac{g}{K}\langle x^2\rangle \approx \dfrac{g\,k_BT}{K^2}$.
? A equipartição dá $K\langle x^2\rangle = k_BT$. A dilatação cresce com $T$, e some se $g = 0$.
:::

Isso é [[anharmonicity]]: tudo o que uma parábola não descreve.

## Um número para o cristal inteiro

Em um cristal, a pergunta certa é: **como a frequência de cada modo muda quando o volume muda?** Eduard Grüneisen a respondeu em 1912 com um número sem unidade [@gruneisen1912], o [[gruneisen|parâmetro de Grüneisen]].

:::eq gruneisen-eq

A lógica é econômica. Esticar custa energia elástica, medida por $B$. Mas se esticar amolece os modos ($\gamma > 0$), eles ficam mais fáceis de encher de calor, e a entropia agradece. O volume se acomoda onde os dois se equilibram.

:::check O silício a 300 K
Com $\alpha = 2{,}62\times10^{-6}$/K, $B = 98$ GPa, $V = 12{,}06\ \mathrm{cm^3/mol}$ e $C_V = 20{,}0$ J/(mol K), sai $\gamma = 3BV\alpha/C_V = 0{,}46$. É pequeno: em muitos sólidos ele fica entre 1 e 3. Alguma coisa no silício puxa para o outro lado.
:::

## O cristal que encolhe ao esquentar

Entre cerca de 18 e 120 K, o silício **encolhe** quando esquenta [@swenson1983]. Os físicos do instituto de metrologia alemão mediram isso com interferometria em 2015, com incerteza de uma parte em um bilhão por kelvin [@middelmann2015].

:::sim siexpand

:::steps A explicação está no capítulo anterior
1. Calculamos os fônons em três redes. O óptico em $\Gamma$ dá $\gamma = +0{,}96$: esticar amolece.
? É o comportamento comum, o da mola assimétrica.
2. O transversal acústico em X dá $\gamma = -2{,}3$: esticar **endurece**.
? É como uma corda de violão: esticada, vibra de lado mais depressa.
3. No frio, só esses modos de baixa frequência estão acordados.
? A média de $\gamma$ fica negativa, e o cristal encolhe. No quente os ópticos acordam e vencem.
:::

A nossa conta acerta o sinal e a faixa sem nenhum ajuste, e passa do ponto a 300 K, com 3,3 contra 2,6.

:::care Acertar pelo motivo errado
Este método, o **quase-harmônico**, muda as frequências só com o volume. Em 2018, Dennis Kim e colegas mediram os fônons do silício de 100 a 1500 K e viram que os deslocamentos de cada modo contradizem essa ideia, muitos com o sinal trocado [@kim2018]. O quase-harmônico acerta a dilatação total porque os erros se cancelam na soma. Um resultado certo não prova o mecanismo.
:::

Há materiais que encolhem em quase toda a faixa em que existem. O ZrW₂O₈ faz isso de 0,3 a 1050 K, por igual em todas as direções [@mary1996].

## Um gás de fônons

Em um isolante, o calor anda de carona nos fônons. A conta é a de um gás: capacidade de carregar, velocidade e distância entre choques.

:::eq kappa-gas

Mas por que eles se chocariam? Em molas perfeitas as ondas se atravessam sem se ver. É o termo cúbico que deixa dois fônons virarem um, ou um virar dois. E nem todo choque atrapalha.

- **Choque normal:** $\mathbf k_1 + \mathbf k_2 = \mathbf k_3$. O fluxo continua no mesmo sentido, só repartido de outro jeito.
- **Choque [[umklapp]]:** a soma sai da zona de Brillouin, e a rede devolve um $\mathbf G$. O fônon que resulta anda **para trás**. É este que cria a resistência, como Rudolf Peierls mostrou em 1929 [@peierls1929].

:::sim kappasi

:::steps As três regiões da curva
1. **Muito frio:** $\kappa$ cresce com $T^3$.
? Os fônons só param nas paredes. O caminho livre é o tamanho da amostra, e quem muda é o calor específico.
2. **No pico:** mandam os isótopos.
? Um átomo 4% mais pesado é uma pedra no caminho. No silício quase puro de ²⁸Si, o pico, perto de 26 K, mede cerca de 8 vezes o do natural; a 300 K, só 10% a mais [@kremer2004].
3. **Quente:** $\kappa$ cai com $1/T$, aproximadamente.
? O número de fônons cresce com $T$, e com ele o de choques umklapp.
:::

A tela usa o modelo de Joseph Callaway, de 1959, sem o termo dos choques normais [@callaway1959]. O freio dos isótopos saiu da teoria, e o umklapp foi ajustado ao silício natural perto de 300 K. Repare que ele subestima o ganho da pureza no pico: 4 vezes, contra 8. Modelos simples ensinam, e também avisam onde param.

## Conduzir demais, conduzir de menos

**Para esfriar um chip,** quer-se $\kappa$ enorme: átomos leves, ligações duras, isótopo puro. O diamante de ¹²C a 99,9% chegou a 41 000 W/(m K) a 104 K [@wei1993].

**Para gerar eletricidade com calor,** quer-se o contrário: um material que conduza elétrons e barre fônons. Em 2014, Li-Dong Zhao e colegas mostraram que cristais de SnSe têm condutividade térmica ultrabaixa, e rendem muito como termoelétricos [@zhao2014].

:::story Uma previsão que virou cristal
Em 2007, David Broido e colegas calcularam a condutividade do silício e do germânio sem nenhum parâmetro ajustado, com erro de 5% [@broido2007]. Em 2013, com o mesmo método, Lucas Lindsay, Broido e Thomas Reinecke previram que o arseneto de boro, um composto que ninguém procurava, rivalizaria com o diamante, acima de 2000 W/(m K) [@lindsay2013]. Cinco anos depois, Joon Sang Kang e colegas cresceram cristais bons o bastante e mediram 1300 [@kang2018]. Menos que o previsto, e ainda assim mais que qualquer metal. É assim que teoria e laboratório se empurram.
:::

## Exercícios

1. Um trilho de aço de 20 m tem $\alpha = 12\times10^{-6}$/K. Quanto ele cresce entre 10 e 45 °C?
2. Com $\kappa = 144$ W/(m K), $C = 1{,}65\times10^6\ \mathrm{J/(m^3K)}$ e $v = 6400$ m/s, qual é o caminho livre médio no silício? O que acontece em um fio de 20 nm?
3. Por que um choque umklapp exige pelo menos um fônon com $k$ grande, e o que isso faz com a condutividade no frio?

:::deep Respostas
1. $20\times12\times10^{-6}\times35 = 8{,}4$ mm.
2. $\ell = 3\kappa/Cv = 41$ nm. Em um fio de 20 nm os fônons batem na parede antes, e $\kappa$ despenca.
3. A soma precisa sair da zona, o que não acontece com dois vetores curtos. No frio, modos de $k$ grande estão congelados, o umklapp some como $e^{-C/T}$, e a condutividade dispara até as paredes a limitarem.
:::

## Teste o que ficou

:::quiz
? Um cristal com poço perfeitamente parabólico é aquecido. O que acontece com o seu tamanho?
- Cresce mais que o normal | Falta a assimetria que empurra para fora.
+ Nada: os átomos vibram mais, em torno do mesmo ponto | Certo.
- Encolhe | Encolher também exige anarmonicidade.
? Por que purificar os isótopos do silício quase não ajuda a 300 K?
+ Porque ali o freio principal são os choques entre fônons | Isso. O freio menor some, e o maior continua.
- Porque os isótopos evaporam | Eles são átomos comuns do cristal.
- Porque o calor anda nos elétrons | No silício puro, ele anda nos fônons.
? O cálculo quase-harmônico reproduziu a dilatação medida. O que se pode concluir?
- Que o mecanismo está provado | No silício, os modos medidos um a um o contradizem.
- Que não é preciso medir mais | É o contrário.
+ Que a soma dos efeitos saiu certa; o mecanismo pede um teste próprio | Sim.
:::
