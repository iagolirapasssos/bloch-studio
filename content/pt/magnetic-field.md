---
lead: Cargas paradas fazem campo elétrico. Cargas em movimento fazem também outra coisa, que só age sobre quem se move e sempre de lado. Com isso se fazem motores, ímãs de ressonância e a física dos elétrons em campo.
- calcular o movimento de uma carga em um campo magnético
- achar o campo de fios, espiras e solenoides
- usar o potencial vetor
- separar B, H e M dentro de um material
---
## A força que empurra de lado

:::eq lorentz-f

A parte magnética é perpendicular à velocidade. Por isso ela **não faz trabalho**: muda a direção e nunca a energia. Em um campo uniforme, a carga gira em círculo, e a frequência não depende da velocidade. Para um elétron em 1 T, $f = \dfrac{eB}{2\pi m} = 28{,}0\ \mathrm{GHz}$. Mais rápido quer dizer círculo maior, no mesmo tempo. Foi o que permitiu os primeiros cíclotrons, e é o que dá a massa efetiva dos elétrons em um semicondutor.

Somada sobre as cargas de um fio, a força é $I\,d\mathbf{l}\times\mathbf{B}$. Somada sobre os elétrons de uma placa, dá o [[hall-effect]] do capítulo {ch:drude}.

## O campo das correntes

Cada pedaço de corrente contribui com a lei de Biot-Savart [@osmag]:

:::eq biot-savart

Para um fio reto e longo, a soma dá círculos em volta do fio. A 1 cm de um fio com 10 A, $B = \dfrac{\mu_0I}{2\pi r} = \dfrac{1{,}26\times10^{-6}\times10}{2\pi\times0{,}01} = 0{,}2\ \mathrm{mT}$, umas quatro vezes o campo da Terra. No eixo de uma espira de raio $R$, $B(z) = \dfrac{\mu_0IR^2}{2(R^2 + z^2)^{3/2}}$.

:::sim emcoils

Ponha a distância em 10 cm, igual ao raio. A curvatura no centro some, e o campo fica plano: é o par de Helmholtz. Inverta uma corrente e o campo vira uma rampa, zero no meio. Esse segundo arranjo prende átomos frios e desloca a fatia de uma ressonância magnética.

## A lei de Ampère

Assim como Coulomb vira Gauss, Biot-Savart vira duas leis locais:

:::eq ampere-eq

Com simetria, a primeira entrega o campo sem integrais. Dentro de um solenoide comprido com $n$ voltas por metro, $B = \mu_0nI$: com 1000 voltas por metro e 5 A, 6,3 mT. Fora, quase nada.

A segunda diz que não há cargas magnéticas. Parta um ímã ao meio e terá dois ímãs. Ninguém encontrou um [[magnetic-monopole|monopolo]] elementar, e em {ch:em-field-theory} você verá por que os físicos continuam procurando.

## O potencial vetor

Como $\nabla\cdot\mathbf{B} = 0$, sempre existe um $\mathbf{A}$ com $\mathbf{B} = \nabla\times\mathbf{A}$. Ele não é único: somar um gradiente não muda nada. Com a escolha $\nabla\cdot\mathbf{A} = 0$, cada componente obedece a uma equação de Poisson, e a solução imita a do potencial elétrico [@tongem]:

$$\mathbf{A}(\mathbf{r}) = \frac{\mu_0}{4\pi}\int\frac{\mathbf{J}(\mathbf{r}')}{|\mathbf{r} - \mathbf{r}'|}\,d^3r'$$

Na física clássica ele parece só um atalho. Na quântica, é ele que entra no hamiltoniano, pela substituição do capítulo {ch:dirac-equation}.

De longe, qualquer circuito pequeno vira um dipolo, com [[magnetic-moment]] $\mathbf{m}$ igual a corrente vezes área:

$$\mathbf{B}_{\mathrm{dip}} = \frac{\mu_0}{4\pi r^3}\left[3(\mathbf{m}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}} - \mathbf{m}\right], \qquad U = -\mathbf{m}\cdot\mathbf{B}$$

## Ímãs e matéria

Um elétron girando em uma órbita é uma espira minúscula. O spin dele também tem momento magnético, e esse número é a grandeza de uma partícula elementar medida com mais precisão: $g/2 = 1{,}001\,159\,652\,180\,59(13)$, em magnétons de Bohr [@fan2023].

Somando os momentos por volume, chega-se à magnetização $\mathbf{M}$. Ela equivale a uma corrente presa, $\nabla\times\mathbf{M}$, que se junta ao campo:

:::eq h-eq

| | Dentro de um solenoide com ferro | Dentro de um ímã de barra, sem corrente |
|---|---|---|
| $\mathbf{H}$ | fixado pela corrente | aponta contra $\mathbf{M}$ |
| $\mathbf{B}$ | enorme, quase todo de $\mathbf{M}$ | aponta a favor de $\mathbf{M}$ |

No ferro saturado, $M_s = 1{,}71\times10^6\ \mathrm{A/m}$, e $\mu_0M_s = 1{,}26\times10^{-6}\times1{,}71\times10^6 = 2{,}15\ \mathrm{T}$. Para passar muito disso, só com correntes enormes ou supercondutores. De onde vem o alinhamento dos spins é assunto do capítulo {ch:magnetism}: não é a força entre ímãs, que é fraca demais, e sim a troca quântica.

:::care Qual é o campo magnético, B ou H?
O que desvia um elétron e induz tensão é $\mathbf{B}$. $\mathbf{H}$ é útil porque é ele que a corrente do laboratório controla. Nos gráficos de histerese, o eixo horizontal é $H$ por essa razão.
:::

## Exercícios

1. Dois fios paralelos levam correntes no mesmo sentido. Eles se atraem ou se repelem? Qual é a força por metro com 1 A em cada um, a 1 m?
2. Ache o campo dentro de um fio grosso de raio $a$ com corrente uniforme.
3. Mostre que um campo elétrico $E$ e um magnético $B$ cruzados deixam passar reto só as cargas com $v = E/B$.

:::deep Respostas
1. Atraem-se, com $\mu_0/2\pi = 2\times10^{-7}\ \mathrm{N/m}$. Foi a definição do ampère até 2019.
2. $B = \mu_0Ir/2\pi a^2$, e cresce em linha reta até a superfície.
3. A força total é $q(E - vB)$, zero só nessa velocidade, qualquer que seja a carga.
:::

## Teste o que ficou

:::quiz
? Um campo magnético constante pode acelerar um elétron até energias maiores?
- Sim, se for forte | A intensidade não muda a direção da força.
+ Não, a força é sempre perpendicular à velocidade | Certo. Ele só curva.
- Só se o elétron partir do repouso | Parado, ele nem sente a força.
? Você dobra a velocidade de um elétron em um campo uniforme. O tempo de uma volta
- cai pela metade | O círculo também dobra.
+ não muda | Isso, enquanto a velocidade for baixa diante da luz.
- dobra | Raio e velocidade crescem juntos.
? Dentro de um ímã de barra permanente, sem corrente nenhuma, $\mathbf{H}$
- é zero | Não há corrente livre, mas $\mathbf{M}$ termina nas pontas.
- aponta como $\mathbf{M}$ | É $\mathbf{B}$ que faz isso.
+ aponta contra $\mathbf{M}$ | Sim. É o campo desmagnetizante.
:::
