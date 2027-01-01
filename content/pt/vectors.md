---
lead: Uma seta, uma lista de preços, um polinômio, o estado de um elétron: todos são vetores, porque com todos se fazem as mesmas duas operações. Este capítulo define o que é um vetor, o que é uma base e por que escolher bem a base é metade do trabalho em física.
- reconhecer um espaço vetorial pelas suas regras
- decidir se um conjunto de vetores é independente
- achar uma base e a dimensão de um espaço
- escrever o mesmo vetor em duas bases
---
## Duas operações bastam

Comece com listas de números. O vetor $\mathbf{v} = (2, 1)$ é uma seta que anda 2 para a direita e 1 para cima. Com listas se faz duas coisas: somar, componente a componente, e multiplicar por um número, que se chama escalar:

$$\begin{pmatrix}2\\1\end{pmatrix} + \begin{pmatrix}-1\\3\end{pmatrix} = \begin{pmatrix}1\\4\end{pmatrix}, \qquad 3\begin{pmatrix}2\\1\end{pmatrix} = \begin{pmatrix}6\\3\end{pmatrix}$$

A soma é a regra do paralelogramo: ande a primeira seta e depois a segunda. O escalar estica, encolhe ou inverte. Juntar as duas operações dá a **combinação linear**, a frase mais usada deste módulo:

:::eq lincomb

:::sim combo

Mexa em α e β até o vetor laranja cair em um ponto que você escolheu. Com 60° entre os dois vetores, qualquer ponto do plano é alcançado, e de um só jeito. Agora leve o ângulo a 0°. O plano vira uma reta: v deixou de trazer novidade.

## O que conta como vetor

Um [[vector-space]] é qualquer conjunto em que dá para somar e multiplicar por escalar sem sair dele, obedecendo às regras usuais da conta [@zw805la; @axler2024]. São oito:

| Regra | Em símbolos |
| --- | --- |
| A ordem não importa | $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ |
| O agrupamento não importa | $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$ |
| Existe o zero | $\mathbf{v} + \mathbf{0} = \mathbf{v}$ |
| Existe o oposto | $\mathbf{v} + (-\mathbf{v}) = \mathbf{0}$ |
| O número 1 não muda nada | $1\,\mathbf{v} = \mathbf{v}$ |
| Escalares se juntam | $\alpha(\beta\mathbf{v}) = (\alpha\beta)\mathbf{v}$ |
| Distribui sobre vetores | $\alpha(\mathbf{u} + \mathbf{v}) = \alpha\mathbf{u} + \alpha\mathbf{v}$ |
| Distribui sobre escalares | $(\alpha + \beta)\mathbf{v} = \alpha\mathbf{v} + \beta\mathbf{v}$ |

A lista parece burocracia, mas paga bem: tudo o que for provado só com ela vale para **todos** os espaços de uma vez. Eis quatro deles:

- **Listas de $n$ números reais, $\mathbb{R}^n$, ou complexos, $\mathbb{C}^n$.** A mecânica quântica usa os complexos, e não por capricho: há experimentos de rede em que uma teoria só com números reais, que junte sistemas pela mesma regra, prevê resultados diferentes [@renou2021].
- **Polinômios de grau até 2.** Some $1 + x$ com $3x^2$ e o resultado ainda é um polinômio de grau até 2.
- **Matrizes 2 × 2.** Somam-se elemento a elemento.
- **Funções de onda.** Se $\psi_1$ e $\psi_2$ são estados possíveis, $\alpha\psi_1 + \beta\psi_2$ também é. Os físicos chamam isso de [[superposition]].

:::care Um que não é
As cores de uma tela, com cada canal entre 0 e 255, não formam um espaço vetorial: a soma de dois brancos sai da faixa, e não existe cor negativa. As posições em um mapa também não, se não houver uma origem: "Fortaleza mais Teresina" não quer dizer nada, embora a diferença entre as duas cidades seja um vetor.
:::

## Subespaços

Um [[subspace]] é um espaço vetorial dentro de outro. Para conferir, bastam três perguntas: o zero está lá? A soma de dois elementos fica lá? O múltiplo de um elemento fica lá? No espaço de três dimensões, os subespaços são só estes: a origem, as retas que passam pela origem, os planos que passam pela origem e o espaço inteiro. Um plano que não passa pela origem falha na primeira pergunta.

O jeito mais simples de construir um subespaço é pegar alguns vetores e juntar todas as combinações lineares deles. O resultado é o [[span]] desses vetores.

## Independência: ninguém está sobrando

Vetores são [[linear-independence|linearmente independentes]] quando nenhum deles é combinação dos outros. A definição que se usa em conta é esta:

:::eq independence

:::steps Estes três vetores são independentes?
1. Tome $\mathbf{v}_1 = (1, 2, 1)$, $\mathbf{v}_2 = (2, 5, 3)$ e $\mathbf{v}_3 = (1, 3, 2)$, e escreva $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$.
? A pergunta é se existe outra solução além de $c_1 = c_2 = c_3 = 0$, que sempre existe.
2. Componente a componente: $c_1 + 2c_2 + c_3 = 0$, $2c_1 + 5c_2 + 3c_3 = 0$ e $c_1 + 3c_2 + 2c_3 = 0$.
? Uma igualdade entre listas é uma equação para cada posição da lista.
3. Segunda menos duas vezes a primeira: $c_2 + c_3 = 0$. Terceira menos a primeira: $c_2 + c_3 = 0$, a mesma coisa.
? Sobraram duas equações para três incógnitas, então uma fica livre.
4. Escolha $c_3 = 1$: então $c_2 = -1$ e $c_1 = 1$. Logo $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$, e eles são **dependentes**.
? Confira a primeira componente: $1 - 2 + 1 = 0$. O gerado é um plano, e não o espaço todo.
:::

