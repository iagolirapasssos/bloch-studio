---
lead: Em 1922, um feixe de átomos de prata entrou em um ímã e saiu dividido em dois, sem nada no meio. Esse resultado contém quase toda a mecânica quântica: resultados discretos, probabilidade, e medidas que mudam o que se mede.
- enunciar as regras da mecânica quântica em Dirac e em matrizes
- calcular probabilidades e médias de uma medida
- escrever o estado de um spin em qualquer direção
- provar o princípio da incerteza
---
## O feixe que se partiu em dois

Walther Gerlach e Otto Stern mandaram átomos de prata por um campo magnético mais forte de um lado que do outro [@gerlach1922]. Um campo assim empurra um pequeno ímã para cima ou para baixo, conforme a sua inclinação. Se os átomos fossem ímãs comuns, com todas as inclinações possíveis, a placa mostraria uma mancha contínua. Mostrou duas.

Hoje sabemos que o ímã é o [[spin]] do elétron mais externo da prata, e que medir o spin em **qualquer** eixo dá sempre $+\hbar/2$ ou $-\hbar/2$. Dois resultados, logo dois estados de base, logo matrizes 2 × 2 [@zw805spin].

:::sim sterngerlach

Experimente três coisas. Com o segundo ímã em 0°, todos os que passaram no primeiro passam de novo: medir duas vezes seguidas dá o mesmo resultado. Em 90°, metade passa, **e o terceiro ímã volta a encontrar metade para baixo**, embora só tenham entrado spins para cima. A medida no eixo $x$ apagou o que se sabia do eixo $z$. Desligue o segundo ímã, e o terceiro volta a dar só ↑.

## As regras do jogo

Toda a mecânica quântica cabe em poucas regras, que se chamam postulados porque não se deduzem de nada mais simples.

1. **Estado.** Um sistema isolado é descrito por um ket $|\psi\rangle$ de comprimento 1. Em matrizes, uma coluna com $\boldsymbol\psi^\dagger\boldsymbol\psi = 1$.
2. **Observável.** Cada grandeza que se mede é um operador hermitiano $\hat A$, uma matriz com $A^\dagger = A$.
3. **Resultado.** Uma medida de $\hat A$ dá um dos seus autovalores $a$, e nada mais.
4. **Probabilidade.** A chance de sair $a$ é o quadrado da projeção do estado no autoestado (regra de Born).
5. **Depois.** Logo após dar $a$, o estado passa a ser o autoestado correspondente.
6. **Movimento.** Entre medidas, o estado segue a equação de Schrödinger. É o próximo capítulo.

As regras 4 e 5, em fórmulas:

:::eq born-dirac

Se vários autoestados têm o mesmo autovalor, o projetor é a soma dos projetores deles. A média de muitas medidas, feitas em muitas cópias do mesmo estado, tem uma forma curta:

:::eq expectation

:::deep De onde sai a fórmula da média
Some cada resultado vezes a sua chance: $\sum_a a\,|\langle a|\psi\rangle|^2 = \sum_a \langle\psi|a\rangle\,a\,\langle a|\psi\rangle = \langle\psi|\left(\sum_a a\,|a\rangle\langle a|\right)|\psi\rangle$. O parêntese é a forma espectral de $\hat A$.
:::

## Um spin em qualquer direção

Os operadores de spin são $\hat S_x$, $\hat S_y$ e $\hat S_z$, iguais a $\hbar/2$ vezes as [[pauli-matrices]]. Na direção $\hat{\mathbf{n}}$, com ângulos $\theta$ e $\varphi$, o operador é $\hat S_n = \tfrac{\hbar}{2}\,\hat{\mathbf{n}}\cdot\boldsymbol\sigma$, e os seus autoestados são

:::eq spin-n

:::steps De ↑ em z para um eixo inclinado
1. O átomo sai do primeiro ímã em $|{\uparrow}\rangle$, a coluna $(1, 0)$. O segundo ímã mede em um eixo a $\theta$ de $z$, com $\varphi = 0$.
? O estado é um autovetor de $\hat S_z$, e não de $\hat S_n$.
2. **Dirac:** $\langle{+}_n|{\uparrow}\rangle = \cos(\theta/2)$. **Matrizes:** $\begin{pmatrix}\cos\frac\theta2&\sin\frac\theta2\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix} = \cos\frac\theta2$.
? O bra do autoestado é a linha conjugada.
3. A chance de passar é $\cos^2(\theta/2)$: 100% em 0°, 75% em 60°, 50% em 90° e 0 em 180°.
? Na simulação, compare com a primeira leitura.
4. A média é $\langle\hat S_n\rangle = \tfrac{\hbar}{2}(\cos^2\tfrac\theta2 - \sin^2\tfrac\theta2) = \tfrac{\hbar}{2}\cos\theta$.
? A **média** se comporta como a sombra de uma seta comum. Cada resultado, não.
:::

## O que não se pode saber junto

