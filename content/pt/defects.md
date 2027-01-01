---
lead: Um cristal perfeito não existe, e seria pouco útil. O aço é forte, o silício vira chip e o rubi é vermelho por causa do que está fora do lugar. Este capítulo conta quantos defeitos um cristal tem, por que a natureza os exige e o que cada tipo faz.
- explicar por que todo cristal quente tem vacâncias
- calcular quantas são, com energias medidas
- dizer o que é uma discordância e por que ela decide a resistência de um metal
- estimar o efeito de uma impureza na condução do silício
---
## A desordem obrigatória

Tirar um átomo do lugar custa energia. Então, por que o cristal não fica sem nenhuma [[vacancy|vacância]]? Porque a natureza não minimiza só a energia. Ela minimiza a energia *livre*, que desconta a entropia. Em um cristal com $N$ lugares, há $N$ maneiras de ter uma vacância e só uma de não ter nenhuma. As primeiras vacâncias rendem tanta entropia que compensam o custo.

O equilíbrio entre as duas coisas dá um fator de Boltzmann:

:::eq vacancies

:::deep Conta: minimizar a energia livre
Com $n$ vacâncias em $N$ lugares, há $\Omega = N!/[n!(N-n)!]$ arranjos. A energia livre muda de $F = nE_v - nTS_v - k_BT\ln\Omega$, em que $S_v$ é a entropia de vibração criada em volta de cada buraco.

Para números grandes, $\ln n! \approx n\ln n - n$ (Stirling), e a derivada de $\ln\Omega$ em relação a $n$ é $\ln[(N-n)/n] \approx \ln(N/n)$.

Igualando $dF/dn$ a zero: $E_v - TS_v = k_BT\ln(N/n)$, ou $n/N = e^{S_v/k_B}e^{-E_v/k_BT}$.
:::

Como se mede uma coisa dessas? A ideia é limpa, e Ralph Simmons e Robert Balluffi a levaram à precisão nos anos 1960. Aqueceram um metal e mediram duas dilatações ao mesmo tempo: a do comprimento da barra e a da célula, por raios X. Se todos os lugares continuassem ocupados, as duas seriam iguais. A barra cresceu um pouco mais que a célula. A diferença são lugares novos, vazios.

:::sim vacancy

| Metal | $E_v$ (eV) | Fração vazia perto da fusão |
|---|---|---|
| Alumínio | 0,76 | $9{,}4\times10^{-4}$ |
| Ouro | 0,94 | $7{,}2\times10^{-4}$ |
| Cobre | 1,17 | $1{,}9\times10^{-4}$ (a 1075 °C) |

Os valores são medidos: alumínio [@simmons1960], ouro [@simmons1962] e cobre [@simmons1963]. Repare no resultado comum. No ponto de fusão, faltam alguns átomos em cada dez mil, a mesma ordem de grandeza para metais muito diferentes.

:::steps Esfriar um grão de cobre
1. A 1075 °C, $n/N = e^{1{,}5}\,e^{-1{,}17/(k_B\cdot1348)} = 1{,}9\times10^{-4}$. Em $1\ \mathrm{mm^3}$, com $8{,}5\times10^{19}$ átomos, são $1{,}6\times10^{16}$ vacâncias.
? O fator $e^{1{,}5} = 4{,}5$ é a entropia medida. Esquecê-lo erra a conta por quase cinco vezes.
2. A 300 K, a mesma fórmula dá $10^{-19}$. Em $1\ \mathrm{mm^3}$, umas oito vacâncias.
? A energia de 1,17 eV vale 45 vezes $k_BT$ à temperatura ambiente.
3. Um grão real a 300 K tem muito mais que oito.
? Para sumir, uma vacância precisa andar até a superfície, e no frio ela quase não anda. O cristal guarda a memória do calor. O equilíbrio diz para onde o sistema iria, e não onde ele está.
:::

## Um átomo diferente

O segundo defeito é o hóspede. Uma [[impurity|impureza]] pode ocupar o lugar de um átomo (substitucional) ou se espremer entre eles (intersticial, como o carbono no aço).

Em um semicondutor, o efeito é dramático. Um fósforo tem cinco elétrons de valência. No silício, quatro fazem ligações, e o quinto sobra, quase solto. Basta a agitação térmica para ele sair andando. Essa é a [[doping|dopagem]], e os números impressionam:

| Fósforo por cm³ | Um fósforo para cada | Resistividade (Ω·cm) |
|---|---|---|
| $3{,}3\times10^{14}$ | 150 milhões de Si | 13,5 |
| $4{,}8\times10^{15}$ | 10 milhões de Si | 1,02 |
| $1{,}3\times10^{19}$ | 3800 Si | 0,0048 |

São medidas do antigo escritório de padrões americano, a base da norma usada até hoje pela indústria [@thurber1981; @thurber]. O silício tem $5{,}0\times10^{22}$ átomos por cm³. Trocar um átomo em dez milhões já decide a condução. Agora você sabe por que a faixa do silício era tão larga no gráfico do capítulo {ch:why-solids}.

