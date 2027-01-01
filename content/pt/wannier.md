---
lead: Um modelo tight binding é tão bom quanto os seus números. Eles podem vir de um ajuste, de uma receita química, de um cálculo de primeiros princípios ou, hoje, de uma rede neural. Cada origem tem um uso e um risco. Aqui você vai ajustar um modelo com as próprias mãos e descobrir como um ajuste engana.
- ajustar parâmetros e informar o erro de forma honesta
- explicar o que é uma função de Wannier
- escolher entre ajuste, Wannier, Hückel estendido e DFTB
- reconhecer sobreajuste
---
## Ajustar

O caminho mais antigo: escolha a forma do modelo, compare com uma referência, medida ou calculada, e mexa nos números até concordar. A nota é o erro quadrático médio:

:::eq rmse

:::sim fitbands

A referência é um modelo publicado do grafeno com três camadas de vizinhos [@kundu2011]. Tente reproduzi-la com três números. Depois aperte "Ajustar sozinho" nas duas opções de erro e compare com esta tabela, calculada aqui:

| Modelo | Ajustado em | Erro perto do cone | Erro na zona inteira |
|---|---|---|---|
| Só $t = 2{,}57$ | cone | 49 meV | |
| Só $t = 2{,}92$ | zona inteira | | 938 meV |
| $t$, $t'$ e $s$ | cone | 22 meV | **629 meV** |
| $t$, $t'$ e $s$ | zona inteira | **123 meV** | 187 meV |

As duas últimas linhas são o mesmo modelo, com os mesmos três parâmetros. Ajustado perto do cone, é excelente ali e ruim no resto. Ajustado em tudo, é razoável em tudo e bom em nada. **Não existe "o" valor de $t$ do grafeno: existe o melhor valor para uma pergunta.** É por isso que artigos sérios usam 2,7, 2,8 ou 3,0 eV sem que nenhum esteja errado.

:::care Quatro regras de um ajuste honesto
1. Diga em que bandas e em que pontos $\mathbf{k}$ o erro foi medido.
2. Dê o erro médio **e** o maior erro.
3. Alinhe o zero de energia antes de comparar, e diga onde ele está.
4. Teste em algo que não entrou no ajuste: outra região, uma massa, outra largura de fita.
:::

Com parâmetros demais, o ajuste copia a referência ponto a ponto e erra entre os pontos. É o [[overfitting]]. Um sinal comum: saltos para vizinhos distantes maiores que os dos próximos. Fisicamente, eles deveriam cair com a distância.

## Tirar os orbitais das bandas

Há um caminho sem ajuste. As ondas de Bloch de um grupo de bandas, somadas com as fases certas, se concentram em uma célula. O resultado é uma [[wannier-function]]:

:::eq wannier

Os saltos são as integrais do hamiltoniano entre essas funções, e o modelo que sai reproduz as bandas de origem, porque é a mesma informação escrita de outro jeito. Só há um problema: cada $\psi_{\mathbf{k}}$ pode ser multiplicada por uma fase qualquer, e a escolha muda a forma do orbital. Marzari e Vanderbilt propuseram, em 1997, escolher as fases que deixam as funções o mais localizadas possível [@marzari1997]. A revisão de 2012 é a leitura de referência [@marzari2012], e o programa Wannier90 faz a conta a partir da maioria dos códigos de DFT [@pizzi2020].

Bons orbitais de Wannier são pequenos. Se o seu não coube na célula, desconfie: ou as bandas escolhidas se misturam com outras, ou o ponto de partida estava errado. E, em um caso especial, é impossível: bandas com número de Chern diferente de zero não têm funções de Wannier localizadas. O capítulo {ch:topology} explica por quê.

## A receita química

O Hückel estendido calcula tudo a partir da forma dos orbitais [@hoffmann1963]:

:::eq eht

São poucos números por **elemento**, e não por ligação. Isso o torna útil quando a geometria é complicada: um tubo curvo, uma molécula em uma superfície. Não há acoplamento novo para ajustar, porque a sobreposição já sabe da distância e do ângulo. Com parâmetros revistos para bandas, ele acerta os gaps de nanotubos em centésimos de elétron-volt [@kienle2006].

O DFTB parte da mesma ideia e calcula as tabelas de $H$ e $S$ com DFT, para cada par de elementos, uma única vez [@elstner1998]. Inclui uma energia de repulsão, e com isso também prevê estruturas.

## Aprender com máquinas

Desde o fim da década de 2010, redes neurais são treinadas para prever a matriz $H$ diretamente a partir das posições dos átomos, primeiro em moléculas. Em 2022, a ideia chegou aos cristais. O DeepH aprende o hamiltoniano de DFT e o estende a estruturas com milhares de átomos [@li2022]. O DeePTB aprende um tight binding do tipo Slater-Koster cujos parâmetros dependem do ambiente, e já foi usado em simulações com temperatura [@gu2024].

É um avanço real e tem o mesmo limite de sempre: a rede interpola. Fora do que viu no treino, ela responde com a mesma confiança e sem aviso.

:::idea Que origem escolher
- **Entender um mecanismo:** poucos parâmetros, à mão.
- **Reproduzir um material com precisão:** Wannier, a partir de DFT.
- **Geometria irregular, muitos elementos:** Hückel estendido ou DFTB.
- **Milhares de átomos com precisão de DFT:** aprendizado de máquina, com testes seus.
:::

:::vello Trazer parâmetros de fora
Em **Modelo**, use **Colar valores já calculados** para uma lista de saltos, ou abra um arquivo do Wannier90 (`_hr.dat`) ou do DFTB+ (`.skf`). A opção **Calcular os hoppings a partir dos orbitais** é o Hückel estendido. E como a IDE tem DFT, **Comparar com DFT** põe as duas bandas no mesmo gráfico, com o erro calculado. A biblioteca PythTB, em Python, também lê arquivos do Wannier90 [@pythtb].
:::

## Teste o que ficou

:::quiz
? Dois artigos usam $t = 2{,}7$ e $t = 3{,}0\ \mathrm{eV}$ para o grafeno. O que concluir?
- Um dos dois errou | Não necessariamente.
+ Que ajustaram grandezas ou regiões diferentes | Certo. Procure no texto qual foi a referência.
- Que o grafeno varia de amostra para amostra | A variação entre amostras é bem menor que isso.
? Um modelo de Wannier reproduz as bandas de DFT com erro de 1 meV. Ele está certo?
- Sim, o erro é minúsculo | Ele herda os erros da DFT.
+ Está fiel à DFT, com os acertos e os erros dela | Isso. Se a DFT errar o gap, ele erra igual.
- Não, porque 1 meV é muito | Para isso, é excelente.
? Qual sinal sugere sobreajuste?
+ Saltos distantes maiores que os próximos | Sim. O ajuste está usando números sem sentido físico.
- Um erro diferente de zero | Todo modelo pequeno tem erro.
- Poucos parâmetros | Isso protege contra o sobreajuste.
:::
