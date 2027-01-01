---
lead: A equação que descreve qualquer material cabe em uma linha. Resolvê-la para um grão de areia é impossível, e vai continuar sendo. Este capítulo mostra o tamanho do problema e as duas primeiras maneiras de contorná-lo.
- escrever o hamiltoniano completo de um material
- explicar por que os núcleos podem ficar parados
- derivar as ideias de Hartree e de Hartree-Fock
- dizer o que é correlação, com números
---
## Tudo em uma linha

Um material é feito de núcleos e elétrons que se atraem e se repelem pela lei de Coulomb. Nada mais entra na conta, a não ser a relatividade dos átomos pesados. Em unidades atômicas ($\hbar = m_e = e = 4\pi\varepsilon_0 = 1$, energia em hartree, distância em raios de Bohr), a parte dos elétrons é

:::eq electron-h

Os dois primeiros termos são fáceis: cada elétron por si. O terceiro liga todos com todos, e é ele que estraga a festa.

:::check
A função de onda de $N$ elétrons depende de $3N$ coordenadas. Guarde-a em uma malha grosseira, com 10 pontos por eixo. Um átomo de silício tem 14 elétrons: $10^{42}$ números. A Terra tem cerca de $10^{50}$ átomos. Walter Kohn, no seu discurso do Nobel, chamou isso de muro exponencial [@kohn1999].
:::

## Os núcleos quase não se mexem

Um próton pesa 1836 vezes mais que um elétron. Enquanto o núcleo dá um passo, os elétrons já se rearrumaram. A [[born-oppenheimer|aproximação de Born-Oppenheimer]] separa o problema em dois: congele os núcleos em posições $\mathbf{R}$, ache a energia dos elétrons $E(\mathbf{R})$, e depois use $E(\mathbf{R})$ como o relevo em que os núcleos se movem.

Esse relevo dá quase tudo o que se quer de um cristal. O fundo do vale é a estrutura, a inclinação são as forças, a curvatura são as vibrações.

:::care Quando os núcleos não obedecem
A separação falha quando dois níveis eletrônicos quase se tocam, como em muitas reações com luz. E o hidrogênio é tão leve que a sua energia de ponto zero, de décimos de eV, pode mudar resultados.
:::

## Hartree: cada um na média dos outros

Em 1928, Douglas Hartree propôs trocar a repulsão exata por uma média. Cada elétron sente a nuvem dos outros, como se ela estivesse parada. A DFT usa a versão mais simples, com a nuvem $n(\mathbf{r})$ de todos, o próprio elétron incluído:

:::eq hartree-pot

Mas a nuvem é feita pelos próprios elétrons que se quer achar. A saída é girar: chute uma densidade, calcule o potencial, resolva, obtenha outra densidade e repita até ela parar de mudar. É o [[self-consistency|ciclo autoconsistente]], e todo programa de DFT ainda faz exatamente isso.

## Hartree-Fock: um determinante

Hartree esqueceu Pauli. Vladimir Fock e John Slater consertaram: use um determinante de Slater e procure, com o princípio variacional, os orbitais que dão a menor energia. Aparece um termo novo, a troca, que afasta elétrons de mesmo spin, como você viu em {ch:identical-particles}.

:::eq hf-energy

Repare em um detalhe que vai importar muito. Nas somas, o termo $a = b$ de $J$ é um elétron repelindo a si mesmo, um absurdo. Mas $J_{aa} = K_{aa}$, e os dois se cancelam. Hartree-Fock não tem [[self-interaction]]. Os funcionais comuns de DFT têm.

## O que sobra se chama correlação

$E_c = E_{\text{exata}} - E_{HF}$. No átomo de hélio: Hartree-Fock dá $-2{,}862$ hartree, o exato é $-2{,}904$, e a correlação é $-0{,}042$ hartree [@burkeabc]. É 1,4% do total. Parece desprezível. São 1,1 eV, um quarto de uma ligação química.

:::steps Quanto custa errar a correlação
1. Calculamos com o PySCF a energia para separar moléculas em átomos. Em Hartree-Fock: H₂, 3,63 eV; N₂, 4,97 eV; O₂, 1,41 eV; F₂, $-1{,}61$ eV.
? Base def2-TZVPP, geometrias experimentais.
2. Os valores de referência são 4,75; 9,91; 5,22 e 1,66 eV [@mgae109].
? Hartree-Fock perde metade da ligação do nitrogênio e diz que o flúor não existe.
3. A lição: a correlação é pequena no total e enorme nas diferenças, e só as diferenças importam.
? As energias totais de N₂, O₂ e F₂ têm milhares de eV. Uma ligação tem poucos.
:::

:::sim h2curve

Estique o H₂. Perto do mínimo, Hartree-Fock erra por 1 eV. Longe, erra por mais de 6. Um único determinante com dois elétrons no mesmo orbital insiste em que, metade das vezes, os dois estão no mesmo átomo, mesmo a uma distância enorme. É correlação forte, a mesma do modelo de Hubbard com $U \gg t$. A PBE vai melhor, mas também termina 2,2 eV acima. Guarde esta figura.

:::idea Dois caminhos
A partir daqui há duas estradas. Uma melhora a função de onda, somando determinantes: é a química quântica, precisa e cara. A outra abandona a função de onda e trabalha com a densidade. É a DFT, e é o assunto dos próximos capítulos.
:::

## Exercícios

1. Quantas coordenadas tem a função de onda dos elétrons de uma célula de silício, com 2 átomos?
2. Escreva a energia de Hartree-Fock do hélio em termos de $h_1$ e $J_{11}$.
3. Por que Hartree-Fock é exato para o átomo de hidrogênio?

:::deep Respostas
1. 28 elétrons, 84 coordenadas, mais 28 spins.
2. $E = 2h_1 + J_{11}$: a soma dá $\tfrac12(4J_{11} - 2K_{11})$, com $K_{11} = J_{11}$.
3. Com um elétron só não há correlação, e a troca cancela a autointeração por completo.
:::

## Teste o que ficou

:::quiz
? O que o ciclo autoconsistente procura?
+ Uma densidade que gera o potencial que gera a própria densidade | Certo. É um ponto fixo.
- A posição dos núcleos | Eles estão parados durante o ciclo.
- O funcional exato | O funcional é escolhido antes.
? O que é a energia de correlação?
- A repulsão entre os elétrons | A maior parte dela está em Hartree.
- A energia de troca | Hartree-Fock já inclui a troca exata.
+ O que falta ao melhor determinante único | Isso. É sempre negativa ou zero.
? Por que se pode tratar os núcleos como parados?
- Porque a temperatura é zero | Vale também a quente.
+ Porque são milhares de vezes mais pesados que os elétrons | Sim. Os elétrons se ajustam muito antes.
- Porque têm carga positiva | A carga não explica a lentidão.
:::