## Uma linha fora do lugar

Pegue um cristal metálico e tente deslizar um plano inteiro sobre o outro. Todas as ligações do plano teriam que quebrar juntas. Yakov Frenkel estimou em 1926 a força necessária e achou algo da ordem de um décimo da rigidez do material [@foll]. Metais puros cedem com uma força milhares de vezes menor. Algo no argumento estava errado.

A resposta veio em 1934, de três pessoas ao mesmo tempo: Egon Orowan, Michael Polanyi e Geoffrey Taylor [@foll]. O plano não desliza de uma vez. Existe no cristal uma linha onde um meio plano extra termina, a [[dislocation|discordância]]. Ela avança de um passo por vez, quebrando uma fileira de ligações e refazendo a anterior. É como mover um tapete pesado empurrando uma dobra. No fim, o tapete inteiro andou, sem que ninguém o tenha arrastado.

O tamanho e a direção do passo são o [[burgers-vector]], proposto por Jan Burgers em 1939. Para vê-lo, dê a volta na linha contando passos iguais em cada sentido. Em um cristal perfeito você volta ao ponto de partida. Em volta da discordância, falta um passo.

A ideia ficou vinte anos sem ser vista. Em 1956, Peter Hirsch e seus colegas mostraram discordâncias no microscópio eletrônico [@foll].

:::idea Como deixar um metal mais forte
Se o metal cede porque discordâncias andam, então basta atrapalhá-las. Átomos estranhos, grãos pequenos, partículas de outra fase, ou outras discordâncias em quantidade: tudo isso é obstáculo. Martelar o cobre cria discordâncias que se enroscam, e ele endurece. Quase toda a metalurgia cabe nesta frase.
:::

## Superfícies de dentro

A maior parte dos sólidos do dia a dia é feita de muitos cristais pequenos colados, os [[grain|grãos]]. Entre eles há [[grain-boundary|contornos de grão]], onde a ordem se quebra. Eles espalham elétrons, freiam discordâncias e são o caminho preferido da corrosão. Uma lâmina de silício para chips é o extremo oposto: um único cristal, praticamente sem discordâncias.

## Defeitos em uma folha

:::sim sheet

Em um material de uma só camada, cada defeito está à vista. No grafeno, girar uma única ligação de 90° transforma quatro hexágonos em dois pentágonos e dois heptágonos. É o defeito de Stone-Wales, que custa cerca de 5 eV e não remove átomo nenhum. Uma vacância custa cerca de 7,5 eV. O valor alto quer dizer que, em equilíbrio, quase não haveria nenhuma, e as que existem vieram do crescimento ou de irradiação [@tian2017].

:::vello Defeitos em um cálculo
Um defeito quebra a repetição, e o teorema de Bloch exige repetição. A saída é a [[supercell|supercélula]]: repetir várias vezes a célula, estragar um átomo só, e deixar que tudo se repita. É preciso testar tamanhos crescentes, porque os defeitos das cópias vizinhas se enxergam. No VelloTB, comece por uma folha pequena de grafeno, tire um átomo e procure o estado que aparece perto da energia zero. O capítulo {ch:vellotb-first} faz isso passo a passo.
:::

:::check
Uma energia de vacância de 7,5 eV no grafeno, a 1000 K: $e^{-7{,}5/0{,}0862} = e^{-87} \approx 10^{-38}$. Em uma folha de $1\ \mathrm{cm^2}$, com $3{,}8\times10^{15}$ átomos, o número esperado é zero. Se o seu microscópio mostra vacâncias, elas não são de equilíbrio.
:::

## Teste o que ficou

:::quiz
? Por que um cristal em equilíbrio, a uma temperatura acima de zero, sempre tem vacâncias?
- Porque foi mal fabricado | Mesmo o cristal ideal teria vacâncias em equilíbrio.
+ Porque a entropia das primeiras vacâncias compensa a energia que elas custam | Certo. É a energia livre que fica mínima.
- Porque os átomos evaporam | A evaporação existe, mas não é o motivo.
? Um metal puro cede com uma força muito menor que a prevista para planos perfeitos. Por quê?
+ Porque discordâncias deixam o plano deslizar uma fileira por vez | Isso. É a dobra do tapete.
- Porque tem muitas vacâncias | Vacâncias são pontos, e não ajudam um plano a deslizar.
- Porque a ligação metálica é fraca | O cobre tem 3,5 eV por átomo. A ligação não é o problema.
? Por que se usa uma supercélula para calcular um defeito?
- Porque os defeitos reais são periódicos | Eles não são. A repetição é um artifício.
+ Porque o método exige periodicidade, e a célula grande mantém as cópias afastadas | Sim. E por isso se testa a convergência com o tamanho.
- Porque o cálculo fica mais rápido | Ele fica bem mais lento.
:::
