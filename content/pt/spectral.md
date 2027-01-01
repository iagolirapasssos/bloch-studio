---
lead: As matrizes hermitianas são as que a natureza usa para tudo o que se mede. Elas têm autovalores reais, uma base completa de autovetores perpendiculares e um princípio de mínimo que sustenta quase todo cálculo de energia. Este é o capítulo mais importante do módulo.
- provar que os autovalores de uma hermitiana são reais
- escrever uma matriz como soma de projetores
- usar o princípio variacional
- resolver $H\mathbf{c} = ES\mathbf{c}$, com orbitais que se sobrepõem
---
## O teorema espectral

Uma matriz é [[hermitian|hermitiana]] quando é igual à sua adjunta: $H^\dagger = H$, ou $H_{ij} = H_{ji}^*$. Só isso já garante três coisas [@axler2024; @zwiebach9]:

- **Os autovalores são reais.** Uma energia medida nunca é um número complexo.
- **Autovetores de autovalores diferentes são perpendiculares.**
- **Há sempre uma base ortonormal de autovetores**, mesmo com autovalores repetidos. Uma hermitiana nunca é defectiva.

Em uma equação:

:::eq spectral

À esquerda, a forma de matriz: $U$ é unitária e traz os autovetores nas colunas. À direita, a mesma coisa como soma: cada autovalor vezes o projetor na sua direção. Guarde a segunda forma, porque ela é o que se escreve em notação de Dirac.

:::deep As duas primeiras provas
**Reais.** De $H v = \lambda v$, com $\langle v|v\rangle = 1$, sai $\langle v|Hv\rangle = \lambda$. Mas $\langle v|Hv\rangle = \langle Hv|v\rangle = \langle v|Hv\rangle^*$, porque $H$ é a sua própria adjunta. Logo $\lambda = \lambda^*$.

**Perpendiculares.** Com $Hu = \mu u$, calcule $\langle u|Hv\rangle$ dos dois jeitos: dá $\lambda\langle u|v\rangle$ e também $\mu\langle u|v\rangle$. Então $(\lambda - \mu)\langle u|v\rangle = 0$, e se $\lambda \neq \mu$ o produto interno é zero.
:::

:::deep A terceira: por que a base é completa
Por indução no tamanho da matriz. O polinômio característico tem pelo menos uma raiz complexa, então existe um autovetor $v_1$. Considere os vetores perpendiculares a ele. Se $\langle v_1|w\rangle = 0$, então $\langle v_1|Hw\rangle = \langle Hv_1|w\rangle = \lambda_1\langle v_1|w\rangle = 0$: a matriz $H$ não tira ninguém desse subespaço, que tem uma dimensão a menos. Dentro dele, $H$ continua hermitiana. Repita até acabar.
:::

:::steps Uma hermitiana com números complexos
1. Tome $H = \begin{pmatrix}1&-i\\i&1\end{pmatrix}$. Confira: $H_{12} = -i$ é o conjugado de $H_{21} = i$.
? A diagonal de uma hermitiana é sempre real.
2. Traço 2 e determinante $1 - (-i)(i) = 1 - 1 = 0$. Logo $\lambda = 0$ e $\lambda = 2$.
? Os elementos são complexos, e os autovalores saem reais.
3. Para $\lambda = 2$: $v_1 - iv_2 = 2v_1$, ou $v_1 = -iv_2$. O autovetor é $(1, i)/\sqrt2$. Para $\lambda = 0$, $(1, -i)/\sqrt2$.
? Produto interno: $1\cdot1 + (i)^*(-i) = 1 + (-i)(-i) = 1 - 1 = 0$. São perpendiculares.
4. Soma de projetores: $H = 2\cdot\tfrac12\begin{pmatrix}1&-i\\i&1\end{pmatrix} + 0$.
? Esta matriz é duas vezes um projetor, e isso já se via pelo autovalor zero.
:::

## Dois níveis que não se cruzam

O caso mais importante deste livro é também o menor. Dois estados, com energias $E_1$ e $E_2$, ligados por um acoplamento $V$:

:::eq twolevel

:::sim twolevel

Com $V = 0$, as energias se cruzam quando $E_1 = E_2$. Com qualquer $V$ diferente de zero, chegam perto e se afastam, e a menor distância é $2|V|$. É o [[avoided-crossing|anticruzamento]] [@mwcross]. Procure por ele no resto do livro: ele é a ligação química (dois orbitais de átomos vizinhos), é o gap de um semicondutor (duas ondas que a rede mistura) e é o acoplamento entre luz e vibração.

:::check
Com $E_1 - E_2 = 0{,}6\ \mathrm{eV}$ e $V = 0{,}3\ \mathrm{eV}$, a distância entre os níveis é $\sqrt{0{,}6^2 + 4\times0{,}3^2} = \sqrt{0{,}72} = 0{,}85\ \mathrm{eV}$. Confira na simulação, que abre com esses valores.
:::

## O princípio variacional

Pegue um vetor qualquer, bom ou ruim, e calcule o [[rayleigh-quotient]]:

:::eq rayleigh

