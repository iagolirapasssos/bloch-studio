---
lead: Quase nenhum dispositivo real tem solução no papel. Antenas de celular, chips de luz e aviões invisíveis ao radar saem do computador. Este capítulo mostra como o cálculo é feito por dentro e, mais importante, como saber se ele está certo.
- escrever um programa de FDTD em uma dimensão
- escolher a grade e o passo de tempo
- absorver ondas na borda da grade
- escolher entre FDTD, elementos finitos e outros métodos
---
## Maxwell em um tabuleiro

Kane Yee achou em 1966 o arranjo que ainda se usa [@yee1966]. Ponha $E$ nos nós da grade e $H$ no meio das casas. Faça o mesmo no tempo: $E$ nos instantes inteiros, $H$ nos meios. Cada derivada fica centrada, com erro de segunda ordem, e cada campo avança usando só os vizinhos:

:::eq yee-eq

É o método das diferenças finitas no domínio do tempo, FDTD na sigla em inglês [@inan; @meep2010]. Não há sistema linear nem matriz. Em três dimensões, as componentes de $\mathbf{E}$ ficam nas arestas de cada cubo e as de $\mathbf{H}$, nas faces, e $\nabla\cdot\mathbf{B} = 0$ se mantém sozinho, até o arredondamento.

:::sim emfdtd

O programa inteiro cabe em vinte linhas, em unidades com $c = \Delta x = 1$:

```python
import numpy as np

N, n, S = 800, 2.0, 0.5
eps = np.ones(N + 1)
eps[N // 2:] = n**2
eps[N // 2] = (1 + n**2) / 2      # média na fronteira
x = np.arange(N + 1)

def pulso(x):
    return np.exp(-((x - 200) / 20)**2)

E = pulso(x)
H = pulso(x[:-1] + 0.5 + S / 2)   # meio passo à frente
antes = (E[:400]**2 + H[:400]**2).sum()

for passo in range(900):
    E[1:-1] -= S / eps[1:-1] * (H[1:] - H[:-1])
    H -= S * (E[1:] - E[:-1])

depois = (E[:400]**2 + H[:400]**2).sum()
print(depois / antes, ((n - 1) / (n + 1))**2)
```

Ele imprime 0,1110 contra 0,1111 da fórmula de Fresnel.

## O passo que não pode ser grande

Em um passo de tempo, a informação anda uma casa na grade. Se a luz andar mais que isso, o programa não tem como acompanhar, e o erro explode:

:::eq courant-eq

É o [[courant-number]]. Na simulação, ponha 1,05 e espere.

A grade também muda a velocidade da luz. Uma onda plana na grade obedece a

:::eq numdisp-eq

Com $S = 0{,}5$ e 10 pontos por comprimento de onda, a onda anda 1,2% mais devagar. Com 20 pontos, 0,3%. O erro cai com o quadrado, e se acumula: depois de cem comprimentos de onda, 0,3% já é um terço de onda de atraso. Em duas ou três dimensões, ele ainda depende da direção.

:::steps Quanto custa um cubo de 5 μm de silício?
1. Com luz de 1,55 μm e índice 3,5, 20 pontos por onda dentro do material pedem $\Delta x = \dfrac{\lambda}{20\,n} = \dfrac{1550}{20\times3{,}5} = 22\ \mathrm{nm}$.
? Conta a onda no material, e não no vácuo.
2. São $(5000/22)^3 \approx 1{,}2\times10^7$ casas, com seis campos de 8 bytes: 0,6 GB.
? Cabe em um computador comum.
3. O passo é $\Delta t = \dfrac{0{,}5\,\Delta x}{c} = 3{,}7\times10^{-17}\ \mathrm{s}$. Um picossegundo são 27 mil passos.
? Uma ressonância com $Q$ alto toca por muito mais que isso, e é aí que o FDTD sofre.
4. Cortar $\Delta x$ pela metade multiplica o custo por 16.
? Oito vezes mais casas e duas vezes mais passos.
:::

## A borda que engole a onda

A grade acaba, e o espaço, não. Uma borda simples é um espelho. Jean-Pierre Berenger mostrou em 1994 como construir uma camada que absorve sem refletir [@berenger1994]. A leitura mais clara é a de uma coordenada que fica complexa [@johnsonpml]:

:::eq pml-eq

