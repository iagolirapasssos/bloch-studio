---
lead: Quase nenhum problema real tem solução exata. O que se faz é partir de um parecido que tem e corrigir. Este capítulo ensina as duas maneiras de corrigir, a perturbação e o método variacional, e mostra como cada uma pode enganar.
- calcular correções de energia de primeira e segunda ordem
- tratar níveis degenerados
- usar o método variacional no átomo de hélio
- reduzir uma matriz grande a uma pequena, eliminando estados distantes
---
## Uma correção de cada vez

Escreva $\hat H = \hat H_0 + \lambda\hat V$. Você conhece tudo de $\hat H_0$: os estados $|n\rangle$ e as energias $E_n$. A ideia é supor que a energia e o estado são séries em $\lambda$ e igualar os termos de mesma potência [@zw806c1]. O resultado:

:::eq pt-energy

Leia cada termo. **Primeira ordem**: a média da perturbação no estado antigo, um elemento da diagonal da matriz. **Segunda ordem**: cada um dos outros estados empurra o seu, com força $|V_{mn}|^2$ dividida pela distância em energia. É o [[avoided-crossing|anticruzamento]] de sempre, estado por estado: vizinhos de cima empurram para baixo, e vizinhos de baixo, para cima. Para o estado fundamental, a segunda ordem é sempre negativa.

:::deep Dedução das duas ordens
Ponha $|\psi\rangle = |n\rangle + \lambda|1\rangle' + \cdots$ e $E = E_n + \lambda E^{(1)} + \lambda^2E^{(2)} + \cdots$, com $|1\rangle'$ perpendicular a $|n\rangle$.

Em ordem $\lambda$: $(\hat H_0 - E_n)|1\rangle' = (E^{(1)} - \hat V)|n\rangle$. Feche com $\langle n|$: o lado esquerdo é zero, e $E^{(1)} = V_{nn}$. Feche com $\langle m|$: $\langle m|1\rangle' = V_{mn}/(E_n - E_m)$.

Em ordem $\lambda^2$, feche com $\langle n|$: $E^{(2)} = \langle n|\hat V|1\rangle' = \sum_{m \neq n}|V_{mn}|^2/(E_n - E_m)$.
:::

:::steps A mesma conta com números
1. $H = \begin{pmatrix}1&0{,}2\\0{,}2&3\end{pmatrix}$: $\hat H_0$ é a diagonal, e $V$ é o $0{,}2$.
? A perturbação não tem diagonal, então a primeira ordem é zero.
2. Segunda ordem: $E_1 \approx 1 + \dfrac{0{,}04}{1 - 3} = 0{,}980$.
? O outro nível, por simetria, sobe para 3,020.
3. Exato: $2 - \sqrt{1 + 0{,}04} = 0{,}9802$.
? Certo até a terceira casa. A regra vale quando $|V| \ll |E_n - E_m|$: aqui, 0,2 contra 2.
:::

## Quando os níveis coincidem

Se dois estados têm a mesma energia, a segunda ordem divide por zero. A fórmula avisa que a pergunta estava errada: entre estados iguais em energia, qualquer combinação serve, e é a perturbação que escolhe. A regra: **monte a matriz de $\hat V$ só entre os estados degenerados e diagonalize-a**. Os autovalores são as correções de primeira ordem.

É assim que se abre o gap de um cristal. As ondas $k = \pi/a$ e $k = -\pi/a$ têm a mesma energia livre. O potencial da rede as liga, e a matriz $\begin{pmatrix}0&V_G\\V_G^*&0\end{pmatrix}$ dá $\pm|V_G|$.

## A série que nunca converge

:::sim quartic

Some um termo $\lambda x^4$ ao oscilador. Com $\lambda = 0{,}05$, a terceira ordem erra menos de 0,2%. Agora aumente. Em $\lambda = 0{,}2$, a terceira ordem é **pior** que a primeira. Carl Bender e Tai Tsun Wu mostraram que os coeficientes crescem tão depressa que a série tem raio de convergência zero [@zw806c1]: para qualquer $\lambda$, somar termos melhora até certo ponto e depois estraga. Séries assim se chamam assintóticas, e acredita-se que a eletrodinâmica quântica, a teoria mais precisa que existe, use uma.

A linha pontilhada da simulação é a outra saída: monte a matriz de $\hat H$ com $N$ estados e diagonalize. Ela só melhora quando $N$ cresce, e fica sempre acima do valor exato. Por quê?

## O método variacional

Porque a energia média de **qualquer** estado é um teto para a do estado fundamental, como você provou no capítulo {ch:spectral}:

:::eq variational

