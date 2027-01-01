---
lead: No capítulo sobre temperatura, a regra de Boltzmann foi apresentada quase como um presente. Agora vamos merecê-la. Tudo sai de uma única suposição, a de que um sistema isolado não tem preferidos, e de muita contagem.
- contar os arranjos de dois corpos em contato
- dizer o que é um ensemble e quando usar cada um
- usar a energia livre para decidir quem vence, energia ou entropia
- ler o calor específico nas flutuações de energia
---
## Uma só suposição

Descreva um pedaço de matéria por completo, com a posição e o estado de cada partícula. Isso é um [[microstate]]. De fora, você só enxerga a energia, o volume e o número de partículas: o [[macrostate]]. A cada macroestado correspondem uma infinidade de microestados.

A mecânica estatística se apoia em uma frase: **em um sistema isolado e em equilíbrio, todos os microestados possíveis são igualmente prováveis** [@tongstat]. Não há prova geral dela. Ela é aceita porque tudo o que se deduz dali concorda com a experiência.

Da frase sai o método. Para saber o que vai acontecer, conte. O macroestado com mais microestados ganha, e, com muitas partículas, ganha por uma margem tão grande que os outros não aparecem nunca.

## Dois corpos trocando energia

O exemplo mais limpo é o sólido de Einstein: um conjunto de osciladores que guardam energia em pacotes iguais, $\hbar\omega$. O número de maneiras de repartir $q$ pacotes entre $N$ osciladores é um problema de combinatória, e vale $\binom{q+N-1}{q}$.

:::steps Contar tudo em um caso pequeno
1. Dois sólidos, A e B, com 3 osciladores cada, dividem 6 pacotes. Se A fica com 3, há $\binom{5}{3} = 10$ maneiras em A e 10 em B: 100 no total.
? As escolhas em A e em B são independentes, e por isso os números se multiplicam.
2. Se A fica com 0, há 1 maneira em A e $\binom{8}{6} = 28$ em B: 28 no total.
? Toda a energia em B é possível. Só é menos comum.
3. Somando todas as partilhas, há $\binom{11}{6} = 462$ maneiras.
? É o número de repartir 6 pacotes entre 6 osciladores. Vale a pena somar as sete partilhas à mão e conferir.
4. A chance da partilha igual é $100/462 = 22\%$. A de A ficar sem nada é $28/462 = 6\%$.
? Com 3 osciladores, ver o calor "fugir" de um corpo é comum. Com $10^{22}$, a chance é tão pequena que o universo inteiro não teria tempo de vê-la.
:::

:::sim contact

Aumente os osciladores e os pacotes juntos e veja o pico se estreitar. Depois deixe A bem menor que B. O pico se move, mas os dois números da última leitura continuam iguais entre si: cada oscilador, em A ou em B, fica com a mesma energia média. Temperatura igual quer dizer isso.

:::idea A segunda lei é estatística
O calor vai do quente para o frio porque há muitíssimas mais maneiras de a energia estar repartida do que concentrada. Nenhuma força obriga. É a mesma razão pela qual um baralho embaralhado não volta à ordem de fábrica.
:::

## De onde vem a regra de Boltzmann

Deixe agora o corpo B crescer até virar um reservatório enorme, e olhe só para um estado específico de A, com energia $E$. O número de maneiras do conjunto é o número de maneiras de B com a energia que sobrou. O logaritmo desse número é uma entropia, e, como $E$ é pequeno perto do total, ela diminui em linha reta: $S_B(E_{tot} - E) \approx S_B(E_{tot}) - E/T$. Exponencie e a regra aparece: a chance é proporcional a $e^{-E/k_BT}$.

Cada situação física pede um conjunto de probabilidades, um [[ensemble]]:

| O que está fixo | Nome | Peso de cada estado |
|---|---|---|
| Energia | microcanônico | todos iguais |
| Temperatura | canônico | $e^{-E/k_BT}$ |
| Temperatura e potencial químico | grande canônico | $e^{-(E-\mu N)/k_BT}$ |

Para sistemas grandes, com interações de curto alcance e longe de uma transição de primeira ordem, os três dão as mesmas médias. Escolhe-se o que deixa a conta mais fácil. O último é o preferido para elétrons.

