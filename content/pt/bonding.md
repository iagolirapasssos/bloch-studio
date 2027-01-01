---
lead: O tungstênio só derrete a mais de 3000 graus. O neônio sólido some a 25 graus acima do zero absoluto. A força por trás dos dois é a mesma, a elétrica. Este capítulo mostra de quantas maneiras ela consegue segurar átomos juntos.
- definir energia de coesão e comparar materiais com ela
- reconhecer os cinco tipos de ligação e o que cada um faz com o sólido
- somar a energia elétrica de um cristal iônico
- explicar por que existe uma distância de equilíbrio
---
## Quanto custa desmontar um sólido

A [[cohesive-energy]] é a energia para separar um sólido em átomos neutros, parados e distantes, dividida pelo número de átomos. É a medida mais direta de "quão preso" o material está.

| Sólido | Energia por átomo (eV) | O que segura |
|---|---|---|
| Neônio | 0,020 | van der Waals |
| Argônio | 0,080 | van der Waals |
| Sódio | 1,11 | metálica |
| Alumínio | 3,39 | metálica |
| Cobre | 3,49 | metálica |
| Silício | 4,63 | covalente |
| Carbono (grafite) | 7,37 | covalente |
| Tungstênio | 8,90 | metálica, com camada d |

Os valores são medidos, extrapolados para temperatura zero [@brewer1977]. Eles vão de 0,02 a quase 9 eV, um fator de 400. Lembre-se da régua do capítulo anterior: à temperatura ambiente, $k_BT = 0{,}026\ \mathrm{eV}$. O neônio não tem a menor chance. O tungstênio nem percebe.

Um segundo dado ajuda: a [[energy-ev|energia por átomo em elétron-volts]] vezes 96,5 dá quilojoules por mol, a unidade dos químicos. O cobre tem $3{,}49\times96{,}5 = 337\ \mathrm{kJ/mol}$.

## Atração e repulsão

Todo sólido é um acordo entre duas forças. Alguma coisa atrai os átomos, e alguma coisa impede que se esmaguem. A repulsão é quase sempre a mesma: quando as nuvens de elétrons começam a se sobrepor, o [[pauli-principle]] obriga parte dos elétrons a subir de energia. Ela cresce muito depressa quando os átomos se aproximam.

O caso mais simples é o dos gases nobres. Seus átomos têm camadas cheias e não querem ligação nenhuma. Mesmo assim se atraem um pouco. As flutuações da nuvem de um átomo criam por instantes um dipolo, que induz outro no vizinho, e os dois se puxam. É a força de [[van-der-waals]], que cai com a sexta potência da distância. O modelo clássico para o par junta as duas partes:

:::eq lennard-jones

Para um cristal, some sobre todos os vizinhos. Na estrutura cúbica de face centrada, as somas valem $L_{12} = 12{,}132$ e $L_6 = 14{,}454$ [@schwerdt2020]:

:::eq lj-crystal

:::sim pair

Mude a distância e ache o fundo. Para o argônio, com os parâmetros de Bernardes [@bernardes1958], ele fica em $3{,}71\ \mathrm{\AA}$, com energia de $-89{,}5\ \mathrm{meV}$ por átomo. O valor medido para arrancar um átomo é 80 meV [@brewer1977]. O modelo erra por 12%, e sempre para o mesmo lado.

:::idea O que falta no modelo
Os átomos do cálculo estão parados no fundo do poço. Pela mecânica quântica, uma partícula presa nunca fica parada: ela tem uma energia mínima de vibração, que desconta da ligação. Para o neônio, mais leve, o desconto pesa mais em proporção: o modelo prevê 27 meV contra 20 medidos, um quarto a menos. A diferença entre modelo e medida, aqui, é a energia de ponto zero do cristal.
:::

## Iônica: dar e receber

O sódio perde um elétron com facilidade. O cloro o recebe de bom grado. O resultado são duas cargas opostas, $\mathrm{Na}^+$ e $\mathrm{Cl}^-$, que se arrumam de forma que cada uma fique cercada pelas do outro sinal. A energia elétrica de um par é a de duas cargas a uma distância $R$, multiplicada por um número que resume todo o resto do cristal:

:::eq madelung

Esse número é a [[madelung-constant]]. Para o sal de cozinha vale $1{,}7476$ [@galbally2021]. Achá-lo não é trivial, porque a soma tem termos positivos e negativos que quase se cancelam.

:::sim madelung

Some por esferas cada vez maiores, e o resultado não para de pular. Some por cubos com as bordas contadas em fração, e ele se acalma em poucos passos. As duas somas têm os mesmos termos. O que muda é a ordem, e uma soma desse tipo depende da ordem. É um aviso útil para a vida: em simulações com cargas, a forma de somar é parte da física.

:::steps O sal de cozinha
1. A célula do sal tem aresta $5{,}640\ \mathrm{\AA}$ [@halite], e o sódio e o cloro vizinhos estão a metade disso: $R = 2{,}820\ \mathrm{\AA}$.
? Na estrutura do NaCl, os dois tipos de íon se alternam ao longo da aresta.
2. O número útil é $e^2/4\pi\varepsilon_0 = 14{,}40\ \mathrm{eV\,\AA}$. A energia elétrica é $1{,}7476\times14{,}40/2{,}820 = 8{,}92\ \mathrm{eV}$ por par.
? Com ele, energias elétricas entre íons saem direto em elétron-volts, com distâncias em angstroms.
3. A repulsão desconta uma fração $1/n$, com $n \approx 8$: sobram $8{,}92\times\frac78 = 7{,}81\ \mathrm{eV}$.
? É a fórmula de Born e Landé. O expoente $n$ mede quão abrupta é a repulsão. Usa-se a média de 7 (íon com a camada do neônio) e 9 (camada do argônio).
4. O valor de laboratório é $787\ \mathrm{kJ/mol} = 8{,}16\ \mathrm{eV}$ [@weuler].
? A diferença é de 4%. Um modelo de cargas pontuais e uma repulsão simples já explica quase tudo.
:::

