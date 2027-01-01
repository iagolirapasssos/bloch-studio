---
lead: Um sólido é feito de átomos, e quase tudo o que ele faz é decidido pelos poucos elétrons de fora de cada um. Este capítulo mostra onde esses elétrons estão, por que a tabela periódica tem a forma que tem e que peças vamos usar para montar bandas.
- usar os números quânticos para nomear um orbital e contar os seus nós
- calcular energias do hidrogênio e de íons de um elétron
- escrever a configuração eletrônica de um átomo e achar a sua valência
- montar um híbrido sp³ e dizer para onde ele aponta
---
## Um próton e um elétron

O hidrogênio é o único átomo neutro que se resolve no papel. O elétron sente a atração do núcleo, que cai com $1/r$, e a equação de Schrödinger devolve energias em degraus:

:::eq hydrogen-levels

O sinal negativo quer dizer "preso": é preciso pagar essa energia para levar o elétron até longe. Com $Z = 1$ e $n = 1$, são $13{,}6\ \mathrm{eV}$ [@zwiebachh]. O valor medido para arrancar o elétron do hidrogênio é $13{,}5984\ \mathrm{eV}$ [@nisth].

:::steps De onde vem a diferença entre 13,6057 e 13,5984
1. A fórmula com o núcleo parado dá $13{,}6057\ \mathrm{eV}$, a energia de Rydberg.
? Ela supõe um próton infinitamente pesado. Mas o próton também se mexe um pouco, puxado pelo elétron.
2. A correção troca a massa do elétron por $m/(1 + m/m_p)$, com $m/m_p = 1/1836$.
? É a massa reduzida, a mesma ideia usada para a Terra e a Lua girando em torno do centro comum.
3. O resultado é $13{,}6057/(1 + 1/1836) = 13{,}5983\ \mathrm{eV}$, a um décimo de milésimo de eV do valor medido.
? O que sobra vem da relatividade e de efeitos mais finos. Uma teoria de uma linha acerta cinco algarismos.
:::

A escala de tamanho também sai da conta. É o [[bohr-radius]], $a_0 = 0{,}529\ \mathrm{\AA}$. A onda do estado mais baixo é

:::eq hydrogen-1s

## Três números para cada onda

Cada solução tem um nome feito de três números:

- **$n$, o número principal** ($1, 2, 3, \dots$): fixa a energia no hidrogênio e o tamanho aproximado.
- **$\ell$, o momento angular** ($0$ até $n - 1$): fixa a forma. As letras s, p, d, f querem dizer $\ell = 0, 1, 2, 3$.
- **$m$, a orientação** ($-\ell$ até $\ell$): fixa a direção. São $2\ell + 1$ opções.

Juntos, eles definem um [[orbital]]. O elétron tem ainda o [[spin]], com dois valores. Para um dado $n$ existem $n^2$ orbitais, e portanto lugar para $2n^2$ elétrons: 2, 8, 18.

:::sim orbital

Use a simulação para conferir a regra dos nós. O orbital de número $n$ e momento $\ell$ tem $n - \ell - 1$ esferas onde a onda se anula, e $\ell$ planos ou cones [@zwiebachh]. O 2s tem uma esfera, o 2p tem um plano, o 3d xz tem dois planos, e o 3d z², dois cones. O total é sempre $n - 1$, como no poço de {ch:quantum}.

Olhe também para o gráfico da direita. No 1s do hidrogênio, a distância mais provável é $53\ \mathrm{pm}$, exatamente $a_0$. Aumente a carga para $Z = 6$: o orbital encolhe seis vezes. É o que acontece com os elétrons internos de um átomo de carbono, que ficam colados ao núcleo e não participam de nada.

## Muitos elétrons: a tabela periódica

Com dois elétrons ou mais, a repulsão entre eles impede a solução exata. A imagem de orbitais sobrevive como boa aproximação, com duas novidades.

A primeira é a [[screening]]. Um elétron de fora não vê a carga inteira do núcleo, porque os de dentro a escondem em parte. Um elétron s passa mais tempo perto do núcleo que um p, vê mais carga e fica mais preso. Por isso, em um mesmo $n$, a ordem de energia é s, p, d.

A segunda é o [[pauli-principle]]: cada orbital aceita no máximo dois elétrons, com spins opostos. Sem essa regra, todos os elétrons cairiam no 1s e toda a química sumiria. Com ela, os andares vão se enchendo.

| Átomo | Configuração de fora | Elétrons de valência |
|---|---|---|
| C ($Z = 6$) | 2s² 2p² | 4 |
| Na ($Z = 11$) | 3s¹ | 1 |
| Al ($Z = 13$) | 3s² 3p¹ | 3 |
| Si ($Z = 14$) | 3s² 3p² | 4 |
| Cr ($Z = 24$) | 3d⁵ 4s¹ | 6 |
| Fe ($Z = 26$) | 3d⁶ 4s² | 8 |
| Cu ($Z = 29$) | 3d¹⁰ 4s¹ | 11, com 1 fora da camada d cheia |

