---
lead: Pegue um elétron livre e ligue um potencial minúsculo com o período da rede. Quase nada acontece, exceto em alguns valores de k. Ali a onda reflete em cada átomo, os reflexos se somam, e uma faixa de energias desaparece. É a difração de Bragg, vista de dentro.
- desenhar a parábola livre dobrada na primeira zona
- calcular o gap a partir de uma componente do potencial
- explicar o gap com duas ondas paradas
- dizer quando a aproximação falha
---
## Dobrar a parábola

Um elétron livre tem energia $\hbar^2k^2/2m$. Pelo teorema de Bloch, $\mathbf{k}$ e $\mathbf{k}+\mathbf{G}$ são o mesmo rótulo. Então cada pedaço da parábola que sai da primeira zona pode ser trazido de volta, deslocado por um $\mathbf{G}$. O resultado é um zigue-zague de ramos que se cruzam nas beiradas e no centro. Ainda não há cristal nenhum, só outra maneira de desenhar.

Agora ligue o potencial. Ele tem o período da rede, e portanto só contém ondas de vetor $\mathbf{G}$. A de número $\mathbf{G}$ tem força $V_{\mathbf{G}}$ e liga o estado $\mathbf{k}$ ao $\mathbf{k}-\mathbf{G}$. É o mesmo problema de dois níveis do capítulo {ch:matrices}:

:::eq two-waves

Longe da beirada, as duas energias livres são muito diferentes, e o acoplamento quase não faz efeito. Onde os ramos se cruzam, elas são iguais, e **qualquer** acoplamento as separa. O cruzamento vira um [[avoided-crossing|cruzamento evitado]], com abertura

$E_g = 2|V_{\mathbf{G}}|$ [@tongssp].

:::sim nearfree

Aumente $U$ devagar. A parábola quase não muda no meio da zona e se parte na beirada. Com $U = 0{,}15$, a conta com nove ondas dá um gap de 0,300, e a fórmula de duas ondas, 0,300 também.

:::steps Um gap em elétron-volts
1. Rede com $a = 0{,}3\ \mathrm{nm}$. A beirada fica em $k = \pi/a$, e ali $E_1 = \hbar^2\pi^2/2ma^2 = 4{,}18\ \mathrm{eV}$.
? É a escala natural de energia: alguns elétron-volts, como nos metais.
2. Um potencial $V(x) = 2U\cos(2\pi x/a)$ com $U = 0{,}5\ \mathrm{eV}$ tem uma só componente, $V_G = U$.
? O cosseno é a soma de duas exponenciais, cada uma com metade da amplitude.
3. O gap é $2U = 1\ \mathrm{eV}$, entre 3,68 e 4,68 eV.
? Um potencial fraco, de um oitavo da energia do elétron, já proíbe uma faixa quase do tamanho do gap do silício.
4. O próximo gap, em $k = 0$ e $4E_1$, é muito menor: a componente $V_{2G}$ é zero.
? Ele só aparece em segunda ordem. Cada gap é a impressão digital de uma componente do potencial.
:::

## Por que o gap existe

Na beirada, a onda de $k = \pi/a$ tem comprimento $2a$. O reflexo em cada átomo volta em fase com o do vizinho: é a condição de Bragg do capítulo {ch:diffraction} [@bragg1913]. A onda não consegue seguir. Ela e o seu reflexo, em partes iguais, formam ondas paradas, e só há duas maneiras de combiná-las.

Em uma, a densidade se acumula **sobre** os átomos, onde o elétron é atraído. Em outra, **entre** eles. As duas têm a mesma energia cinética e energias potenciais diferentes. A diferença é o gap. O gráfico de baixo da simulação mostra as duas: o estado inferior tem os máximos nos pontos, que são os átomos, e o superior tem ali os seus zeros.

