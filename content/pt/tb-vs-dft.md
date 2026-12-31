---
lead: Você já sabe os dois ofícios: ajustar um modelo e resolver as equações da densidade. O pesquisador maduro não escolhe um lado. Ele pergunta qual dos dois responde à pergunta de hoje, e usa o outro para desconfiar.
- decidir entre tight binding e DFT para uma pergunta concreta
- medir o erro de um modelo, e dizer em que faixa ele vale
- reconhecer parâmetros que o ajuste não determina
- combinar os dois em um projeto de pesquisa
---
## Dois mapas do mesmo lugar

Um mapa de metrô não mostra ruas, e por isso é ótimo para pegar o metrô. O tight binding é assim: guarda os orbitais que importam e uns poucos números. A DFT é o mapa de satélite: mostra quase tudo, demora a carregar, e ainda distorce certas alturas.

| Pergunta | Tight binding | DFT |
| --- | --- | --- |
| De onde vêm os números? | de um ajuste | das leis e de um funcional |
| Tamanho da matriz por átomo | 1 a 10 | dezenas a milhares |
| Átomos em um computador comum | milhares | dezenas |
| Estrutura nova, ligações novas | arriscado | é o seu trabalho |
| Entender **por que** | direto | precisa de análise |
| Gap absoluto | o do ajuste | subestimado em LDA e GGA |

## Quanto cabe em um número

Calculamos as bandas $\pi$ do grafeno com PBE e ajustamos o modelo mais simples que existe. Tente fazer melhor à mão antes de apertar o botão.

:::sim tbdft

:::steps Lendo o ajuste como pesquisador
1. Na faixa inteira, um só salto dá $t = 2{,}57$ eV, com erro de 0,29 eV.
? Os pontos vão de $-7{,}7$ a 4,5 eV. Um número acerta tudo com erro perto de 2% dessa largura.
2. Só perto do nível de Fermi, $t = 2{,}35$, com erro de 0,11 eV.
? O valor mudou porque a pergunta mudou. Não existe "o" $t$ do grafeno: existe um $t$ para cada faixa de energia.
3. Com três saltos, na mesma faixa estreita: $t = 3{,}36$, $t_2 = 0{,}22$, $t_3 = 0{,}42$, e o erro cai a 0,024 eV.
? Quatro vezes melhor. Parece a vitória.
4. Use **esses** números na faixa inteira: o erro vai a 2,5 eV.
? Perto de K, só a combinação $t - 2t_3$ importa, e ela vale 2,52. Muitos pares $(t, t_3)$ dão o mesmo cone. O ajuste escolheu um deles sem ter como saber.
:::

Stephanie Reich e colegas fizeram isso com cuidado em 2002: com saltos e sobreposições até os terceiros vizinhos, um ajuste chega a 4 meV na faixa óptica, mas passa de 1 eV fora dela [@reich2002]. **Um parâmetro ajustado é uma propriedade do ajuste, e não do material.**

:::care Conte os parâmetros
Um ajuste bom não prova que o modelo está certo. Guarde dados que o ajuste nunca viu: outra direção, outra deformação, uma fita. Se o modelo os prevê, ele aprendeu física. Se não, aprendeu a tabela.
:::

## Da DFT ao modelo, sem ajuste

O capítulo {ch:wannier} mostrou o caminho: transformar as ondas de Bloch da DFT em funções de Wannier localizadas [@marzari1997]. Os saltos saem então de integrais, e não de um ajuste. O programa Wannier90 faz isso ligado a quase todos os códigos de DFT [@pizzi2020], e a revisão de Nicola Marzari e colegas é a porta de entrada [@marzari2012].

Um meio-termo é o DFTB: um tight binding cujas tabelas de saltos foram calculadas com DFT para cada par de elementos, com um ciclo para as cargas [@elstner1998]. Ele relaxa milhares de átomos, com a precisão que as tabelas tiverem.

## Um roteiro que funciona

