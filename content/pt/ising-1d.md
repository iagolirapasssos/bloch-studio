---
lead: Em 1925, um estudante de doutorado resolveu o modelo de ímã que o orientador lhe deu e chegou a um resultado decepcionante: ele não funciona como ímã. O estudante era Ernst Ising. A decepção virou o modelo mais estudado da física estatística, e a solução dele cabe em uma matriz de duas linhas.
- escrever a energia do modelo de Ising
- calcular a função de partição com a matriz de transferência
- explicar, com energia e entropia, por que a corrente não se ordena
- medir o comprimento de correlação e dizer o que ele significa
---
## O modelo

Coloque um spin em cada ponto de uma rede. Cada um vale $+1$ ou $-1$. Vizinhos iguais economizam energia, e um campo externo pode favorecer um dos lados:

:::eq ising

É tudo. O [[ising]] parece simples demais para ser útil, e é por ser simples que ele é útil. O "spin" pode ser um momento magnético preso a um eixo, mas também pode ser um lugar cheio ou vazio em um cristal, um átomo A ou B em uma liga, um neurônio ativo ou calado. O que importa é haver duas opções e uma preferência por concordar com o vizinho.

Este capítulo resolve o caso de uma fila. Duas dimensões ficam para {ch:ising-2d}.

## Somar dois elevado a N termos

A função de partição soma $e^{-E/k_BT}$ sobre todos os arranjos. Para 100 spins, são $2^{100} \approx 10^{30}$. Nenhum computador faz isso termo a termo. Mas a fila tem uma estrutura: cada spin só conversa com o vizinho da direita e o da esquerda. A soma pode ser feita um spin por vez.

Chame $K = J/k_BT$ e $H = h/k_BT$. A contribuição de uma ligação depende só de dois spins, e cabe em uma tabela de 2 × 2:

| | direita $+1$ | direita $-1$ |
|---|---|---|
| esquerda $+1$ | $e^{K+H}$ | $e^{-K}$ |
| esquerda $-1$ | $e^{-K}$ | $e^{K-H}$ |

É a [[transfer-matrix]]. Somar sobre o spin do meio de duas ligações é exatamente multiplicar as duas matrizes. Feche a fila em um anel e a soma toda vira o traço da matriz elevada a $N$. E o traço de uma potência é a soma das potências dos autovalores:

:::eq transfer

Em uma fila longa, $\lambda_-^N$ some diante de $\lambda_+^N$, e a energia livre por spin é $-k_BT\ln\lambda_+$. Um problema de $10^{30}$ termos virou uma equação do segundo grau [@tongstat].

:::idea Autovalores, de novo
O capítulo sobre {ch:matrices} prometeu que quase toda pergunta deste livro termina em uma matriz. Aqui está uma sem nenhuma mecânica quântica. A ligação é profunda: a matriz de transferência de um sistema clássico em $d$ dimensões é parente do operador que faz um sistema quântico de $d - 1$ dimensões andar no tempo.
:::

## A corrente não se ordena

Derive a energia livre em relação ao campo e sai a magnetização exata. Com $h = 0$, ela é zero em qualquer temperatura acima de zero. Não há transição.

A razão é uma disputa que você já conhece. Parta da fila toda alinhada e inverta tudo à direita de um ponto. Isso cria uma [[domain-wall]]. Quanto custa e quanto rende?

:::steps Energia contra entropia, por parede
1. A parede troca uma ligação satisfeita por uma insatisfeita: custa $2J$.
? O custo não depende de quantos spins foram invertidos. Só a fronteira paga.
2. Ela pode ficar em qualquer uma das $N$ ligações. A entropia ganha é $k_B\ln N$.
? São $N$ arranjos com a mesma energia.
3. A energia livre da parede é $\Delta F = 2J - k_BT\ln N$.
? Para $N$ grande, o segundo termo ganha sempre, por menor que seja a temperatura. Paredes aparecem até acabar com a ordem.
4. Em duas dimensões, uma parede que cerca uma região de lado $L$ custa cerca de $2J$ por ligação ao longo de todo o contorno.
? O custo agora cresce com o tamanho da região, e a entropia do contorno cresce junto, na mesma proporção. A baixa temperatura, a energia pode vencer. Por isso há ordem em duas dimensões.
:::

