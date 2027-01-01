---
lead: O óxido de níquel deveria ser um metal. A teoria de bandas é clara, e está errada: ele é um isolante verde e transparente. Quando os elétrons se repelem mais do que se movem, a história deste livro precisa de outro capítulo.
- dizer quando a teoria de bandas falha
- explicar o isolante de Mott com dois números
- ler um espectro com pico central e bandas de Hubbard
- escolher um método para um material correlacionado
---
## Uma banda pela metade que não conduz

Uma banda cheia pela metade é um metal: há estados vazios logo acima do nível de Fermi. Mas pense no que isso supõe. Cada elétron se espalha pelo cristal sem olhar para os outros, e por isso um quarto dos átomos tem, a cada instante, **dois** elétrons, e outro quarto, nenhum. Se dois elétrons no mesmo átomo custam uma energia $U$ muito grande, isso é um mau negócio. Melhor ficar cada um no seu.

Nevill Mott explicou isso em 1949 para o óxido de níquel [@mott1949]. O cristal trava como um engarrafamento: não faltam estados, falta espaço para andar. É o [[mott-insulator]].

:::eq mott-crit

O modelo que captura a disputa é o de John Hubbard, de 1963 [@hubbard1963], que já vimos em {ch:second-quantization}: um salto $t$, uma repulsão $U$ e mais nada. É o mais simples possível, e em duas dimensões ninguém o resolveu por completo [@arovas2022].

:::check O caso com solução exata
Em uma dimensão, Elliott Lieb e Fa-Yueh Wu o resolveram em 1968 [@liebwu1968]. Com um elétron por átomo, **qualquer** $U > 0$ já dá um isolante. Calculamos o gap com a fórmula deles: $0{,}17t$ para $U = 2t$, $1{,}29t$ para $U = 4t$ e $4{,}68t$ para $U = 8t$. Para $U$ grande ele tende a $U - 4t$: a repulsão menos a largura da banda.
:::

## Entre o metal e o isolante

O que acontece no meio do caminho? A teoria dinâmica de campo médio, a **DMFT**, responde olhando um átomo só, ligado a um banho que imita o resto do cristal, e exige que os dois combinem [@georges1996]. Ela despreza o que se passa entre vizinhos, mas guarda tudo o que se passa **no tempo** em cada átomo.

:::sim mott

:::steps Três peças em um espectro
1. Os morros laterais, perto de $\pm U/2$, são as **bandas de Hubbard**.
? Tirar o único elétron de um átomo, ou pôr um segundo.
2. O pico do centro são as [[quasiparticle|quasipartículas]]: elétrons pesados, com peso $Z$ e massa $m/Z$.
? Eles andam, mas esperando o vizinho abrir espaço.
3. Chame de $D$ a metade da largura da banda. Com $U = 2D$, $Z = 0{,}35$. Com $U = 3{,}25D$, $0{,}035$. Um pouco acima, o pico some de uma vez.
? Na volta, o isolante resiste até $U$ perto de $3D$. Duas soluções na mesma faixa: a transição é de primeira ordem.
:::

É o que se vê no V₂O₃. Com um pouco de crômio ele é isolante; com pressão, ou com titânio, vira metal, e no meio os dois convivem [@mcwhan1973].

:::care O método desta tela
Resolvemos o átomo no banho com a **perturbação iterada**, uma aproximação que acerta os dois extremos e erra um pouco os números do meio. E a rede é idealizada. Os valores de $U$ da transição dependem disso; a sequência de formas, não.
:::

## O que fazem os spins de um isolante de Mott

As cargas estão presas, mas os spins são livres. Um elétron ainda pode dar um pulo rápido no vizinho e voltar, desde que o spin de lá seja oposto. Isso baixa a energia em $4t^2/U$, e é por isso que quase todo isolante de Mott é antiferromagnético.

Nos óxidos há mais um personagem, o oxigênio. Jan Zaanen, George Sawatzky e James Allen mostraram em 1985 que, se for mais barato tirar o elétron dele do que pagar $U$ no metal, o gap é de **transferência de carga** [@zaanen1985]. O NiO e os cupratos estão desse lado.

