---
lead: Para descrever um cristal inteiro bastam três vetores e uma lista curta de átomos. Este capítulo ensina a ler e a escrever essa descrição, que é a primeira linha de todo cálculo de estrutura eletrônica.
- separar rede e base em qualquer cristal
- distinguir célula primitiva de célula convencional
- calcular a densidade de um material a partir da célula
- contar vizinhos e a fração do espaço ocupada
---
## Rede mais base

Olhe um papel de parede. Há um motivo, uma flor por exemplo, e há uma regra que diz onde repetir a flor. Um cristal é igual. A regra de repetição é a [[lattice|rede]]: um conjunto infinito de pontos, todos com a mesma vizinhança. O motivo é a [[basis|base]]: o átomo ou o grupo de átomos que se coloca em cada ponto.

A rede inteira sai de três vetores:

:::eq lattice-vectors

Os números $n_1, n_2, n_3$ são inteiros quaisquer. Ande um passo inteiro ao longo de um dos vetores e a paisagem é idêntica.

:::care Os átomos não são a rede
No grafeno, os átomos formam um favo de mel. Mas o favo não é uma rede. Fique em um átomo e olhe os três vizinhos. Passe para o átomo ao lado e olhe de novo: os três vizinhos agora apontam para o lado oposto. As vizinhanças são diferentes. O grafeno é uma rede triangular com uma base de dois átomos [@castroneto2009]. Esse "dois" é o motivo de tudo o que o grafeno tem de especial.
:::

## A célula

O paralelepípedo formado pelos três vetores é uma [[unit-cell|célula]]. Empilhada, ela enche o espaço sem deixar frestas. O seu volume é

:::eq cell-volume

Quando a célula contém exatamente um ponto da rede, ela é [[primitive-cell|primitiva]]: é a menor possível. Existem muitas formas de escolhê-la, todas com o mesmo volume [@delftcryst]. Uma delas é especial. Pegue um ponto da rede e fique com toda a região que está mais perto dele que de qualquer outro. É a [[wigner-seitz]], que sempre mostra toda a simetria da rede. No espaço recíproco ela vai trocar de nome para zona de Brillouin.

Muitas vezes a célula primitiva é torta e esconde a simetria. Por isso usa-se também a [[conventional-cell|célula convencional]], maior e mais bonita. A do cobre é um cubo com 4 pontos da rede, e a primitiva tem um quarto desse volume.

:::idea Qual usar em um cálculo
Use a primitiva para calcular, porque menos átomos quer dizer matriz menor. Use a convencional para desenhar, para falar de planos e para montar superfícies. Confundir as duas é um dos erros mais comuns de quem começa, e o sintoma é ter quatro vezes mais bandas do que o artigo.
:::

## As estruturas que aparecem toda hora

:::sim lattice

- **Cúbica de face centrada (cfc):** cobre, alumínio, prata, ouro. Cada átomo tem 12 vizinhos. É o empilhamento de laranjas.
- **Cúbica de corpo centrado (ccc):** ferro, tungstênio, sódio. São 8 vizinhos, mais 6 só 15% mais longe.
- **Hexagonal compacta (hc):** magnésio, zinco. Também 12 vizinhos, se as esferas forem perfeitas; no zinco, 6 deles ficam 9% mais longe. A diferença para a cfc é a ordem das camadas: ABAB em vez de ABCABC.
- **Diamante:** carbono, silício, germânio. Rede cfc com base de dois átomos, em $(0,0,0)$ e $(\frac14,\frac14,\frac14)$. Só 4 vizinhos.
- **Sal-gema:** NaCl e muitos óxidos. Rede cfc com base de dois íons.
- **Cloreto de césio:** rede cúbica *simples* com base de dois íons. Parece ccc, mas não é, porque o centro e o canto são átomos diferentes.

Quantas redes diferentes existem? Em três dimensões, Auguste Bravais mostrou que são só 14, agrupadas em 7 sistemas [@iucrbravais; @itahist]. Todo cristal que se repete usa uma delas. O que varia sem limite é a base.

## Quanto do espaço os átomos ocupam

Imagine esferas iguais que se tocam. A fração do volume dentro delas é o [[packing-fraction|fator de empacotamento]]. Para a cfc:

:::steps O empacotamento da cfc
1. Na face do cubo, os átomos se tocam ao longo da diagonal. Ela mede $a\sqrt2$ e contém quatro raios: $r = a\sqrt2/4$.
? Um raio do átomo do canto, dois do átomo do centro da face, um do outro canto.
2. O cubo contém 4 átomos: 8 cantos que valem $\frac18$ cada um, e 6 faces que valem $\frac12$.
? Um átomo no canto é dividido entre 8 cubos. Um no centro da face, entre 2.
3. O volume das esferas é $4\times\frac43\pi r^3 = \frac{16}{3}\pi\frac{2\sqrt2a^3}{64} = \frac{\pi\sqrt2}{6}a^3$.
? O $a^3$ se cancela com o volume do cubo, e por isso o resultado não depende do material.
4. O fator é $\pi\sqrt2/6 = 0{,}7405$: 74% do espaço.
? A ccc dá 0,680, a cúbica simples dá 0,524, e o diamante dá só 0,340.
:::

