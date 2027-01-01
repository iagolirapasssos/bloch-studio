---
lead: A segunda lei proíbe um ovo de se desfritar. Mas, para uma molécula só, às vezes o filme passa ao contrário, e isso foi medido. Desde os anos 1990, descobriu-se que essas violações seguem igualdades exatas, válidas por mais violento que seja o processo. É uma das áreas mais ativas da física atual.
- definir trabalho e calor em uma única trajetória
- usar a igualdade de Jarzynski e conhecer o seu ponto fraco
- calcular o custo mínimo de apagar um bit
- explicar por que precisão custa energia
---
## A termodinâmica de um filme só

Em um motor de carro, o trabalho de cada ciclo é quase sempre o mesmo. Em uma molécula, não: a cada repetição, os choques do líquido mudam o resultado. A termodinâmica estocástica aceita isso e dá a cada trajetória o seu trabalho $W$, o seu calor e a sua entropia. As leis antigas voltam como médias [@seifert2012].

Trabalho é a energia que entra quando alguém de fora muda o sistema, por exemplo endurecendo uma mola. Calor é a que sai para o líquido. A primeira lei vale em cada repetição, sem exceção. A segunda, $\langle W\rangle \ge \Delta F$, vale só para a média.

## Uma igualdade no lugar de uma desigualdade

Em 1997, Christopher Jarzynski mostrou que a segunda lei é a sombra de algo mais preciso [@jarzynski1997]:

:::eq jarzynski

Leia com calma. Do lado direito, uma grandeza de equilíbrio. Do lado esquerdo, medidas feitas em um processo tão rápido quanto se queira. A média é de uma exponencial, e ela dá peso enorme às repetições raras em que o trabalho foi pequeno. Pela convexidade da exponencial, $\langle W\rangle \ge \Delta F$ segue em uma linha.

A condição é uma só: o sistema tem que **começar** em equilíbrio. Não precisa terminar nele.

:::sim work

Em uma mola que fica 5 vezes mais dura, $\Delta F = \tfrac12\ln5 = 0{,}805\,k_BT$. No processo lento, todos os trabalhos se juntam nesse valor. No rápido, a média vai para perto de 2, e o histograma se espalha. A estimativa de Jarzynski continua em 0,8. Olhe também a última leitura: quando o aperto dura 1 tempo de relaxação, cerca de metade das repetições custa **menos** que $\Delta F$. Cada uma delas, sozinha, parece violar a segunda lei. A média não viola.

:::steps Quando a igualdade não ajuda
1. Aperte a mola em um tempo muito curto. O trabalho é $W = \tfrac12(k_1 - k_0)x^2$, com $x$ sorteado do equilíbrio inicial. A média é $\tfrac12(5 - 1) = 2\,k_BT$.
? A partícula não tem tempo de sair do lugar. A média de $k_0x^2$ é $k_BT$.
2. O trabalho dissipado é $2 - 0{,}805 = 1{,}2\,k_BT$.
? É o que se perdeu por ter pressa.
3. Reduza as repetições para 100 e sorteie várias vezes. A estimativa de Jarzynski dança.
? Com 100 tentativas, a estimativa ainda erra uns $0{,}08\,k_BT$. Aqui as repetições que decidem, com $W$ perto de zero, são comuns. Quando elas são raras, o erro fica muito maior.
4. Regra prática: o número de repetições necessário cresce como $e^{W_{dis}/k_BT}$. Aqui $W_{dis}$ é o do processo feito ao contrário. Se ele for $20\,k_BT$, serão $5\times10^8$.
? O próprio artigo de 1997 avisa: o método só é prático quando a flutuação do trabalho não é muito maior que $k_BT$ [@jarzynski1997]. Uma igualdade exata pode ser inútil na prática.
:::

Um experimento de 2002 testou a relação esticando uma única molécula de RNA com luz [@liphardt2002].

## O filme e o filme ao contrário

Gavin Crooks achou em 1999 uma relação ainda mais forte [@crooks1999]. Compare a distribuição do trabalho na ida com a da volta:

:::eq crooks

As duas curvas se cruzam exatamente em $W = \Delta F$. Basta achar o cruzamento. Reorganize, some sobre $W$, e a igualdade de Jarzynski aparece. A relação de Crooks também diz o que é a seta do tempo: a chance de ver o filme ao contrário cai como a exponencial da entropia produzida. Para um ovo, são $10^{25}$ unidades no expoente. Para uma molécula, são poucas, e o contrário acontece.

## Informação custa calor