A onda não percebe a troca, porque a solução continua sendo a mesma função, vista em outros pontos. Ela só decai. É a [[matched-layer]].

:::care Ela é perfeita nas equações, e não na grade
Ao passar para a grade, sobra uma pequena reflexão, que diminui se a absorção for ligada aos poucos. E a PML falha quando a estrutura entra nela em um desenho periódico, como um cristal fotônico cortado, ou com ondas em que a fase e a energia andam em sentidos opostos [@johnsonpml].
:::

## Outros caminhos

| Método | Como funciona | Bom para |
|---|---|---|
| FDTD | avança no tempo em uma grade | resposta em banda larga, pulsos, materiais não lineares |
| Elementos finitos | malha de tetraedros, uma frequência por vez | formas curvas, metais, ressonâncias |
| Ondas planas | autovalores em uma célula que se repete | bandas de cristais fotônicos [@mpb2001] |
| Equações integrais | só a superfície, com funções de Green | antenas e objetos grandes em espaço livre |

Os elementos finitos partem de uma forma integral da equação, multiplicada por uma função de teste $\mathbf{w}$:

$$\int\left[\frac{1}{\mu_r}(\nabla\times\mathbf{w})\cdot(\nabla\times\mathbf{E}) - \frac{\omega^2}{c^2}\,\varepsilon_r\,\mathbf{w}\cdot\mathbf{E}\right]dV = i\omega\mu_0\int\mathbf{w}\cdot\mathbf{J}\;dV$$

O campo vira uma soma de funções simples em cada tetraedro, e a integral, uma matriz esparsa. As funções usadas moram nas **arestas**, e não nos vértices. Com funções de vértice aparecem soluções falsas, com divergente errado. É o mesmo cuidado de Yee, em outra linguagem.

## Como saber se está certo

1. **Converja.** Refaça com uma grade mais fina e veja o número mudar. Se não mudou, ótimo; se mudou, continue. Veja {ch:convergence}.
2. **Compare com uma solução exata.** Fresnel para camadas, Mie para esferas. A simulação de {ch:scattering} serve de gabarito.
3. **Confira a energia.** Reflexão, transmissão e absorção precisam somar 1.
4. **Troque fonte e detector.** Em meios recíprocos, o sinal é o mesmo.
5. **Afaste a borda.** Se o resultado muda, a absorção não está boa.

Em um degrau de índice, a ordem do erro cai de dois para um, porque a fronteira passa no meio de uma casa. Os programas sérios fazem uma média cuidadosa de $\varepsilon$ ali para recuperar a precisão. A linha "média na fronteira" do código acima é a versão mais simples dela.

## Exercícios

1. Mostre que a relação de dispersão da grade dá $\omega = ck$ exato quando $S = 1$.
2. Por que não se usa sempre $S = 1$?
3. Um metal tem $\varepsilon_r = -20$. O que acontece se você puser esse número direto no FDTD?

:::deep Respostas
1. $\sin(\omega\Delta t/2) = \sin(k\Delta x/2)$ com $\Delta x = c\Delta t$.
2. Em 2D e 3D o limite é menor que 1, e dentro de um material de índice $n$ a onda anda $S/n$ casas por passo, e não uma.
3. A conta explode. $\varepsilon$ negativo só existe junto com dispersão: é preciso calcular também a polarização, com a equação da mola de {ch:scattering}.
:::

## Teste o que ficou

:::quiz
? Você corta a grade pela metade sem mudar o passo de tempo. O programa explode. Por quê?
- Falta memória | Ele pararia com outro aviso.
+ O número de Courant dobrou e passou do limite | Certo. Corte o tempo junto.
- A grade fina é menos precisa | É mais precisa.
? A soma R + T deu 1,04 em um material sem perdas. Isso
- é aceitável | Energia não aparece do nada.
- mostra ganho no material | Não há ganho no modelo.
+ avisa de um erro: normalização, tempo curto ou borda ruim | Isso. Procure antes de continuar.
? Qual método você usaria para a resposta de uma antena em cem frequências de uma só vez?
+ FDTD, com um pulso curto e a transformada de Fourier | Certo. Uma rodada dá todas.
- Ondas planas | Servem para estruturas periódicas.
- Elementos finitos com uma frequência | Funciona, mas são cem contas.
:::
