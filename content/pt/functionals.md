---
lead: Só falta uma peça, e ninguém a conhece por inteiro. Há mais de 400 aproximações publicadas. Este capítulo explica as famílias, o que cada uma acerta e como escolher sem cair na tentação de escolher a que dá o resultado desejado.
- explicar a LDA, a GGA, a meta-GGA e os híbridos
- prever o sinal do erro de cada família em redes e ligações
- reconhecer o erro de autointeração
- escolher um funcional e justificar por escrito
---
## LDA: cada ponto por si

A biblioteca aberta Libxc reúne essas centenas de fórmulas em um só lugar [@libxc]. Comecemos pela mais simples.

Existe um sistema para o qual $E_{xc}$ é conhecida quase com exatidão: um gás de elétrons de densidade uniforme. David Ceperley e Berni Alder a calcularam em 1980, com simulações de Monte Carlo [@ceperley1980]. A aproximação local da densidade, a [[lda]], faz o óbvio: em cada ponto do material, use o valor do gás uniforme com aquela densidade.

:::eq lda-eq

:::deep De onde vem o expoente 4/3
No gás uniforme, a única distância é o espaço entre elétrons, $r_s \propto n^{-1/3}$. A troca é uma energia de Coulomb, e vai com $1/r_s \propto n^{1/3}$ por elétron. Há $n$ elétrons por volume, logo a energia por volume vai com $n^{4/3}$. A constante, $\tfrac34(3/\pi)^{1/3}$, sai da integral de troca de ondas planas. O potencial é a derivada: $v_x = -(3n/\pi)^{1/3}$.
:::

Um átomo não tem nada de uniforme, e era de se esperar um desastre. Não é. Para o silício, a LDA dá a rede com erro de 0,5%. Ela funciona melhor do que merece porque obedece a regras exatas: o buraco em volta de cada elétron tira exatamente um elétron.

## GGA: olhar para a inclinação

O passo seguinte é olhar também para a rapidez com que a densidade varia. A [[gga]] mais usada em sólidos é a PBE, de John Perdew, Kieron Burke e Matthias Ernzerhof, de 1996. Todos os seus parâmetros vêm de condições exatas, e nenhum de ajuste a experiências [@pbe1996]:

:::eq pbe-eq

:::sim enhance

A PBE deixa mais barato ter bordas na densidade. Átomos separados têm mais bordas que uma molécula ou um cristal, e por isso ela enfraquece as ligações que a LDA exagera. Às vezes enfraquece demais. A PBEsol reduz o $\mu$ e acerta melhor as redes de sólidos, à custa das energias de moléculas [@pbesol2008].

| Silício, calculado aqui | LDA | PBE | medido |
| --- | --- | --- | --- |
| $a$ (Å) | 5,402 | 5,476 | 5,431 |
| $B$ (GPa) | 94 | 87 | 98 |
| gap (eV) | 0,50 | 0,64 | 1,17 |

## Mais ingredientes

Perdew comparou o caminho a uma escada de Jacó: cada degrau usa mais informação, custa mais e chega mais perto do céu da precisão.

| Degrau | Usa | Exemplos | Custo |
| --- | --- | --- | --- |
| 1. LDA | $n$ | LDA | 1 |
| 2. GGA | $n, \nabla n$ | PBE, PBEsol | 1 |
| 3. meta-GGA | e a densidade de energia cinética | SCAN, r²SCAN | alguns |
| 4. híbridos | e os orbitais ocupados | PBE0, HSE06 | dezenas ou mais |

A SCAN obedece a todas as 17 condições exatas conhecidas que um funcional desse degrau pode obedecer [@scan2015], e a r²SCAN a torna mais fácil de convergir [@r2scan2020]. Os [[hybrid-functional|híbridos]] trocam uma parte da troca aproximada pela de Hartree-Fock. Na PBE0, um quarto [@pbe0]. Na HSE, esse quarto só vale a curta distância, o que torna a conta viável em sólidos [@hse2003]:

:::eq hybrid-eq

