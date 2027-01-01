---
lead: Todo diagrama de bandas tem no eixo horizontal letras misteriosas, Γ, X, L, K. Elas são endereços em um mapa que não é o do espaço comum. Este capítulo constrói esse mapa e ensina a andar nele.
- construir os vetores da rede recíproca de qualquer rede
- desenhar a primeira zona de Brillouin
- ler os pontos e os caminhos de um diagrama de bandas
- contar quantos estados cabem em uma banda
---
## As ondas que combinam com a rede

No capítulo {ch:waves}, uma função que se repete a cada $a$ só aceitava ondas com $k = 2\pi n/a$. Em três dimensões a pergunta é a mesma. Que ondas planas $e^{i\mathbf{G}\cdot\mathbf{r}}$ têm o mesmo valor em todos os pontos da rede? As que obedecem a

:::eq bragg-g

Os vetores $\mathbf{G}$ que satisfazem isso formam, eles próprios, uma rede: a [[reciprocal-lattice|rede recíproca]]. Os seus vetores básicos saem de uma regra simples, "o meu produto com o meu par é $2\pi$, e com os outros é zero":

:::eq reciprocal

A primeira fórmula é a definição, e a segunda é a receita [@tongssp]. Josiah Willard Gibbs já usava essa construção em 1881, para fazer contas com vetores, e foi Paul Ewald, em 1913, quem a pôs a serviço da cristalografia [@iucrrec].

:::idea Como imaginar
No espaço real, um vetor diz *onde*. No espaço recíproco, um vetor diz *com que ritmo*. Perto da origem estão as variações lentas, de longo alcance. Longe da origem estão as rápidas, os detalhes finos. É como a partitura de uma música: outro desenho da mesma coisa, em que o que se repete no tempo vira um ponto no papel.
:::

:::sim brillouin

Aumente o comprimento $a_1$, que estica a rede inteira, e veja os dois vetores recíprocos encolherem. Mude só a razão entre os comprimentos, e só $\mathbf{b}_2$ muda de tamanho. Compare as áreas: o produto é sempre $(2\pi)^2$. Em três dimensões, o volume da zona é $(2\pi)^3$ dividido pelo volume da célula. Célula grande, zona pequena.

## Cada G é uma família de planos

O vetor $\mathbf{G} = h\mathbf{b}_1 + k\mathbf{b}_2 + l\mathbf{b}_3$ é perpendicular aos planos $(hkl)$, e o seu tamanho dá a distância entre eles:

:::eq g-spacing

Os índices de Miller, que pareciam uma receita arbitrária, são as coordenadas de um ponto na rede recíproca [@iucrrec; @authier]. Agora fica claro por que se inverte: o espaço é o dos inversos.

:::steps A recíproca da cfc é ccc
1. Os vetores primitivos da cfc são $\mathbf{a}_1 = \frac a2(0,1,1)$, $\mathbf{a}_2 = \frac a2(1,0,1)$, $\mathbf{a}_3 = \frac a2(1,1,0)$. O volume é $a^3/4$.
? São as metades das diagonais das três faces que se encontram em um canto.
2. O produto vetorial $\mathbf{a}_2\times\mathbf{a}_3$ é $\frac{a^2}{4}(-1, 1, 1)$.
? Componente a componente: $(0\cdot0 - 1\cdot1,\ 1\cdot1 - 1\cdot0,\ 1\cdot1 - 0\cdot1)$.
3. Então $\mathbf{b}_1 = 2\pi\,\frac{a^2/4}{a^3/4}(-1,1,1) = \frac{2\pi}{a}(-1,1,1)$.
? Confira: $\mathbf{b}_1\cdot\mathbf{a}_1 = \frac{2\pi}{a}\cdot\frac a2(0 + 1 + 1) = 2\pi$. E $\mathbf{b}_1\cdot\mathbf{a}_2 = \pi(-1 + 0 + 1) = 0$.
4. Os três vetores são $\frac{2\pi}{a}(-1,1,1)$ e as suas permutações: uma rede cúbica de corpo centrado, com cubo de aresta $4\pi/a$.
? Pela mesma conta ao contrário, a recíproca da ccc é cfc. Recíproca da recíproca é a rede original.
:::

## A primeira zona de Brillouin

Vimos que, em uma fila de átomos, $k$ e $k + 2\pi/a$ são a mesma coisa. Em três dimensões, $\mathbf{k}$ e $\mathbf{k} + \mathbf{G}$ são equivalentes para qualquer $\mathbf{G}$. Basta, portanto, uma célula do espaço recíproco. A escolha de todos é a de Wigner-Seitz: os pontos mais próximos da origem que de qualquer outro $\mathbf{G}$. É a [[brillouin-zone]].

As paredes da zona são os planos que cortam cada $\mathbf{G}$ ao meio, a meio caminho da origem. Uma onda que chega à parede tem uma propriedade especial: ela e a sua parceira $\mathbf{k} - \mathbf{G}$ têm o mesmo comprimento, e portanto a mesma energia, se o elétron fosse livre. Duas ondas de mesma energia, ligadas pela rede. Você já sabe o que acontece: um anticruzamento. É nas paredes da zona que nascem os [[gap|gaps]].

