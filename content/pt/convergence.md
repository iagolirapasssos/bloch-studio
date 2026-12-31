---
lead: O computador sempre devolve um número com oito casas. Este capítulo ensina a descobrir quantas delas valem. É a diferença entre um resultado e um palpite caro.
- fazer um teste de convergência do corte e dos pontos k
- convergir a grandeza que interessa, e não só a energia
- escolher o tipo e a largura do smearing em metais
- relatar os parâmetros de modo que outro possa refazer
---
## Dois erros diferentes

Um resultado de DFT erra por dois motivos. O **erro do funcional** não some com mais computador: é do modelo. O **erro numérico** some, e a sua obrigação é torná-lo menor que as diferenças que você quer discutir. Este capítulo trata do segundo.

A receita é sempre a mesma: mude **um** parâmetro, repita o cálculo, faça o gráfico, e pare quando a grandeza deixar de mudar dentro da tolerância que você escolheu **antes**.

:::sim converge

## O corte: descendo a escada

Mais ondas planas são mais liberdade, e pelo princípio variacional a energia só pode descer. Por isso a curva do corte é sempre monótona.

:::steps A diferença converge antes do total
1. Calculamos o silício em duas redes, 10,0 e 10,4 raios de Bohr, e tiramos a diferença de energia por átomo.
? Quantum ESPRESSO, LDA, malha $6\times6\times6$.
2. Com 12, 16, 20, 30 e 40 Ry: 32,8; 11,1; 8,8; 7,1 e 6,6 meV.
? No mesmo intervalo, a energia total muda mais de 300 meV por átomo. Parte do erro é igual nas duas redes, e se cancela.
3. A pressão em 10,0 raios de Bohr: 29, 48, 59, 66 e 66 kbar.
? Ela é uma derivada, e exige mais. Com 20 Ry, a energia parece pronta e a pressão ainda erra 11%.
:::

A moral: **convirja a grandeza que você vai publicar**. Forças, tensões, constantes elásticas e frequências pedem mais que energias.

## Os pontos k: somar no lugar de integrar

A energia é uma integral sobre a zona de Brillouin. O computador a troca por uma soma em uma malha regular, a de Hendrik Monkhorst e James Pack [@monkhorstpack1976]:

:::eq bz-sum

Em um isolante, as bandas ocupadas são suaves e periódicas, e a soma converge exponencialmente. No silício, $6\times6\times6$ basta para uns 12 meV por átomo. A simetria ajuda: dos 216 pontos, só 16 são diferentes.

:::idea Densidade, e não número
O que importa é o espaçamento entre pontos no espaço recíproco. Dobre a célula em uma direção, e metade dos pontos nela dá a mesma precisão. Para uma folha, use **um** ponto na direção do vácuo. Grafeno e metais pedem malhas bem mais densas que semicondutores.
:::

## Metais: o degrau que atrapalha

Em um metal, bandas cruzam o nível de Fermi. A ocupação salta de 1 para 0 no meio da zona, e somar uma função com degrau em uma malha é ruim: conforme o ponto cai de um lado ou de outro, a energia pula. A cura é o [[smearing]]: trocar o degrau por uma rampa de largura $\sigma$.

:::sim smearing

Há um preço. A rampa aquece os elétrons, e o programa minimiza uma energia livre, $F = E - TS$, em vez de $E$. Veja os números do alumínio, com largura de 0,05 Ry:

| Função | erro final (meV) | origem |
| --- | --- | --- |
| Fermi-Dirac | $-300$ | temperatura de verdade, de 7900 K |
| gaussiana | $-46$ | uma rampa mais curta |
| Methfessel-Paxton | $-0{,}1$ | cancela o termo em $\sigma^2$ |
| fria | $-1{,}1$ | idem, sem ocupações negativas |

Michael Methfessel e Anthony Paxton construíram em 1989 rampas que erram muito menos [@methfessel1989]. As ocupações delas podem ficar negativas, um incômodo que Nicola Marzari e David Vanderbilt resolveram dez anos depois com o smearing frio [@marzari1999]. Para as outras duas, dá para corrigir: a média entre $E$ e $F$ quase não depende da largura.

:::eq smear-corr

**Largura e malha se testam juntas.** Largura grande converge com poucos pontos, para o lugar errado. Pequena, exige muitos. Nas rampas que não descem sempre, o nível de Fermi pode nem ser único: Flaviano dos Santos e Nicola Marzari propuseram como achar o certo, com teste em cerca de 20 mil materiais [@dossantos2023]. Em isolantes, use ocupações fixas, sem smearing.

## O ciclo também precisa convergir

Há um terceiro botão: quando parar o ciclo autoconsistente. A energia tem erro quadrático na densidade, e por isso chega cedo. Forças têm erro linear, e pedem um critério mais apertado, como $10^{-9}$ Ry. Metais com células longas sofrem de "chacoalho de carga": um pequeno excesso de um lado cria um potencial enorme. A mistura de Kerker amortece justamente as ondas longas [@kerker1981].

:::try O que escrever no artigo
Programa e versão; funcional; pseudopotenciais, com nome e origem; cortes da onda e da densidade; malha k; tipo e largura do smearing; critérios de parada do ciclo e das forças; e **a frase que quase ninguém escreve**: "com estes parâmetros, a grandeza X muda menos que Y ao aumentar cada um deles". O guia de Mattsson e colegas insiste nisso desde 2005 [@mattsson2005].
:::

## Exercícios

1. Uma célula de silício de 2 átomos converge com $8\times8\times8$. Que malha usar em uma supercélula $2\times2\times2$ dela?
2. Duas estruturas diferem por 3 meV por átomo. Que tolerância você pede?
3. A que temperatura corresponde um smearing de Fermi-Dirac de 0,01 Ry?

:::deep Respostas
1. $4\times4\times4$: a zona encolheu à metade em cada direção.
2. Bem menor que 3: por volta de 0,5 meV por átomo na **diferença**.
3. $0{,}136\ \mathrm{eV}/k_B = 1580\ \mathrm{K}$.
:::

## Teste o que ficou

:::quiz
? A energia total mudou 5 meV por átomo ao subir o corte, e a diferença entre duas fases mudou 0,1 meV. Está convergido?
+ Para comparar as fases, sim | Certo. É a diferença que você vai usar.
- Não, a total tem que parar | A total não tem significado sozinha.
- Sim, para qualquer grandeza | Pressões e frequências podem estar longe.
? Você aumentou o smearing e a energia passou a convergir com poucos pontos k. Ótimo?
- Sim, economizou tempo | Pode ter convergido para outro valor.
+ Só se o valor não mudou em relação a larguras menores | Isso. Largura e malha se testam juntas.
- Não, smearing nunca se usa | Em metais ele é necessário.
? Mais pontos k corrigem o gap subestimado da LDA?
- Sim, com paciência | O erro é do funcional.
- Só com corte maior também | Nenhum parâmetro numérico corrige o modelo.
+ Não: esse erro é do modelo, e não da conta | Sim. Convergir é chegar à resposta do funcional, certa ou errada.
:::
