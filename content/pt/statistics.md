---
lead: Um grão de cobre tem 10²⁰ átomos, e ninguém vai seguir todos. Não é preciso. Quando são muitos, as médias ficam certas, e uma única regra diz como a energia se reparte. Este capítulo apresenta essa regra e as duas versões quânticas que os sólidos usam.
- usar o fator de Boltzmann para comparar populações
- calcular médias com a função de partição
- dizer o que muda para férmions e para bósons
- estimar a energia de Fermi de um metal e entender o que ela muda
---
## O que é temperatura

Encoste um corpo quente em um frio. A energia passa do quente para o frio, até parar. O que ficou igual nos dois não é a energia, é a [[temperature]]. Para dizer por quê, é preciso contar.

Um mesmo estado de fora (volume, energia total) pode ser feito por dentro de muitas maneiras diferentes. Chame de $\Omega$ o número delas. A [[entropy]] é o logaritmo desse número:

:::eq entropy

O logaritmo serve para que as entropias de duas partes se somem, já que os números de maneiras se multiplicam. A troca de energia para quando nenhuma redistribuição aumenta mais o número total de maneiras, e isso acontece quando $\partial S/\partial E$ é igual nos dois corpos. Essa derivada é, por definição, $1/T$ [@tongstat].

A constante $k_B$ só converte unidades, de kelvin para energia. O número a guardar é este: à temperatura ambiente, $k_BT \approx 0{,}026\ \mathrm{eV}$. É a régua de tudo o que é térmico neste livro. Uma energia muito menor que essa é irrelevante. Uma muito maior está congelada.

## A regra de Boltzmann

Coloque um sistema pequeno em contato com um grande reservatório a uma temperatura $T$. A chance de encontrar o sistema em um estado de energia $E$ cai exponencialmente:

:::eq boltzmann

A intuição é simples. Dar energia ao sistema é tirá-la do reservatório, e isso reduz as maneiras de o reservatório se arrumar. Quanto maior $E$, mais raro.

O denominador $Z$, a [[partition-function|função de partição]], só garante que as chances somem 1. Mas ele guarda tudo. Se você sabe $Z$, sabe a energia média, o calor específico e a entropia:

:::eq partition

:::steps Dois níveis e uma temperatura
1. Um defeito tem dois estados, com energias $0$ e $\Delta = 0{,}05\ \mathrm{eV}$. Então $Z = 1 + e^{-\Delta/k_BT}$.
? A soma corre sobre todos os estados. O de energia zero contribui com $e^0 = 1$.
2. A $300\ \mathrm{K}$, $k_BT = 0{,}02585\ \mathrm{eV}$ e $e^{-\Delta/k_BT} = e^{-1{,}934} = 0{,}1446$.
? A razão $\Delta/k_BT$ é o único número que importa. Sempre calcule essa razão primeiro.
3. A chance do estado de cima é $0{,}1446/1{,}1446 = 0{,}126$, ou 12,6%.
? Mesmo com muito tempo, ela nunca passa de 50%: subir a temperatura iguala os dois, mas não inverte.
4. A energia média é $0{,}126\times0{,}05 = 0{,}0063\ \mathrm{eV}$.
? O resultado é o mesmo da derivada de $\ln Z$. Vale a pena conferir uma vez.
5. A $30\ \mathrm{K}$, a chance cai para $4\times10^{-9}$.
? Dez vezes menos temperatura, e a exponencial despenca. É por isso que experimentos delicados são feitos a frio.
:::

## Partículas idênticas mudam a contagem

A regra acima vale para um estado do sistema inteiro. Para muitas partículas, a pergunta útil é outra: quantas estão, em média, em cada nível? E aqui a mecânica quântica entra com uma surpresa. Dois elétrons são rigorosamente idênticos, e trocar um pelo outro não produz um estado novo. Contar como se fossem bolinhas numeradas dá a resposta errada.

A natureza tem dois tipos de partícula:

- **[[fermion|Férmions]]**, como elétrons, prótons e nêutrons, obedecem ao princípio de Pauli: no máximo um por estado.
- **[[boson|Bósons]]**, como fótons e fônons, podem se juntar à vontade em um mesmo estado.

:::eq fermi-dirac

:::eq bose-einstein

As fórmulas diferem por um sinal, e esse sinal separa um metal de um raio laser. A primeira apareceu no trabalho de Enrico Fermi de 1926 [@fermi1926].

:::sim fermi

