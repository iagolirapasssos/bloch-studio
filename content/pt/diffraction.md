---
lead: Um átomo é menor que o comprimento de onda da luz, e nenhuma lente comum o mostra. Mesmo assim sabemos onde os átomos do silício estão com cinco algarismos. Este capítulo explica como, e termina com um difratograma calculado e comparado com o medido.
- deduzir e usar a lei de Bragg
- prever que picos aparecem e quais somem, com o fator de estrutura
- achar a rede e o parâmetro de rede a partir de um difratograma
- escolher entre raios X, elétrons e nêutrons
---
## A primavera de 1912

Em 1912 ninguém sabia se raios X eram ondas, nem se cristais eram feitos de átomos em fileiras. Max von Laue juntou as duas dúvidas. Se as duas ideias estivessem certas, um cristal deveria espalhar raios X em direções bem definidas, como um CD espalha a luz. Walter Friedrich e Paul Knipping fizeram a experiência em Munique, e no dia 4 de maio registraram o resultado [@schmahl2012]. Havia manchas. As duas ideias estavam certas ao mesmo tempo.

Poucos meses depois, Lawrence Bragg achou um modo mais simples de ler as manchas. Pense em planos de átomos como espelhos fracos. Cada um reflete um pouquinho. As reflexões só se somam quando a onda que desce até o próximo plano volta atrasada de um número inteiro de comprimentos de onda [@bragg1913]:

:::eq bragg

O ângulo $\theta$ é medido a partir do plano, e não da perpendicular. O detector anda $2\theta$ em relação ao feixe, e por isso os gráficos trazem $2\theta$ no eixo.

:::check
O plano $(111)$ do silício tem $d = 3{,}136\ \mathrm{\AA}$. Com o raio X mais usado em laboratório, a linha K$\alpha_1$ do cobre, $\lambda = 1{,}54059\ \mathrm{\AA}$ [@deutsch2004]: $\mathrm{sen}\,\theta = 1{,}54059/(2\times3{,}136) = 0{,}2456$, logo $2\theta = 28{,}44°$. É o primeiro pico do silício em qualquer laboratório do mundo.
:::

## A mesma lei no espaço recíproco

Uma onda entra com vetor $\mathbf{k}$ e sai com $\mathbf{k}'$, com o mesmo comprimento. Todos os átomos da rede somam em fase quando a mudança $\mathbf{k}' - \mathbf{k}$ é um vetor da rede recíproca:

:::eq laue

É a condição de Laue. Ela e a de Bragg dizem o mesmo: $\mathbf{G}$ é perpendicular aos planos, e o seu tamanho é $2\pi/d$. A forma geométrica disso é a esfera de Ewald. Desenhe uma esfera de raio $2\pi/\lambda$ que passa pela origem da rede recíproca. Só há reflexão para os pontos que a superfície toca.

:::sim laue

Com elétrons, o comprimento de onda é tão curto que a esfera é quase um plano, e muitos pontos acendem de uma vez. O padrão vira uma fotografia direta de uma fatia da rede recíproca. Gire o cristal e veja a fatia mudar.

## Por que alguns picos somem

A lei de Bragg diz *onde* pode haver picos. Quem decide se há, e com que força, são os átomos dentro da célula. Cada um espalha com a sua força $f_j$ e a sua fase, que depende da posição:

:::eq structure-factor

É o [[structure-factor]], e a intensidade é proporcional a $|F|^2$ [@delftxray]. As fases podem se cancelar exatamente. É o que se chama de [[systematic-absence]].

:::steps As regras da ccc, da cfc e do diamante
1. **ccc:** átomos em $(0,0,0)$ e $(\frac12,\frac12,\frac12)$. $F = f\left[1 + e^{i\pi(h+k+l)}\right]$: vale $2f$ se $h+k+l$ é par, e zero se é ímpar.
? O átomo do centro fica exatamente entre dois planos $(100)$. A onda dele chega em oposição e apaga o pico.
2. **cfc:** quatro átomos. $F = 4f$ se $h, k, l$ são todos pares ou todos ímpares, e zero se estão misturados.
? As duas regras estão nas tabelas internacionais como condições de reflexão [@iucrabs].
3. **Diamante:** cfc com um segundo átomo em $(\frac14,\frac14,\frac14)$. Entra mais um fator, $1 + e^{i\pi(h+k+l)/2}$, que apaga também os casos com $h + k + l = 2, 6, 10, \dots$
? Por isso o silício tem $(111)$, $(220)$, $(311)$, $(400)$, e não tem $(200)$ nem $(222)$.
:::

Um conjunto de picos é, assim, uma impressão digital. Para uma rede cúbica, $\mathrm{sen}^2\theta$ é proporcional a $h^2 + k^2 + l^2$. A cúbica de corpo centrado dá a sequência $2, 4, 6, 8, \dots$; a de face centrada, $3, 4, 8, 11, 12, \dots$; o diamante, $3, 8, 11, 16, 19, \dots$

## O difratograma de um pó

Moa o cristal. Cada grão aponta para um lado, e sempre há algum na posição certa para cada plano. Em vez de manchas, aparecem anéis, e uma varredura em $2\theta$ mostra todos os picos de uma vez. É o exame mais comum da ciência dos materiais.

