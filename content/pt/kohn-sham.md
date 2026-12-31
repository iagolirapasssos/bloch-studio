---
lead: Em 1964, um teorema de uma página mostrou que a densidade de elétrons, uma função de três coordenadas, contém tudo. No ano seguinte, um truque a tornou calculável. É a base de dezenas de milhares de artigos por ano.
- enunciar e provar o teorema de Hohenberg e Kohn
- escrever as equações de Kohn-Sham e explicar cada termo
- seguir o ciclo autoconsistente de um átomo de verdade
- dizer o que os autovalores são e o que não são
---
## A densidade sabe tudo

A densidade $n(\mathbf{r})$ diz quantos elétrons há, em média, em cada ponto. Olhe para a densidade de uma molécula. Ela tem picos nos núcleos, e assim você sabe onde eles estão. A bicudez de cada pico diz a carga do núcleo. A soma diz o número de elétrons. Com isso, você escreve o hamiltoniano, e o hamiltoniano determina tudo.

Pierre Hohenberg e Walter Kohn provaram que isso vale para qualquer potencial, e não só para o dos núcleos [@hohenbergkohn1964]: **duas densidades iguais no estado fundamental só podem vir do mesmo potencial**.

:::deep A prova, em seis linhas
Suponha dois potenciais, $v_1$ e $v_2$, que diferem por mais que uma constante e dão a mesma densidade $n$. Sejam $\Psi_1$ e $\Psi_2$ os estados fundamentais, com energias $E_1$ e $E_2$. Pelo princípio variacional,

$E_1 < \langle\Psi_2|\hat H_1|\Psi_2\rangle = E_2 + \int(v_1 - v_2)\,n\,d^3r$,

e, trocando os papéis, $E_2 < E_1 + \int(v_2 - v_1)\,n\,d^3r$. Some as duas: $E_1 + E_2 < E_1 + E_2$. Absurdo. A prova supõe que o estado fundamental é único. Mel Levy a refez em 1979 sem essa exigência, com uma busca em duas etapas: entre todas as funções de onda que dão uma densidade, pegue a de menor energia; depois, varie a densidade [@levy1979].
:::

Segue-se que existe um funcional universal $F[n]$, o mesmo para o hidrogênio, o silício e o DNA, e que a energia é o mínimo de

:::eq hk-functional

O teorema garante que $F[n]$ existe. Não diz qual é. Ninguém sabe.

## O truque de Kohn e Sham

A parte mais difícil de $F$ é a energia cinética. Kohn e Lu Sham tiveram uma ideia: imagine elétrons fictícios, **que não se repelem**, em um potencial inventado para que a densidade deles seja igual à verdadeira [@kohnsham1965]. A energia cinética deles é fácil de calcular, e é quase toda a verdadeira. Junte com a repulsão clássica, e ponha todo o resto em um termo só:

:::eq ks-energy

$E_{xc}$, a energia de troca e correlação, é o tapete embaixo do qual se varreu tudo o que não se sabe. No átomo de carbono é só 13% da energia total, mas é a cola da natureza: sem ela, quase nenhuma molécula ficaria unida.

Minimizar em relação aos orbitais dá equações de um elétron por vez:

:::eq ks-eq

Compare com Hartree. A única diferença é $v_{xc}(\mathbf{r})$. Mas Hartree era uma aproximação, e isto, com o $E_{xc}$ certo, é **exato** para a densidade e para a energia total.

## Um cálculo de verdade

:::sim scfatom

Isto não é uma animação gravada. O seu aparelho está resolvendo as equações acima para um átomo, com a aproximação LDA do próximo capítulo.

:::steps O que acontece em cada volta
1. De $n(r)$, calcule $v_H$ e $v_{xc}$.
? O primeiro é uma integral, e o segundo, uma fórmula ponto a ponto.
2. Resolva a equação radial para 1s, 2s, 2p… e ocupe os níveis de baixo para cima.
? Em um cristal, este passo é diagonalizar uma matriz grande em cada ponto k, e consome quase todo o tempo.
3. Some $f_i|\phi_i|^2$ para obter a densidade nova.
? Se ela é igual à que entrou, acabou.
4. Se não, misture: $n \leftarrow (1 - \alpha)\,n + \alpha\,n_{\text{nova}}$.
? Com $\alpha = 1$, os elétrons fogem de onde estavam, exageram, voltam, exageram de novo. Os programas usam misturas mais espertas, que aprendem com as voltas anteriores.
:::

:::check
O NIST publica energias LDA de referência para todos os átomos [@nistatoms]. Para o carbono, $-37{,}4257$ hartree. A página obtém $-37{,}4253$: a diferença é da malha usada, pensada para ser rápida.
:::

## O que os autovalores significam

Os orbitais de Kohn-Sham são de elétrons que não existem. Os $\varepsilon_i$ não são, em princípio, energias de tirar elétrons. Há uma exceção exata: com o funcional exato, o mais alto ocupado é menos a energia de ionização.

Mesmo assim, as bandas de Kohn-Sham se parecem tanto com as medidas por fotoemissão que todo mundo as usa como bandas. Funciona bem para as ocupadas e para as formas. Falha no gap, como mostra {ch:gap-problem}.

:::care A soma dos autovalores não é a energia
Ela conta a repulsão entre cada par duas vezes. A energia total é $\sum f_i\varepsilon_i - E_H + E_{xc} - \int v_{xc}\,n$. E a DFT do estado fundamental não dá, sem extensões, os estados excitados.
:::

:::story Um químico entre os físicos
Kohn recebeu em 1998 o Nobel de Química, e não o de Física, dividido com John Pople, que fez os programas de química quântica [@kohn1999]. Kieron Burke, que ensina o método há décadas, repassa os sucessos e o que falta resolver em uma revisão que vale a leitura [@burke2012].
:::

## Exercícios

1. O teorema de Hohenberg-Kohn permite calcular o gap a partir de $n(\mathbf{r})$?
2. Para um elétron só, quanto deveria valer $E_H + E_{xc}$?
3. Na simulação, compare o nível 1s do hidrogênio com $-13{,}6\ \mathrm{eV}$. O que você conclui?

:::deep Respostas
1. Em princípio, sim: a densidade determina o hamiltoniano, e ele determina o gap. Mas ninguém sabe a fórmula.
2. Zero. Um elétron não se repele.
3. Sai $-6{,}4\ \mathrm{eV}$. A LDA deixa o elétron se repelir em parte, e o nível fica alto demais. A energia total, $-12{,}1\ \mathrm{eV}$, erra bem menos.
:::

## Teste o que ficou

:::quiz
? Qual destas partes da DFT de Kohn-Sham é uma aproximação?
- O uso de elétrons que não interagem | É um truque exato para a densidade.
+ A fórmula escolhida para a energia de troca e correlação | Certo. Todo o resto é exato em princípio.
- A energia de Hartree | É a repulsão clássica, calculada sem aproximar.
? O ciclo oscila sem convergir. O que tentar primeiro?
- Mudar o funcional | Isso muda o problema, e não a estabilidade do ciclo.
+ Diminuir a mistura | Isso. Passos menores evitam o exagero.
- Aceitar a última energia | Uma energia não convergida não significa nada.
? Os autovalores de Kohn-Sham são as energias medidas em fotoemissão?
- Sim, por construção | Só o mais alto ocupado, e só no funcional exato.
- Não, e nunca se parecem | Costumam se parecer bastante.
+ Não em princípio, mas costumam ser uma boa aproximação | Sim. O gap é o ponto fraco.
:::
