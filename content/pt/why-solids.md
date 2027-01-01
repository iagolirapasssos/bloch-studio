---
lead: Um fio de cobre e um pedaço de vidro de quartzo são feitos do mesmo tipo de coisa: núcleos e elétrons. Um deles conduz eletricidade dezenas de septilhões de vezes melhor que o outro. Explicar por quê é o assunto deste livro.
- explicar o que é um sólido cristalino e o que a física do estado sólido pergunta
- usar ordens de grandeza para comparar materiais
- estimar quantos átomos há em um grão e quantos deles estão na superfície
- estudar este livro do jeito que mais ensina, e não só ler
---
## Uma pergunta que cabe em uma tomada

Desencape um fio. Dentro há cobre, e em volta há plástico. O cobre leva a corrente, e o plástico protege a sua mão. Ninguém precisou colocar "peças que conduzem" no cobre: ele é feito de átomos neutros, cada um com um núcleo e 29 elétrons. O plástico também é feito de átomos neutros.

O que mede essa diferença é a [[resistivity]]. A da prata, a menor entre os metais comuns, é $1{,}59\times10^{-8}\ \Omega\,\mathrm{m}$. A do quartzo fundido chega a $7{,}5\times10^{17}\ \Omega\,\mathrm{m}$ [@hyperres]. A razão entre as duas é perto de $5\times10^{25}$. Poucas grandezas da natureza variam tanto de um objeto da sua cozinha para outro.

:::sim resist

Olhe o silício no gráfico. Ele não é um ponto, é uma faixa: a resistividade dele depende de quantos átomos estranhos existem no meio. O gráfico mostra só uma parte dela: bem puro, o silício passa de 3000 Ω·m. Um material em que se pode escolher a condução é um [[semiconductor]], e foi com eles que Shockley, Bardeen e Brattain descobriram o efeito transistor, premiado com o Nobel de 1956 [@nobel1956].

## O que é um sólido, afinal

Em um gás, cada átomo anda sozinho. Em um sólido, cada átomo tem vizinhos fixos e apenas vibra em torno do seu lugar. Quando esses lugares se repetem de forma ordenada por distâncias enormes, o sólido é um [[crystal]]. Sal, açúcar, neve, ferro e silício são cristais. O vidro é a exceção famosa: os átomos estão presos, mas sem ordem de longo alcance.

A definição usada hoje pelos cristalógrafos fala exatamente disso: um sólido é um cristal quando seus átomos formam, em média, um arranjo ordenado de longo alcance [@iucrcrystal]. A palavra é "ordenado", e não "repetido", por um bom motivo, que aparece no capítulo {ch:symmetry}.

:::idea Por que a ordem ajuda tanto
Um milímetro cúbico de cobre tem perto de $10^{20}$ átomos. Seguir cada um é impossível. Mas, se o arranjo se repete, basta conhecer um pedacinho e a regra de repetição. A ordem transforma um problema impossível em um problema pequeno. Quase tudo neste livro usa esse truque.
:::

## Mais é diferente

Se conhecemos as leis que regem um elétron e um núcleo, por que não calcular tudo de uma vez? Philip Anderson respondeu a isso em 1972, em um artigo de quatro páginas chamado *More is different* [@anderson1972]. Saber as leis de baixo não permite, sozinho, reconstruir o que acontece em cima. Quando há muitas partículas juntas, surgem comportamentos que nenhuma delas tem: rigidez, magnetismo, supercondutividade. Um único átomo de ferro não é um ímã de geladeira, e um único átomo de cobre não "conduz".

Esse surgimento tem nome, [[emergence]], e é o motivo de a física do estado sólido ter os seus próprios conceitos. Você vai conhecer três deles logo:

- **Bandas de energia:** as faixas de energia que um elétron pode ter dentro de um cristal. Elas decidem se o material conduz.
- **Fônons:** as vibrações coletivas dos átomos. Elas guardam quase todo o calor e, nos isolantes, também o conduzem.
- **Quebra de simetria:** quando o conjunto escolhe um estado menos simétrico que as leis que o governam. É o que acontece quando um líquido congela ou quando um ímã aponta para um lado.

:::story
A expressão "física do estado sólido" começou a se espalhar em meados dos anos 1930, e a Sociedade Americana de Física criou a sua divisão de estado sólido em 1947, o mesmo ano do transistor. Com o tempo o nome virou "matéria condensada", para incluir líquidos quânticos e cristais líquidos. É hoje o maior ramo da física nos Estados Unidos e na maior parte dos países [@cohen2006].
:::

## Quantos átomos, e quantos na superfície

Vale a pena fazer uma conta agora, porque ela explica de onde vem a palavra "nano".

