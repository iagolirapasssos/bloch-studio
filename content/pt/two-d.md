---
lead: Arranque uma folha de um átomo de espessura, empilhe sobre outra, gire um grau. Cada um desses gestos cria um material que não existia. Nunca foi tão simples desenhar um sólido.
- explicar o que muda quando um cristal tem uma camada só
- calcular o período de um moiré
- explicar por que o ângulo mágico achata as bandas
- usar bancos de dados de materiais 2D com senso crítico
---
## Uma camada não é um cristal fino

O grafeno, do capítulo {ch:graphene}, saiu do grafite com fita adesiva [@novoselov2004]. Funciona porque dentro da folha as ligações são covalentes, e entre elas há só a atração fraca de Van der Waals. Há muitos cristais assim. Ao chegar a uma camada, três coisas mudam de uma vez:

- **As bandas.** No MoS₂ grosso o gap é indireto. Em uma camada ele vira direto, e a folha emite luz mil vezes melhor [@mak2010; @splendiani2010].
- **A blindagem.** As linhas de campo saem para o vácuo, e as cargas se sentem mais. Daí os éxcitons fortes do capítulo {ch:optics}.
- **O controle.** Uma tensão de porta atravessa a folha inteira e muda o número de elétrons à vontade. Um transistor de uma camada de MoS₂ foi feito em 2011 [@radisavljevic2011].

E são resistentes: o grafeno foi o material mais forte já medido quando Changgu Lee e colegas furaram membranas dele com a ponta de um microscópio, em 2008 [@lee2008].

## Empilhar

Como não há ligações entre as folhas, elas não precisam combinar. Você pode pôr um metal sobre um isolante sobre um semicondutor, camada por camada, como peças de montar [@geim2013]. O passo que fez a área decolar foi discreto: trocar o apoio de óxido de silício, áspero e cheio de cargas, por nitreto de boro hexagonal, liso. A mobilidade do grafeno subiu bastante [@dean2010].

:::story Como se faz
Gruda-se o cristal em uma fita, dobra-se e desdobra-se várias vezes, e aperta-se em um polímero transparente. No microscópio óptico procuram-se as manchas mais pálidas, que são as mais finas. Depois o polímero vira um carimbo: alinha-se sobre o alvo com micrômetros, encosta-se e descola-se bem devagar, e a folha fica. O método a seco foi descrito em detalhe por Andres Castellanos-Gomez e colegas em 2014 [@castellanos2014]. Ele cabe em um laboratório de ensino.
:::

## Girar

Duas redes quase iguais, sobrepostas, desenham uma terceira, muito maior: o [[moire|moiré]].

:::eq moire-eq

:::sim moirelat

A 1,1° o período é de 13 nm, com mais de dez mil átomos por célula. Para os elétrons, é um cristal novo, com uma zona de Brillouin minúscula. E uma célula grande precisa de poucos elétrons para encher uma banda.

## O ângulo mágico

:::steps Como achatar um cone
1. Girar por $\theta$ separa os cones de Dirac das duas folhas por $k_\theta = 2K\sin(\theta/2)$.
? Eles se cruzam a uma energia próxima de $\hbar v k_\theta/2$.
2. O salto de uma folha à outra tem força $w \approx 0{,}1$ eV, e abre gaps nos cruzamentos.
? É o cruzamento evitado do capítulo {ch:perturbation}.
3. Diminua o ângulo até $w$ se comparar a $\hbar v k_\theta$. A velocidade no ponto K vai a zero.
? Rafi Bistritzer e Allan MacDonald previram isso em 2011 [@bistritzer2011]. O primeiro ângulo mágico fica perto de 1,1° [@cao2018].
:::

Refizemos essa conta para o livro, com os parâmetros de Mikito Koshino e colegas, em que o salto entre folhas é um pouco menor onde os átomos ficam um sobre o outro, porque ali elas se afastam [@koshino2018]. A largura das duas bandas do centro cai de 554 meV, a 3°, para 1,1 meV, a 1,08°.

:::sim magic

Em uma banda tão estreita os elétrons quase não têm energia cinética, e a repulsão manda. Em 2018, o grupo de Pablo Jarillo-Herrero mediu dispositivos a 1,1° e achou um isolante onde a teoria de bandas daria um metal [@cao2018b], e, ao lado, supercondutividade até 1,7 K, com apenas uns $10^{11}$ portadores por cm², contados a partir do isolante [@cao2018].

:::care O que esta conta não tem
O modelo contínuo ignora a repulsão, que no ângulo mágico é maior que a largura da banda. Ignora também que as folhas se deformam e que o ângulo varia dentro da mesma amostra. Ele diz **onde** procurar. O que se encontra lá pede outra teoria.
:::

Em folhas de WSe₂ sobre WS₂, o moiré existe até sem giro, porque as redes têm tamanhos diferentes. Ali, em 2020, mediu-se um isolante de Mott em uma rede triangular: um simulador do modelo de Hubbard em estado sólido [@tang2020].

## Quantos existem

Em 2018, Nicolas Mounet e colegas partiram de mais de cem mil cristais conhecidos, separaram pela geometria uns 5600 feitos de camadas, passaram esses por DFT e acharam 1036 que se esfoliam com facilidade [@mounet2018]. O banco aberto C2DB traz estrutura, estabilidade, bandas e respostas de milhares de folhas, existentes ou imaginadas [@haastrup2018].

Antes de escolher um material de um banco, confira três colunas: a energia acima da fase mais estável, a ausência de fônons com frequência imaginária (capítulo {ch:phonons}) e o funcional usado para o gap (capítulo {ch:gap-problem}).

## Exercícios

1. Calcule o período do moiré do grafeno a 1,08° e a 5°.
2. Grafeno sobre nitreto de boro, sem giro, com redes que diferem em 1,8%. Qual é o período?
3. Em um cálculo de DFT de uma folha, por que se deixa vácuo na célula? E quanto?

:::deep Respostas
1. $0{,}246/(2\sin 0{,}54°) = 13{,}1$ nm e $0{,}246/(2\sin2{,}5°) = 2{,}8$ nm.
2. $a(1+\delta)/\delta = 0{,}246\times1{,}018/0{,}018 = 13{,}9$ nm.
3. O programa repete a célula em três dimensões, e as folhas não podem se sentir. Comece com 15 a 20 Å e aumente até o resultado parar de mudar, como em {ch:convergence}.
:::

## Teste o que ficou

:::quiz
? Por que se pode empilhar folhas de redes muito diferentes?
- Porque elas derretem na interface | Nada derrete.
+ Porque entre elas não há ligações químicas para encaixar | Certo.
- Porque os átomos mudam de lugar | Cada folha mantém quase a sua rede.
? Diminuir o ângulo entre duas folhas de grafeno faz o período do moiré...
+ crescer | Isso: ele vai como o inverso do ângulo.
- diminuir | É o contrário.
- ficar igual | Só se as redes já diferissem muito.
? Uma banda quase plana é interessante porque...
- os elétrons andam mais rápido | Eles quase param.
- absorve toda a luz | Não é esse o efeito.
+ a repulsão entre elétrons passa a decidir o que acontece | Sim.
:::
