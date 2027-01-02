---
lead: Exija que ninguém possa medir a fase absoluta de um elétron. Dessa exigência sai o campo eletromagnético inteiro. É a ideia mais fértil da física do século XX, e ela começou aqui.
- deduzir as equações de Maxwell de uma ação
- ligar a simetria de calibre à conservação da carga
- explicar o efeito Aharonov-Bohm
- entender o que monopolos, massa do fóton e áxions mudariam
---
## Uma ação para o campo

A mecânica cabe em uma frase: a ação fica estacionária. Para um campo, a ação é a soma de uma densidade $\mathcal{L}$ no espaço e no tempo. Ela precisa ser igual para todos os observadores e quadrática nos campos, para que as equações sejam lineares. Com essas condições, e sem trocar o sinal no espelho, sobra uma possibilidade [@landaufields; @jacksonbook]:

:::eq em-action

:::steps A lei de Gauss sai da ação
1. Em três dimensões, $\mathcal{L} = \dfrac{\varepsilon_0}{2}E^2 - \dfrac{1}{2\mu_0}B^2 - \rho\varphi + \mathbf{J}\cdot\mathbf{A}$, com $\mathbf{E} = -\nabla\varphi - \partial_t\mathbf{A}$.
? É a mesma expressão, aberta em componentes.
2. Varie $\varphi$: $\dfrac{\partial\mathcal{L}}{\partial\varphi} = -\rho$ e $\dfrac{\partial\mathcal{L}}{\partial(\nabla\varphi)} = -\varepsilon_0\mathbf{E}$.
? A derivada de $\varepsilon_0E^2/2$ em relação a $\nabla\varphi$ traz um sinal de menos.
3. A equação de Euler-Lagrange é $\nabla\cdot(-\varepsilon_0\mathbf{E}) = -\rho$.
? É $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$.
4. Variar $\mathbf{A}$ dá a lei de Ampère com o termo de Maxwell. As outras duas equações já valem porque os campos vêm de potenciais.
? O potencial $\varphi$ não tem derivada no tempo em $\mathcal{L}$: ele não é uma variável que oscila, e sim um vínculo.
:::

## Calibre: a redundância que manda

:::eq gauge-eq

Trocar $\mathbf{A}$ e $\varphi$ assim não muda $\mathbf{E}$ nem $\mathbf{B}$. Na mecânica quântica, a equação de Schrödinger também só fica igual se a fase da função de onda mudar junto, ponto a ponto. Hermann Weyl virou o argumento em 1929: **exija** que a fase possa ser escolhida livremente em cada ponto, e é preciso existir um campo que compense a diferença entre pontos vizinhos [@jacksonokun]. Esse campo é $A^\mu$, e ele entra pela troca $-i\hbar\nabla \;\to\; -i\hbar\nabla - q\mathbf{A}$.

A [[gauge-invariance]] é uma redundância da descrição, e mesmo assim tem consequências duras:

- A ação só é invariante se $\partial_\mu J^\mu = 0$. A carga se conserva por causa dela.
- O fóton não pode ter massa.
- A mesma receita, com matrizes no lugar da fase, dá as forças nuclear forte e fraca.

Em um cristal, a troca vira a substituição de Peierls de {ch:tb-beyond}: cada salto ganha uma fase.

## O potencial que se sente

Faça um feixe de elétrons passar pelos dois lados de um solenoide fino. O campo está todo lá dentro, e os elétrons nunca o tocam. Yakir Aharonov e David Bohm mostraram em 1959 que as franjas andam mesmo assim [@aharonov1959]:

:::eq ab-eq

:::sim emab

O deslocamento é periódico em $h/e = 4{,}14\times10^{-15}\ \mathrm{Wb}$. Em 1986, a equipe de Akira Tonomura cercou o fluxo com um supercondutor, para não deixar escapar campo nenhum, e viu o efeito [@tonomura1986]. O que é físico, então? Não é $\mathbf{A}$ em cada ponto, que depende do calibre. É a circulação dele em uma volta fechada. O campo $\mathbf{B}$ diz de menos; $\mathbf{A}$ diz demais; a fase em torno de uma curva diz o certo. É a mesma estrutura da fase de Berry, em {ch:symmetry-berry}.

## Monopolos

O que aconteceria se existisse uma carga magnética $g$? Em volta dela sairia um fluxo $g$, e nenhum $\mathbf{A}$ sem defeito poderia descrevê-lo.

