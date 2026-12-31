---
lead: Pergunte a um programa de estrutura eletrônica o que ele faz e a resposta honesta é curta: monta uma matriz e acha os autovalores dela. Este capítulo explica o que essa frase quer dizer e por que a resposta é sempre uma lista de energias.
- multiplicar uma matriz por um vetor e dizer o que a conta representa
- achar autovalores e autovetores de uma matriz 2 × 2 à mão
- explicar por que as matrizes da física quântica têm autovalores reais
- reconhecer o anticruzamento, a semente de todo gap
---
## Uma máquina que transforma listas

Um [[vector]] é uma lista de números. Pode ser uma seta no plano, $(x, y)$, ou os pesos de um elétron em cada átomo de uma molécula, $(c_1, c_2, \dots, c_N)$. Uma [[matrix]] é uma tabela que recebe uma lista e devolve outra:

:::eq matvec

Leia por linhas. A linha $i$ da matriz diz como cada componente de entrada contribui para a componente $i$ da saída. O elemento $M_{ij}$ é, portanto, "quanto do $j$ vai parar no $i$". Quando $M_{ij} = 0$, os dois não conversam. Guarde essa leitura: em tight binding, $M_{ij}$ será a facilidade com que o elétron salta do átomo $j$ para o átomo $i$.

:::check
Com $M = \begin{pmatrix}2&1\\1&2\end{pmatrix}$ e $\mathbf{v} = (1, 0)$, a saída é $(2\cdot1 + 1\cdot0,\ 1\cdot1 + 2\cdot0) = (2, 1)$. A seta de entrada apontava para a direita. A de saída está inclinada e mais longa.
:::

## Direções especiais

Em geral a matriz gira e estica o vetor. Mas existem direções em que ela só estica. São os [[eigenvector|autovetores]], e o fator de esticamento de cada um é o seu [[eigenvalue|autovalor]]:

:::eq eigen

:::sim eigen

Gire o vetor devagar até o ângulo entre $\mathbf{v}$ e $M\mathbf{v}$ ficar zero. Você achou um autovetor. Repare em duas coisas. Os dois autovetores são perpendiculares entre si. E, quando o elemento fora da diagonal vai a zero, eles voltam para os eixos: sem acoplamento, cada componente cuida da própria vida.

Para achar os autovalores no papel, reescreva a equação como $(M - \lambda I)\mathbf{v} = 0$, em que $I$ é a matriz identidade. Um vetor diferente de zero só pode ser levado a zero se a matriz "achata" o plano, e isso acontece quando o [[determinant]] é nulo:

:::eq secular

:::steps Uma matriz 2 × 2 do começo ao fim
1. Tome $M = \begin{pmatrix}2&1\\1&2\end{pmatrix}$. A condição é $(2-\lambda)(2-\lambda) - 1\cdot1 = 0$.
? O determinante de uma matriz 2 × 2 é o produto da diagonal principal menos o produto da outra diagonal.
2. Logo $(2-\lambda)^2 = 1$, e $\lambda = 1$ ou $\lambda = 3$.
? Uma matriz 2 × 2 dá uma equação do segundo grau, com duas respostas. Uma N × N dá N respostas.
3. Para $\lambda = 3$, a primeira linha diz $2v_1 + v_2 = 3v_1$, ou seja, $v_1 = v_2$. O autovetor é $(1, 1)/\sqrt2$.
? A divisão por $\sqrt2$ deixa o comprimento igual a 1. Em mecânica quântica, isso quer dizer que a probabilidade total é 1.
4. Para $\lambda = 1$, sai $v_1 = -v_2$: o autovetor é $(1, -1)/\sqrt2$.
? As duas componentes têm sinais opostos. Em uma molécula, este será o orbital com um nó no meio.
5. Confira: a soma dos autovalores é $4$, igual à soma da diagonal, $2 + 2$.
? A soma da diagonal chama-se traço, e ela não muda quando se troca de base. É a conferência mais rápida que existe.
:::

## Por que as energias saem reais

Em física quântica, a matriz que guarda as energias chama-se [[hamiltonian]], $H$, e obedece a uma regra: o elemento $H_{ij}$ é o complexo conjugado de $H_{ji}$. Uma matriz assim é [[hermitian|hermitiana]]. Dessa regra saem três garantias [@zwiebach9]:

- **Os autovalores são números reais.** Uma energia medida nunca é um número complexo.
- **Autovetores de energias diferentes são perpendiculares.** Um estado não contém nada do outro.
- **Os autovetores formam uma base completa.** Qualquer estado pode ser escrito como soma deles.

A última garantia é a que dá sentido à medida. Se o estado é $\psi = \alpha_1\psi_1 + \alpha_2\psi_2 + \dots$, a chance de medir a energia $E_i$ é $|\alpha_i|^2$ [@zwiebach9].

:::deep Conta: por que os autovalores são reais
Suponha $H\mathbf{v} = \lambda\mathbf{v}$ e multiplique à esquerda pelo conjugado transposto $\mathbf{v}^\dagger$: $\mathbf{v}^\dagger H\mathbf{v} = \lambda\,|\mathbf{v}|^2$.

