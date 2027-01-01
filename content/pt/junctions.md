---
lead: Encoste silício tipo p em silício tipo n. Sozinha, a fronteira cria um campo elétrico, deixa a corrente passar em um sentido só, transforma luz em eletricidade e eletricidade em luz. Quase toda a eletrônica é feita dessa fronteira.
- explicar de onde vem a barreira de uma junção p-n
- calcular a largura e o campo da região vazia
- explicar o LED, a célula solar e o limite do seu rendimento
- dizer como um transistor liga e por que há um limite para a tensão
---
## A fronteira se arruma sozinha

De um lado sobram elétrons; do outro, buracos. No contato, eles se espalham e se anulam. Mas os doadores e aceitadores não se movem: ficam para trás cargas positivas do lado n e negativas do lado p. Elas criam um campo que empurra os portadores de volta. O equilíbrio chega quando o empurrão iguala o espalhamento.

:::idea Um nível só
Em equilíbrio, o nível de Fermi é o mesmo em toda parte, como a água em vasos ligados. No lado p ele está perto da valência; no n, perto da condução. Para alinhá-lo, as bandas precisam entortar. A altura dessa curva é a barreira.
:::

:::eq pn-width

:::steps De onde vem a largura
1. Na [[depletion-region]] só há dopantes ionizados, e o campo cresce em linha reta até a junção: $E_{\max} = eN_ax_p/\varepsilon = eN_dx_n/\varepsilon$.
? É a lei de Gauss com carga constante. A igualdade diz que as cargas dos dois lados se compensam.
2. A barreira é a área do triângulo: $V_{bi} - V = \tfrac12E_{\max}(x_n+x_p)$.
? O potencial é a integral do campo.
3. Junte as duas e isole $W = x_n + x_p$.
? Com $N_a = 10^{17}$ e $N_d = 10^{16}$: $V_{bi} = 0{,}77$ V, $W = 0{,}33$ µm e 47 kV/cm. É um campo enorme, feito por ninguém.
:::

:::sim pnjunc

## Uma rua de mão única

Quantos elétrons passam por cima da barreira? Uma fração $e^{-e(V_{bi}-V)/k_BT}$. Baixar a barreira em $V$ multiplica essa corrente por $e^{eV/k_BT}$. No sentido contrário, a corrente não depende da barreira: só escorrem os raros minoritários que chegam até ela. A diferença é a equação de William Shockley, de 1949 [@shockley1949].

:::eq diode-eq

Com $k_BT/e = 25{,}9$ mV, cada 60 mV a mais multiplicam a corrente por dez. A 0,6 V, ela é $10^{10}$ vezes a reversa.

:::care O que o diodo ideal esquece
Um diodo real tem recombinação dentro da região vazia, resistência em série e fuga pela borda. Por isso se escreve $e^{eV/nk_BT}$, com $n$ entre 1 e 2 tirado do gráfico. E a tensão reversa não cresce para sempre: perto de $3\times10^5$ V/cm o silício rompe.
:::

## Luz que sai

Na polarização direta, elétrons e buracos se encontram na junção. Em um cristal de gap direto, cada encontro pode soltar um fóton com a energia do gap. É o **LED**. A cor é o gap: 1240 nm·eV dividido por ele.

:::story O azul que faltava
O vermelho existia desde os anos 1960. O azul pedia um gap largo, e o nitreto de gálio era difícil de crescer e parecia impossível de dopar com buracos. Isamu Akasaki, Hiroshi Amano e Shuji Nakamura insistiram por anos, e no início dos anos 1990 havia LEDs azuis brilhantes [@nakamura1994]. Com um pó que converte parte do azul em amarelo, sai luz branca. As lâmpadas de LED de 2014 davam até 300 lúmens por watt, contra 16 de uma incandescente [@nobel2014].
:::

## Luz que entra

Ao contrário: um fóton cria um par na junção, o campo separa o elétron do buraco, e surge corrente. É a **célula solar**. Quanto ela pode render? Shockley e Hans Queisser responderam em 1961, só com termodinâmica [@sq1961]. Fótons abaixo do gap passam direto. Os muito acima dele perdem a sobra como calor. E uma célula que absorve também tem de emitir.