Cristais iônicos são duros, mas quebradiços. Empurre um plano de átomos um passo para o lado e cargas iguais ficam frente a frente: o cristal se parte. Eles também são isolantes, porque cada elétron está bem preso ao seu íon.

## Covalente: dividir

Carbono e silício não têm para quem dar elétrons. Eles dividem. Dois átomos vizinhos colocam um elétron cada em um orbital comum, que tem mais densidade no meio dos dois. É o estado de baixo dos dois poços do capítulo {ch:quantum}. Cada ligação [[covalent-bond|covalente]] leva dois elétrons e aponta em uma direção.

A direção é a novidade. O carbono com quatro híbridos sp³ faz quatro ligações a 109,5°, e o cristal que resulta é o diamante: cheio de vazios, porque as ligações mandam mais que o empacotamento, e duríssimo, porque dobrar uma ligação custa caro.

Entre iônica e covalente não há fronteira, há uma escala. Linus Pauling mediu isso com a [[electronegativity]], construída a partir de energias de ligação [@pauling1932]. Quanto maior a diferença entre os dois átomos, mais o par de elétrons mora de um lado só. O silício é covalente puro. O arseneto de gálio é um pouco iônico. O sal é quase todo iônico.

## Metálica: soltar

Em um metal, os elétrons de valência não pertencem a ninguém. Eles se espalham pelo cristal inteiro, e espalhar uma onda diminui a sua curvatura e a sua energia cinética. É a lição do poço largo. Os íons positivos ficam mergulhados em uma nuvem que os cola.

Como a cola não tem direção, os átomos podem se empacotar como laranjas em uma banca, e os planos podem escorregar sem que nada se rompa. Por isso metais entortam em vez de quebrar. Nos metais do meio da tabela, como o tungstênio, os elétrons d somam um caráter covalente, e a coesão dispara.

## Hidrogênio, e tudo misturado

Quando um hidrogênio está ligado a um átomo muito eletronegativo, como o oxigênio, ele fica quase descoberto, com carga positiva, e atrai o oxigênio da molécula ao lado. É a [[hydrogen-bond]], definida hoje pela IUPAC como uma interação atrativa com evidência de formação de ligação [@iupachb]. Na água líquida ela custa cerca de $23\ \mathrm{kJ/mol}$ ($0{,}24\ \mathrm{eV}$), um vigésimo da ligação O–H dentro da molécula [@lsbu]. É pouco, mas suficiente para o gelo ter seus hexágonos e para as fitas do DNA ficarem juntas.

A maioria dos materiais mistura tipos. O grafite é o melhor exemplo. Dentro de cada folha, as ligações são covalentes, com vários elétron-volts por átomo. Entre uma folha e outra há só van der Waals: a energia medida para separá-las é de $0{,}19\ \mathrm{J/m^2}$, cerca de 31 meV por átomo [@liu2012]. É por essa diferença que um lápis escreve, e foi por ela que se conseguiu isolar uma única folha, o grafeno.

:::vello Que ligação o modelo enxerga
Tight binding descreve bem as ligações em que elétrons são divididos: covalentes e metálicas. Ele não sabe nada, sozinho, sobre van der Waals. Se você montar duas folhas de grafeno no VelloTB, o programa calcula as bandas da distância que você der, mas não escolhe essa distância. Ela tem que vir da medida ou de um DFT com correção de dispersão, assunto do capítulo de funcionais.
:::

:::check
Uma fila infinita de cargas alternadas, $+-+-$, tem constante de Madelung $2\left(1 - \frac12 + \frac13 - \frac14 + \dots\right) = 2\ln2 = 1{,}386$. Compare com $1{,}748$ do sal em três dimensões: mais vizinhos do sinal certo, mais ligação.
:::

## Teste o que ficou

:::quiz
? Por que o diamante é cheio de espaços vazios, enquanto o cobre é compacto?
- Porque o átomo de carbono é pequeno | O tamanho não decide como os átomos se arrumam.
+ Porque a ligação covalente tem direção, e a metálica não | Certo. O carbono só aceita quatro vizinhos, nos vértices do tetraedro.
- Porque o cobre é mais pesado | A massa do átomo não entra na escolha da estrutura.
? No modelo de Lennard-Jones, a energia calculada para o neônio é maior que a medida. Qual é o principal motivo?
- Os parâmetros foram medidos com erro grande | O erro dos parâmetros não explica um desvio sempre para o mesmo lado.
+ O cálculo ignora a vibração quântica dos átomos | Isso. O átomo leve vibra muito, mesmo em zero absoluto.
- O neônio forma ligações covalentes | A camada cheia impede isso.
? Somar a energia do NaCl por esferas dá um resultado que nunca se acalma. Por quê?
+ Porque cada esfera tem carga total diferente de zero, e essa carga pula de uma esfera para a próxima | Sim. Cubos com bordas fracionadas são sempre neutros.
- Porque a força elétrica é infinita | Cada termo é finito. O problema está na ordem da soma.
- Porque o cálculo do computador tem arredondamento | O arredondamento é muito menor que os saltos.
:::
