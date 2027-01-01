---
lead: Até aqui os átomos estavam pregados. Se a energia muda quando eles se mexem, existe uma força, e o computador pode segui-la até o fundo do vale. Desse passeio saem a rede, a dureza e as frequências de vibração do material.
- entender por que as forças saem quase de graça
- relaxar uma estrutura e saber quando parar
- obter a rede e o módulo volumétrico de uma curva de energia
- calcular uma frequência de vibração com três energias
---
## Forças sem repetir o cálculo

Uma célula com 50 átomos tem 150 coordenadas. Se cada componente da força pedisse um cálculo novo, seria inviável. O teorema de Hellmann e Feynman salva: Richard Feynman publicou a sua versão em 1939, ainda estudante [@feynman1939].

:::steps Por que a densidade não precisa responder
1. A energia depende da posição por dois caminhos: $E(\lambda) = \langle\psi_\lambda\vert\hat H_\lambda\vert\psi_\lambda\rangle$.
? O operador muda, e o estado muda junto.
2. Derive. Os dois termos com $\partial\psi$ somam $E\,\partial_\lambda\langle\psi\vert\psi\rangle$.
? Porque $\hat H\vert\psi\rangle = E\vert\psi\rangle$ dos dois lados.
3. A norma vale sempre 1, e a sua derivada é zero.
? Sobra $dE/d\lambda = \langle\psi\vert\partial_\lambda\hat H\vert\psi\rangle$.
:::

Aplicado aos núcleos, isso dá uma força que é pura eletrostática: a nuvem puxa, os outros núcleos empurram.

:::eq hf-force

**Todas** as forças saem de um único cálculo, e por isso relaxar 50 átomos é possível. O mesmo truque dá a tensão, a derivada em relação ao tamanho da célula, na forma obtida por Ole Nielsen e Richard Martin em 1983 [@nielsen1983].

:::care Quando a base anda junto
Se as funções de base estão presas aos átomos, o passo 3 falha: mover o átomo move a base. Surge uma correção, estudada por Péter Pulay em 1969 [@pulay1969]. Ondas planas não têm esse termo nas forças. Mas o têm quando a **célula** muda: com corte fixo, o número de ondas muda, e a pressão sai errada. É a tensão de Pulay, e a cura é subir o corte e refazer o cálculo na célula final.
:::

## Descer o vale

Relaxar é repetir: calcule as forças, mova os átomos um pouco a favor delas, calcule de novo. Algoritmos como o BFGS aprendem a curvatura do vale pelo caminho. O FIRE, de Erik Bitzek e colegas, solta os átomos como uma bola com freio inteligente, que para sempre que ela começa a subir [@bitzek2006].

Pare quando a maior força ficar abaixo de um limite, tipicamente de 0,01 a 0,03 eV/Å para energias, e dez vezes menos para vibrações. E lembre:

- **Força zero não é mínimo.** No alto de um morro ela também é zero. Se você partir de uma posição simétrica, a simetria impede os átomos de sair.
- **O mínimo é local.** Partir de estruturas diferentes é obrigação, e não capricho.

:::try Empurre antes de soltar
Desloque os átomos por algo como 0,02 Å ao acaso antes de relaxar. Se eles voltarem à posição simétrica, ela é estável. Se fugirem, você acaba de descobrir uma distorção.
:::

## A rede e a dureza

Para um cristal cúbico, basta uma curva: a energia para vários volumes. A forma usada para ajustá-la vem de Francis Birch, um geofísico interessado no interior da Terra [@birch1947]:

:::eq birch

:::sim eosfit

O [[bulk-modulus|módulo volumétrico]] $B_0$ mede quanta pressão é preciso para comprimir: é a curvatura do fundo do vale. Compare com o experimento.

| Silício | LDA | PBE | medido |
| --- | --- | --- | --- |
| $a_0$ (Å) | 5,402 | 5,476 | 5,431 |
| $B_0$ (GPa) | 94 | 87 | 98 |

A LDA cola demais e encolhe a rede em 0,5%. A PBE cola de menos e a estica em 0,8%. Essa dupla de sinais aparece em quase todo sólido, e a revisão de Jörg Neugebauer e Tilmann Hickel a apresenta como regra prática [@neugebauer2013]. Os valores medidos são os da base de semicondutores do Instituto Ioffe [@ioffesim].

:::care Zero kelvin e sem vibrar
O cálculo congela os núcleos. O experimento é feito a 300 K, com átomos que tremem até no zero absoluto, o que dilata a rede um pouco. Ao comparar no nível de 0,1%, essa correção conta.
:::

## Entortar em vez de apertar

