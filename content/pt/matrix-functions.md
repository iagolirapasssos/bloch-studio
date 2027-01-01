---
lead: O que é $e$ elevado a uma matriz? É a resposta de toda equação em que a velocidade de mudança depende linearmente do estado: circuitos, populações, rotações e a equação de Schrödinger. Aqui você aprende a resolver sistemas de equações diferenciais com matrizes.
- calcular a exponencial de uma matriz de três maneiras
- resolver $\dot{\mathbf{x}} = A\mathbf{x}$ e classificar o movimento
- usar as matrizes de Pauli como base das matrizes 2 × 2
- dizer por que $e^{A+B}$ em geral não é $e^Ae^B$
---
## Uma função aplicada a uma matriz

Já sabemos somar e multiplicar matrizes, então sabemos calcular polinômios delas. Uma série de potências é um polinômio sem fim, e a mais importante define a [[matrix-exponential]]:

:::eq matexp

Se a matriz é diagonalizável, há um atalho que serve para **qualquer** função: aplique a função aos autovalores e volte para a base original.

:::eq function-of-matrix

É assim que se calcula $\sqrt{S}$, do método de Löwdin, ou a ocupação de Fermi de um hamiltoniano, $f(H)$.

:::steps A mesma exponencial, por três caminhos
1. Tome $J = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$ e calcule $e^{\theta J}$. **Pela série:** $J^2 = -I$, $J^3 = -J$, $J^4 = I$, e o ciclo se repete.
? A matriz $J$ faz o papel do número $i$.
2. Junte as potências pares e as ímpares: $e^{\theta J} = I\cos\theta + J\sin\theta = \begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.
? É a fórmula de Euler com matrizes: a exponencial de $J$ é uma rotação.
3. **Pelos autovalores:** são $\pm i$, e viram $e^{\pm i\theta}$. O traço é $2\cos\theta$, igual ao do resultado.
? O determinante é $e^{i\theta}e^{-i\theta} = 1$.
4. **Por muitos passos pequenos:** $(I + \theta J/n)^n \to e^{\theta J}$. Com $\theta = 1$ e $n = 1000$, o primeiro elemento dá $0{,}5406$, contra $\cos 1 = 0{,}5403$.
? Uma rotação finita é uma infinidade de empurrões minúsculos.
:::

## Sistemas de equações diferenciais

Derive a série de $e^{At}$ em relação ao tempo e sai $A\,e^{At}$. Logo [@mit1803]:

:::eq linear-ode

:::sim flow

Cada autovalor governa um pedaço do movimento. A parte real diz se ele cresce ou morre, e a imaginária diz com que frequência gira. Passe pelos cinco exemplos e compare:

| Autovalores | Movimento | Exemplo físico |
| --- | --- | --- |
| reais, negativos | tudo volta ao repouso | porta com amortecedor forte |
| reais, sinais opostos | sela: quase tudo foge | lápis em pé |
| imaginários puros | gira para sempre | pêndulo sem atrito, estado quântico |
| complexos, parte real negativa | espiral que entra | corda que soa e silencia |

Uma equação de segunda ordem também cabe aqui. Em $m\ddot x = -Kx - b\dot x$, chame a velocidade de $v$ e escreva

$$\frac{d}{dt}\begin{pmatrix}x\\v\end{pmatrix} = \begin{pmatrix}0&1\\-K/m&-b/m\end{pmatrix}\begin{pmatrix}x\\v\end{pmatrix}$$

Se houver um empurrão constante, $\dot{\mathbf{x}} = A\mathbf{x} + \mathbf{b}$, primeiro ache o ponto parado, $\mathbf{x}^* = -A^{-1}\mathbf{b}$, e depois aplique a exponencial à diferença.

:::check
Com $m = 1$, $K = 5$ e $b = 2$, a matriz tem traço $-2$ e determinante $5$. Os autovalores são $-1 \pm 2i$: oscila com frequência 2 e morre como $e^{-t}$.
:::

## A exponencial de uma hermitiana é unitária

A equação de Schrödinger é $i\hbar\,\dot{\boldsymbol\psi} = H\boldsymbol\psi$. É a nossa equação, com $A = -iH/\hbar$:

:::eq propagator

Como $H$ é hermitiana, os autovalores de $A$ são imaginários puros. Nada cresce nem morre, só gira. E $U^\dagger = e^{+iHt/\hbar} = U^{-1}$, logo $U$ é [[unitary]] e a probabilidade se conserva. As duas famílias se correspondem: **hermitiana é o gerador, unitária é o movimento** [@zw805dyn].

## As matrizes de Pauli

Toda matriz hermitiana 2 × 2 é uma combinação real de quatro: a identidade e as três [[pauli-matrices]]:

:::eq pauli