Tome agora o complexo conjugado dos dois lados. À direita aparece $\lambda^*|\mathbf{v}|^2$. À esquerda, $\left(\sum_{ij} v_i^* H_{ij} v_j\right)^* = \sum_{ij} v_j^* H_{ij}^* v_i = \sum_{ij} v_j^* H_{ji} v_i$, que é o mesmo número de antes. Portanto $\lambda = \lambda^*$, e $\lambda$ é real.
:::

## Dois níveis que não se cruzam

O caso mais importante deste livro é também o menor. Dois estados, com energias $E_1$ e $E_2$, ligados por um acoplamento $V$:

:::eq twolevel

:::sim twolevel

Com $V = 0$, as energias se cruzam quando $E_1 = E_2$. Com qualquer $V$ diferente de zero, elas chegam perto e se afastam. A menor distância é $2|V|$. É o [[avoided-crossing|anticruzamento]] [@mwcross]. Procure por ele no resto do livro. Ele é a ligação química (dois orbitais de átomos vizinhos), é o gap de um semicondutor (duas ondas que a rede mistura) e é o acoplamento entre luz e vibração.

Note também o que acontece com os estados. Longe do cruzamento, cada nível é quase puro. No cruzamento, cada um é metade de um e metade do outro.

:::check
Com $E_1 - E_2 = 0{,}6\ \mathrm{eV}$ e $V = 0{,}3\ \mathrm{eV}$, a distância entre os níveis é $\sqrt{0{,}6^2 + 4\times0{,}3^2} = \sqrt{0{,}72} = 0{,}85\ \mathrm{eV}$. Confira na simulação, que abre com esses valores.
:::

## Um anel de átomos, sem calculadora

Agora um truque que vale por um capítulo inteiro. Ponha $N$ átomos iguais em um anel. Cada um tem energia $\varepsilon$ e está ligado aos dois vizinhos por um acoplamento $t$. A matriz é $N \times N$, e achar os autovalores de uma tabela com $N = 1000$ parece trabalho de computador. Não é, porque todos os átomos são equivalentes.

Tente como autovetor uma onda do capítulo anterior, $c_n = e^{ikna}$. A linha $n$ da equação fica

:::eq ring

O fator $e^{ikna}$ aparece em todos os termos e some. A onda funciona para qualquer $n$ ao mesmo tempo. Para o anel fechar, $e^{ikNa} = 1$, logo $k = 2\pi m/(Na)$, com $m$ inteiro: são exatamente $N$ valores diferentes, um para cada autovalor.

:::idea O que acabou de acontecer
A matriz grande se resolveu sozinha porque a onda plana já "sabe" que os átomos são iguais. Este é o teorema de Bloch em sua forma mais simples, e a fórmula do anel é a sua primeira [[band|banda de energia]]. O resto do livro refina esta conta.
:::

:::try Confira com um anel de três
Para $N = 3$, a matriz tem $\varepsilon$ na diagonal e $t$ em todo o resto. A fórmula dá $k a = 0$ e $\pm2\pi/3$, com energias $\varepsilon + 2t$ e $\varepsilon - t$ (duas vezes). Some as três: dá $3\varepsilon$, igual ao traço. E verifique que $(1, 1, 1)$ é autovetor com $\varepsilon + 2t$.
:::

## Matrizes grandes, na prática

Para uma matriz qualquer de tamanho $N$, o computador faz um número de operações que cresce como $N^3$. Dobrar o número de átomos multiplica o tempo por oito. É a parede em que batem os programas de DFT, e é por isso que os métodos deste livro se esforçam para manter as matrizes pequenas: usando a simetria, como no anel, ou poucos orbitais por átomo, como em tight binding. Para se aprofundar em álgebra linear, as aulas de Gilbert Strang são gratuitas [@strang].

## Teste o que ficou

:::quiz
? Uma matriz hermitiana 2 × 2 tem diagonal 1 e 5. Um dos autovalores é 0,5. Qual é o outro?
- 4,5 | A soma tem que ser igual ao traço, 1 + 5 = 6.
+ 5,5 | Certo. O traço vale 6, e 6 − 0,5 = 5,5.
- 6 | Seria preciso que o primeiro fosse zero.
? Dois estados com a mesma energia são ligados por um acoplamento de 0,1 eV. A que distância ficam os novos níveis?
- 0,1 eV | Cada nível se desloca 0,1 eV, um para cima e outro para baixo.
+ 0,2 eV | Isso. No cruzamento a distância é 2V.
- Eles continuam juntos | Só se o acoplamento fosse zero.
? Por que a onda plana resolve a matriz de um anel com qualquer número de átomos?
+ Porque todos os átomos são equivalentes, e a mesma conta serve para todas as linhas | Sim. É a simetria que faz o trabalho.
- Porque o computador é rápido | A conta foi feita à mão.
- Porque o acoplamento t é pequeno | A fórmula vale para qualquer valor de t.
:::
