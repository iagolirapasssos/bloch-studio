---
lead: Em 1900, três anos depois da descoberta do elétron, Paul Drude tratou o metal como uma caixa de bolinhas que batem. O modelo é errado em quase tudo o que supõe e acerta a lei de Ohm. Entender onde ele acerta por sorte e onde fracassa é o melhor caminho para chegar às bandas.
- deduzir a lei de Ohm a partir de colisões
- estimar o tempo entre colisões do cobre
- contar elétrons com um ímã
- listar o que só a mecânica quântica conserta
---
## Um elétron que recomeça

Um metal tem elétrons que se desprenderam dos átomos. Drude imaginou que eles andam livres, em linha reta, até bater em alguma coisa [@drude1900]. Depois de cada batida, o elétron sai para um lado qualquer e esquece o que fazia antes.

Ligue uma bateria. O campo puxa cada elétron, e entre duas batidas ele ganha um pouco de velocidade para o lado certo. Se o tempo livre médio é $\tau$, o ganho médio é $e\mathcal{E}\tau/m$. É a [[drift-velocity]].

:::sim drift

O movimento ao acaso é muito maior que a deriva, tanto no desenho quanto em um fio. Dobre o campo, e depois dobre o tempo entre colisões: a velocidade média responde do mesmo jeito aos dois.

A corrente é carga vezes número de elétrons vezes velocidade média. Daí sai a condutividade:

:::eq drude

Repare no que não aparece: o campo. A condutividade não depende dele, e portanto a corrente é proporcional à tensão. Essa é a lei de Ohm.

## Os números do cobre

:::steps Quanto tempo um elétron anda livre?
1. O cobre tem $8{,}47\times10^{28}$ elétrons por metro cúbico, um por átomo, e resistividade de $1{,}68\times10^{-8}\ \Omega\,\mathrm{m}$ a 20 °C.
? A densidade sai da massa específica; a resistividade é uma medida [@hyperres].
2. $\tau = \dfrac{m}{ne^2\rho} = 2{,}5\times10^{-14}\ \mathrm{s}$.
? São 25 femtossegundos: quarenta trilhões de colisões por segundo.
3. Com $10^6\ \mathrm{A/m^2}$, ou 1 ampère em 1 milímetro quadrado, a deriva é de $0{,}074\ \mathrm{mm/s}$.
? $v_d = J/ne$. O elétron leva quase quatro horas para andar um metro. A lâmpada acende na hora porque o campo se espalha pelo fio a uma fração da velocidade da luz, e todos começam a andar juntos.
4. Usando a velocidade térmica clássica, $1{,}2\times10^5\ \mathrm{m/s}$, o [[mean-free-path]] é de 3 nm.
? Umas doze distâncias entre átomos. O próximo capítulo mostra que a velocidade certa é treze vezes maior, e o caminho livre vai a 39 nm.
:::

Esse último número deveria incomodar. O elétron passa por mais de cem átomos sem bater em nenhum. Se ele fosse uma bolinha, isso seria impossível. Guarde a pergunta: a resposta está no capítulo {ch:bloch}.

## O acerto que era sorte

Metais conduzem bem a corrente e o calor. Em 1853, Wiedemann e Franz notaram que a razão entre as duas coisas é quase a mesma em todos: é a [[wiedemann-franz]].

:::eq wiedemann

No modelo de Drude, o tempo entre colisões se cancela na razão, o que explica por que ela não depende do metal. A conta clássica, porém, dá $1{,}11\times10^{-8}$, menos da metade do medido:

| Metal | $L$ medido a 273 K ($10^{-8}\ \mathrm{W\,\Omega/K^2}$) |
|---|---|
| Prata | 2,31 |
| Ouro | 2,35 |
| Cobre | 2,23 |
| Chumbo | 2,47 |
| Conta clássica | 1,11 |
| Conta quântica | 2,44 |

Medidas de [@ucllorenz]. E mesmo chegar perto foi sorte. A conta clássica exagera o calor que cada elétron guarda por um fator de cem e subestima o quadrado da velocidade por um fator parecido. Os dois erros quase se cancelam.

## Contar elétrons com um ímã

Coloque o fio em um campo magnético. Ele empurra os elétrons para o lado, e cargas se acumulam em uma face até que a tensão lateral equilibre o empurrão. É o [[hall-effect]].

:::eq hall

O tempo $\tau$ sumiu. Só resta a contagem, e com ela o teste mais duro do modelo. A tabela divide o número de portadores que a medida indica pelo número de elétrons de valência. Se o modelo estivesse certo, daria 1 em todos [@ritchie2021]:

| Metal | Valência | Medido dividido pelo esperado |
|---|---|---|
| Sódio | 1 | 1,2 |
| Cobre | 1 | 1,5 |
| Prata | 1 | 1,3 |
| Berílio | 2 | −0,2 |
| Alumínio | 3 | −0,3 |

Sódio, cobre e prata passam. No berílio, e no alumínio em campo magnético forte, **o sinal está trocado**: a corrente se comporta como se fosse feita de cargas positivas. Nenhuma bolinha negativa faz isso. A explicação tem nome, [[hole|buraco]], e espera por você no capítulo {ch:bands}.

A segunda fórmula é outra contagem, com luz. Desloque todos os elétrons de uma vez: os íons os puxam de volta, e o conjunto oscila na frequência de plasma. No alumínio, com três elétrons por átomo, a conta dá $\hbar\omega_p = 15{,}8\ \mathrm{eV}$, e o medido é perto de 15,3 [@ritchie2021]. Os três elétrons estão lá. O problema está em como eles respondem ao campo magnético.

:::idea O que fica do modelo de Drude
A fórmula $\sigma = ne^2\tau/m$ sobrevive em toda a física do estado sólido, com duas correções. O $\tau$ é o tempo entre colisões com **defeitos e vibrações**, não com átomos. A massa vira a [[effective-mass]]. O $n$ continua sendo o total, embora quem carregue a corrente sejam os elétrons do nível de Fermi: o capítulo {ch:transport} mostra por quê.
:::

:::check
Um fio de cobre muito puro, a 4 K, tem resistividade mil vezes menor que a 300 K. Então $\tau$ é mil vezes maior, $2{,}5\times10^{-11}\ \mathrm{s}$, e o livre caminho, com a velocidade certa, chega a 39 micrômetros. Os átomos continuam nos mesmos lugares. O que sumiu foi a vibração.
:::

## Teste o que ficou

:::quiz
? Você dobra o campo elétrico em um fio de cobre. No modelo de Drude, o que dobra?
- O tempo entre colisões | Ele depende do material e da temperatura, não do campo.
+ A velocidade de deriva | Isso. E com ela, a corrente.
- A condutividade | Ela não depende do campo. É a lei de Ohm.
? Por que a lâmpada acende na hora, se a deriva é de centésimos de milímetro por segundo?
+ Porque o campo se estabelece quase na velocidade da luz e move todos os elétrons juntos | Sim. Os elétrons do filamento já estavam lá.
- Porque alguns elétrons são muito rápidos e chegam antes | Nenhum elétron precisa fazer o caminho.
- Porque o fio é curto | Com um fio de um quilômetro seria igual.
? Em campo forte, o efeito Hall do alumínio tem o sinal trocado. O que isso quer dizer?
- Que o alumínio conduz por prótons | Os prótons estão presos nos núcleos.
- Que a medida está errada | O resultado se repete em muitos laboratórios e em outros metais.
+ Que elétrons livres não bastam para descrever o metal | Certo. O cristal muda a resposta do elétron.
:::