O resultado **nunca** fica abaixo do menor autovalor. A prova cabe em uma linha: escreva $v = \sum_n c_nu_n$ na base de autovetores, e o quociente é a média dos autovalores com pesos $|c_n|^2$. Uma média não pode ser menor que o menor dos números.

Isso transforma o problema de achar a energia do estado fundamental em um problema de minimizar: chute uma forma com alguns parâmetros e desça. O erro na energia é quadrático no erro do vetor. Um vetor 10% errado erra a energia em cerca de 1% da distância até os níveis de cima. É por isso que orbitais aproximados dão energias boas.

:::check
Para as três massas do capítulo {ch:eigenvalues}, chute $v = (1, 1, 1)$. Então $Mv = (1, 0, 1)$ e $R = 2/3 = 0{,}667$. O valor exato é $0{,}586$. Com $v = (2, 3, 2)$, $Mv = (1, 2, 1)$ e $R = (2 + 6 + 2)/17 = 0{,}588$. Um chute de números inteiros errou só 0,4%.
:::

## Matrizes que comutam

Duas hermitianas podem ser diagonalizadas **na mesma base** exatamente quando comutam, $[A, B] = 0$. Um lado é fácil: matrizes diagonais sempre comutam. O outro: se $Av = \lambda v$, então $A(Bv) = B(Av) = \lambda(Bv)$, e $Bv$ também é autovetor de $A$ com o mesmo $\lambda$. Se só existe um, $Bv$ é múltiplo de $v$, e $v$ é autovetor das duas.

É assim que a simetria entra na física. Se uma operação $S$ deixa o cristal igual, ela comuta com $H$, e os estados podem ser rotulados pelos autovalores das duas. O $k$ do teorema de Bloch é o rótulo da translação.

## Quando a base não é ortogonal

Orbitais de átomos vizinhos se sobrepõem. Então $\langle\phi_i|\phi_j\rangle = S_{ij}$ não é a identidade, e a equação ganha uma matriz do lado direito:

:::eq generalized

A matriz $S$ é [[positive-definite]], porque $\mathbf{c}^\dagger S\mathbf{c}$ é a norma de um vetor. Matrizes assim têm raiz quadrada. Per-Olov Löwdin usou isso em 1950 para voltar ao problema comum [@lowdin1950]: com $\mathbf{c} = S^{-1/2}\mathbf{d}$, a equação vira $(S^{-1/2}HS^{-1/2})\,\mathbf{d} = E\,\mathbf{d}$. Os orbitais novos são ortogonais e, entre todos os possíveis, os mais parecidos com os originais.

:::steps Dois orbitais com sobreposição
1. $H = \begin{pmatrix}\varepsilon&t\\t&\varepsilon\end{pmatrix}$ e $S = \begin{pmatrix}1&s\\s&1\end{pmatrix}$. A condição é $\det(H - ES) = 0$.
? O $E$ multiplica também os elementos de fora da diagonal.
2. $(\varepsilon - E)^2 = (t - Es)^2$, e portanto $\varepsilon - E = \pm(t - Es)$.
? Tire a raiz dos dois lados.
3. $E_\pm = \dfrac{\varepsilon \pm t}{1 \pm s}$.
? Com $t < 0$, o nível de cima sobe mais do que o de baixo desce, por causa do $1 - s$. É por isso que dois átomos de hélio não fazem uma ligação química.
:::

## Exercícios

1. Mostre que $e^{i\theta}H$ não é hermitiana em geral, mas $AB + BA$ é, se $A$ e $B$ forem.
2. Uma matriz hermitiana tem autovalores $-1$, $2$ e $5$. Entre que valores fica $\langle v|Hv\rangle$ para $\langle v|v\rangle = 1$?
3. Decomponha $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ em projetores.

:::deep Respostas
1. A adjunta de $e^{i\theta}H$ é $e^{-i\theta}H$. Já $(AB + BA)^\dagger = BA + AB$.
2. Entre $-1$ e $5$: é uma média dos autovalores.
3. $3\cdot\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix} + 1\cdot\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.
:::

## Teste o que ficou

:::quiz
? Dois estados com a mesma energia são ligados por um acoplamento de 0,1 eV. A que distância ficam os novos níveis?
- 0,1 eV | Cada nível se desloca 0,1 eV, um para cima e outro para baixo.
+ 0,2 eV | Isso. No cruzamento a distância é 2V.
- Eles continuam juntos | Só se o acoplamento fosse zero.
? Você calculou a energia de um estado aproximado e achou um valor menor que o exato do estado fundamental. O que concluir?
- O estado é melhor que o exato | O princípio variacional proíbe.
+ Há um erro na conta ou o hamiltoniano não é o mesmo | Certo. A média não pode ficar abaixo do menor autovalor.
- O estado não está normalizado, e tudo bem | A norma já é descontada no quociente.
? $A$ e $B$ são hermitianas e comutam. Então
+ existe uma base em que as duas são diagonais | Sim. É a base que rotula os estados pelos dois números.
- elas são iguais | A identidade comuta com tudo e não é igual a tudo.
- os autovalores são iguais | Só a base é comum.
:::
