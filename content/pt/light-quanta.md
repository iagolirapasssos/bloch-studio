---
lead: Cada modo do campo eletromagnético é um oscilador, e você já sabe quantizar um oscilador. Dessa linha saem o fóton, a luz espontânea dos átomos, uma força entre placas vazias e os computadores quânticos de micro-ondas.
- quantizar o campo modo a modo
- deduzir a emissão espontânea pela regra de ouro
- explicar o efeito Purcell e o acoplamento forte
- calcular a força de Casimir e dizer o que ela prova
---
## Um oscilador por modo

Ponha o campo em uma caixa de volume $V$ e escreva o potencial vetor, no calibre $\nabla\cdot\mathbf{A} = 0$, como soma de ondas planas. A energia de cada modo é $U = \dfrac{\varepsilon_0V}{2}\left(|\dot A_{\mathbf{k}}|^2 + \omega_k^2|A_{\mathbf{k}}|^2\right)$: a de um oscilador com posição $A_{\mathbf{k}}$ e frequência $\omega_k = ck$. Quantizar é trocar cada um pelos operadores de escada de {ch:oscillator} [@cohenphotons; @scully]:

:::eq field-q

Um degrau da escada é um [[photon]]. Não é uma bolinha: é uma excitação de um modo inteiro, e o modo pode ser uma onda plana, uma cavidade ou um feixe.

- Com número certo de fótons, a média do campo é zero, e a incerteza não.
- Um laser bem acima do limiar está perto de um estado coerente, com campo médio que oscila e contagem de Poisson.
- No vácuo, o campo médio é zero e a flutuação é $E_{\mathrm{vac}} = \sqrt{\dfrac{\hbar\omega}{2\varepsilon_0V}}$ por modo. Em uma cavidade de 1 μm³ com luz de 850 nm, $E_{\mathrm{vac}} = 1{,}1\times10^5\ \mathrm{V/m}$.

## Por que os átomos brilham

Um átomo excitado, sozinho no escuro, está em um autoestado do seu hamiltoniano. Deveria ficar lá para sempre. Ele não fica porque não está sozinho: o campo está lá, no vácuo, e o estado "átomo excitado, nenhum fóton" se liga a "átomo no fundamental, um fóton".

:::steps A emissão espontânea
1. Use a regra de ouro de {ch:golden-rule}: $\Gamma = \dfrac{2\pi}{\hbar}\,|\langle g, 1|\hat{\mathbf{d}}\cdot\hat{\mathbf{E}}|e, 0\rangle|^2\,\rho(\hbar\omega)$.
? O estado final é qualquer um dos modos com a energia certa.
2. O campo do vácuo dá $|\hat{\mathbf{d}}\cdot\hat{\mathbf{E}}|^2 \to \dfrac{\hbar\omega}{2\varepsilon_0V}\cdot\dfrac{d^2}{3}$.
? O 1/3 é a média sobre direções e polarizações.
3. A densidade de modos do espaço livre é $\rho(\hbar\omega) = \dfrac{V\omega^2}{\pi^2\hbar c^3}$.
? O fator 2 das polarizações já está nela.
4. O volume da caixa se cancela.
? Era só um andaime.
:::

:::eq spont-eq

:::check
No hidrogênio, de 2p para 1s, $d = 0{,}745\,ea_0$ e a luz tem 121,6 nm: $\Gamma_0 = 6{,}3\times10^8\ \mathrm{s^{-1}}$. O tempo de vida é 1,6 ns, como se mede.
:::

Victor Weisskopf e Eugene Wigner mostraram em 1930 que o decaimento é exponencial e dá a largura natural da linha [@weisskopf1930]. Os mesmos modos deslocam um pouco os níveis: é o deslocamento de Lamb, que {ch:dirac-equation} deixou em aberto.

## Mudar o vácuo

A taxa depende da densidade de modos, e essa se constrói. Em uma cavidade sintonizada, os modos se amontoam em uma linha de largura $\omega/Q$, e a emissão acelera pelo fator de Purcell, à direita na fórmula acima. Com $Q = 10^4$ e volume $(\lambda/n)^3$, $F_P = \dfrac{3}{4\pi^2}\times10^4 = 760$. Dentro de um gap fotônico, a densidade é zero e o átomo não consegue emitir. Em 1983, Philippe Goy, Serge Haroche e colegas viram átomos isolados emitirem mais depressa em uma cavidade supercondutora [@goy1983]. A emissão espontânea não é uma propriedade do átomo: é do átomo **e** do lugar.

## Um átomo, um fóton

Se a cavidade é boa o bastante, o fóton emitido fica e é reabsorvido. Um átomo de dois níveis e um modo:

:::eq jc-eq

:::sim emcavity