:::care O sinal do potencial
Se você trocar o sinal de $V_{\mathbf{G}}$, o gap não muda, mas os dois estados trocam de lugar: o que se acumula entre os átomos passa para baixo. As energias sozinhas não dizem qual é qual. Para saber, é preciso olhar as funções de onda.
:::

## Em três dimensões

A beirada da zona é uma superfície, e a cada face corresponde um $\mathbf{G}$ com o seu gap. Um elétron pode encontrar um gap em uma direção e, com a mesma energia, passar livre em outra. Por isso nem todo cristal com gaps nas beiradas é isolante: **só há gap de verdade se as faixas proibidas de todas as direções tiverem um pedaço em comum.**

O sódio e o alumínio são os exemplos clássicos em que tudo isso funciona. As bandas medidas são parábolas quase perfeitas, com pequenos degraus nas beiradas. Isso intriga: perto do núcleo a atração é enorme. Como o potencial pode ser fraco? Os elétrons internos já ocupam aquela região, e o princípio de Pauli mantém os outros fora dela. O efeito somado, chamado pseudopotencial, é suave. O capítulo {ch:plane-waves} usa essa ideia para fazer DFT com poucas ondas.

:::deep Ver a banda com luz
Um fóton de energia conhecida arranca um elétron do cristal. Medindo a energia e o ângulo com que ele sai, descobre-se a energia e o $\mathbf{k}$ que ele tinha lá dentro. É a fotoemissão com resolução em ângulo, ou ARPES, hoje a maneira mais direta de fotografar bandas [@sobota2021]. Os degraus na beirada da zona aparecem na imagem.
:::

## Quando a conta falha

A aproximação de duas ondas vale se $|V_{\mathbf{G}}|$ é pequeno perto da distância até o próximo ramo. Na simulação, com $U = 0{,}40$, o gap ainda segue a fórmula, mas a banda de baixo inteira afundou, inclusive no centro da zona, longe de qualquer beirada. Com potenciais mais fortes, nem o gap obedece. A saída é incluir mais ondas: a matriz cresce, e o computador resolve. Feito com cuidado, esse é o método de ondas planas, usado nos programas de DFT.

Do lado oposto, elétrons $d$ e $f$ vivem tão perto dos núcleos que ondas planas são um péssimo ponto de partida. Para eles, é melhor começar dos átomos. É o assunto da próxima parte.

:::check
Um cristal unidimensional com $a = 0{,}4\ \mathrm{nm}$ tem um gap de 0,8 eV na beirada da primeira zona. Qual a componente do potencial? $V_G = 0{,}4\ \mathrm{eV}$, com $G = 2\pi/a = 15{,}7\ \mathrm{nm^{-1}}$. A energia livre ali é $2{,}35\ \mathrm{eV}$, e então as bandas terminam perto de 1,95 e começam perto de 2,75 eV.
:::

## Teste o que ficou

:::quiz
? Por que um potencial fraco muda muito a energia na beirada da zona e quase nada no meio dela?
+ Porque na beirada dois estados livres têm a mesma energia | Certo. Estados iguais se misturam com qualquer acoplamento.
- Porque o potencial é maior na beirada | O potencial está no espaço, não em $k$. Ele é o mesmo.
- Porque o elétron está parado na beirada | É consequência, não a causa.
? O que decide o tamanho do gap em uma face da zona?
- A massa do elétron | Ela fixa a posição em energia, não a abertura.
+ A componente do potencial com aquele vetor $\mathbf{G}$ | Isso. O gap é o dobro dela.
- O número de elétrons | Ele decide quem está ocupado, não a estrutura das bandas.
? Um cristal tem gap em todas as faces da zona. Ele é isolante?
- Sim, sempre | Faixas proibidas em energias diferentes não formam um gap comum.
- Não, nunca | Pode ser, se as faixas tiverem um pedaço em comum e o número de elétrons for o certo.
+ Só se as faixas proibidas tiverem energias em comum, e os elétrons encherem bandas inteiras | Certo. São duas condições.
:::
