---
lead: Um ímã, um líquido prestes a ferver e uma liga metálica não têm nada em comum. Perto do ponto crítico, eles obedecem aos mesmos números, com quatro casas decimais. Este capítulo mostra que números são esses, como tirá-los de uma simulação pequena e como a pesquisa chegou à oitava casa.
- ler e usar os expoentes críticos
- explicar o que universalidade quer dizer, e o que não quer
- extrair T_c e expoentes de redes finitas
- dizer por que algoritmos de aglomerados vencem a lentidão crítica
---
## Leis de potência

Longe da transição, cada sistema tem um tamanho típico de mancha, $\xi$. Ao chegar perto, $\xi$ cresce sem limite, e o sistema perde a sua régua. Uma figura sem régua é igual a uma ampliação dela mesma. As únicas funções com essa propriedade são as potências:

:::eq exponents

Os números $\beta$, $\gamma$ e $\nu$ são os [[critical-exponent|expoentes críticos]]. Há mais alguns, para o calor específico, para a resposta em campo e para as correlações, mas eles não são livres. Bastam dois para conhecer todos [@tongsft]:

:::eq scaling-relations

| | Campo médio | Ising 2D (exato) | Ising 3D |
|---|---|---|---|
| $\alpha$ | 0 | 0 (logaritmo) | 0,1101 |
| $\beta$ | 1/2 | 1/8 | 0,3264 |
| $\gamma$ | 1 | 7/4 | 1,2371 |
| $\nu$ | 1/2 | 1 | 0,6300 |
| $\eta$ | 0 | 1/4 | 0,0363 |

## Universalidade

A última coluna não fala só de ímãs. Os mesmos números descrevem a diferença de densidade entre líquido e vapor no ponto crítico, a separação de dois líquidos que deixam de se misturar e a ordem dos átomos em certas ligas. Isso é a [[universality]]. Só contam a dimensão do espaço, a simetria do parâmetro de ordem e o alcance das interações. Todo o resto, a rede, a química, a força do acoplamento, muda $T_c$ e as constantes na frente das potências, e não os expoentes.

:::idea Por que isso é uma ótima notícia
Se os expoentes não dependem dos detalhes, posso calculá-los no modelo mais simples da classe e aplicá-los a um material complicado. A escolha do modelo de Ising deixa de ser uma simplificação grosseira. Ela é, para essa pergunta, exata. O motivo aparece em {ch:renormalization}.
:::

## Tirar o infinito de uma rede pequena

Uma simulação tem sempre um tamanho $L$. Perto da transição, $\xi$ quer ser maior que $L$ e não consegue. O pico da susceptibilidade fica arredondado e fora do lugar. Parece um problema sem saída, e é o contrário. Como só há duas réguas, $L$ e $\xi$, tudo depende da razão entre elas:

:::eq finite-size

É a [[finite-size-scaling|escala de tamanho finito]]. Ela diz que, com os eixos multiplicados pelas potências certas de $L$, as curvas de todos os tamanhos caem em uma só. E essa exigência fixa os expoentes.

Kurt Binder encontrou em 1981 uma grandeza em que nem é preciso conhecer o segundo expoente [@binder1981]:

:::eq binder

Em $T_c$, ela vale quase o mesmo em qualquer tamanho. Basta desenhar as curvas e ver onde se cruzam.

:::sim fss

Os dados foram calculados para este livro, com o algoritmo de Wolff, e estão no código do site. Primeiro, veja o cumulante cru: as quatro curvas se cruzam perto de 2,27. Depois escolha "Reescalados" e tente juntar as curvas só com os controles, sem espiar o botão dos valores exatos. Um desencontro de poucos por cento já é um bom ajuste para redes deste tamanho.

:::steps Dois expoentes a partir de quatro redes
1. Em $T = 2{,}269$, a susceptibilidade dos nossos dados é 1,23; 4,12; 13,4 e 48,5 para $L = 8, 16, 32, 64$.
? Em $T_c$ o argumento da função de escala é zero, e sobra só a potência de $L$.
2. Em escala log-log, a inclinação da melhor reta é $\gamma/\nu = 1{,}76$.
? O valor exato é $7/4 = 1{,}75$.
3. O mesmo com $\langle|m|\rangle$, que cai de 0,775 a 0,599, dá $\beta/\nu = 0{,}123$.
? O valor exato é $1/8 = 0{,}125$.
4. Confira a relação entre os expoentes: $2\beta/\nu + \gamma/\nu = 2{,}01$, e o previsto é a dimensão, $d = 2$.
? Um teste que não usa a resposta exata vale mais que um que usa. Em um problema novo, é o único que você terá.
:::