:::sim squeisser

O nosso Sol é um corpo negro, e o máximo sai 30%. Com o espectro real que chega ao chão, já filtrado pela atmosfera, ele fica perto de 33%, para gaps em torno de 1,1 a 1,4 eV [@guillemoles2019; @ruhle2016]. O silício tem outro freio, a recombinação Auger, que baixa o seu teto para 29,4% [@richter2013]. As melhores células de silício já passaram de 27% [@longi2024].

O limite vale para **um** gap. Empilhe dois materiais, um para a luz azul e outro para a vermelha, e ele sobe. Uma célula de perovskita sobre silício chegou a 34,85% em 2025, com medida certificada pelo laboratório americano NREL [@longitandem].

## O transistor

Em dezembro de 1947, Bardeen e Walter Brattain encostaram dois contatos de ouro em um bloco de germânio e viram um sinal pequeno controlar um maior [@bardeen1948; @nobel1956]. O transistor de hoje é outro, o de efeito de campo. Duas ilhas tipo n em silício tipo p formam dois diodos opostos: nada passa. Sobre o espaço entre elas há um isolante fino e um metal, a **porta**. Uma tensão na porta atrai elétrons para a superfície, e surge um canal.

:::steps Por que a tensão parou de cair
1. Em 1974, Robert Dennard mostrou como encolher: divida tamanhos e tensões pelo mesmo fator [@dennard1974].
? O campo fica igual, o transistor fica mais rápido e a potência por área não sobe.
2. Mas desligar é uma barreira, e a corrente sobre ela cai no máximo 10 vezes a cada $\ln(10)\,k_BT/e = 60$ mV.
? É a mesma exponencial do diodo. Ela depende da temperatura, e não da engenharia.
3. Para uma corrente desligada $10^5$ vezes menor, são precisos 0,3 V, por menor que seja o transistor.
? Por isso as tensões estacionaram abaixo de 1 V, e a potência passou a limitar os chips.
:::

As saídas em estudo mexem na forma, com portas que abraçam o canal, nos materiais e no próprio princípio, com tunelamento em vez de barreira [@cao2023].

## Exercícios

1. Que gap dá luz azul de 450 nm? Por que o silício não serve para LED, nem com outro tamanho de gap?
2. Dobre as duas dopagens. O que acontece com $W$ e com o campo máximo, se $V_{bi}$ quase não muda?
3. Resfriar um processador a 77 K permite baixar a tensão? Quanto vale o limite por década ali?

:::deep Respostas
1. $1240/450 = 2{,}76$ eV. O problema do silício é o gap indireto: elétron e buraco têm $k$ diferentes, e o fóton quase nunca sai.
2. $W \propto 1/\sqrt N$: cai 1,41 vez. O campo, $2V_{bi}/W$, sobe 1,41 vez.
3. Permite: o limite cai para $60\times77/300 = 15$ mV por década. O custo é manter tudo a 77 K.
:::

## Teste o que ficou

:::quiz
? Por que a região da junção fica sem portadores?
+ Elétrons e buracos se encontraram ali, e o campo dos dopantes afasta os outros | Certo.
- Porque não há dopantes ali | Há, e ionizados. São eles que fazem o campo.
- Porque o cristal está quebrado na fronteira | Em geral é um cristal só, com dopagens diferentes.
? Uma célula solar de gap muito pequeno rende pouco porque...
- absorve pouca luz | Absorve quase tudo.
+ dá muita corrente, mas com tensão baixa: o resto vira calor | Isso.
- os fótons são fracos demais | Isso acontece com o gap grande.
? O limite de 60 mV por década vem de quê?
- Do tamanho do átomo de silício | Ele vale para qualquer material.
- Da qualidade da fábrica | Melhorar a fábrica só aproxima do limite.
+ Da distribuição de energia dos elétrons, fixada pela temperatura | Sim.
:::