Cada uma tem traço 0, determinante $-1$, autovalores $\pm1$ e quadrado igual à identidade. Duas diferentes anticomutam, e o produto delas dá a terceira [@zw805spin]:

:::eq pauli-algebra

Com elas, qualquer problema de dois níveis vira geometria. Escreva $H = a_0I + \mathbf{a}\cdot\boldsymbol\sigma$. Os autovalores são $a_0 \pm |\mathbf{a}|$, e a exponencial tem forma fechada:

:::eq pauli-exp

:::deep Prova da forma fechada
Da álgebra das matrizes de Pauli, $(\hat{\mathbf{n}}\cdot\boldsymbol\sigma)^2 = |\hat{\mathbf{n}}|^2I = I$: os termos cruzados se cancelam porque as matrizes anticomutam. Então $\hat{\mathbf{n}}\cdot\boldsymbol\sigma$ se comporta como um número cujo quadrado é 1, e a série da exponencial se separa em potências pares, que somam $\cos$, e ímpares, que somam $-i\sin$ vezes a matriz. É a mesma conta feita com $J$.
:::

O metade do ângulo, $\theta/2$, tem uma consequência estranha: girar um spin de 360° troca o sinal do estado. Só com 720° ele volta ao começo.

## A ordem importa também no expoente

Com números, $e^{a+b} = e^ae^b$. Com matrizes, isso só é garantido quando elas comutam. Em geral, a [[bch-formula]] diz

:::eq bch

Os termos seguintes trazem comutadores de comutadores. Se $[A, B]$ comuta com os dois, como no caso de posição e momento, a fórmula para no segundo termo.

Os programas exploram o erro pequeno em tempos curtos. Divida o hamiltoniano em energia cinética $T$, fácil na base de ondas, e potencial $V$, fácil na base de posições, e alterne: $e^{-i(T+V)\Delta t} \approx e^{-iV\Delta t/2}e^{-iT\Delta t}e^{-iV\Delta t/2}$, com erro que cai com $\Delta t^3$. É um dos métodos mais usados para mover pacotes de ondas. A simulação do capítulo {ch:position-momentum} usa outro, também de passos curtos: alterna as partes real e imaginária da onda.

:::story
Calcular $e^A$ bem é mais difícil do que parece. Em 1978, Cleve Moler e Charles Van Loan escreveram um artigo com o título "Dezenove maneiras duvidosas de calcular a exponencial de uma matriz", e em 2003 voltaram ao assunto, 25 anos depois [@moler2003]. A conclusão: há métodos melhores e piores, e nenhum serve para tudo. Somar a série termo a termo está entre os piores: para $e^{-20}$, os termos passam de $10^7$ antes de se cancelarem.
:::

```python
import numpy as np
from scipy.linalg import expm
A = np.array([[0, 1], [-5, -2]])
print(np.linalg.eigvals(A))        # -1 ± 2i
print(expm(A * 0.5) @ [1, 0])      # posição e velocidade em t = 0,5
print(np.exp(A))                   # cuidado: exponencial de cada elemento, outra coisa
```

## Exercícios

1. Calcule $e^N$ para $N = \begin{pmatrix}0&3\\0&0\end{pmatrix}$.
2. Mostre que $\det e^A = e^{\mathrm{tr}A}$.
3. Escreva $\begin{pmatrix}3&1-i\\1+i&1\end{pmatrix}$ com matrizes de Pauli e ache os autovalores.

:::deep Respostas
1. $N^2 = 0$, então a série para: $e^N = I + N = \begin{pmatrix}1&3\\0&1\end{pmatrix}$.
2. O determinante é o produto dos autovalores $e^{\lambda_i}$, que é $e^{\sum\lambda_i}$, e a soma dos autovalores é o traço.
3. $2I + \sigma_x + \sigma_y + \sigma_z$. Os autovalores são $2 \pm \sqrt3$.
:::

## Teste o que ficou

:::quiz
? Os autovalores de $A$ são $-0{,}1 \pm 3i$. Como se move a solução de $\dot{\mathbf{x}} = A\mathbf{x}$?
- Foge em linha reta | A parte imaginária faz girar.
+ Gira muitas vezes enquanto encolhe devagar | Certo. A frequência é 3 e o decaimento, 0,1.
- Gira para sempre com o mesmo tamanho | Isso pediria parte real zero.
? Quando $e^{A+B} = e^Ae^B$?
- Sempre | Só com números.
- Quando A e B são hermitianas | Duas hermitianas podem não comutar.
+ Quando A e B comutam | Isso. O primeiro termo de correção é metade do comutador.
? $H$ é hermitiana. O que é $e^{-iHt/\hbar}$?
+ Unitária | Sim. Por isso a probabilidade se conserva.
- Hermitiana | A adjunta dela tem o sinal do expoente trocado.
- Um projetor | Projetores não têm inversa, e esta tem.
:::