O mesmo argumento, em outros casos, é a ferramenta mais rápida para saber se uma ordem sobrevive. Ele mostra por que a dimensão importa tanto.

## Até onde um spin enxerga

Sem ordem de longo alcance, ainda há ordem de curto alcance. A pergunta é quanto um spin sabe do outro à distância $r$. A resposta também sai da matriz:

:::eq corr-1d

A letra $\xi$ é o [[correlation-length]], a grandeza mais importante deste módulo. Em termos dos autovalores, $\xi = 1/\ln(\lambda_+/\lambda_-)$. Quando os dois autovalores se aproximam, o alcance dispara. Aqui eles só se igualam em $T = 0$.

:::sim spinchain

A temperatura $T = 1$, os trechos iguais têm poucos spins. Leve a $T = 0{,}3$ e eles ocupam a tela inteira. Agora dê um empurrão mínimo no campo: $h = 0{,}01$. A magnetização, que era zero, salta para quase 1. Trechos longos se comportam como um spin gigante, e um campo minúsculo basta para convencê-los.

:::steps Três temperaturas
1. Em $k_BT = J$, $\tanh 1 = 0{,}762$ e $\xi = -1/\ln 0{,}762 = 3{,}67$ spins.
? As ligações insatisfeitas são $(1 - \tanh K)/2 = 12\%$ do total, uma a cada 8 ou 9.
2. Em $k_BT = 0{,}5J$, $\xi = 27{,}3$.
? A aproximação $\xi \approx \tfrac12 e^{2K}$ já dá os mesmos 27,3.
3. Em $k_BT = 0{,}2J$, $\xi = 11\,013$.
? Um fio com mil átomos nessa temperatura parece um ímã perfeito. O comprimento de correlação ficou maior que a amostra. Não é uma fase ordenada, é uma amostra pequena.
:::

:::care O tamanho engana
Este último passo é um dos mal-entendidos mais comuns em nanociência. "Observamos ordem a baixa temperatura" pode querer dizer apenas que $\xi$ ultrapassou o tamanho da amostra. A maneira de distinguir é mudar o tamanho e ver se a ordem resiste.
:::

:::story Um nome quase por acaso
O modelo foi proposto por Wilhelm Lenz, que o entregou a Ising como tema de tese. Ising publicou a solução em uma dimensão em 1925 [@ising1925] e acreditou que a resposta seria a mesma em dimensões maiores. Não era. Em 1944, Lars Onsager resolveu o caso de duas dimensões e encontrou a transição [@onsager1944].
:::

## Teste o que ficou

:::quiz
? Por que a matriz de transferência simplifica tanto o problema?
- Porque despreza as interações | Ela é exata e inclui todas.
+ Porque cada spin só interage com os vizinhos, e a soma pode ser feita um por vez | Certo. É uma multiplicação de matrizes.
- Porque a temperatura é baixa | Vale em qualquer temperatura.
? O que impede a corrente de Ising de se ordenar acima de zero absoluto?
- As paredes custam energia demais | Se custassem demais, haveria ordem.
+ Uma parede custa um valor fixo e tem muitos lugares para ficar | Sim. A entropia k_B ln N vence o custo 2J.
- Os spins não interagem | Interagem, com energia J.
? Uma fila de 500 átomos tem ξ = 11 000 átomos. O que se vê?
+ Quase sempre todos os spins alinhados | Isso, mesmo sem uma fase ordenada de verdade.
- Spins totalmente misturados | Isso exigiria ξ muito menor que 500.
- Uma transição de fase | O sistema é pequeno, e a corrente não tem transição.
:::
