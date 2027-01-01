---
lead: O ar desta sala e os elétrons deste fio são gases. O primeiro obedece à física de 1870, e o segundo não obedece nem um pouco. Um único número separa os dois mundos. E, quando esse número cresce em um gás de bósons, os átomos fazem algo que nenhuma intuição clássica prevê.
- decidir se um gás é clássico ou quântico com uma conta de uma linha
- explicar por que elétrons em metais são quânticos à temperatura ambiente
- dizer o que é um condensado de Bose-Einstein e por que ele surge sem atração
- calcular a temperatura crítica em uma armadilha
---
## O tamanho quântico de uma partícula

Uma partícula à temperatura $T$ tem uma velocidade típica, e portanto um comprimento de onda típico. É o [[thermal-wavelength]]:

:::eq thermal-wavelength

Pense nele como o tamanho da mancha que cada partícula ocupa. Se as manchas são muito menores que a distância entre elas, cada partícula é uma bolinha com endereço próprio, e a física clássica basta. Se elas se encostam, a pergunta "qual partícula é qual?" perde o sentido, e é preciso contar do jeito quântico.

O número que decide é $n\lambda_T^3$: quantas partículas cabem em uma mancha.

:::steps Ar, elétrons e átomos frios
1. Nitrogênio a 300 K e 1 atm: $\lambda_T = 1{,}9\times10^{-11}\ \mathrm{m}$, e as moléculas estão a $3{,}4\times10^{-9}\ \mathrm{m}$ umas das outras.
? A densidade sai de $n = P/k_BT = 2{,}45\times10^{25}\ \mathrm{m^{-3}}$. A distância típica é $n^{-1/3}$.
2. $n\lambda_T^3 = 1{,}7\times10^{-7}$. O ar é clássico com muita folga.
? É por isso que $PV = Nk_BT$ funciona tão bem sem nenhuma mecânica quântica.
3. Elétrons no cobre a 300 K: $\lambda_T = 4{,}3\ \mathrm{nm}$, e a distância entre eles é $0{,}23\ \mathrm{nm}$. O resultado é $n\lambda_T^3 \approx 6750$.
? O elétron é cerca de 51 mil vezes mais leve que a molécula de nitrogênio, e a massa está debaixo da raiz.
4. Átomos de rubídio-87 a 100 nK: $\lambda_T = 0{,}59\ \mathrm{\mu m}$.
? É um tamanho comparável ao da luz visível. Átomos inteiros viram ondas que se encostam, desde que se consiga resfriá-los até lá.
:::

## O que cada família faz com o frio

Quando as manchas se encostam, a natureza da partícula passa a mandar. As duas fórmulas de ocupação já apareceram em {ch:statistics}, e diferem por um sinal.

**Férmions** não dividem estados. Ao esfriar, eles se empilham, um por estado, até a energia de Fermi. Mesmo em zero absoluto há elétrons rápidos, e essa pressa cria uma pressão que não depende da temperatura. Ela ajuda a explicar por que os metais resistem à compressão e o que segura uma estrela anã branca [@tongstat].

**Bósons** fazem o contrário. A chance de um bóson entrar em um estado aumenta com o número dos que já estão lá. Com fótons, isso é a radiação de um corpo quente e o laser. Com átomos, leva a algo mais estranho.

## Uma transição de fase sem forças

Pegue um gás de bósons sem nenhuma interação e vá esfriando. Os estados excitados só comportam um número limitado de átomos: a soma das ocupações tem um teto, porque o potencial químico não pode passar da energia do nível mais baixo. O teto diminui com a temperatura. Quando ele fica menor que o número de átomos, o excedente não tem para onde ir. Vai todo para o nível mais baixo. É o [[condensate]].

Não é que os átomos fiquem todos quase parados por falta de energia. A 100 nK, em uma armadilha comum, $k_BT$ ainda vale mais de dez vezes o espaçamento entre os níveis. Mesmo assim, uma fração enorme se concentra em um só deles.

