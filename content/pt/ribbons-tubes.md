---
lead: O grafeno não tem gap, e sem gap não há transistor que desligue. Há dois consertos, e ambos usam só geometria. Corte uma fita estreita, ou enrole a folha em um tubo. As ondas que não cabem na largura desaparecem, e com elas pode sumir o ponto K.
- prever se um nanotubo é metálico pelos seus dois números
- estimar o gap de um tubo pelo diâmetro
- explicar as três famílias de fitas armchair
- dizer onde o modelo simples erra, e por quê
---
## Enrolar

Um [[nanotube]] é uma tira de grafeno fechada em cilindro. O nome dele são dois números: $(n, m)$ são os passos, ao longo dos dois vetores da rede, que levam um átomo até aquele com que ele vai coincidir. Ao dar a volta, a onda tem de voltar igual. Só servem os $\mathbf{k}$ em que um número inteiro de comprimentos de onda cabe na circunferência:

:::eq tube

Essa condição corta o espaço dos $\mathbf{k}$ em linhas paralelas. As bandas do tubo são as do grafeno lidas sobre elas. O nome do truque é [[zone-folding]].

:::sim rolltube

:::steps A regra do três
1. O tubo é metálico se uma das linhas passa por K, onde o grafeno não tem gap.
? Nas outras linhas, a energia mínima é a do cone à distância da linha até K.
2. Em K, as fases dos dois passos da rede são $2\pi/3$ e $-2\pi/3$, a menos de voltas inteiras.
? É de onde vêm os 120° do capítulo {ch:graphene}.
3. A fase em uma volta é $2\pi(n - m)/3$. Ela só é múltipla de $2\pi$ se $n - m$ for múltiplo de 3.
? Um terço dos tubos, portanto, é metálico, e dois terços são semicondutores.
4. Se não for, a linha mais próxima passa a um terço do espaçamento. Pelo cone, $E_g = 2|t|d_0/d$.
? O espaçamento entre linhas é $2/d$. O gap cai com o inverso do diâmetro, e não depende do ângulo.
:::

O resultado foi previsto em 1992 por dois grupos [@hamada1992; @saito1992], quando ninguém conseguia medir um tubo só. Em 1998, o grupo de Cees Dekker fez as duas medidas no mesmo tubo, com um microscópio de tunelamento: a forma dos hexágonos e o gap. Os semicondutores tinham gaps de 0,5 a 0,6 eV, e os valores seguiam a fórmula com $|t| = 2{,}7 \pm 0{,}1\ \mathrm{eV}$ [@wildoer1998]. Uma teoria de uma linha, confirmada seis anos depois.

## Onde a regra falha

O modelo trata a folha como plana. Em um tubo fino, as ligações se curvam, os orbitais deixam de ser paralelos, e as três ligações de um átomo ficam diferentes entre si. O cone anda um pouco e sai da linha. Tubos zigzag $(9,0)$, "metálicos" pela regra, têm um gap pequeno. Só os armchair $(n,n)$ escapam, por simetria.

| Tubo | Salto igual | Com os orbitais curvos |
|---|---|---|
| (9,0) | 0 | 0,075 eV |
| (10,0) | 0,95 eV | 0,91 eV |
| (13,0) | 0,74 eV | 0,71 eV |
| (16,0) | 0,60 eV | 0,59 eV |

A segunda coluna foi calculada aqui com $t = 2{,}7\ \mathrm{eV}$. A terceira é de [@kienle2006], com Hückel estendido, que calcula cada acoplamento a partir da forma dos orbitais.

## Cortar

Em uma [[nanoribbon]] a onda não precisa voltar igual, e sim **se anular** fora da borda. O corte define o tipo. Na borda armchair, as linhas de $k$ permitidas também formam uma grade, e o gap depende do resto da divisão da largura $N$ por 3.

:::sim ribbon

Percorra $N$ de 3 a 30. Os gaps caem em três curvas, e a de $N = 3p + 2$ fica em zero. Mude para a borda zigzag: duas bandas planas aparecem no nível de Fermi. São estados que vivem na borda, previstos por Nakada e colaboradores em 1996 [@nakada1996].

:::care O que a DFT muda
Em fitas de verdade, **nenhuma** das famílias armchair é metálica. As ligações da borda são um pouco mais curtas que as do meio, o que o salto único ignora, e isso abre um gap também em $N = 3p + 2$. Nas zigzag, a banda plana junta tantos estados em uma mesma energia que os elétrons se organizam: os spins se alinham em cada borda, em sentidos opostos nas duas, e surge outro gap. É o resultado de Son, Cohen e Louie [@son2006]. O primeiro efeito se conserta com um salto maior na borda. O segundo exige a repulsão entre elétrons.
:::

## Fazer uma fita com precisão atômica

Cortar com litografia deixa bordas ásperas, e um só átomo fora do lugar muda a família. A saída veio da química: em 2010, moléculas escolhidas foram depositadas em ouro, unidas e aquecidas até virarem fitas armchair de 7 linhas, todas iguais [@cai2010]. Em 2016 veio a borda zigzag [@ruffieux2016]. A largura passou a ser uma escolha, e a emenda entre larguras, também. É como se fazem as cadeias SSH do capítulo {ch:chain-tb}.

:::vello Dois métodos lado a lado
O projeto **Novo > Nanofita de 7 linhas: tight binding e DFT** calcula a mesma fita dos dois jeitos, dentro da IDE. Compare os gaps e pergunte de onde vem a diferença. Para os tubos, abra [Um nanotubo a partir dos seus orbitais](https://iagolirapasssos.github.io/vello-tb/#project=tube-orbitals), o $(10,0)$ da tabela, e veja a curvatura entrar na conta.
:::

:::check
Qual o gap de um tubo $(17,0)$? $17 - 0$ não é múltiplo de 3: semicondutor. O diâmetro é $0{,}246\times17/\pi = 1{,}33\ \mathrm{nm}$, e $E_g = 2\times2{,}7\times0{,}142/1{,}33 = 0{,}58\ \mathrm{eV}$. Cai na faixa medida em 1998.
:::

## Teste o que ficou

:::quiz
? O tubo (12, 3) é...
+ metálico | Certo. $12 - 3 = 9$, múltiplo de 3.
- semicondutor | Faça a conta $n - m$.
- não dá para saber sem medir | A regra decide, a menos do efeito pequeno da curvatura.
? Um tubo semicondutor tem o dobro do diâmetro de outro. O gap dele é...
- igual | O gap depende do diâmetro.
+ a metade | Isso. $E_g$ varia com $1/d$.
- o dobro | É o contrário: mais largo, mais perto do grafeno.
? No modelo de um só salto, a fita armchair de 8 linhas não tem gap. A DFT encontra um. O que falta ao modelo?
- Segundos vizinhos | Eles deslocam as bandas, mas quase não abrem gap. Os terceiros, sim, também ajudam.
+ Ligações diferentes na borda | Sim. Um salto maior na borda já abre o gap.
- Orbitais d do carbono | Eles não entram perto do nível de Fermi.
:::