Apague um bit. Antes, ele podia estar em dois estados; depois, está em um. A entropia do bit caiu $k_B\ln2$, e o ambiente tem que receber pelo menos isso. Rolf Landauer percebeu em 1961 que o limite é $k_BT\ln2$ por bit, $2{,}9\times10^{-21}\ \mathrm{J}$ a 300 K.

:::steps O limite medido
1. Em Lyon, uma esfera de $2\ \mathrm{\mu m}$ de diâmetro foi presa em dois vales feitos com luz. Vale da esquerda, 0; da direita, 1.
? A memória mais simples possível. É o poço duplo do capítulo de Monte Carlo, agora de verdade.
2. O protocolo abaixa a barreira, empurra a esfera e levanta a barreira. No fim, o bit é sempre o mesmo, qualquer que fosse o começo.
? Isso é apagar: o estado final não guarda o inicial.
3. O calor médio medido segue $\langle Q\rangle = \ln2 + B/\tau$, em unidades de $k_BT$, com $B = 8{,}15\ \mathrm{s}$ [@berut2015].
? Quanto mais lento, mais perto do limite. O custo da pressa cai com o inverso do tempo.
4. Apagar em 40 s custaria $0{,}69 + 0{,}20 = 0{,}90\,k_BT$ por esse ajuste.
? O limite é $0{,}69$. A incerteza das medidas é de cerca de $0{,}15\,k_BT$.
:::

Um transistor atual gasta milhares de vezes mais que isso a cada operação. O limite está longe, mas está na mesma estrada, e é um dos temas do capítulo sobre {ch:junctions}.

## O preço da precisão

Um motor molecular anda aos trancos: às vezes volta um passo. Dá para fazê-lo mais regular? Sim, pagando. Em 2015, Andre Barato e Udo Seifert propuseram uma desigualdade que liga a regularidade de qualquer corrente à entropia que se produz [@barato2015]. A demonstração geral veio no ano seguinte [@gingrich2016]:

:::eq tur

:::steps Um relógio de uma molécula
1. Você quer uma corrente com incerteza relativa de 1%: $\varepsilon = 0{,}01$.
? $\varepsilon^2$ é o lado esquerdo da desigualdade.
2. $\Sigma \ge 2k_B/\varepsilon^2 = 20\,000\,k_B$.
? Não importa quanto tempo o relógio leve. Só o total conta.
3. A energia dissipada é pelo menos $20\,000\,k_BT \approx 8\times10^{-17}\ \mathrm{J}$ à temperatura ambiente.
? Cada molécula de ATP libera cerca de $20\,k_BT$ em uma célula. Seriam necessárias umas mil.
4. Dez vezes mais precisão custa cem vezes mais.
? O custo vai com o inverso do quadrado da incerteza.
:::

Essas relações viraram uma ferramenta: medindo só a flutuação de uma corrente, obtém-se um piso para a dissipação que não se vê [@horowitz2020].

:::care Leia as condições
A forma acima vale para estados estacionários de sistemas clássicos com saltos de Markov ou dinâmica sobreamortecida. Com inércia, forças magnéticas, pulsos periódicos ou coerência quântica, ela muda e pode ser violada. Existem dezenas de versões. Antes de citar uma, confira se o seu sistema cabe nas hipóteses dela.
:::

## Para onde isso vai

As perguntas abertas de hoje: como estender tudo isso a sistemas quânticos com muitas partículas, qual é o protocolo mais econômico para apagar um bit em um tempo dado, e quanto da eficiência de uma célula é limitada por essas leis. Um projeto de iniciação científica cabe aqui, porque a simulação acima tem 20 linhas e já reproduz resultados de fronteira.

## Teste o que ficou

:::quiz
? Em uma repetição, o trabalho foi menor que ΔF. A segunda lei foi violada?
- Sim, e a teoria está errada | A lei fala de médias.
+ Não, porque ela vale para a média das repetições | Certo. Em sistemas pequenos, casos assim são comuns.
- Não, porque ΔF estava errado | ΔF está certo.
? O que a igualdade de Jarzynski exige do processo?
- Que seja lento | Pode ser tão rápido quanto se queira.
+ Que comece em equilíbrio térmico | Sim. O fim pode ser qualquer.
- Que não troque calor | Ele troca, o tempo todo.
? Reduzir a incerteza relativa de um motor molecular de 10% para 5% exige, no mínimo...
- o dobro da dissipação | A relação é quadrática.
+ um limite inferior de dissipação quatro vezes maior | Isso: o piso vai com 1/ε².
- nenhuma dissipação extra | O piso sobe.
:::
