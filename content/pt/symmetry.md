---
lead: Um cristal é igual a si mesmo depois de certos giros, espelhos e deslocamentos. Essa lista de movimentos diz, sem nenhuma conta, que propriedades o material pode ter e quais ele nunca terá.
- nomear planos e direções com índices de Miller
- calcular a distância entre planos e a densidade de átomos em cada um
- reconhecer as operações de simetria de uma estrutura
- explicar por que uma rede não aceita simetria de ordem cinco
---
## Dar nome aos planos

Corte um cristal de silício. Cortado em uma direção, ele se parte liso como vidro. Em outra, resiste. Para falar de "uma direção" é preciso um endereço, e o endereço são os [[miller-indices]].

A receita usa os pontos em que o plano corta os eixos da célula [@iucrmiller]:

:::steps Achar os índices de um plano
1. Anote onde o plano corta os três eixos, em unidades das arestas. Exemplo: $x = 1$, $y = 2$, e nunca corta $z$.
? Um plano paralelo a um eixo o corta "no infinito".
2. Inverta os três números: $1$, $\frac12$, $0$.
? O inverso de infinito é zero, e o caso difícil fica fácil.
3. Multiplique para chegar aos menores inteiros: $(2\,1\,0)$.
? Assim, planos paralelos da mesma família recebem o mesmo nome.
:::

Um índice negativo leva uma barra em cima: $(\bar1\,1\,0)$. Cada tipo de colchete quer dizer uma coisa. $(hkl)$ é um plano, $\{hkl\}$ são todos os planos equivalentes por simetria, $[uvw]$ é uma direção, e $\langle uvw\rangle$ são todas as direções equivalentes.

:::sim miller

Em um cristal cúbico, a direção $[hkl]$ é perpendicular ao plano $(hkl)$, e a distância entre planos vizinhos é

:::eq d-spacing

Em uma rede cúbica simples, quanto maiores os índices, mais juntos os planos e menos átomos em cada um. Na cfc e na ccc há planos de átomos também no meio do caminho: no cobre, os $(100)$ estão a $a/2$, e os mais cheios e mais afastados são os $(111)$. Um plano com muitos átomos fica longe dos seus vizinhos e pouco preso a eles. É por ali que muitos cristais se abrem.

:::steps Quantos átomos há em cada face do cobre
1. No plano $(111)$, os átomos formam triângulos de lado $d = 2{,}556\ \mathrm{\AA}$. Cada um ocupa $\frac{\sqrt3}{2}d^2 = 5{,}66\ \mathrm{\AA^2}$: são $17{,}7$ átomos por $\mathrm{nm^2}$.
? É o arranjo mais apertado possível em um plano.
2. No plano $(100)$, há 2 átomos por quadrado de lado $a = 3{,}615\ \mathrm{\AA}$: são $15{,}3$ átomos por $\mathrm{nm^2}$.
? Um átomo no centro, e quatro cantos que valem um quarto cada.
3. No plano $(110)$, há 2 átomos em um retângulo $a \times a\sqrt2$: são $10{,}8$ átomos por $\mathrm{nm^2}$.
? A face mais aberta. Em química de superfícies, estas três faces reagem de formas diferentes, embora sejam todas cobre.
:::

## O que é uma simetria

Uma operação de simetria é um movimento depois do qual o cristal parece intocado. Há poucos tipos:

- **Translação** por um vetor da rede.
- **Rotação** de $360°/n$ em torno de um eixo.
- **Reflexão** em um espelho.
- **Inversão**: trocar $\mathbf{r}$ por $-\mathbf{r}$.
- **Combinações**, como girar e deslizar meio passo (eixo helicoidal) ou refletir e deslizar (plano de deslizamento).

As operações que deixam um ponto parado formam o [[point-group]]. Existem 32 deles compatíveis com uma rede, listados ainda no século XIX [@itahist]. Juntando as translações, chega-se ao [[space-group]], e são 230 tipos [@itspace]. Todo cristal que se repete está em um deles. O diamante é o número 227, $Fd\bar3m$. O cobre é o 225, $Fm\bar3m$.

:::idea Por que isso poupa trabalho
Se dois átomos estão ligados por simetria, calcular um basta. Se duas direções são equivalentes, medir uma basta. Em um cálculo de bandas do cobre, as 48 operações do cubo permitem resolver só $\frac{1}{48}$ da zona de Brillouin. A simetria é o único atalho que não tem custo de precisão.
:::

