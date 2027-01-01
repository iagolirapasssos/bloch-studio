---
lead: Toda coisa que balança pouco em torno de um equilíbrio é um oscilador harmônico: uma molécula, um átomo em um cristal, a luz em uma cavidade. Dirac o resolveu sem nenhuma equação diferencial, com um truque que você vai usar até o fim do livro.
- resolver o oscilador só com álgebra
- escrever $\hat a$, $\hat a^\dagger$, $\hat x$ e $\hat p$ como matrizes
- explicar a energia de ponto zero
- descrever um estado coerente
---
## Fatorar uma energia

A energia é $\hat H = \hat p^2/2m + m\omega^2\hat x^2/2$. É uma soma de quadrados. Com números, $u^2 + v^2 = (u - iv)(u + iv)$. Tente o mesmo aqui, com os dois operadores

:::eq ladder-def

Como $\hat x$ e $\hat p$ não comutam, sobra um resto, e é esse resto que faz toda a física:

:::eq ladder-h

Tudo se resume a achar os autovalores de $\hat N = \hat a^\dagger\hat a$.

:::steps A escada, degrau por degrau
1. Seja $\hat N|n\rangle = n|n\rangle$. Do comutador, $\hat N\hat a = \hat a(\hat N - 1)$. Logo $\hat N(\hat a|n\rangle) = (n - 1)\,\hat a|n\rangle$.
? O operador $\hat a$ desce um degrau. Pela mesma conta, $\hat a^\dagger$ sobe um.
2. $n = \langle n|\hat a^\dagger\hat a|n\rangle = \|\hat a|n\rangle\|^2 \ge 0$. A descida tem que parar.
? Um comprimento ao quadrado nunca é negativo.
3. Ela só para se algum degrau obedecer a $\hat a|n\rangle = 0$, e isso exige $n = 0$. Logo $n = 0, 1, 2, \ldots$
? Se $n$ fosse 2,5, a descida passaria por 0,5 e chegaria a −0,5, o que é proibido.
4. Os tamanhos: $\hat a|n\rangle = \sqrt n\,|n-1\rangle$ e $\hat a^\dagger|n\rangle = \sqrt{n+1}\,|n+1\rangle$.
? Do passo 2, o comprimento de $\hat a|n\rangle$ é $\sqrt n$.
:::

As energias são $E_n = \hbar\omega(n + \tfrac12)$, igualmente espaçadas. E o degrau de baixo não tem energia zero. Ficar parado no fundo exigiria posição e momento exatos ao mesmo tempo. Essa [[zero-point-energy]] existe de verdade: é por causa dela que o hélio não congela à pressão normal, nem perto do zero absoluto [@enss].

## Em matrizes

Na base $|0\rangle, |1\rangle, |2\rangle, \ldots$, os elementos $\langle m|\hat a|n\rangle = \sqrt n\,\delta_{m,n-1}$ formam uma matriz infinita, com números só ao lado da diagonal:

:::eq ladder-matrix

A posição é $\hat x = \sqrt{\hbar/2m\omega}\,(\hat a + \hat a^\dagger)$. Foi com tabelas assim que Heisenberg, Born e Jordan criaram a mecânica quântica em 1925, antes de Schrödinger escrever a sua equação [@heisenberg1925; @bornjordan1925].

```python
import numpy as np
N = 40
a = np.diag(np.sqrt(np.arange(1, N)), 1)     # a em ħ = m = ω = 1
x = (a + a.T) / np.sqrt(2); p = (a - a.T) / (1j * np.sqrt(2))
H = (p @ p + x @ x).real / 2
print(np.linalg.eigvalsh(H)[:4])             # 0.5 1.5 2.5 3.5
print((x @ p - p @ x)[:3, :3])               # i na diagonal
```

Troque o potencial na linha do `H` e você resolve qualquer oscilador com defeito, como faz o capítulo {ch:perturbation}.

## E a função de onda?

A condição $\hat a|0\rangle = 0$, na base das posições, é $\psi_0' = -(m\omega/\hbar)\,x\,\psi_0$. A solução é um sino. As outras saem aplicando $\hat a^\dagger$, que multiplica por $x$ e subtrai uma derivada, quantas vezes for preciso:

:::eq ho-wave

