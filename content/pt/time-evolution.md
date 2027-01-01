---
lead: Entre uma medida e outra, o estado quântico gira com uma regularidade perfeita. Aprenda a prever esse movimento, a vê-lo em uma esfera e a comandá-lo com pulsos, que é como se programa um computador quântico e se faz uma ressonância magnética.
- prever o estado em qualquer instante a partir dos autoestados de energia
- passar da visão de Schrödinger para a de Heisenberg
- desenhar um qubit na esfera de Bloch
- calcular oscilações de Rabi e pulsos de controle
---
## O operador que leva ao futuro

Um estado isolado muda de forma que a probabilidade total continue 1. A única maneira linear de fazer isso é uma matriz unitária. Basta essa exigência, para todo intervalo de tempo, para obter a equação de Schrödinger, em que o gerador hermitiano é o hamiltoniano [@zw805dyn]:

:::eq tdse

Se $\hat H$ não depende do tempo, a solução é a exponencial do capítulo {ch:matrix-functions}. Na base dos autoestados de energia, ela é trivial: **cada componente gira com a sua própria frequência, $E_n/\hbar$, e nada mais acontece**.

:::eq energy-expansion

Daí a receita que resolve qualquer problema com $\hat H$ fixo:

1. Diagonalize $\hat H$: ache $E_n$ e $|n\rangle$.
2. Decomponha o estado inicial: $c_n = \langle n|\psi(0)\rangle$.
3. Ponha a fase $e^{-iE_nt/\hbar}$ em cada termo.
4. Some e projete no que quiser medir.

:::steps O elétron que vai e volta entre dois átomos
1. $H = \begin{pmatrix}0&-t_0\\-t_0&0\end{pmatrix}$, e no começo o elétron está no átomo 1: $|\psi(0)\rangle = |1\rangle$.
? Não é autoestado de energia, por isso vai se mover.
2. Autoestados: $|\pm\rangle = (|1\rangle \pm |2\rangle)/\sqrt2$, com energias $\mp t_0$. Logo $|1\rangle = (|+\rangle + |-\rangle)/\sqrt2$.
? Feito no capítulo {ch:dirac-notation}.
3. $|\psi(t)\rangle = \tfrac{1}{\sqrt2}\left(e^{it_0t/\hbar}|+\rangle + e^{-it_0t/\hbar}|-\rangle\right) = \cos\tfrac{t_0t}{\hbar}\,|1\rangle + i\sin\tfrac{t_0t}{\hbar}\,|2\rangle$.
? As fases se separam, e a soma deixa de apontar para o átomo 1.
4. $P_2(t) = \sin^2(t_0t/\hbar)$. Com $t_0 = 1\ \mathrm{eV}$, a primeira passagem completa leva $\pi\hbar/(2t_0) = 1{,}03\ \mathrm{fs}$.
? O salto $t$ do tight binding é literalmente a pressa com que o elétron muda de átomo.
:::

O mesmo cálculo descreve a molécula de amônia, em que o nitrogênio atravessa o plano dos hidrogênios. A separação entre os dois níveis é de $0{,}99\times10^{-4}\ \mathrm{eV}$, e a frequência, 23,87 GHz [@zw805two]. Essa oscilação foi a base do primeiro maser.

## Quem se move, o estado ou o operador?

Só as médias podem ser comparadas com o laboratório, e $\langle\psi(t)|\hat A|\psi(t)\rangle = \langle\psi(0)|\hat U^\dagger\hat A\hat U|\psi(0)\rangle$. Você pode deixar $\hat U$ no estado (visão de Schrödinger) ou juntá-lo ao operador, $\hat A_H(t) = \hat U^\dagger\hat A\hat U$ (visão de Heisenberg). Na segunda, a equação de movimento é

:::eq heisenberg-eq

Ela tem a cara da mecânica clássica, e revela duas coisas. **Quem comuta com $\hat H$ se conserva.** E, para uma partícula em um potencial, $d\langle\hat x\rangle/dt = \langle\hat p\rangle/m$ e $d\langle\hat p\rangle/dt = -\langle V'(\hat x)\rangle$: o momento médio muda com a média da força. É o teorema de Ehrenfest. Se o pacote é estreito diante da distância em que a força varia, as médias seguem a lei de Newton, e por isso uma bola não precisa de mecânica quântica.

## A esfera de Bloch

Um sistema de dois níveis usado para guardar informação se chama [[qubit]]. Tirando a fase global, que não se mede, o seu estado tem dois ângulos, e cabe na superfície de uma esfera:

:::eq bloch-sphere

