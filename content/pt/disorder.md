---
lead: E se metade das ligações quisesse concordância, e a outra metade, discórdia? Não existe arranjo que agrade a todas. Dessa frustração saiu um dos problemas mais difíceis da física estatística, um prêmio Nobel em 2021 e outro em 2024, este por máquinas que aprendem.
- explicar o que é frustração com quatro spins
- dizer por que a magnetização não serve para um vidro de spin
- distinguir recozimento de resfriamento brusco
- montar uma memória associativa e estimar a sua capacidade
---
## Ninguém fica satisfeito

Algumas ligas metálicas, como ouro com um pouco de ferro, têm átomos magnéticos em lugares sorteados. A interação entre dois deles muda de sinal com a distância. O resultado é um [[ising|Ising]] com acoplamentos ao acaso, sorteados uma vez e congelados para sempre:

:::steps A menor frustração possível
1. Ponha quatro spins em um quadrado. Três ligações querem spins iguais, e uma quer opostos.
? O número de ligações "do contra" é ímpar. É isso que importa, e não onde ela está.
2. Tente satisfazer todas. Comece com o primeiro para cima e siga em volta: as três ligações positivas deixam todos para cima, e a última fica insatisfeita.
? Mude a ordem ou o ponto de partida, e sempre sobra uma.
3. A menor energia é $-2J$, e não $-4J$. Dos 16 arranjos, **oito** a atingem.
? Conte: uma ligação fica insatisfeita, qualquer das quatro, e cada caso tem a sua imagem invertida.
4. Em um quadrado sem frustração, só dois arranjos têm a menor energia.
? A [[frustration]] troca poucos estados ótimos por muitos. Em uma rede grande, o número deles cresce exponencialmente.
:::

Sam Edwards e Philip Anderson escreveram o modelo em 1975 [@edwards1975]:

:::eq edwards-anderson

## Uma ordem que não se vê

Resfrie um [[spin-glass]]. Os spins congelam: cada um para em uma direção e fica nela. Mas as direções não têm padrão, e a magnetização é zero. Como saber que algo aconteceu?

A ideia de Edwards e Anderson foi comparar o sistema com ele mesmo. Pegue duas [[replica|réplicas]], com os mesmos acoplamentos, e deixe-as evoluir separadas. A quente, elas não têm relação, e a semelhança $q_{ab}$ é zero. A frio, elas congelam em arranjos parecidos, e $q_{ab}$ não é zero.

:::sim glass

Compare 1 varredura com 10 000. O resfriamento brusco para em uma energia alta: cada spin está satisfeito com os vizinhos, mas o conjunto está longe do melhor. O lento, chamado de *recozimento*, desce mais. Em seguida, olhe a semelhança entre as duas réplicas. Elas chegam a energias quase iguais por arranjos diferentes. Deixe em 10 000 varreduras e ponha a fração de ligações opostas em zero: as duas passam a concordar. Com poucas varreduras, uma delas pode ficar presa em duas faixas.

:::care Achar o mínimo é difícil de verdade
Em duas dimensões há algoritmos rápidos para o estado de menor energia. Em três, o problema é NP-difícil: não se conhece método eficiente, e muitos problemas práticos, de rotas a horários, podem ser traduzidos nele. O recozimento dá uma resposta boa, sem garantia de ser a melhor. Quem relata "o estado fundamental" de um sistema assim precisa dizer como sabe.
:::

## O que se sabe e o que não se sabe

Em duas dimensões, com interações de curto alcance, não há fase de vidro acima de zero kelvin. Em três, há. A melhor simulação, feita com computadores construídos para isso, deu $T_c = 1{,}1019(29)\,J/k_B$ e $\nu = 2{,}56(4)$ [@janus2013]. Compare com 0,63 do Ising 3D: é outra classe de universalidade.

No outro extremo, David Sherrington e Scott Kirkpatrick propuseram em 1975 um modelo em que todos os spins interagem com todos [@sk1975]. Parecia fácil e resistiu por anos. Giorgio Parisi achou a solução em 1979 [@parisi1979]: o parâmetro de ordem não é um número, é uma **função inteira**. Há uma infinidade de estados de equilíbrio, arrumados em famílias dentro de famílias, como uma árvore genealógica. Isso valeu metade do Nobel de 2021 [@aps2021].

:::deep Uma pergunta ainda aberta
O vidro de spin real, em três dimensões, é como o modelo de Parisi, com infinitos estados, ou tem só dois, ligados por uma inversão, como propõe a teoria das gotas? Depois de mais de quarenta anos, não há consenso. Simulações maiores ajudam a passos curtos, porque o tempo para chegar ao equilíbrio cresce muito depressa com o tamanho. Ao ler um artigo sobre isso, veja primeiro de que lado o grupo está.
:::