Nos experimentos, o gás fica preso em uma armadilha que se comporta como uma mola. Para muitos átomos, a conta dá [@dalfovo1999]:

:::eq bec-trap

:::steps A temperatura de um experimento real
1. Em uma armadilha com espaçamento $\hbar\omega/k_B = 9\ \mathrm{nK}$ há 40 000 átomos. Os números são de um dos primeiros experimentos em Boulder, citados na revisão de Dalfovo e colegas [@dalfovo1999].
? Escrever a energia em nanokelvin poupa várias potências de dez.
2. $(1/\zeta(3))^{1/3} = 0{,}9405$ e $40\,000^{1/3} = 34{,}2$.
? A constante $\zeta(3) = 1{,}202$ vem de somar o número de átomos em todos os níveis excitados.
3. $T_c = 0{,}9405\times9\times34{,}2 = 289\ \mathrm{nK}$.
? A revisão cita cerca de 300 nK para o mesmo caso. É 32 vezes o espaçamento dos níveis.
4. Na metade dessa temperatura, a fração condensada é $1 - 0{,}5^3 = 0{,}875$.
? Sete em cada oito átomos no mesmo estado quântico.
:::

:::sim bec

Comece com 10 000 átomos e leve a temperatura para baixo da crítica. Depois reduza o gás para 100 átomos. A linha tracejada, a fórmula, tem uma quina. Os pontos, a soma exata, não têm. É a primeira vez que isto aparece no livro, e vai aparecer muitas outras: **uma transição de fase só é realmente brusca em um sistema infinito**. Em um sistema finito, ela é uma curva cada vez mais apertada.

:::story Setenta anos de espera
A previsão é de Albert Einstein, a partir de uma ideia de Satyendra Nath Bose sobre fótons, em meados da década de 1920. A primeira observação em um gás diluído veio em 1995, com rubídio [@anderson1995]. O que faltava era a técnica para chegar tão frio sem que o gás virasse sólido.
:::

## E os sólidos?

Este capítulo parece longe dos cristais, mas é a base de meio livro. Os elétrons de um metal são um gás de Fermi, assunto de {ch:sommerfeld}. As vibrações de um cristal são um gás de bósons, os fônons. A luz dentro de um laser de semicondutor é outro. E um supercondutor é, de certo modo, um condensado feito de pares de elétrons, com a diferença essencial de que ali as interações importam.

:::care O gás ideal e o gás real
A fórmula acima despreza as interações entre os átomos. Em gases diluídos, elas corrigem $T_c$ em alguns por cento e mudam bastante o tamanho e a forma da nuvem. No hélio líquido, onde os átomos se encostam, a conta ideal serve só como guia. Dizer em que limite uma fórmula vale faz parte da resposta.
:::

## Teste o que ficou

:::quiz
? Um gás tem nλ³ muito menor que 1. O que isso quer dizer?
+ As partículas estão longe umas das outras, comparadas ao seu tamanho quântico | Certo. A contagem clássica basta.
- O gás está perto do zero absoluto | É o contrário: esfriar aumenta λ.
- As partículas são férmions | A condição vale para qualquer tipo.
? Por que os elétrons do cobre são quânticos a 300 K, e o ar não?
- Porque têm carga | A carga não entra em nλ³.
+ Porque são muito leves e estão muito próximos | Sim. Os dois fatores aumentam nλ³.
- Porque o cobre é um cristal | O argumento vale também para um metal líquido.
? O que provoca a condensação de Bose-Einstein em um gás ideal?
- A atração entre os átomos | O gás ideal não tem nenhuma.
- A falta total de energia térmica | k_BT ainda é muito maior que o espaçamento dos níveis.
+ O limite de quantos átomos cabem nos estados excitados | Isso. O excedente vai para o nível mais baixo.
:::