:::care Uma reta em log-log convence fácil demais
Quase qualquer conjunto de quatro pontos parece uma reta em escala log-log. Um ajuste sério cobre mais tamanhos, dá as barras de erro, testa se o resultado muda ao retirar as redes menores e procura correções à lei de potência. Sem isso, um expoente publicado não vale muito.
:::

## A lentidão crítica e a sua cura

Há um preço. Para um algoritmo que muda um spin por vez, uma mancha de tamanho $\xi$ só se desfaz pelas bordas. O tempo de autocorrelação cresce como $\tau \sim L^z$, com $z = 2{,}1665(12)$ no Ising 2D [@walter2015]. Dobrar o lado multiplica o trabalho total por 18. É a [[critical-slowing]].

A saída foi parar de brigar com as manchas e virá-las de uma vez. Robert Swendsen e Jian-Sheng Wang abriram o caminho em 1987 [@swendsen1987], e Ulli Wolff simplificou a ideia em 1989 [@wolff1989]:

:::steps O algoritmo de Wolff
1. Escolha um spin ao acaso. Ele começa o aglomerado.
? É a semente. Regiões maiores são escolhidas com mais frequência, o que ajuda.
2. Para cada vizinho igual a ele, junte-o ao aglomerado com probabilidade $P = 1 - e^{-2J/k_BT}$.
? Com esse valor exato de $P$, os pesos dos dois lados do balanço detalhado se cancelam. Nenhuma recusa é necessária.
3. Repita para os vizinhos dos novos membros, até ninguém entrar.
? A 1,5 o aglomerado é quase a rede toda. A 5, só alguns spins. Em $T_c$, tem o tamanho das manchas.
4. Inverta todos de uma vez.
? O expoente $z$ cai para perto de zero no Ising 2D [@walter2015]. Um cálculo de meses vira um de minutos.
:::

## O estado da arte

O Ising 3D não tem solução exata conhecida, e virou o campo de provas de métodos muito diferentes. Em 2018, Ferrenberg, Xu e Landau usaram redes de até $1024^3$ e obtiveram $K_c = 0{,}221\,654\,626(5)$ e $\nu = 0{,}629\,912(86)$ [@ferrenberg2018]. O outro caminho não usa rede nenhuma: o *bootstrap* conforme parte da simetria no ponto crítico e exige consistência. Em 2016 ele já superava a simulação nos expoentes [@kos2016]. Em 2025, um novo cálculo chegou a $\Delta_\sigma = 0{,}518\,148\,806(24)$ e $\Delta_\varepsilon = 1{,}412\,625\,28(29)$ [@chang2025].

:::steps Traduzir o resultado de 2025
1. A relação entre as linguagens é $\nu = 1/(3 - \Delta_\varepsilon)$ e $\eta = 2\Delta_\sigma - 1$, em três dimensões.
? $\Delta$ mede como a flutuação de cada grandeza cai com a distância no ponto crítico.
2. $\nu = 1/1{,}58737472 = 0{,}629\,971$.
? A simulação de 2018 deu 0,629 912 com erro de 0,000 086. A diferença é de 0,7 desvio: os dois concordam.
3. $\eta = 0{,}036\,298$, e daí $\beta = 0{,}326\,419$ e $\gamma = 1{,}237\,08$.
? São os números da tabela lá em cima, refeitos por você.
:::

Dois métodos sem nada em comum, a mesma resposta em quatro casas. É assim que se constrói confiança em ciência.

## Teste o que ficou

:::quiz
? Dois ímãs têm temperaturas críticas de 45 K e 1000 K e estão na mesma classe de universalidade. O que eles têm em comum?
- A temperatura crítica | Acabamos de dizer que não.
+ Os expoentes críticos | Certo. T_c depende dos detalhes; os expoentes, não.
- A magnetização a 40 K | Ela depende de quão longe cada um está da sua T_c.
? Por que o cumulante de Binder é tão útil?
- Porque é fácil de derivar | O motivo é outro.
+ Porque em T_c quase não depende do tamanho, e as curvas se cruzam ali | Sim. O cruzamento marca T_c sem conhecer nenhum expoente.
- Porque vale zero em T_c | Ele é zero só bem acima dela, em redes grandes.
? Com z ≈ 2,17, dobrar o lado de uma rede 2D multiplica o trabalho de uma simulação de um spin por vez por cerca de...
- 4 | Isso conta só o número de spins.
- 8 | Falta o crescimento do tempo de autocorrelação.
+ 18 | Isso: 2² de spins vezes 2^2,17 de tempo.
:::