## Uma memória feita de vales

Um vidro de spin tem muitos vales, em lugares que ninguém escolheu. E se pudéssemos escolher? Em 1982, John Hopfield fez isso [@hopfield1982]. Dado um conjunto de padrões, escolha os acoplamentos assim:

:::eq hebb

Cada padrão vira o fundo de um vale. Mostre à rede um padrão estragado e deixe a energia cair: ela rola até o fundo, e o padrão volta inteiro. É uma memória que se acessa pelo conteúdo, e não por um endereço, como quando um trecho de música traz a música toda.

:::sim memory

Estrague 20% da letra, e ela volta. Estrague 45%, e a rede cai em outro vale. Agora mantenha o estrago em 20% e acrescente desenhos ao acaso. Por um tempo, nada. De repente, a memória inteira se perde.

:::steps Quantos padrões cabem
1. Com $N$ spins e $M$ padrões ao acaso, a carga é $\alpha = M/N$.
? É o único número que importa quando $N$ é grande.
2. Os outros padrões agem como um ruído de tamanho $\sqrt\alpha$ sobre o sinal, que vale 1.
? São $M$ parcelas ao acaso de tamanho $1/\sqrt N$. Variâncias se somam, como no primeiro capítulo do módulo.
3. A teoria de vidros de spin de Amit, Gutfreund e Sompolinsky dá o limite, $\alpha_c \approx 0{,}14$ [@amit1985].
? A perda é abrupta: uma transição de primeira ordem. Em uma rede de 400 spins, o nosso código recupera 99,6% com carga 0,12 e só 66% com 0,20.
4. Para 100 spins, são cerca de 14 padrões.
? As letras se parecem entre si, e isso atrapalha mais que padrões ao acaso. O limite real aqui varia com o sorteio.
:::

## De ímãs a redes neurais

Geoffrey Hinton pôs temperatura nessa rede e unidades escondidas, e deixou que ela **aprendesse** os acoplamentos a partir de exemplos. É a máquina de Boltzmann, que leva o nome da regra do capítulo {ch:ensembles}. Hopfield e Hinton dividiram o Nobel de Física de 2024 [@nobel2024].

A ligação segue viva nos dois sentidos. Uma versão moderna da rede de Hopfield, com capacidade muito maior, tem uma regra de atualização igual ao mecanismo de atenção usado nos grandes modelos de linguagem [@ramsauer2020]. No outro sentido, redes treinadas em arranjos de spins reconhecem fases e transições sem que ninguém lhes diga qual é o parâmetro de ordem [@carrasquilla2017].

E o vidro de spin voltou à primeira página por outro caminho. Em 2025, um grupo usou processadores quânticos supercondutores para simular a dinâmica de vidros de spin e relatou que os métodos clássicos testados não alcançavam a mesma precisão em tempo razoável [@king2025]. Afirmações desse tipo costumam ser contestadas por novos algoritmos clássicos, e vale acompanhar a discussão antes de tirar uma conclusão.

## Fim do módulo

Você começou com uma moeda e chegou à fronteira. As ferramentas deste módulo voltam no resto do livro: a energia livre na estabilidade dos cristais, o Monte Carlo no {ch:magnetism}, o grupo de renormalização nos elétrons que interagem, e a pergunta "qual é o erro disso?" em tudo o que você calcular daqui em diante.

## Teste o que ficou

:::quiz
? Um quadrado de quatro spins tem duas ligações que querem opostos. Ele está frustrado?
- Sim | Conte as ligações do contra: é um número par.
+ Não | Certo. Só um número ímpar delas causa frustração.
- Depende da temperatura | A frustração está nos acoplamentos, não na temperatura.
? Por que comparar duas réplicas?
- Para ter mais estatística | Ajuda, mas não é a razão principal.
+ Porque o congelamento não tem padrão visível, e só aparece na semelhança do sistema com ele mesmo | Sim. É o parâmetro de ordem de Edwards e Anderson.
- Porque uma delas é a solução exata | Nenhuma é.
? Uma rede de Hopfield com 1000 spins guarda cerca de quantos padrões ao acaso?
- 1000 | O ruído dos outros padrões apagaria tudo muito antes.
+ 140 | Isso: a carga crítica é perto de 0,14.
- 2 elevado a 1000 | Esse é o número de arranjos, e não de memórias.
:::
