---
lead: Uma função é um vetor com infinitas componentes. Com essa frase, tudo o que você aprendeu sobre setas e matrizes passa a valer para ondas, séries de Fourier e a função de onda de um elétron.
- tratar funções como vetores, com produto interno e base
- escrever derivadas e potenciais como matrizes
- usar a delta de Dirac sem medo
- dizer o que é um espaço de Hilbert e por que ele precisa ser completo
---
## Da lista ao gráfico

Meça a altura de uma corda em 5 pontos: são 5 números, um vetor com 5 componentes. Meça em 1000 pontos: um vetor com 1000. No limite, o índice $i$ vira a posição $x$, e a componente $v_i$ vira $f(x)$. Somar funções é somar ponto a ponto, como se somam vetores.

O dicionário inteiro:

| Vetores | Funções |
| --- | --- |
| índice $i$ | posição $x$ |
| $\sum_i v_i^*w_i$ | $\int f^*(x)\,g(x)\,dx$ |
| matriz $A_{ij}$ | núcleo $A(x, x')$ |
| $\delta_{ij}$ | $\delta(x - x')$ |
| autovetor | autofunção |
| base ortonormal | senos e cossenos, polinômios, orbitais |

O produto interno de funções  [@zw805la]é

:::eq inner-functions

## Uma base de ondas

Em um intervalo de comprimento $L$, com as pontas presas, as funções $u_n(x) = \sqrt{2/L}\,\sin(n\pi x/L)$ são ortonormais. Confira com uma integral:

$$\frac{2}{L}\int_0^L \sin\frac{m\pi x}{L}\,\sin\frac{n\pi x}{L}\,dx = \delta_{mn}$$

E toda função razoável é uma soma delas, com coeficientes que saem do produto interno, $c_n = \int u_n^*(x)\,f(x)\,dx$, como a sombra de um vetor em um eixo. Para uma função de período $a$, usam-se as ondas $e^{i2\pi nx/a}$, e é costume pôr o $1/a$ no coeficiente:

:::eq fourier-coef

:::sim modes

O quadrado do comprimento é o mesmo em qualquer base, $\|f\|^2 = \sum_n|c_n|^2$. É o teorema de Pitágoras com infinitos catetos, e se chama igualdade de Parseval. A simulação mostra quanto dela já foi recuperado pelos termos usados.

:::steps Os coeficientes de um degrau
1. Tome $f(x) = 1$ entre $0$ e $L$. Então $c_n = \sqrt{2/L}\int_0^L \sin(n\pi x/L)\,dx = \sqrt{2/L}\,\dfrac{L}{n\pi}\,(1 - \cos n\pi)$.
? É a projeção da função na onda $n$.
2. Para $n$ par, $\cos n\pi = 1$ e $c_n = 0$. Para $n$ ímpar, $c_n = 2\sqrt{2L}/(n\pi)$.
? As ondas pares são antissimétricas em relação ao meio, e a função é simétrica.
3. Parseval: $L = \dfrac{8L}{\pi^2}\left(1 + \tfrac19 + \tfrac1{25} + \cdots\right)$.
? Só a primeira onda carrega $8/\pi^2 = 81\%$ do quadrado do comprimento. De brinde, a soma da série é $\pi^2/8$.
:::

## Derivadas são matrizes

Divida o intervalo em pontos separados por $h$. A segunda derivada em um ponto depende dele e dos dois vizinhos:

:::eq second-difference

É a mesma matriz das molas e da cadeia de átomos. Então um elétron livre em uma malha fina **é** um tight-binding, com salto $t = -\hbar^2/(2mh^2)$. Um potencial $V(x)$ é uma matriz diagonal, com $V(x_i)$ em cada posição. Some as duas, diagonalize, e você tem um programa que resolve a equação de Schrödinger em uma dimensão para qualquer potencial. Ele já funciona nos simuladores deste livro.

```python
import numpy as np
N, L = 400, 1.0                    # caixa de 1 nm
h = L / (N + 1); x = h * np.arange(1, N + 1)
c = 0.0380998                      # ħ²/2m em eV nm²
V = 0 * x                          # troque pelo potencial que quiser
H = np.diag(2*c/h**2 + V) - c/h**2 * (np.eye(N, k=1) + np.eye(N, k=-1))
E, u = np.linalg.eigh(H)
print(E[:3])                       # 0.376  1.504  3.384 eV
```

A derivada primeira, sozinha, é anti-hermitiana: a integração por partes troca o sinal. Multiplicada por $-i\hbar$, fica hermitiana, e é o operador momento. O $i$ da mecânica quântica está ali para isso.

## A delta de Dirac

Que função faz o papel de $\delta_{ij}$, isto é, de "tudo em um ponto só"? Uma pilha infinitamente fina e alta, com área 1. É a [[delta-function]], e o que a define é o que ela faz dentro de uma integral:

:::eq delta-eq

A segunda igualdade diz que somar ondas de todos os $k$, com o mesmo peso, dá uma pilha em um ponto. É a relação de completeza das ondas planas [@zw805bk].

A delta não é um vetor do nosso espaço: a integral do seu quadrado é infinita. As ondas planas também não são. Elas funcionam como réguas para escrever os vetores de verdade, e por isso as suas "normas" são deltas em vez de 1.

## O espaço de Hilbert

Um [[hilbert-space]] é um espaço vetorial com produto interno em que nada falta: toda sequência de vetores que se aproximam cada vez mais uns dos outros chega a um vetor **do próprio espaço**. Isso se chama completude [@axler2024].

Os números racionais mostram o defeito que se quer evitar: $1;\ 1{,}4;\ 1{,}41;\ 1{,}414\ldots$ são todos racionais e se aproximam de $\sqrt2$, que não é. As funções contínuas têm o mesmo defeito: somas de ondas contínuas podem se aproximar de um degrau. O espaço certo é o das funções de quadrado integrável, $L^2$, que inclui os degraus. Em dimensão finita, todo espaço com produto interno já é completo, e por isso o assunto não apareceu antes.

:::care O que muda em dimensão infinita
Nem tudo passa sem cuidado. Um operador hermitiano pode não ter autovetor algum dentro do espaço: posição e momento são assim, e o espectro deles é contínuo. O traço de um comutador, que é zero para matrizes, deixa de ser: $[x, p] = i\hbar$ é impossível com matrizes finitas. E nem todo operador simétrico é autoadjunto, porque as condições nas bordas também contam. Este livro usa as regras com o cuidado habitual dos físicos e avisa onde elas falham.
:::

## Exercícios

1. Mostre que $f(x) = x$ e $g(x) = 1$ são ortogonais em $[-1, 1]$, e não em $[0, 1]$.
2. Calcule $\int x^2\,\delta(x - 3)\,dx$ e $\int x^2\,\delta(2x)\,dx$.
3. Aplique Gram-Schmidt a $1, x, x^2$ em $[-1, 1]$. Que polinômios famosos aparecem?

:::deep Respostas
1. $\int_{-1}^1 x\,dx = 0$, e $\int_0^1 x\,dx = 1/2$. A ortogonalidade depende do intervalo.
2. $9$ e $0$. Em geral, $\delta(2x) = \tfrac12\delta(x)$.
3. $1$, $x$ e $x^2 - \tfrac13$: os polinômios de Legendre, a menos de um fator. Com $x = \cos\theta$, são a parte angular dos orbitais do hidrogênio com simetria em torno do eixo $z$.
:::

## Teste o que ficou

:::quiz
? O que faz o papel da soma $\sum_iv_i^*w_i$ para funções?
- A derivada do produto | Ela dá outra função, e queremos um número.
+ A integral de $f^*g$ | Certo. A soma sobre o índice virou soma sobre as posições.
- O valor do produto na origem | Isso olha para um ponto só.
? Que matriz representa a segunda derivada em uma malha?
+ $-2$ na diagonal e $1$ nos vizinhos, tudo dividido por $h^2$ | Isso. É a matriz da cadeia de átomos.
- Uma diagonal com os valores de $f''$ | Isso já seria a resposta, não o operador.
- A identidade | A identidade não muda a função.
? Por que a onda plana $e^{ikx}$ em toda a reta não é um vetor do espaço de Hilbert?
- Porque é complexa | Vetores complexos são bem-vindos.
- Porque não é contínua | Ela é contínua em todo lugar.
+ Porque a integral do seu módulo ao quadrado é infinita | Sim. Só pacotes, que somam muitas ondas, têm norma finita.
:::