Fique com os férmions e leve a temperatura a 10 K. A curva vira um degrau: tudo cheio abaixo de $\mu$, tudo vazio acima. Suba para 3000 K e o degrau amolece em uma faixa de cerca de $4k_BT$. Os elétrons que mudam de lugar estão só nessa faixa. Agora escolha "Comparar" e olhe longe de $\mu$, do lado direito. As três curvas se encontram. Quando quase todos os estados estão vazios, ninguém disputa lugar, e a estatística clássica basta. É o caso dos elétrons de condução em um semicondutor comum.

A energia $\mu$ é o [[chemical-potential]]: quanto custa acrescentar uma partícula ao sistema. Em $T = 0$, para elétrons, ela é a energia do último nível ocupado, a [[fermi-energy]].

## Um metal é um gás gelado

Quão alto vai o último nível? Suponha os elétrons livres dentro do metal. Eles enchem os estados de menor energia, dois por estado, até acabar. A conta, feita com calma no capítulo sobre o gás de elétrons, dá:

:::eq fermi-energy

:::steps O cobre
1. Cada átomo entra com um elétron livre, o 4s. São 4 átomos em um cubo de $0{,}3615\ \mathrm{nm}$: $n = 4/(0{,}3615\times10^{-9})^3 = 8{,}47\times10^{28}\ \mathrm{m^{-3}}$.
? A aresta do cubo foi medida por raios X [@nbs539v1]. O número de elétrons livres por átomo é uma hipótese, e ela funciona bem no cobre.
2. $E_F = \frac{\hbar^2}{2m}(3\pi^2n)^{2/3} = 7{,}0\ \mathrm{eV}$.
? É muito maior que $k_BT = 0{,}026\ \mathrm{eV}$. O gás de elétrons de um metal está praticamente em zero absoluto.
3. Em temperatura, $T_F = E_F/k_B = 8{,}2\times10^4\ \mathrm{K}$.
? A superfície do Sol tem 5800 K. O cobre derrete muito antes de os seus elétrons "sentirem" calor.
4. A fração de elétrons que participa da troca de calor é da ordem de $T/T_F$. A 300 K, a contribuição deles ao calor específico é $\frac{\pi^2}{2}\frac{T}{T_F} = 1{,}8\%$ de $Nk_B$.
? A teoria clássica previa 150%. Esse erro enorme intrigou os físicos por décadas e foi resolvido pela estatística de Fermi [@tongstat].
:::

:::idea Só a beirada importa
Em um metal, os elétrons bem abaixo de $E_F$ estão presos no lugar. Não por uma força, mas porque todos os estados vizinhos já têm dono. Só os que estão perto de $E_F$ podem responder a um campo elétrico, a um ímã ou ao calor. Por isso quem estuda metais fala tanto do que acontece "no nível de Fermi" e quase nunca do resto.
:::

## Para onde vamos

Estas ideias aparecem em quase todos os capítulos seguintes. O número de vacâncias em um cristal é um fator de Boltzmann. O calor que ele guarda é uma soma de bósons. A corrente em um transistor é a cauda de uma curva de Fermi. E, quando as partículas passam a interagir umas com as outras, surge algo novo, as transições de fase, com uma parte inteira do livro dedicada a elas: ela começa em {ch:probability}.

## Teste o que ficou

:::quiz
? Dois estados estão separados por 0,026 eV, e a temperatura é ambiente. Qual a razão entre a população de cima e a de baixo?
- 0,5 | Só seria metade se a separação valesse 0,69 k_BT.
+ Cerca de 0,37 | Certo. A separação vale k_BT, e e⁻¹ = 0,37.
- Quase zero | Isso exigiria uma separação muitas vezes maior que k_BT.
? Na curva de Fermi-Dirac, qual a ocupação de um estado com energia exatamente igual a μ?
- 1 | Um é o valor bem abaixo de μ.
+ 1/2 | Sim, em qualquer temperatura acima de zero: 1/(e⁰ + 1) = 1/2.
- Depende da temperatura | Esse é o único ponto da curva que não depende.
? Por que os elétrons de um metal quase não contribuem para o calor específico à temperatura ambiente?
- Porque são leves | A massa entra em T_F, mas o motivo é outro.
+ Porque só os que estão a cerca de k_BT do nível de Fermi têm estados vazios para onde ir | Isso. Os demais estão cercados de estados cheios.
- Porque não trocam energia com a rede | Eles trocam, e é assim que o metal esquenta com a corrente.
:::