Para probabilidades quaisquer, iguais ou não, a [[entropy]] se escreve assim [@sethna]:

:::eq gibbs-entropy

:::deep A entropia como falta de informação
Em 1957, E. T. Jaynes propôs ler a mecânica estatística ao contrário [@jaynes1957]. Suponha que você só conhece a energia média. A distribuição mais honesta é a que supõe o mínimo além disso, ou seja, a de maior entropia. Fazendo a conta, com um multiplicador de Lagrange para a energia, o resultado é a regra de Boltzmann. A mesma fórmula da entropia, com outra constante na frente, mede informação em um computador. Essa ligação volta no capítulo sobre {ch:nonequilibrium}.
:::

## Energia contra entropia

A temperatura fixa, o sistema não busca a menor energia nem a maior entropia. Ele procura o mínimo da [[free-energy]]:

:::eq free-energy

:::steps Quem vence, e quando
1. Uma molécula pode estar enrolada de 1 maneira ou esticada de 1000 maneiras. Esticar custa $0{,}20\ \mathrm{eV}$.
? O caso real mais conhecido é o de uma proteína. Os números aqui são inventados para a conta.
2. A energia livre de esticar é $\Delta F = 0{,}20\ \mathrm{eV} - k_BT\ln 1000$, com $\ln 1000 = 6{,}908$.
? A entropia ganha é $k_B$ vezes o logaritmo da razão entre os números de maneiras.
3. Ela se anula em $T = 0{,}20/(8{,}617\times10^{-5}\times6{,}908) = 336\ \mathrm{K}$.
? Abaixo disso, a energia manda e a molécula se enrola. Acima, manda a entropia.
4. A 300 K, $\Delta F = 0{,}20 - 0{,}1786 = 0{,}0214\ \mathrm{eV}$. A razão entre esticadas e enroladas é $e^{-0{,}0214/0{,}02585} = 0{,}44$.
? Repare que não há uma virada brusca. Uma molécula só muda aos poucos. Para haver uma transição de verdade, muitas partes precisam cooperar.
:::

O último passo guarda a pergunta central do módulo. Água congela a 0 °C, e não "aos poucos entre −30 e +30". O que faz $10^{23}$ moléculas mudarem juntas? A resposta começa em {ch:phase-transitions}.

## Ouvir as flutuações

Em contato com um reservatório, a energia de um sistema treme em volta da média. Esse tremor não é um defeito, é uma medida:

:::eq heat-fluct

Derive $\ln Z$ duas vezes e a igualdade aparece [@tongstat]. Leia o que ela diz. Para saber quanta energia é preciso para aquecer um corpo, basta observá-lo parado e ver o quanto a energia dele oscila. Toda simulação deste módulo mede o [[heat-capacity]] desse jeito. E, no lugar em que as flutuações crescem sem limite, o calor específico diverge.

:::care O que "equilíbrio" exige
Tudo aqui supõe que o sistema teve tempo de visitar os estados que importam. Um vidro, um diamante e uma simulação curta demais podem ficar presos por muito mais tempo do que você espera. O resultado parece equilíbrio e não é. O capítulo {ch:monte-carlo} mostra como desconfiar, e o {ch:disorder} mostra materiais que vivem assim.
:::

## Teste o que ficou

:::quiz
? Por que os números de arranjos de dois corpos se multiplicam, mas as entropias se somam?
+ Porque a entropia é o logaritmo do número de arranjos | Certo. O logaritmo troca produto por soma.
- Porque a energia se conserva | Ela se conserva, mas não é esse o motivo.
- Porque os corpos têm a mesma temperatura | A regra vale mesmo antes de as temperaturas se igualarem.
? Um sistema está em contato com um banho térmico. No equilíbrio, qual grandeza é mínima?
- A energia | Só em temperatura zero.
- A entropia | Ela tende a crescer.
+ A energia livre | Isso: F = E − TS pesa as duas.
? Você simula um ímã e nota que a energia oscila muito mais em uma certa temperatura. O que há ali?
- Um erro no programa | Pode ser, mas há uma explicação física.
+ Um pico no calor específico | Sim. A variância da energia é k_BT² vezes o calor específico.
- Um mínimo da entropia | As flutuações de energia não dizem isso.
:::