:::steps Um grão de cobre de 1 mm
1. O cobre cristaliza em cubos de aresta $a = 0{,}3615\ \mathrm{nm}$, medida por raios X [@nbs539v1]. Cada cubo contém 4 átomos.
? Os 4 átomos vêm da estrutura cúbica de face centrada, contada no capítulo de redes cristalinas. Por enquanto, aceite o número.
2. O volume de um cubo é $a^3 = 0{,}3615^3 = 0{,}0472\ \mathrm{nm^3}$.
? Usamos nanômetros porque é a escala natural: os números ficam perto de 1 e os erros de conta aparecem.
3. Em $1\ \mathrm{mm^3} = 10^{18}\ \mathrm{nm^3}$ cabem $10^{18}/0{,}0472 = 2{,}12\times10^{19}$ cubos. Vezes 4, são $8{,}5\times10^{19}$ átomos.
? Um milímetro tem $10^6$ nanômetros, e o cubo disso é $10^{18}$.
4. Agora a superfície. Cada quadrado $a^2$ de uma face tem 2 átomos. As 6 faces somam $6 \times 2 \times (10^6/0{,}3615)^2 = 9{,}2\times10^{13}$ átomos.
? O número de quadradinhos em uma face é o lado do grão dividido por $a$, ao quadrado.
5. A fração na superfície é $9{,}2\times10^{13}/8{,}5\times10^{19} \approx 10^{-6}$: um átomo em um milhão.
? Por isso, em um objeto comum, a superfície quase não pesa nas propriedades do volume.
6. Refaça com um grão de $10\ \mathrm{nm}$ de lado: são $8{,}5\times10^{4}$ átomos, dos quais $9{,}2\times10^{3}$ na superfície. A fração sobe para 11%.
? O volume cai com o cubo do lado e a área com o quadrado. Ao encolher, a superfície ganha. É essa mudança que faz um material nanométrico se comportar de outro jeito.
:::

## O caminho do livro

O livro tem onze partes. Elas estão em ordem, e cada uma usa as anteriores.

1. **Ferramentas.** Ondas, matrizes, mecânica quântica e estatística, do zero.
2. **Estrutura.** Onde estão os átomos e como sabemos disso.
3. **Física estatística, vibrações e elétrons.** O que muitos corpos fazem juntos.
4. **[[tight-binding|Tight binding]] e [[dft|DFT]].** Os dois métodos com que se calculam materiais hoje.
5. **Simuladores e pesquisa.** Que programa usar, como formular uma pergunta e como publicar a resposta.

Você não precisa saber cálculo para começar. Quando uma derivada ou uma integral aparecer, o texto dirá o que ela significa. O que você precisa é de paciência com contas pequenas.

:::care Um modelo não é o material
Todo cálculo deste livro usa um [[model]]: uma versão simplificada da realidade, boa para certas perguntas e ruim para outras. Um modelo que acerta a cor de um cristal pode errar a dureza. Guarde sempre duas perguntas: o que foi deixado de fora, e com que medida o resultado foi comparado?
:::

## Como estudar com este livro

Uma análise que reuniu centenas de estudos sobre técnicas de aprendizagem encontrou duas que se destacam: testar a si mesmo e espalhar o estudo em vários dias [@donoghue2021]. Reler e sublinhar rendem bem menos. O livro foi montado em torno disso:

- **Toque nos "?".** Cada termo, fórmula e controle tem uma explicação curta com a definição, a unidade e o que muda quando o valor muda.
- **Mexa antes de ler a conclusão.** Tente prever o que a simulação vai fazer e só depois mova o controle.
- **Responda às perguntas do fim.** Errar e ler o motivo ensina mais do que acertar de primeira.
- **Volte dias depois.** O sumário mostra o que você já leu. Refaça as perguntas de um capítulo antigo antes de abrir um novo.

:::vello Uma prévia do destino
O [VelloTB](https://iagolirapasssos.github.io/vello-tb/) é uma IDE gratuita que calcula materiais no navegador. Abra o projeto [Um nanotubo a partir dos seus orbitais](https://iagolirapasssos.github.io/vello-tb/#project=tube-orbitals) e aperte Rodar. Você ainda não sabe ler o resultado, e tudo bem: ao fim da parte de tight binding, saberá refazer à mão esse tipo de conta.
:::

## Teste o que ficou

:::quiz
? Por que a ordem de um cristal torna possível calcular as suas propriedades?
- Porque os átomos ordenados não se movem | Eles vibram o tempo todo, mesmo no zero absoluto. O que ajuda é a repetição, e não a imobilidade.
+ Porque basta conhecer um pedaço que se repete e a regra de repetição | Exato. O problema de 10²⁰ átomos vira o problema de uma célula pequena.
- Porque cristais têm poucos átomos | Um grão de 1 mm tem perto de 10²⁰ átomos.
? O que a frase "mais é diferente" quer dizer?
- Que as leis da física mudam quando há muitas partículas | As leis de baixo continuam valendo. O que surge são comportamentos novos do conjunto.
- Que materiais grandes são sempre mais fortes | O artigo não trata de resistência mecânica.
+ Que o conjunto tem comportamentos que não se veem nas partes, e precisa de conceitos próprios | Certo. Rigidez, magnetismo e supercondutividade são exemplos.
? Um cubo de cobre encolhe de 100 nm para 10 nm de lado. O que acontece com a fração de átomos na superfície?
+ Fica cerca de 10 vezes maior | Sim. A fração vai com área dividida por volume, isto é, com 1 dividido pelo lado.
- Fica cerca de 100 vezes maior | A área cai 100 vezes, mas o volume cai 1000. O que importa é a razão entre os dois.
- Não muda, porque o material é o mesmo | O material é o mesmo, mas a geometria mudou.
:::