## Ler as letras

Alguns pontos da zona têm simetria alta, e ganharam nomes. O centro é sempre $\Gamma$.

| Rede | Ponto | Onde fica |
|---|---|---|
| cfc | X | centro da face quadrada, $\frac{2\pi}{a}(1, 0, 0)$ |
| cfc | L | centro da face hexagonal, $\frac{\pi}{a}(1, 1, 1)$ |
| cfc | W, K, U | cantos e arestas |
| ccc | H, N, P | vértice, centro da face, outro vértice |
| triangular | M | meio de um lado do hexágono |
| triangular | K | canto do hexágono |

Um [[band-diagram|diagrama de bandas]] é um passeio por esses pontos. Ele percorre linhas retas entre eles, por exemplo $\Gamma$–X–W–K–$\Gamma$–L, e desenha as energias em cada passo. Os caminhos usados hoje na maioria dos programas foram padronizados por Setyawan e Curtarolo para todas as redes [@setyawan2010].

:::care O diagrama não mostra tudo
Um passeio por linhas de alta simetria visita uma parte ínfima da zona. O gap verdadeiro pode estar fora dele. Para a maioria dos materiais comuns os extremos caem nas linhas, mas isso é um hábito da natureza, e não um teorema. Para afirmar o valor de um gap, confira também com a densidade de estados, calculada na zona inteira.
:::

:::steps Os números do grafeno
1. A rede triangular tem lado $a = 2{,}46\ \mathrm{\AA}$, que é $\sqrt3$ vezes a ligação de $1{,}42\ \mathrm{\AA}$ [@castroneto2009].
? A distância entre átomos e o parâmetro de rede são coisas diferentes. Confundi-los é um erro clássico.
2. Os vetores recíprocos medem $4\pi/(\sqrt3a) = 2{,}95\ \mathrm{\AA^{-1}}$, e a zona é um hexágono.
? O fator $2/\sqrt3$ vem do ângulo de 60° entre os vetores da rede.
3. A distância de $\Gamma$ a M é metade disso: $1{,}47\ \mathrm{\AA^{-1}}$. A de $\Gamma$ a K é $4\pi/(3a) = 1{,}70\ \mathrm{\AA^{-1}}$.
? K é o canto, mais longe do centro que o meio do lado, por um fator $2/\sqrt3$.
4. Em K, as duas bandas do grafeno se encontram.
? É ali que moram os cones de Dirac, do capítulo sobre grafeno.
:::

## Quantos estados cabem

Um cristal real é finito. Com $N$ células, as ondas precisam se encaixar no tamanho total, como no anel do capítulo {ch:eigenvalues}, e isso permite exatamente $N$ valores de $\mathbf{k}$ dentro da zona. Cada banda tem então $N$ estados, e cada estado aceita dois elétrons:

:::eq states-per-band

Esta frase decide metade deste livro. Se cada célula contribui com um número ímpar de elétrons, a última banda fica meio cheia, e o material tende a ser um metal. Com número par, há uma chance de as bandas encherem por completo e o material ser um isolante. A palavra é "tende": bandas podem se sobrepor, e a repulsão entre elétrons pode mudar tudo.

:::check
O sódio tem um elétron de valência e um átomo por célula primitiva: a sua banda fica meio cheia, e ele é metal. O silício tem $2\times4 = 8$ elétrons de valência por célula, que enchem 4 bandas: ele pode ter um gap, e tem.
:::

:::vello O caminho no VelloTB
Quando você pedir um diagrama de bandas, o programa vai perguntar o caminho e quantos pontos usar em cada trecho. O caminho deve ser o da *sua* célula. Se a célula tem o dobro do tamanho em uma direção, a zona tem a metade, e as letras mudam de lugar.
:::

## Teste o que ficou

:::quiz
? Você dobra o tamanho da célula em uma direção. O que acontece com a zona de Brillouin?
- Dobra nessa direção | O espaço recíproco funciona ao contrário.
+ Cai à metade nessa direção | Certo. E, por isso, as bandas se dobram e parecem duas vezes mais numerosas.
- Não muda | A zona depende dos vetores da célula.
? Por que os gaps aparecem nas paredes da zona de Brillouin?
+ Porque ali duas ondas de mesma energia são ligadas pela rede | Sim. É o anticruzamento de dois níveis.
- Porque as ondas não podem sair da zona | Nada as prende. Os pontos de fora são cópias dos de dentro.
- Porque ali há átomos | A zona fica no espaço recíproco, onde não há átomos.
? Uma célula tem 3 elétrons de valência. O material tende a ser o quê, na teoria de bandas?
+ Metal, porque uma banda fica meio cheia | Isso. Cada banda aceita dois elétrons por célula, e sobra um.
- Isolante, porque 3 é pouco | O que importa é se o número é par ou ímpar.
- Semicondutor | Seria preciso um número par e um gap pequeno.
:::