:::steps Os dois, na ordem certa
1. **DFT em sistemas pequenos.** Relaxe a célula e duas ou três fitas estreitas.
? Aqui ela é insubstituível: ninguém sabe ainda as distâncias.
2. **Modelo mínimo.** Comece com um orbital e um salto. Só acrescente um termo quando souber dizer que erro ele corrige.
? É o termo que você vai explicar no artigo.
3. **Teste fora do ajuste.** Preveja com o modelo uma fita que ele não viu, e só depois rode a DFT dela.
? A ordem importa. Previsão feita depois é descrição.
4. **Vá aonde a DFT não vai.** Larguras grandes, defeitos raros, desordem, campo magnético, transporte.
? É aqui que o modelo paga o seu custo.
:::

Foi esse o caminho do estudo das estruturas de C60 aberto, no capítulo {ch:vellotb-paper}: a DFT deu a geometria e as bandas das fitas estreitas, e um tight binding de um orbital explicou por que o gap fecha ao alargar [@lira2017].

:::vello Seis experimentos de uma tarde
Em **Estudo**, escolha **Os dois, comparados** e anote o erro de cada caso: grafeno com o salto do livro; grafeno com $t$ ajustado; nitreto de boro; uma fita armchair de 7 linhas; a mesma fita com **Relaxar os átomos com o DFT antes**; e a mesma com hidrogênio nas bordas. Em qual deles o modelo falha primeiro? A resposta é um bom começo de projeto.
:::

:::care Concordar entre si não é estar certo
Um tight binding ajustado à PBE erra o gap junto com a PBE. Dois métodos só servem de testemunha um do outro quando os seus erros têm origens diferentes. O juiz final continua sendo o experimento.
:::

## Exercícios

1. Para cada pergunta, escolha o método: (a) a distância entre duas camadas de um material novo; (b) a condutância de uma fita com 50 mil átomos e vacâncias ao acaso; (c) que orbital forma a borda da condução.
2. A diagonalização custa $N^3$. Se 100 orbitais levam 1 ms, quanto levam 10 mil?
3. No laboratório, ajuste $t$, $t_2$ e $t_3$ só na faixa estreita. Mude $t$ em 0,2 e corrija $t_3$ para manter $t - 2t_3$. O erro na faixa mudou muito?

:::deep Respostas
1. (a) DFT com correção de dispersão. (b) Tight binding, com muitos sorteios. (c) Qualquer um: a DFT com projeção nos orbitais, o modelo se tiver os orbitais certos.
2. $100^3 = 10^6$ vezes mais: 1000 s, cerca de 17 minutos, por ponto $\mathbf k$.
3. Muda pouco. É o sinal de que os dados não separam os dois parâmetros.
:::

## Teste o que ficou

:::quiz
? Um artigo usa $t = 2{,}35$ eV para o grafeno e outro, $t = 2{,}7$. Um deles está errado?
- Sim, a natureza tem um só valor | O salto é um parâmetro do modelo, e não uma medida direta.
+ Não necessariamente: podem ter sido ajustados a dados ou faixas diferentes | Certo. Procure no artigo a que ele foi ajustado.
- Não, $t$ não influi em nada | Ele fixa a escala de energia inteira.
? O modelo com três saltos tem erro de 24 meV na faixa do ajuste. O que falta mostrar?
+ Que ele prevê algo que não entrou no ajuste | Sim. Fora da faixa, este mesmo modelo errava 2,5 eV.
- Nada, 24 meV é excelente | É excelente onde ele foi treinado.
- Que um quarto salto melhora | Mais parâmetros sempre melhoram o ajuste.
? Você quer a geometria de uma borda que ninguém estudou. Por onde começar?
- Pelo tight binding, que é mais rápido | Os parâmetros dele supõem distâncias que você não conhece.
- Pelo artigo mais parecido, copiando os ângulos | Serve de chute inicial, e não de resultado.
+ Pela DFT em uma célula pequena, relaxando os átomos | Isso. Depois o modelo leva o resultado a sistemas grandes.
:::