Dá para fazer melhor que 74%? Johannes Kepler apostou que não, em 1611. A prova levou quase quatro séculos, e foi publicada por Thomas Hales em 2005, com ajuda de computador [@hales2005]. A cfc e a hc empatam no máximo.

Na hc existe um segundo parâmetro, a altura $c$. Esferas perfeitas pedem $c/a = \sqrt{8/3} = 1{,}633$. O magnésio tem $5{,}2103/3{,}2094 = 1{,}623$, quase esferas. O zinco tem $4{,}947/2{,}665 = 1{,}856$, bem esticado [@nbs539v1]. Quando a medida foge da esfera, é sinal de que a ligação tem direção.

## Da célula à balança

Com a célula na mão, a densidade sai de uma divisão:

:::eq density

:::steps O silício, dos raios X à balança
1. A célula convencional tem 8 átomos e aresta $a = 0{,}54311\ \mathrm{nm}$ [@srm640g].
? São 4 pontos da rede cfc vezes 2 átomos da base.
2. A massa é $8\times28{,}0855\times1{,}6605\times10^{-27}\ \mathrm{kg} = 3{,}731\times10^{-25}\ \mathrm{kg}$.
? A unidade de massa atômica converte a tabela periódica em quilogramas.
3. O volume é $a^3 = 1{,}6020\times10^{-28}\ \mathrm{m^3}$, e a densidade é $2329\ \mathrm{kg/m^3}$.
? Uma régua de raios X prevê o que uma balança mede. Invertida, esta conta serviu para contar átomos em esferas de silício e fixar a constante de Avogadro.
:::

## Escrever um cristal em um arquivo

Todo programa pede a mesma coisa: os três vetores, os elementos e as posições. As posições costumam ser [[fractional-coordinates|fracionárias]], isto é, medidas em unidades dos vetores da célula. Assim é a célula primitiva do silício, em angstroms, no formato que o VASP chama de POSCAR:

```text
Si primitiva
1.0
0.00000 2.71555 2.71555
2.71555 0.00000 2.71555
2.71555 2.71555 0.00000
Si
2
Direct
0.00 0.00 0.00
0.25 0.25 0.25
```

Três linhas de vetores, dois átomos. Confira o volume: $2\times2{,}71555^3 = 40{,}05\ \mathrm{\AA^3}$, um quarto de $5{,}4311^3 = 160{,}2\ \mathrm{\AA^3}$. É um teste de dez segundos que pega a maioria dos erros de digitação.

:::vello No VelloTB
O painel de estrutura pede as mesmas informações: vetores, átomos e posições. O projeto de exemplo [grafeno enrolado em tubo](https://iagolirapasssos.github.io/vello-tb/#project=tube-zigzag) mostra uma célula com muitos átomos, gerada a partir da rede de dois átomos do grafeno.
:::

:::check
Qual a distância entre vizinhos no cobre? Na cfc ela é $a/\sqrt2 = 3{,}615/1{,}4142 = 2{,}556\ \mathrm{\AA}$. E no silício? É um quarto da diagonal do cubo: $a\sqrt3/4 = 2{,}352\ \mathrm{\AA}$. Confira as frações na simulação.
:::

## Teste o que ficou

:::quiz
? O cloreto de césio tem um átomo no canto do cubo e outro, diferente, no centro. Qual é a sua rede?
- Cúbica de corpo centrado | Seria, se os dois átomos fossem iguais.
+ Cúbica simples, com base de dois átomos | Certo. Só os pontos equivalentes contam para a rede.
- Cúbica de face centrada | Não há átomos nas faces.
? Quantos átomos tem a célula primitiva do diamante?
- 8 | Esse é o número da célula convencional.
+ 2 | Isso: um ponto da rede cfc, com base de dois átomos.
- 4 | Quatro é o número de pontos da rede na célula convencional.
? Alguém calculou as bandas do alumínio e achou quatro vezes mais bandas que o artigo. O que aconteceu, provavelmente?
+ Usou a célula convencional em vez da primitiva | Sim. Quatro vezes mais átomos dá quatro vezes mais bandas, dobradas em uma zona menor.
- Usou o parâmetro de rede errado | Isso muda as energias, e não o número de bandas.
- Contou elétrons demais | O número de elétrons muda o nível de Fermi, e não a quantidade de bandas.
:::
