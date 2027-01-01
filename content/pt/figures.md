---
lead: Quem recebe o seu artigo olha as figuras antes de ler uma palavra, e muitas vezes só elas. Uma boa figura não é enfeite: é o argumento. E há formas de ela mentir sem que nenhum número esteja errado.
- escolher o gráfico pela pergunta
- escolher cores que todos consigam ler
- reconhecer um eixo que engana
- exportar no tamanho e no formato da revista
---
## Uma figura, uma frase

Antes de desenhar, escreva o que o leitor deve concluir, em uma frase. "O gap da fita de 13 linhas fecha perto de 6% de deformação." Agora tire da figura tudo o que não ajuda essa frase. É o espírito das dez regras de Rougier e colegas: saiba a quem fala e o que diz [@rougier2014].

## O que o olho mede bem

Em 1984, William Cleveland e Robert McGill testaram com que precisão as pessoas leem gráficos [@cleveland1984]. Da melhor para a pior leitura:

1. posição em uma escala comum
2. comprimento, direção, ângulo
3. área
4. volume, e por último a claridade e a força da cor

Por isso o que é importante vai para a posição, e a cor fica para separar grupos. Pizzas pedem ângulos, e barras em 3D pedem volumes: o leitor erra, e a culpa é do gráfico.

| você quer mostrar | use | |
| --- | --- |
| como uma grandeza muda com outra | pontos, e linha só como guia ou modelo |
| cálculo contra experimento | um contra o outro, com a diagonal |
| poucos valores, um por material | pontos com erro, ou uma tabela |
| uma grandeza em um plano | mapa de cor com claridade que só sobe |
| distribuição | todos os pontos, e não só a média |

A última linha tem um motivo: conjuntos de dados muito diferentes podem dar exatamente a mesma barra e o mesmo erro [@weissgerber2015].

## O eixo cortado

:::sim cutaxis

Três materiais com gaps de 1,20, 1,27 e 1,34 eV diferem em 12%. Com o eixo começando em 1,0, a maior barra parece 70% mais alta. Barras começam no zero, sempre. Se o zero esconde a diferença, não use barras: use pontos, que podem começar em qualquer lugar, com a barra de erro junto.

## A cor que mente

:::sim cmaps

A escala arco-íris é bonita, e ruim. O amarelo e o ciano são claros, e aparecem como degraus que não existem nos dados. O máximo e o mínimo são os dois escuros. Quem não distingue vermelho de verde perde a ordem. Crameri, Shephard e Heron pedem que ela seja abandonada, e dão alternativas prontas [@crameri2020].

- **De pouco a muito:** uma escala cuja claridade só sobe, como *viridis*.
- **Com um zero no meio**, como a magnetização: duas cores, e branco no zero.
- **Grupos:** poucas cores, e também um símbolo ou um traço diferente para cada um.

A tela imita a visão sem o cone verde com o modelo de Machado, Oliveira e Fernandes [@machado2009].

## Pronta para a revista

:::steps Seis minutos que evitam uma devolução
1. Desenhe já no tamanho final: cerca de 8,5 cm para uma coluna, 17 cm para duas.
? Reduzir depois deixa as letras ilegíveis.
2. Letras do tamanho da legenda do artigo, cerca de 8 pontos.
? Imprima e leia a um braço de distância.
3. Eixos com nome, símbolo e unidade: "Energia, $E - E_F$ (eV)".
? Em bandas, diga onde está o zero.
4. Curvas em formato vetorial, PDF ou SVG. Fotografias e mapas finos, em 300 pontos por polegada ou mais.
? O vetorial não perde nitidez em nenhum tamanho.
5. Legenda que se entende sozinha: o que é, com que método, o que notar.
? Muita gente lê só ela.
6. Salve o script e os dados junto.
? O revisor vai pedir "a mesma figura, com mais uma curva".
:::

```
import numpy as np, matplotlib.pyplot as plt
e, gap = np.loadtxt("dados/limpos/agnr13.csv", delimiter=",", unpack=True)
fig, ax = plt.subplots(figsize=(3.35, 2.4), layout="constrained")   # 8.5 cm
ax.plot(e, gap, "o-", ms=4, lw=1)
ax.set(xlabel="Deformação (%)", ylabel="Gap (eV)", ylim=(0, None))
fig.savefig("figuras/gap.pdf")
```

:::vello Figuras da IDE
Em **Resultados**, cada gráfico tem um botão de baixar, em SVG, PNG ou com os números em CSV. Em **Figuras**, estruturas e orbitais saem com até 1200 pontos por polegada. E o artigo exportado em LaTeX já traz os gráficos como código editável, e não como imagem [@vellotb].
:::

## Exercícios

1. Pegue uma figura de um artigo qualquer e escreva a frase que ela defende. Conseguiu? O que você tiraria dela?
2. Uma barra vai de 2,0 a 2,1 em um eixo que começa em 1,9. Quantas vezes ela parece maior que a de 2,0?

:::deep Resposta da segunda
$(2{,}1 - 1{,}9)/(2{,}0 - 1{,}9) = 2$. O dobro, para uma diferença de 5%.
:::

## Teste o que ficou

:::quiz
? Você tem cinco pontos calculados e traça uma curva suave por eles. O que fazer?
- Mostrar só a curva, mais bonita | O leitor pensa que há centenas de cálculos.
+ Mostrar os pontos, e dizer que a curva é só um guia | Certo.
- Não mostrar nada | Cinco pontos podem bastar.
? Que escala para um mapa de densidade de carga, que vai de zero a muito?
+ Uma em que a claridade só sobe | Isso.
- Arco-íris | Cria degraus falsos.
- Azul e vermelho com branco no meio | Serve quando o zero está no meio.
? Por que o eixo de barras começa no zero?
- É uma tradição | Há um motivo.
- Para gastar menos tinta | Gasta mais.
+ Porque o olho compara comprimentos | Sim.
:::