:::steps O argumento de Dirac
1. Um solenoide infinitamente fino traz o fluxo $g$ até um ponto e o solta ali. De fora, parece um [[magnetic-monopole]].
? É a corda de Dirac.
2. A corda não pode ser observada. Um elétron que dá a volta nela ganha a fase $\Delta\phi = \dfrac{qg}{\hbar}$.
? É o efeito Aharonov-Bohm.
3. Essa fase precisa ser um múltiplo de $2\pi$: $qg = nh$.
? Caso contrário, as franjas denunciariam a corda.
:::

Um único monopolo no universo explicaria por que a carga elétrica vem em múltiplos [@dirac1931]. Ninguém achou um. Mas há imitações: no gelo de spin, as excitações se comportam como cargas magnéticas que andam pela rede, nas pontas de cordas de spins virados [@castelnovo2008]. Lá $\nabla\cdot\mathbf{B} = 0$ continua valendo; quem tem nascentes é $\mathbf{H}$.

## E se o fóton tivesse massa?

:::eq proca-eq

O campo de uma carga morreria depois de uma distância $1/\mu_\gamma$, e a invariância de calibre iria embora. O limite adotado na revisão de Alfred Goldhaber e Michael Nieto, a partir do campo magnético do vento solar, é de cerca de $10^{-18}\ \mathrm{eV}/c^2 \approx 2\times10^{-54}\ \mathrm{kg}$ [@goldhaber2010]. O alcance é maior que a distância da Terra ao Sol.

Dentro de um supercondutor, porém, a equação é exatamente essa. O fóton ganha massa pelo condensado, e $1/\mu_\gamma$ é o comprimento de London: o campo penetra só dezenas de nanômetros. É o efeito Meissner de {ch:superconductivity}, e o mesmo mecanismo que dá massa às partículas W e Z.

## O termo que parecia inútil

Há mais um invariante possível, $\mathbf{E}\cdot\mathbf{B}$. Ele é uma derivada total, e um coeficiente constante não muda nada nas equações. Mas se o coeficiente muda no espaço, aparece física nova [@wilczek1987]:

:::eq axion-eq

Xiao-Liang Qi, Taylor Hughes e Shou-Cheng Zhang mostraram que um isolante topológico tem $\theta = \pi$, e o vácuo, $\theta = 0$ [@qi2008]. Na superfície entre os dois, uma vez aberto um gap magnético, corre uma corrente Hall de meio quantum. Um campo elétrico induz magnetização, e a polarização da luz refletida gira em um ângulo fixado pela constante de estrutura fina, $\alpha = \dfrac{e^2}{2\varepsilon_0hc} \approx \dfrac{1}{137}$: da ordem de $\tan\theta_F \sim \alpha = 7{,}3\ \mathrm{mrad}$. Em 2016, Liang Wu e colegas mediram rotações quantizadas desse tamanho em filmes de seleneto de bismuto com luz de terahertz [@wu2016]. Um cristal na bancada mede uma constante da natureza. Na física de partículas, um $\theta$ que oscila no tempo seria o áxion, candidato a matéria escura.

## Exercícios

1. Que fluxo por uma espira de 1 μm² desloca as franjas em um período? E que campo?
2. Mostre que $\mathbf{E}\cdot\mathbf{B}$ é uma derivada total.
3. Em um supercondutor o período do fluxo é $h/2e$. O que isso diz sobre os portadores?

:::deep Respostas
1. $h/e$, com $B = 4{,}1\ \mathrm{mT}$.
2. $\tfrac14F_{\mu\nu}\tilde F^{\mu\nu} = \tfrac12\partial_\mu(A_\nu\tilde F^{\mu\nu})$, porque $\partial_\mu\tilde F^{\mu\nu} = 0$.
3. Têm carga $2e$: são os pares de Cooper.
:::

## Teste o que ficou

:::quiz
? No efeito Aharonov-Bohm, o que o elétron sente?
- O campo B que vaza | No experimento de 1986 ele estava blindado.
+ A fase que o potencial acumula em uma volta fechada | Certo. Ela não depende do calibre.
- O valor de A em cada ponto | Esse valor é uma convenção.
? Por que o fóton não tem massa, na teoria?
+ Um termo de massa quebraria a simetria de calibre | Isso. Em um supercondutor, o condensado permite que ela apareça.
- Porque ele anda a $c$ | Isso é consequência.
- Porque foi medido | Medidas só dão limites.
? Um isolante topológico com $\theta = \pi$ difere do vácuo
- em todo o volume, nas equações de Maxwell | Um θ constante não aparece nelas.
+ na superfície, onde θ muda | Certo. Ali surge a condutividade Hall de meio quantum.
- em nada que se meça | A rotação da luz foi medida.
:::