## O que a simetria proíbe

Franz Neumann ensinava em 1873 um princípio que leva o seu nome: toda propriedade física de um cristal tem pelo menos a simetria do grupo pontual dele [@neumann]. Parece óbvio, e tem dentes.

Pegue um cristal com centro de inversão, como o silício. A inversão troca o sinal de qualquer vetor. Uma polarização elétrica espontânea é um vetor. Se ela existisse, a inversão a trocaria por menos ela mesma, mas o cristal não mudou. A única saída é polarização zero. Nenhum experimento é preciso. Pela mesma razão, um cristal com centro de inversão não é piezoelétrico: apertar não gera tensão elétrica. O quartzo e o arseneto de gálio não têm esse centro, e geram.

## O número cinco

:::sim rotations

Tente cobrir o chão com pentágonos. Sobra uma fresta. Com triângulos, quadrados e hexágonos fecha. O motivo é uma conta curta, e ela vale para qualquer rede.

:::eq restriction

:::deep Conta: por que só 1, 2, 3, 4 e 6
Uma rotação de ângulo $\theta$ que leva a rede nela mesma leva vetores da rede a vetores da rede. Escrita na base $\mathbf{a}_1, \mathbf{a}_2$, a matriz dela só tem números inteiros, porque cada vetor girado é uma soma inteira dos dois. Logo o traço é inteiro.

Mas o traço não depende da base (você viu isso no capítulo de matrizes). Em eixos perpendiculares, a matriz de rotação tem traço $2\cos\theta$. Então $2\cos\theta$ tem que ser inteiro: $-2, -1, 0, 1$ ou $2$. Os ângulos são $180°$, $120°$, $90°$, $60°$ e $0°$. O pentágono pediria $2\cos72° = 0{,}618$, que não é inteiro.
:::

A lei parecia uma sentença final. Em abril de 1982, Dan Shechtman viu no microscópio eletrônico uma liga de alumínio e manganês com um padrão de difração nítido e simetria de ordem dez, algo que cristal nenhum poderia ter. O artigo saiu em 1984 [@shechtman1984]. A liga é ordenada, mas não se repete: é um [[quasicrystal]]. O teorema está certo, e a definição de cristal é que era estreita demais. A União Internacional de Cristalografia a mudou, e por isso o capítulo {ch:why-solids} falou em "ordenado", e não em "repetido".

:::story
Shechtman ouviu que devia reler os livros básicos e foi convidado a sair do seu grupo de pesquisa. Em 2011 recebeu sozinho o Nobel de Química [@nobel2011]. Vale guardar as duas metades da lição. Um dado limpo ganha de uma regra famosa. E ele só convenceu porque foi conferido durante dois anos antes de sair publicado.
:::

:::check
Qual a distância entre os planos $(220)$ do silício? $d = 5{,}431/\sqrt{8} = 1{,}920\ \mathrm{\AA}$. E os $(111)$? $5{,}431/\sqrt3 = 3{,}136\ \mathrm{\AA}$. Guarde estes dois números. Eles viram ângulos no capítulo de difração.
:::

## Teste o que ficou

:::quiz
? Um plano corta os eixos em x = 1, y = 1 e z = 1/2. Quais são os índices?
- (1 1 1/2) | Falta inverter, e os índices são inteiros.
+ (1 1 2) | Certo. Os inversos são 1, 1 e 2.
- (2 2 1) | Esse plano corta em 1/2, 1/2 e 1.
? Por que o silício puro não pode ter polarização elétrica espontânea?
- Porque não tem cargas | Tem núcleos e elétrons, como tudo.
+ Porque tem centro de inversão, e nenhum vetor sobrevive a ele | Sim. É o princípio de Neumann em ação.
- Porque é um semicondutor | Há semicondutores polares, como o óxido de zinco.
? O que os quasicristais mostraram?
- Que o teorema da restrição está errado | O teorema vale para redes periódicas, e continua valendo.
+ Que existe ordem de longo alcance sem repetição periódica | Exato. Foi a definição de cristal que mudou.
- Que pentágonos cobrem o plano | Pentágonos regulares iguais continuam deixando frestas.
:::