:::sim powder

Três fatores se multiplicam na altura de cada pico: $|F|^2$, a [[multiplicity]] (quantos planos equivalentes existem) e um fator geométrico de Lorentz e polarização [@beaucage]. A força de espalhamento $f$ de cada átomo cai com o ângulo, porque a nuvem de elétrons não é um ponto, e os valores estão tabelados [@hadleyff].

A simulação faz essa conta átomo por átomo. Compare com as intensidades medidas pelo escritório de padrões dos Estados Unidos em 1953 [@nbs539v2]:

| Pico do silício | $2\theta$ calculado | Intensidade calculada | Intensidade medida |
|---|---|---|---|
| (111) | 28,44° | 100 | 100 |
| (220) | 47,30° | 64 | 60 |
| (311) | 56,12° | 37 | 35 |
| (400) | 69,13° | 10 | 8 |
| (331) | 76,37° | 14 | 13 |
| (422) | 88,03° | 19 | 17 |
| (511) | 94,95° | 11 | 9 |

O acordo é bom, com um padrão: o cálculo fica um pouco acima em ângulos grandes. Os átomos vibram, a posição média fica borrada, e isso enfraquece mais os picos distantes. É o fator de Debye-Waller, que vai aparecer na parte sobre vibrações. A conta já o inclui, com um valor médio; sem ele, o $(511)$ subiria de 11 para 14. A pequena sobra pode vir desse valor médio ou da própria medida, de 1953.

## Fazer o caminho inverso

Na prática o problema chega ao contrário: você tem os picos e quer a rede.

:::steps Identificar um metal
1. Um pó cúbico dá picos em $2\theta = 38{,}47°$, $44{,}72°$, $65{,}10°$ e $78{,}23°$, com raios X de cobre. Calcule $\mathrm{sen}^2\theta$: $0{,}1085$, $0{,}1447$, $0{,}2895$, $0{,}3980$.
? Use $\theta$, que é a metade do ângulo do gráfico. Esquecer a metade é o erro mais frequente.
2. Divida todos pelo primeiro: $1$, $1{,}334$, $2{,}67$, $3{,}67$. Multiplique por 3: $3$, $4$, $8$, $11$.
? São as razões entre valores de $h^2+k^2+l^2$. Procure o multiplicador que deixa todos inteiros.
3. A sequência $3, 4, 8, 11$ é a da cfc: $(111)$, $(200)$, $(220)$, $(311)$.
? A ccc daria $1 : 2 : 3 : 4$, isto é, $2, 4, 6, 8$.
4. O parâmetro de rede sai de qualquer pico: $a = \frac{\lambda\sqrt{3}}{2\,\mathrm{sen}\,19{,}235°} = 4{,}050\ \mathrm{\AA}$.
? O valor tabelado do alumínio é $4{,}0494\ \mathrm{\AA}$ [@nbs539v1]. O cobre teria $3{,}615$, a prata $4{,}086$. A prata está perto, e só um dado cuidadoso separa as duas.
:::

:::care O que a difração não vê sozinha
O detector registra $|F|^2$, e não $F$. A fase se perde. Não dá, portanto, para inverter a transformada de Fourier e ler as posições diretamente. É o famoso problema das fases. Na prática, propõe-se uma estrutura, calcula-se o padrão e ajusta-se até bater, o que funciona muito bem, mas exige um bom ponto de partida.
:::

## Três sondas

- **Raios X** enxergam elétrons. São baratos e precisos, mas um hidrogênio, com um elétron, quase some ao lado de um ouro.
- **Nêutrons** enxergam núcleos. A força não cresce com o número atômico, e o hidrogênio aparece bem. Como o nêutron é um pequeno ímã, ele também mostra a ordem magnética. Um nêutron de 25 meV tem $\lambda = 1{,}81\ \mathrm{\AA}$. Clifford Shull e Bertram Brockhouse dividiram o Nobel de 1994 por essas técnicas [@nobel1994].
- **Elétrons** interagem com força. Bastam camadas finas e feixes minúsculos, e por isso servem para um grão ou uma superfície. A 200 kV, $\lambda = 0{,}025\ \mathrm{\AA}$.

## Teste o que ficou

:::quiz
? Por que não aparece o pico (100) no difratograma do ferro, que é ccc?
- Porque o ângulo é grande demais | O ângulo é pequeno e estaria no gráfico.
+ Porque o átomo do centro da célula espalha em oposição aos dos cantos | Certo. Com h + k + l ímpar, o fator de estrutura é zero.
- Porque o ferro é magnético | O magnetismo quase não afeta os raios X.
? Uma amostra é aquecida e todos os picos se movem para ângulos menores. O que aconteceu?
+ A rede se dilatou | Sim. d maior pede θ menor na lei de Bragg.
- A rede encolheu | Seria o contrário.
- Os átomos vibram mais | A vibração enfraquece os picos, mas não os desloca.
? Você precisa localizar os átomos de hidrogênio em um cristal com metais pesados. Que sonda escolhe?
- Raios X | Eles veem elétrons, e o hidrogênio tem só um.
+ Nêutrons | Isso. A força do espalhamento nuclear não cresce com o número de elétrons.
- Luz visível | O comprimento de onda é milhares de vezes maior que a distância entre átomos.
:::