Escolha uma família de funções com um botão, calcule a energia e gire o botão até o mínimo. Se a família é uma combinação linear de funções fixas, girar todos os botões ao mesmo tempo **é** resolver o problema de autovalores $H\mathbf{c} = ES\mathbf{c}$. Toda a química computacional e o tight binding saem daí.

:::steps O átomo de hélio em cinco linhas
1. Dois elétrons, núcleo com $Z = 2$. Sem a repulsão entre eles, cada um teria $-4 \times 13{,}6\ \mathrm{eV}$: total $-108{,}8\ \mathrm{eV}$. Medido: $-79{,}0\ \mathrm{eV}$.
? A soma das duas energias de ionização, 24,6 e 54,4 eV.
2. **Primeira ordem:** a média da repulsão no estado $1s^2$ é $\tfrac54Z \times 13{,}6 = 34{,}0\ \mathrm{eV}$. Total: $-74{,}8\ \mathrm{eV}$.
? Erro de 5%, com uma integral só [@tongtqm2].
3. **Variacional:** deixe a carga do orbital ser um botão, $\zeta$. $E(\zeta) = 2\left[\zeta^2 - 2Z\zeta + \tfrac58\zeta\right] \times 13{,}6\ \mathrm{eV}$.
? Energia cinética, atração do núcleo e repulsão, nesta ordem.
4. O mínimo é $\zeta = Z - \tfrac{5}{16} = 1{,}69$, e $E = -2\zeta^2 \times 13{,}6 = -77{,}5\ \mathrm{eV}$.
? O número 1,69 tem sentido: cada elétron esconde um pouco do núcleo do outro. É a blindagem.
5. Com funções que dependem da distância entre os elétrons, Chaim Pekeris chegou em 1959 a $-2{,}903724375$ hartree, $-79{,}01\ \mathrm{eV}$ [@pekeris1959].
? O 1,5 eV que falta no passo 4 é sobretudo correlação: os elétrons se evitam. A DFT gasta quase todo o seu esforço nesse pedaço.
:::

:::care Energia boa não garante estado bom
O erro da energia é quadrático no erro do estado. Uma função de onda medíocre pode dar uma energia excelente e errar muito em outra grandeza, como a densidade longe do núcleo. Compare sempre a propriedade que você quer, e não só a energia.
:::

## Encolher uma matriz

Muitas vezes só interessam poucos estados perto de uma energia. Os outros, longe, podem ser eliminados, e o efeito deles volta como uma correção na matriz pequena. É a partição que Löwdin formulou em 1951 [@lowdin1951]:

:::eq lowdin-partition

É a segunda ordem em forma de matriz, e aparece em todo canto: a troca magnética $4t^2/U$, a massa efetiva dos semicondutores, os saltos entre segundos vizinhos que passam por um átomo do meio.

## Exercícios

1. Um elétron em uma caixa de largura $L$ sente um campo elétrico fraco, $V = eFx$, com a caixa de 0 a $L$. Ache a primeira ordem.
2. Use a tentativa $\psi = e^{-bx^2}$ no potencial $\tfrac12m\omega^2x^2$. O que sai?
3. Elimine o segundo estado de $\begin{pmatrix}0&t\\t&U\end{pmatrix}$ perto de $E = 0$.

:::deep Respostas
1. $eFL/2$ para todos os níveis, porque $\langle x\rangle = L/2$. A mudança de verdade, a polarização, está na segunda ordem.
2. $E(b) = \tfrac{\hbar^2b}{2m} + \tfrac{m\omega^2}{8b}$, mínimo em $b = m\omega/2\hbar$, com $E = \hbar\omega/2$. O resultado é exato porque a família contém a resposta.
3. $H_{\mathrm{ef}} = 0 + t\,\tfrac{1}{0 - U}\,t = -t^2/U$.
:::

## Teste o que ficou

:::quiz
? A primeira ordem não é zero, e a segunda deu uma correção maior que ela. O que fazer?
- Somar mais ordens até convergir | Pode nunca convergir.
+ Desconfiar da expansão e procurar níveis próximos | Certo. Diagonalize os estados próximos juntos.
- Aceitar, porque a segunda ordem é mais precisa | Só se os termos estiverem encolhendo.
? Um cálculo variacional com mais funções de base deu energia mais **alta**. O que houve?
- A base nova é melhor | Uma base que contém a antiga só pode baixar.
- É normal | O princípio variacional proíbe isso, se a base velha está dentro da nova.
+ Há um erro numérico, ou a base nova não contém a antiga | Isso. É um bom teste de sanidade.
? Como tratar dois níveis de mesma energia sob uma perturbação?
+ Diagonalizar a matriz da perturbação entre os dois | Sim. Os estados certos saem junto com as energias.
- Usar a fórmula da segunda ordem | Ela divide por zero.
- Ignorar um deles | A perturbação mistura os dois, por menor que seja.
:::