## Um estado quântico que parece uma bola

Um degrau sozinho não se mexe: a sua probabilidade é parada. Para imitar uma mola de verdade, é preciso somar muitos degraus com as fases certas. Os melhores são os autoestados do operador de descida, os [[coherent-state|estados coerentes]], que Roy Glauber usou em 1963 para descrever a luz do laser [@glauber1963]:

:::eq coherent

:::sim ladder

O sino vai e volta sem se deformar, com $\Delta x\,\Delta p = \hbar/2$ o tempo todo, e o ponto clássico o acompanha. As chances dos degraus formam uma distribuição de Poisson, de média $|\alpha|^2$ e largura $|\alpha|$ [@zw805dyn]. Agora escolha "Gato": a soma de dois estados coerentes opostos. Quando os dois sinos se cruzam no meio, aparecem franjas. É a marca de que o sistema está nos dois lugares, e não em um deles por sorteio.

:::deep Por que um coerente continua coerente
Expanda em degraus: $\hat a|\alpha\rangle = \alpha|\alpha\rangle$ pede $c_{n+1}\sqrt{n+1} = \alpha c_n$, e daí $c_n = e^{-|\alpha|^2/2}\alpha^n/\sqrt{n!}$.

Com o tempo, cada termo ganha $e^{-i(n + 1/2)\omega t}$. O fator $e^{-in\omega t}$ se junta a $\alpha^n$, e o estado é o mesmo com $\alpha$ trocado por $\alpha e^{-i\omega t}$. O número complexo $\alpha$ gira, e a sua parte real dá a posição média, $\langle x\rangle = \sqrt{2\hbar/m\omega}\,\mathrm{Re}\,\alpha$.
:::

## Do oscilador ao fônon

Um cristal com $N$ átomos tem $3N$ modos normais, e cada um é um oscilador independente. O estado do cristal é uma lista de degraus: quantos em cada modo. Subir um degrau no modo $q$ é "criar um [[phonon|fônon]]", e $\hat a^\dagger_q$ é quem faz isso. O número $n$ deixou de ser um rótulo e virou uma contagem de partículas. É a ideia do capítulo {ch:second-quantization}.

## Exercícios

1. Calcule $\langle n|\hat x^2|n\rangle$ com os operadores de escada.
2. Uma molécula de H₂ vibra com $\hbar\omega = 0{,}546\ \mathrm{eV}$. Qual é a energia de ponto zero, no modelo harmônico [@nisth2]?
3. Por que a matriz $4 \times 4$ de $\hat a$ não obedece a $[\hat a, \hat a^\dagger] = I$?

:::deep Respostas
1. $\tfrac{\hbar}{2m\omega}\langle n|\hat a\hat a^\dagger + \hat a^\dagger\hat a|n\rangle = \tfrac{\hbar}{m\omega}(n + \tfrac12)$. Os termos $\hat a\hat a$ e $\hat a^\dagger\hat a^\dagger$ não voltam a $|n\rangle$.
2. $0{,}273\ \mathrm{eV}$, dez vezes $k_BT$ à temperatura ambiente.
3. O traço de um comutador de matrizes finitas é zero, e o de $I$ é 4. O último elemento da diagonal sai $-3$: a tabela foi cortada ali.
:::

## Teste o que ficou

:::quiz
? Por que o degrau mais baixo é $n = 0$?
+ Porque $n$ é o quadrado de um comprimento, e a descida só para em zero | Certo. É um argumento só de álgebra.
- Por definição | Podia não ser assim; a conta mostra que é.
- Porque a energia mínima é zero | A energia mínima é meio ħω.
? O que faz $\hat a^\dagger$ em $|3\rangle$?
- Dá $\sqrt3\,|4\rangle$ | O fator é a raiz do degrau de chegada.
+ Dá $2\,|4\rangle$ | Isso. √(3 + 1) = 2.
- Dá $|2\rangle$ | Quem desce é o operador sem adaga.
? O que distingue um estado coerente de um degrau $|n\rangle$?
- O coerente tem energia exata | Quem tem é o degrau.
- O degrau oscila de um lado para o outro | Um degrau sozinho tem probabilidade parada.
+ O coerente oscila como uma mola clássica e não tem energia exata | Sim. Ele mistura muitos degraus.
:::