:::steps Sete moléculas, sete métodos
1. Calculamos com o PySCF a energia de separar em átomos H₂, N₂, O₂, F₂, H₂O, CH₄ e CO.
? As mesmas geometrias e a mesma base para todos, para que só o método mude.
2. Erro médio, sem sinal, contra valores de referência [@mgae109]: Hartree-Fock 3,5 eV; LDA 1,5; PBEsol 0,80; PBE 0,42; SCAN 0,19; PBE0 0,18; B3LYP 0,09.
? A escada aparece. Mas B3LYP foi ajustado a moléculas como estas, e isso não prova que seja o melhor para um metal.
3. O sinal importa: Hartree-Fock liga de menos em todas; a LDA, de mais em todas.
? É por isso que misturar os dois funciona.
:::

## Três doenças conhecidas

**Autointeração.** No simulador de H₂⁺ de {ch:many-body}, há um elétron só. Mesmo assim, a PBE erra por 2,2 eV, para baixo, quando a molécula se separa: com meio elétron em cada lado, a troca aproximada desconta mais do que a repulsão do elétron consigo mesmo, e a divisão sai barata demais. Perdew e Alex Zunger propuseram em 1981 uma correção que subtrai isso orbital por orbital [@perdewzunger1981]. Os funcionais comuns espalham demais os elétrons, e o defeito pesa em estados d, f, defeitos e transferência de carga [@cohen2008].

**Correlação forte.** A separação do H₂. Volta em {ch:gap-problem}.

**Dispersão.** Duas camadas de grafite se atraem porque as flutuações de uma respondem às da outra. Nenhum funcional local vê isso, já que as nuvens mal se tocam. As saídas são somar um termo $-C_6/R^6$, como o D3 de Stefan Grimme [@grimme2010], ou usar funcionais não locais como a vdW-DF [@vdwdf2004].

## Como escolher

- **Rede e estabilidade de um sólido comum:** PBEsol ou r²SCAN. A PBE, se você precisa comparar com a literatura.
- **Camadas, moléculas sobre superfícies:** some dispersão, sempre.
- **Gap e níveis de defeitos:** HSE06 ou GW.
- **Óxidos de metais de transição:** DFT+U ou híbrido, e diga qual U e por quê.

:::care Escolha antes de ver o resultado
Rodar dez funcionais e publicar o que bateu com a experiência não é prever, é escolher a dedo. Decida pelo que se sabe de materiais parecidos, teste um segundo funcional e relate os dois. A diferença entre eles é a sua melhor estimativa de incerteza.
:::

:::story Energia certa, densidade errada
Em 2017, um grupo testou 128 funcionais em átomos e viu que as densidades melhoraram até o começo dos anos 2000 e depois pioraram, quando a moda passou a ser ajustar muitos parâmetros só à energia [@medvedev2017]. Em 2021, a DeepMind treinou uma rede neural, a DM21, com sistemas de carga fracionária, para atacar justamente a autointeração e a correlação forte [@dm21]. A busca segue aberta, e uma discussão entre muitos especialistas resume os rumos [@teale2022].
:::

## Exercícios

1. Pela tabela do silício, qual será o sinal do erro da LDA e da PBE para a rede do alumínio?
2. Calcule $F_x$ da PBE em $s = 1$ e o limite para $s$ grande.
3. Por que misturar troca de Hartree-Fock aumenta o gap?

:::deep Respostas
1. A LDA costuma dar redes pequenas, e a PBE, um pouco grandes. É tendência, não lei.
2. $1 + 0{,}804 - 0{,}804/(1 + 0{,}2195/0{,}804) = 1{,}172$. O limite é $1{,}804$.
3. Os elétrons ocupados deixam de se repelir a si mesmos, e as suas energias descem. As vazias não têm esse desconto.
:::

## Teste o que ficou

:::quiz
? Um colega diz que PBE é "sem parâmetros empíricos". O que isso quer dizer?
- Que é exata | Ela erra o gap do silício quase pela metade.
+ Que os números vêm de condições teóricas, e não de ajuste a medidas | Certo. Isso não garante o acerto.
- Que não tem números | Tem: μ e κ, por exemplo.
? Você calcula a distância entre camadas do grafite com PBE pura, e elas quase não se ligam. O que falta?
- Mais pontos k | Não muda a física que falta.
- Spin-órbita | Ele é minúsculo no carbono.
+ As forças de dispersão | Isso. Some D3 ou use um funcional não local.
? Dois funcionais dão 5,40 e 5,48 Å. O que você relata?
+ Os dois, com o nome de cada um, e a diferença como incerteza | Sim. É honesto e útil.
- Só o mais perto da medida | Isso esconde o erro do método.
- A média | A média de dois erros não é uma teoria.
:::
