---
lead: Agora pelo outro caminho. Comece com átomos separados, cada um com os seus níveis, e aproxime-os. Dois átomos dão dois níveis, dez dão dez, e um cristal dá uma banda. A conta inteira cabe em uma matriz pequena, e você já sabe resolvê-la.
- montar a matriz de uma molécula com um orbital por átomo
- explicar ligante e antiligante
- ver uma banda surgir quando a fila cresce
- calcular a energia ganha quando os elétrons se espalham
---
## Dois átomos

Dois átomos iguais, cada um com um orbital de energia $\varepsilon$. Longe um do outro, há dois estados com a mesma energia. Ao aproximá-los, um elétron passa a poder saltar, e o acoplamento $t$ entra fora da diagonal da matriz. O capítulo {ch:spectral} já resolveu esse caso: as energias viram $\varepsilon - |t|$ e $\varepsilon + |t|$.

No estado de baixo as duas ondas se somam entre os núcleos. É o [[bonding-state]]: o elétron fica onde é atraído pelos dois. No de cima elas se cancelam no meio, o [[antibonding-state]]. Com dois elétrons, ambos vão para o de baixo, e a molécula ganha $2|t|$. Com quatro, os dois níveis enchem, e o ganho é zero. É uma versão da razão de o hidrogênio formar moléculas e o hélio, não.

:::idea O que é a aproximação
Escrevemos o estado da molécula como uma soma de orbitais atômicos, com pesos a determinar. Os químicos chamam isso de LCAO, combinação linear de orbitais atômicos. Os físicos, quando trocam as integrais por poucos números, chamam de [[tight-binding]]. **A ideia é a mesma: a incógnita são os pesos, e a equação é uma matriz.**
:::

## Uma fila

Com $N$ átomos em fila e saltos só entre vizinhos, a matriz tem $\varepsilon$ na diagonal, $t$ ao lado dela e zero no resto. Os autovetores são ondas paradas, como as de uma corda presa nas pontas:

:::eq row-levels

:::sim molband

Vá de 1 a 60 átomos e observe três coisas. Os níveis se multiplicam. O intervalo deles **não** cresce sem parar: aproxima-se de $4|t|$ e fica. E eles se amontoam nas beiradas, onde a banda é plana. No limite, os níveis formam uma [[band|banda]], e o histograma vira a [[density-of-states]].

Por que o limite é $4|t|$? Cada átomo tem dois vizinhos, e cada um pode baixar ou subir a energia em no máximo $|t|$. Em uma rede quadrada, com quatro vizinhos, a largura seria $8|t|$. **Nessas redes, a largura da banda é o número de vizinhos vezes o dobro do salto.** Em redes com triângulos de vizinhos, ela é menor.

:::steps Espalhar elétrons compensa
1. O butadieno tem quatro carbonos em fila, com um elétron $\pi$ cada. Os níveis são $\pm1{,}618|t|$ e $\pm0{,}618|t|$.
? É a fórmula com $N = 4$: $2\cos36° = 1{,}618$ e $2\cos72° = 0{,}618$.
2. Quatro elétrons enchem os dois de baixo: $2(1{,}618 + 0{,}618) = 4{,}472|t|$ de ganho.
? Dois por nível, por causa do spin.
3. Se os elétrons ficassem presos em dois pares isolados, o ganho seria $4|t|$.
? Dois elétrons em cada ligação, com $|t|$ cada um.
4. No benzeno, seis carbonos em anel, os níveis são $-2, -1, -1, 1, 1, 2$ em unidades de $|t|$, e o ganho é $8|t|$ contra $6|t|$ de três pares.
? São $2|t|$ a mais. É a estabilidade especial dos anéis aromáticos. Mude a simulação para "Anel" com 6 átomos e confira.
:::

Esse modelo de um só orbital por átomo e um só número é o [[huckel]]. Foi feito para as moléculas planas de carbono, e é o mesmo que usaremos no grafeno. Em 1963, Roald Hoffmann o estendeu para todos os orbitais de valência, calculando os acoplamentos a partir da sobreposição [@hoffmann1963]. O capítulo {ch:wannier} volta a isso.

## Da fila ao cristal

Feche a fila em um anel, e o teorema de Bloch resolve tudo de uma vez: os estados são ondas $e^{ikna}$, e a energia é a que você já conhece.

:::eq ring

Compare com o caminho do capítulo {ch:nearly-free}. Lá a banda nascia larga, e o potencial abria gaps. Aqui ela nasce de um ponto, o nível atômico, e o salto a alarga. As duas descrevem o mesmo cristal. Escolhe-se a mais conveniente: ondas planas para o sódio, orbitais para o diamante e para os elétrons $d$ do ferro.

A receita geral para qualquer cristal foi organizada por Slater e Koster em 1954 [@slater1954] e se tornou uma família de métodos, revista em [@goringe1997]:

1. Escolha os orbitais de cada átomo da célula.
2. Liste os vizinhos e dê um número a cada acoplamento.
3. Para cada $\mathbf{k}$, some os vizinhos com as suas fases.
4. Ache os autovalores.

:::care O que foi desprezado
O modelo desta página supõe orbitais ortogonais, embora vizinhos se sobreponham um pouco. Ignora saltos para segundos vizinhos. E trata cada elétron sozinho, com os outros escondidos dentro dos parâmetros. Cada hipótese pode ser abandonada, ao custo de mais números. O capítulo {ch:tb-beyond} diz quando vale a pena.
:::

:::check
Um polímero tem 20 átomos em fila, com $|t| = 2{,}5\ \mathrm{eV}$ e um elétron por átomo. O gap é $0{,}299\,|t| = 0{,}75\ \mathrm{eV}$, e com 60 átomos cai para 0,26 eV. Moléculas mais longas absorvem luz de energia menor. É o motivo de os corantes orgânicos mudarem de cor com o comprimento da cadeia.
:::

## Teste o que ficou

:::quiz
? Uma molécula tem 8 orbitais iguais, um por átomo. Quantos níveis ela tem?
+ 8, contando os repetidos | Isso. O número de estados se conserva.
- 2 | São dois só com dois átomos.
- Infinitos | Isso seria um cristal infinito.
? Uma fila de mil átomos tem $|t| = 1\ \mathrm{eV}$. Qual a largura da banda?
- Mil elétron-volts | A largura não cresce com o número de átomos.
- 2 eV | É o caso de dois átomos.
+ Quase 4 eV | Certo. Dois vizinhos, cada um com $|t|$ para cima ou para baixo.
? Por que quatro elétrons em dois átomos não ligam a molécula, neste modelo?
- Porque a repulsão é grande demais | O modelo nem tem repulsão.
+ Porque o que se ganha no nível de baixo se perde no de cima | Sim. As duas energias se cancelam.
- Porque só cabem dois elétrons | Cabem quatro, dois em cada nível.
:::