As configurações vêm do banco de dados do NIST [@nistconf]. Compare carbono e silício: mesma camada de fora, mesma estrutura de cristal. A tabela periódica agrupa em colunas os átomos com a mesma [[valence]], e é por isso que os sólidos de uma coluna se parecem.

:::care Cuidado com a regra de preenchimento
A regra escolar "enche 4s antes de 3d" erra no cromo e no cobre. As energias de 3d e 4s são tão próximas que detalhes da repulsão entre elétrons decidem. Quando a configuração importar, consulte uma tabela medida em vez de confiar na regra.
:::

## Orbitais como peças de montar

Em um sólido, os elétrons internos continuam presos aos seus átomos. Só os de valência se misturam com os vizinhos. Duas coisas decidem o quanto:

- **O alcance.** Um orbital 4s se estende bem além do átomo e se sobrepõe muito com os vizinhos. Um 3d fica recolhido, se sobrepõe pouco e guarda muito do caráter de átomo. É essa diferença que faz o ferro ser um ímã.
- **A direção.** Orbitais s são redondos. Orbitais p apontam ao longo de um eixo. Isso obriga certos cristais a ter ligações em ângulos definidos.

No silício, as ligações apontam para os vértices de um tetraedro. Nenhum orbital s ou p sozinho faz isso, mas uma combinação faz. É o [[hybrid|híbrido]] sp³:

:::eq sp3

:::deep Conta: para onde aponta o híbrido
Um orbital $p_x$ vale, em cada direção, um número proporcional ao cosseno do ângulo com o eixo x. Logo a soma $p_x + p_y + p_z$ é proporcional ao cosseno do ângulo com a direção $(1, 1, 1)$: é um orbital p inclinado. Somar o s aumenta o lóbulo positivo e encolhe o negativo, e o resultado aponta para um lado só.

Os outros três híbridos trocam dois sinais: $(1, -1, -1)$, $(-1, 1, -1)$, $(-1, -1, 1)$. O ângulo entre dois deles sai do produto escalar: $\cos\theta = (1 - 1 - 1)/3 = -1/3$, ou seja, $\theta = 109{,}5°$. É o ângulo do tetraedro, e é o ângulo medido no diamante.

Confira também que eles são perpendiculares como estados: o produto do primeiro com o segundo é $\frac14(1 + 1 - 1 - 1) = 0$.
:::

:::vello Isto já é tight binding
Quando você escolher "orbitais s e p" em um projeto de tight binding, estará escolhendo estas peças. Cada átomo de silício entra com quatro orbitais, 3s, 3p$_x$, 3p$_y$ e 3p$_z$, e os elétrons internos ficam escondidos nos parâmetros. No VelloTB há um exemplo que desenha os orbitais resultantes em cada átomo de um nanotubo: abra o projeto [orbitais em um nanotubo](https://iagolirapasssos.github.io/vello-tb/#project=tube-orbitals).
:::

:::check
Qual a energia do elétron que sobra no íon $\mathrm{He}^+$? Tem $Z = 2$ e $n = 1$: $-13{,}6\times4 = -54{,}4\ \mathrm{eV}$. E no estado $n = 2$ do mesmo íon? $-54{,}4/4 = -13{,}6\ \mathrm{eV}$, igual ao fundamental do hidrogênio. Confira na simulação, com $Z = 2$ e o orbital 2s.
:::

## Teste o que ficou

:::quiz
? Quantos elétrons cabem ao todo na subcamada 3d?
- 6 | Seriam três orbitais, o caso da subcamada p.
+ 10 | Certo. Com ℓ = 2 há 2ℓ + 1 = 5 orbitais, com dois elétrons em cada um.
- 18 | Este é o total da camada n = 3 inteira.
? Por que o carbono e o silício formam cristais com a mesma estrutura?
- Porque têm o mesmo número de elétrons | O carbono tem 6 e o silício tem 14.
+ Porque têm a mesma configuração de valência, s²p² | Sim. São os elétrons de fora que fazem as ligações.
- Porque têm o mesmo tamanho | O átomo de silício é bem maior.
? Um orbital 3d se sobrepõe menos aos vizinhos que um 4s. O que isso muda no sólido?
+ O elétron 3d guarda mais do caráter de átomo | Isso. Bandas d são estreitas, e o magnetismo vem delas.
- O elétron 3d conduz melhor | Menos sobreposição torna mais difícil saltar de um átomo a outro.
- Nada, porque só importa o número de elétrons | A forma e o alcance dos orbitais decidem o acoplamento.
:::