Com uma só excitação, os estados são misturas de átomo e luz, separadas por $2g$. Suba as perdas e os dois picos se fundem. O número que resume tudo é a cooperatividade, $C = \dfrac{4g^2}{\kappa\gamma}$. O [[strong-coupling]] pede que $g$ vença as perdas.

O $\sqrt{n + 1}$ é a assinatura quântica. Dois osciladores clássicos acoplados também mostram dois picos; só a escada desigual mostra que um fóton é diferente de dois. Isso foi explorado em circuitos supercondutores, em que o "átomo" é uma junção de Josephson e a cavidade, um pedaço de linha de transmissão [@wallraff2004; @blais2021]. É a base de boa parte dos computadores quânticos atuais. Em semicondutores, éxcitons em um poço quântico entre espelhos fazem o mesmo, e a mistura se chama polariton [@weisbuch1992].

## A força do vácuo

Duas placas de metal proíbem alguns modos entre elas. A soma das energias de ponto zero, $E(d) = \dfrac{\hbar}{2}\displaystyle\sum_n\omega_n$, passa a depender da distância. Ela é infinita, mas a diferença entre com placas e sem placas é finita:

:::eq casimir-eq

:::deep Como tirar um número de uma soma infinita
Em uma dimensão, os modos entre as placas têm $\omega_n = n\pi c/d$. Corte as frequências altas com um fator suave, $e^{-\omega/\Lambda}$, porque nenhum metal reflete raios gama. Então $\sum n\,e^{-n\epsilon} = 1/\epsilon^2 - 1/12 + \dots$, com $\epsilon = \pi c/\Lambda d$. O primeiro termo dá uma energia proporcional a $d$, igual à do espaço sem placas, e se cancela com a do lado de fora. Sobra $E = -\pi\hbar c/24d$, sem $\Lambda$. Em três dimensões, com as duas polarizações, aparece o 240.
:::

A 1 μm, $\dfrac{\pi^2\hbar c}{240\,(10^{-6})^4} = 1{,}3\ \mathrm{mPa}$. A 100 nm, dez mil vezes mais. Steve Lamoreaux a demonstrou com precisão em 1997, com uma esfera e uma placa [@lamoreaux1997]. A geometria original, de duas placas paralelas, é muito mais difícil de alinhar: em 2002, um grupo italiano mediu o coeficiente com 15% de precisão, entre 0,5 e 3 μm [@bressi2002]. Com metais reais, rugosidade e temperatura, a comparação com a teoria é um campo próprio [@bordag2001].

:::care O que a força de Casimir prova
Ela costuma ser dita uma prova de que a energia do vácuo é real. A mesma força pode ser calculada como atração de van der Waals com retardo entre os átomos das placas, sem falar em ponto zero. As duas contas concordam. O que se mede é uma **diferença** de energia, e ela nada diz sobre o valor absoluto, que a cosmologia observa ser muitíssimo menor que as estimativas ingênuas.
:::

## Para onde seguir

Com o campo quantizado e a equação de Dirac, tem-se a eletrodinâmica quântica, a teoria conferida com mais casas decimais na física. O número medido em {ch:magnetic-field}, o momento do elétron, é o seu melhor teste. Na matéria, as mesmas ideias dão a linguagem de {ch:many-body}. Para pesquisa, {ch:question} ensina a transformar uma dúvida deste capítulo em um projeto.

## Exercícios

1. Mostre que um estado com exatamente $n$ fótons tem campo médio zero.
2. Um átomo em uma cavidade tem $g = 10$, $\kappa = 2$ e $\gamma = 0{,}5$ MHz. Ache a cooperatividade e diga o regime.
3. Por que o tempo de vida de uma transição de rádio é enorme?

:::deep Respostas
1. $\langle n|\hat a|n\rangle = 0$: subir ou descer um degrau leva a um estado perpendicular.
2. $C = 400$. Forte: $g$ é oito vezes a média das perdas.
3. $\Gamma_0 \propto \omega^3$. Da luz ao rádio, $\omega$ cai um milhão de vezes, e a taxa, $10^{18}$.
:::

## Teste o que ficou

:::quiz
? Um átomo excitado é posto em uma cavidade pequena, sem nenhum modo perto da sua frequência. Ele
- emite mais depressa | Isso seria em sintonia.
+ demora mais para emitir | Certo. Faltam estados finais.
- emite igual, porque a emissão é dele | Ela depende do campo em volta.
? Dois picos na transmissão de uma cavidade com um átomo provam que a luz é quântica?
- Sim | Dois pêndulos acoplados também dão dois picos.
+ Não; é preciso ver o $\sqrt{n + 1}$ ou a estatística dos fótons | Isso.
- Não, porque a luz é clássica | Ela não é.
? A distância entre as placas de Casimir cai de 1 μm para 0,5 μm. A pressão
- dobra | Cresce muito mais.
- quadruplica | Ainda é pouco.
+ cresce 16 vezes | Certo: $1/d^4$.
:::