## Base e dimensão

Uma [[vector-basis]] é um conjunto independente que gera o espaço todo: nem falta, nem sobra. Dois fatos sustentam o resto do livro [@axler2024]:

- **Em uma base, cada vetor se escreve de um único jeito.** Se houvesse dois, a diferença deles daria uma combinação nula com coeficientes não nulos.
- **Todas as bases de um espaço têm o mesmo número de vetores.** Esse número é a [[dimension]].

Os polinômios de grau até 2 têm dimensão 3: a base mais simples é $\{1, x, x^2\}$. As matrizes 2 × 2 têm dimensão 4. O spin de um elétron tem dimensão 2. A função de onda de um elétron em uma reta tem dimensão infinita, e o capítulo {ch:function-spaces} mostra o que muda.

:::deep Por que toda base tem o mesmo tamanho
Suponha que $\mathbf{b}_1, \dots, \mathbf{b}_n$ geram o espaço e que $\mathbf{w}_1, \dots, \mathbf{w}_m$ são independentes. Vamos ver que $m \le n$.

Como os $\mathbf{b}$ geram tudo, $\mathbf{w}_1 = \sum_i a_i\mathbf{b}_i$, com algum $a_i \neq 0$. Isole esse $\mathbf{b}_i$: ele é combinação de $\mathbf{w}_1$ e dos outros $\mathbf{b}$. Então dá para trocá-lo por $\mathbf{w}_1$, e a lista continua gerando tudo. Repita com $\mathbf{w}_2$: na expansão dele tem que aparecer algum $\mathbf{b}$ que ainda sobrou, porque $\mathbf{w}_2$ não é múltiplo de $\mathbf{w}_1$. Cada troca gasta um $\mathbf{b}$. Se $m > n$, os $\mathbf{b}$ acabariam antes, e o $\mathbf{w}$ seguinte seria combinação dos anteriores, o que é proibido. Logo $m \le n$.

Agora tome duas bases, com $m$ e $n$ vetores. Cada uma é independente e cada uma gera tudo, então $m \le n$ e $n \le m$.
:::

## O mesmo vetor, outros números

As componentes não são o vetor: são o endereço dele em uma base. Mude a base, e os números mudam, enquanto a seta continua no lugar.

:::steps Trocar de base no plano
1. Tome $\mathbf{v} = (3, 1)$ e a nova base $\mathbf{b}_1 = (1, 1)$, $\mathbf{b}_2 = (1, -1)$.
? As duas são independentes: nenhuma é múltiplo da outra. Em duas dimensões, isso já basta para ser base.
2. Procure $c_1$ e $c_2$ com $c_1\mathbf{b}_1 + c_2\mathbf{b}_2 = \mathbf{v}$, ou seja, $c_1 + c_2 = 3$ e $c_1 - c_2 = 1$.
? Achar componentes em uma base nova é sempre resolver um sistema linear.
3. Some as duas: $c_1 = 2$. Subtraia: $c_2 = 1$.
? O mesmo vetor tem endereço $(3, 1)$ na base antiga e $(2, 1)$ na nova.
:::

:::idea Por que isso importa em física
Quase todo problema deste livro se resolve com a pergunta "em que base isto fica simples?". Em um cristal, a base dos átomos descreve bem um defeito, e a base das ondas descreve bem um elétron livre. O elétron é o mesmo. O que muda é quantos números você precisa para descrevê-lo.
:::

## Exercícios

1. Os vetores $(1, 1, 0)$, $(0, 1, 1)$ e $(1, 0, 1)$ são independentes?
2. As matrizes 2 × 2 com traço zero formam um subespaço? De que dimensão?
3. Escreva $x^2$ na base $\{1,\ x,\ (3x^2 - 1)/2\}$.

:::deep Respostas
1. Sim. As equações $c_1 + c_3 = 0$, $c_1 + c_2 = 0$ e $c_2 + c_3 = 0$ dão $c_3 = -c_1$, $c_2 = -c_1$ e $-2c_1 = 0$.
2. Sim, de dimensão 3: há quatro elementos e uma condição, $M_{22} = -M_{11}$. As matrizes de Pauli, do capítulo {ch:matrix-functions}, são uma base.
3. $x^2 = \frac13\cdot 1 + 0\cdot x + \frac23\cdot\frac{3x^2 - 1}{2}$. As componentes são $(1/3, 0, 2/3)$.
:::

## Teste o que ficou

:::quiz
? Quatro vetores no espaço de três dimensões podem ser independentes?
- Sim, se nenhum for paralelo a outro | Não ser paralelo a outro não basta: um pode ser combinação de dois.
+ Nunca | Certo. Em dimensão 3, nenhum conjunto independente passa de três vetores.
- Só com componentes complexas | A dimensão continua sendo 3.
? O conjunto das soluções de $x + y + z = 1$ é um subespaço?
- Sim, porque é um plano | Falta passar pela origem.
+ Não, porque o zero não está nele | Isso. $0 + 0 + 0$ não é 1.
- Só se x, y e z forem inteiros | Aí nem múltiplos por 1/2 ficariam dentro.
? Ao trocar de base, o que muda?
+ As componentes do vetor | Sim. O vetor é o mesmo, com outro endereço.
- O vetor | O vetor não sabe que base você escolheu.
- A dimensão do espaço | Todas as bases têm o mesmo número de vetores.
:::