Se dois operadores comutam, eles têm uma base comum de autoestados, e as duas grandezas podem ter valor certo ao mesmo tempo. Se não comutam, há um limite. Chame de $\Delta A$ o desvio padrão dos resultados, $\sqrt{\langle A^2\rangle - \langle A\rangle^2}$. Howard Robertson provou em 1929, para qualquer par [@robertson1929; @zw805unc]:

:::eq robertson

Para posição e momento, $[\hat x, \hat p] = i\hbar$, e sai a forma de Heisenberg, $\Delta x\,\Delta p \ge \hbar/2$.

:::deep A prova, em quatro linhas
Defina $|f\rangle = (\hat A - \langle A\rangle)|\psi\rangle$ e $|g\rangle = (\hat B - \langle B\rangle)|\psi\rangle$. Os quadrados dos comprimentos são as variâncias: $\langle f|f\rangle = (\Delta A)^2$ e $\langle g|g\rangle = (\Delta B)^2$.

A desigualdade de Schwarz diz que $\langle f|f\rangle\langle g|g\rangle \ge |\langle f|g\rangle|^2$. E o módulo de um número complexo nunca é menor que a sua parte imaginária, que vale $\tfrac{1}{2i}(\langle f|g\rangle - \langle g|f\rangle)$.

Abra os produtos: as médias se cancelam, e sobra $\langle f|g\rangle - \langle g|f\rangle = \langle[\hat A, \hat B]\rangle$. Tire a raiz, e está provado.
:::

:::check
No estado $|{\uparrow}\rangle$, $\langle\hat S_x^2\rangle = \hbar^2/4$ e $\langle\hat S_x\rangle = 0$, logo $\Delta S_x = \hbar/2$, e o mesmo para $y$. O produto é $\hbar^2/4$. O limite é $\tfrac12|\langle i\hbar\hat S_z\rangle| = \tfrac12\hbar\cdot\tfrac\hbar2 = \hbar^2/4$. A igualdade vale.
:::

:::care O que a incerteza não diz
Ela não fala de aparelhos ruins nem de um elétron que leva um empurrão. $\Delta x$ e $\Delta p$ são os espalhamentos de medidas perfeitas, feitas em cópias diferentes do mesmo estado. O estado simplesmente não possui os dois valores.
:::

## E o tempo?

A relação $\Delta E\,\Delta t \ge \hbar/2$ também existe, mas o tempo não é um operador. O $\Delta t$ é o tempo que uma média leva para mudar de forma perceptível [@zw805unc]. Um estado com energia exata não muda nunca. Um estado que vive pouco tem energia espalhada: um nível que dura 1 ns tem largura de cerca de $\hbar/\tau = 0{,}66\ \mu\mathrm{eV}$. É assim que se mede a vida de um estado pela largura da linha que ele emite.

## Exercícios

1. Um spin está em $|{\uparrow}\rangle$. Passa por um ímã em 45° (saída +) e por outro em 90° (saída +). Que fração chega ao fim? Compare com um único ímã em 90°.
2. No estado $(3, 4i)/5$, ache as chances de $\uparrow$ e de $\downarrow$ e a média de $\hat\sigma_y$.
3. Um elétron está preso em 0,1 nm. Estime a energia cinética mínima.

:::deep Respostas
1. $\cos^4(22{,}5°) = 0{,}73$, contra $0{,}5$. Medir no meio do caminho **ajuda** a virar o spin. Com infinitos ímãs intermediários, todos chegam.
2. $36\%$ e $64\%$. $\langle\hat\sigma_y\rangle = 2\,\mathrm{Im}(\psi_1^*\psi_2) = 2\cdot12/25 = 0{,}96$.
3. Com $\Delta x = 0{,}1\ \mathrm{nm}$, $\Delta p \ge \hbar/(2\Delta x)$ e $E \ge \hbar^2/(8m\Delta x^2) = 0{,}95\ \mathrm{eV}$.
:::

## Teste o que ficou

:::quiz
? Um spin saiu + em x. Logo depois, mede-se z. O que sai?
- O valor de z que ele tinha antes | A medida em x apagou essa informação.
+ ↑ ou ↓, com 50% cada | Certo. O estado + em x é uma soma igual dos dois.
- Zero | Zero não é autovalor do spin ½.
? Uma grandeza tem matriz com autovalores 1 e 3. A média em certo estado é 2,2. O que uma medida pode dar?
+ 1 ou 3 | Isso. O 2,2 é a média de muitas medidas.
- 2,2 | A média não precisa ser um resultado possível.
- Qualquer valor entre 1 e 3 | Só os autovalores aparecem.
? Quando duas grandezas podem ter valor certo no mesmo estado, em toda uma base?
- Quando os aparelhos são bons | O limite não vem dos aparelhos.
- Quando uma é o quadrado da outra e só nesse caso | Esse é um exemplo, mas há muitos outros.
+ Quando os operadores comutam | Sim. Então há uma base comum.
:::