## Tirar alguns elétrons

Dope um isolante de Mott com buracos e o engarrafamento se desfaz. Nos cupratos, com uns 15% a menos de elétrons, surge a supercondutividade de temperatura mais alta que se conhece em pressão ambiente [@lee2006]. Será que o modelo de Hubbard basta para explicá-la? Em 2024, Hao Xu e colegas, com dois métodos numéricos independentes, encontraram supercondutividade junto com faixas de carga no modelo com salto entre segundos vizinhos [@xu2024]. Não é a palavra final, mas é um avanço grande em uma pergunta de quase quarenta anos.

Outra rota é construir o modelo. Em 2017, Anton Mazurenko e colegas montaram uma rede de cerca de 80 átomos frios que obedecem ao modelo de Hubbard, e fotografaram a ordem antiferromagnética, átomo por átomo [@mazurenko2017].

## Um spin no meio do metal

Desde os anos 1930 se sabia que a resistência do ouro e do cobre quase puros **volta a subir** no frio. No começo dos anos 1960 ficou claro que a culpa era de um pouco de impureza magnética, como o ferro. Jun Kondo explicou em 1964: o spin do ferro espalha os elétrons virando-se com eles, e esse processo fica mais forte quanto menor a energia, como $\ln(1/T)$ [@kondo1964]. No fim os elétrons formam uma nuvem em torno do spin e o escondem.

Com um spin em cada célula, nascem os **férmions pesados**. No CeAl₃, o calor específico eletrônico é mais de mil vezes o de um metal comum: os elétrons se comportam como se tivessem centenas de vezes a sua massa [@andres1975].

## Que método usar

| situação | ponto de partida |
| --- | --- |
| $U$ bem menor que a banda: Na, Al, Si | DFT; GW para o gap |
| isolante magnético com ordem conhecida: NiO | DFT+U ou híbrido, com a célula magnética certa |
| metal perto da transição, ou sem ordem: V₂O₃ | DFT+DMFT |
| modelo pequeno, resposta exata | diagonalização exata, redes de tensores, Monte Carlo |

:::care Um gap não prova Mott
Um cálculo com ordem antiferromagnética dobra a célula e pode abrir um gap mesmo com $U$ pequeno. Isso é um isolante de bandas magnético. O teste de Mott é outro: aquecer acima da temperatura de ordem. Se ele continua isolante, sem ordem nenhuma, a repulsão é a culpada.
:::

## Exercícios

1. Um óxido tem $t = 0{,}3$ eV em uma rede quadrada, cuja banda mede $8t$, e $U = 4$ eV. É metal ou isolante com um elétron por átomo? Quanto vale $J = 4t^2/U$, na convenção $H = J\sum\mathbf S_i\cdot\mathbf S_j$?
2. Você mede um calor específico eletrônico 5 vezes maior que o do cálculo de DFT. Qual é o $Z$ aproximado?
3. Por que apertar um isolante de Mott costuma transformá-lo em metal?

:::deep Respostas
1. $W = 2{,}4$ eV, menor que $U$: isolante de Mott. $J = 0{,}09$ eV, ou 1000 K.
2. $Z \approx 1/5$, se os fônons não contribuírem muito.
3. Os átomos se aproximam, $t$ cresce muito e $U$ quase não muda.
:::

## Teste o que ficou

:::quiz
? Por que a teoria de bandas erra no óxido de níquel?
- Porque ele não é um cristal | Ele é.
+ Porque ela trata cada elétron em uma média dos outros, e ali eles se evitam um a um | Certo.
- Porque faltam estados vazios | Pela teoria de bandas, sobram.
? No espectro, o que significa um pico central estreito entre dois morros?
+ Um metal de elétrons pesados, perto de travar | Isso.
- Um isolante de bandas | Ele não teria estados em zero.
- Um erro de convergência | É o resultado esperado.
? O que acontece com os spins quando as cargas travam?
- Somem | Cada átomo guarda o seu elétron, com o seu spin.
- Ficam todos paralelos | Com spins iguais, o salto de ida e volta é proibido.
+ Tendem a se alternar, por causa dos saltos rápidos ao vizinho | Sim.
:::