Todo hamiltoniano 2 × 2 tem a forma $H = g_0I + \mathbf{g}\cdot\boldsymbol\sigma$, e o estado gira em torno de $\mathbf{g}$ com velocidade angular $2|\mathbf{g}|/\hbar$. Dois níveis são **sempre** um ímã em um campo, mesmo quando não há ímã algum: dois átomos, dois níveis de um átomo, uma corrente que circula nos dois sentidos [@zw805two].

## Empurrar no ritmo certo

Para levar um qubit de um polo ao outro, use um campo fraco que oscila. Isidor Rabi mostrou em 1937 que o efeito é grande só quando a frequência do campo coincide com a do salto entre os níveis [@rabi1937]. No referencial que gira junto com o campo, sobra um hamiltoniano parado:

:::eq rabi-eq

:::sim rabi

Com $\Delta = 0$, o estado percorre o meridiano e a inversão é total. Um pulso que dura $\pi/\Omega$ se chama **pulso π** e troca 0 por 1. A metade dele, o pulso π/2, põe o qubit no equador, em uma superposição igual. Com $\Delta \neq 0$, o eixo se inclina: o vaivém fica mais rápido e nunca completo.

:::check
Com $\Omega/2\pi = 5\ \mathrm{MHz}$ e $\Delta = 0$, o pulso π dura $1/(2\times5\ \mathrm{MHz}) = 100\ \mathrm{ns}$. Com $\Delta/2\pi = 5\ \mathrm{MHz}$, a chance máxima cai para 50%, em $1/(2\times7{,}07\ \mathrm{MHz}) = 71\ \mathrm{ns}$.
:::

É a mesma física em três lugares. Na ressonância magnética, os spins são os dos prótons do corpo. Nos relógios atômicos, dois níveis de um átomo. Nos processadores quânticos de circuito supercondutor, dois níveis de uma corrente [@krantz2019]. Que um circuito inteiro tenha níveis quantizados foi mostrado em 1985 por John Martinis, Michel Devoret e John Clarke [@martinis1985], trabalho lembrado no Nobel de Física de 2025.

:::deep A passagem para o referencial girante
Seja $H(t) = \tfrac{\hbar\omega_0}{2}\sigma_z + \hbar\Omega\cos(\omega t)\,\sigma_x$. Defina $|\psi\rangle = e^{-i\omega t\sigma_z/2}|\tilde\psi\rangle$. A derivada da exponencial soma $-\tfrac{\hbar\omega}{2}\sigma_z$ ao hamiltoniano, e o termo de $\sigma_x$ vira uma parte parada mais uma que oscila em $2\omega$.

A parte rápida se cancela na média quando $\Omega \ll \omega$, e se despreza. É a aproximação de onda girante. Sobra $\tilde H = \tfrac\hbar2(\Delta\,\sigma_z + \Omega\,\sigma_x)$, com $\Delta = \omega_0 - \omega$, e a exponencial de Pauli dá a fórmula de Rabi.
:::

## Exercícios

1. Um estado é a soma igual de dois autoestados com energias 1 eV e 3 eV. Com que período as médias oscilam?
2. Mostre que a chance de encontrar um autoestado de energia nunca muda com o tempo.
3. Um spin está em $|{+x}\rangle$, em um campo ao longo de $z$, com $H = \tfrac{\hbar\omega}{2}\sigma_z$. Ache $\langle\sigma_x\rangle(t)$.

:::deep Respostas
1. $T = 2\pi\hbar/\Delta E = 4{,}136/2 = 2{,}07\ \mathrm{fs}$.
2. $|\langle n|\psi(t)\rangle|^2 = |e^{-iE_nt/\hbar}c_n|^2 = |c_n|^2$. Só a fase muda.
3. O estado gira em volta de $z$: $\langle\sigma_x\rangle = \cos\omega t$ e $\langle\sigma_y\rangle = \sin\omega t$.
:::

## Teste o que ficou

:::quiz
? Um sistema está em um autoestado de energia. O que muda com o tempo?
+ Só uma fase global, que não se mede | Certo. Por isso se chama estado estacionário.
- A posição média | Todas as médias ficam paradas.
- A energia média | Ela é o próprio autovalor.
? Você aplicou um pulso π duas vezes seguidas, na ressonância. Onde está o qubit?
- No outro polo | Um pulso levaria até lá, e o segundo traz de volta.
- No equador | Isso é o pulso π/2.
+ De volta ao começo | Isso. Uma volta completa, com uma fase global de −1.
? Quando uma grandeza se conserva?
- Quando é hermitiana | Todas as observáveis são.
+ Quando o seu operador comuta com o hamiltoniano | Sim. A equação de Heisenberg dá derivada zero.
- Quando é medida muitas vezes | A conservação é uma propriedade das equações.
:::