Deforme a célula, leia a tensão, e a razão entre as duas é uma constante elástica. Um cristal cúbico tem três. Fizemos o silício em LDA, com deformações de 0,4%:

| Constante (GPa) | calculada | medida |
| --- | --- | --- |
| $C_{11}$ | 160 | 166 |
| $C_{12}$ | 61 | 64 |
| $C_{44}$, átomos presos | 104 | |
| $C_{44}$, átomos soltos | 77 | 80 |

As duas últimas linhas são a lição. No cisalhamento, os dois átomos da célula se ajeitam por dentro e aliviam a tensão. Esquecer de relaxá-los erra 30%. O cristal cúbico é estável quando $C_{11} > \vert C_{12}\vert$, $C_{11}+2C_{12} > 0$ e $C_{44} > 0$. Félix Mouhat e François-Xavier Coudert listaram as condições certas para as outras simetrias, onde a literatura traz versões erradas [@mouhat2014].

## Uma vibração com três energias

Perto do fundo, todo vale é uma parábola, e uma parábola é uma mola. Desloque os átomos segundo um modo de vibração, meça a curvatura e você tem a frequência. É o método do **fônon congelado**.

:::eq frozen-phonon

:::steps O fônon óptico do silício, à mão
1. Mudamos a distância entre os átomos em $u = \pm0{,}01871\ \mathrm{\AA}$ na direção da ligação. A energia subiu 2,296 meV ao esticar e 2,384 meV ao comprimir.
? Esticar e comprimir não custam o mesmo. Somar os dois lados elimina o termo cúbico.
2. $K = (2{,}384 + 2{,}296)\times10^{-3}/0{,}01871^2 = 13{,}37\ \mathrm{eV/\AA^2} = 214\ \mathrm{N/m}$.
? Cada lado vale $\tfrac12Ku^2$, e os dois juntos, $Ku^2$.
3. A massa é a reduzida: $\mu = 28{,}09/2$ unidades de massa atômica $= 2{,}332\times10^{-26}\ \mathrm{kg}$.
? Os dois átomos se movem em sentidos opostos.
4. $\omega = \sqrt{K/\mu} = 9{,}58\times10^{13}\ \mathrm{s^{-1}}$, ou 15,3 THz, ou 509 cm⁻¹.
? O espalhamento Raman mede 520 cm⁻¹ a 300 K [@parker1967]. Erramos 2%.
:::

:::check Duas contas, um número
Repetimos por um caminho sem relação com esse: a teoria de perturbação, que calcula a resposta da densidade ao deslocamento [@baroni2001]. Deu 509,6 cm⁻¹, contra 508,8 do fônon congelado. Quando dois métodos diferentes concordam, os erros de digitação e de unidade estão descartados.
:::

Para as vibrações com qualquer comprimento de onda há duas estradas: a resposta linear, na revisão de Stefano Baroni e colegas [@baroni2001], e supercélulas com átomos deslocados, que programas como o Phonopy automatizam [@togo2015]. Se alguma frequência sair **imaginária**, a curvatura é negativa: você está no alto de um morro.

## Exercícios

1. Uma relaxação terminou com força máxima de 0,005 eV/Å e uma frequência imaginária. O que aconteceu?
2. Com $B_0 = 98$ GPa, que pressão encolhe o volume do silício em 1%?
3. A mesma mola com germânio, de massa 72,6: que frequência você prevê?

:::deep Respostas
1. A simetria segurou os átomos em um ponto de sela. Desloque-os segundo esse modo e relaxe de novo.
2. Cerca de $98\times0{,}01 = 0{,}98$ GPa, dez mil atmosferas.
3. $509\times\sqrt{28{,}09/72{,}6} = 317$ cm⁻¹. A diferença para o valor medido diz quanto a mola do germânio é mais mole.
:::

## Teste o que ficou

:::quiz
? Por que as forças saem de um só cálculo?
- Porque são pequenas | O tamanho não importa.
+ Porque a mudança do estado não contribui em primeira ordem | Certo. É o teorema de Hellmann e Feynman.
- Porque os núcleos são clássicos | Isso não daria todas de uma vez.
? A sua PBE deu uma rede 0,8% maior que a medida. O cálculo está errado?
+ Provavelmente não: é o erro típico do funcional | Isso. Confira a convergência e relate.
- Sim, falta corte | Se estiver convergido, mais corte não muda nada.
- Sim, use a rede medida e esconda | Usar a medida é legítimo; esconder, não.
? O que uma frequência imaginária diz?
- Que o programa falhou | Pode ser falta de convergência, mas em geral há física ali.
- Que o modo não existe | O modo existe, e a estrutura foge por ele.
+ Que a estrutura não é um mínimo | Sim. A energia desce ao seguir aquele modo.
:::
