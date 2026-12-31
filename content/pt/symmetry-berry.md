---
lead: Uma simetria diz o que não muda, e disso saem leis de conservação, níveis que vêm aos pares e transições proibidas. Uma fase esquecida por quase sessenta anos completa a história e explica os materiais topológicos.
- usar a paridade para anular integrais
- explicar por que a inversão do tempo leva ao par de Kramers
- calcular a fase de Berry de um spin que segue um campo
- ligar a curvatura de Berry às bandas de um cristal
---
## Simetria é um operador

Uma simetria é uma mudança que não altera nenhuma probabilidade. Eugene Wigner mostrou que ela sempre se escreve como um operador unitário $\hat U$, ou como um antiunitário, que também troca $i$ por $-i$. Se ela deixa a física igual, $\hat U\hat H\hat U^{-1} = \hat H$, isto é, $[\hat H, \hat U] = 0$. Daí saem três presentes [@tongtqm1]:

- **Rótulos.** Os estados de energia podem ser também autoestados da simetria.
- **Conservação.** O que gera uma simetria contínua não muda no tempo.
- **Degenerescência.** Se $\hat U$ leva um estado a outro diferente, os dois têm a mesma energia.

| Simetria | Operador | O que se conserva |
| --- | --- | --- |
| deslocar | $e^{-i\hat pa/\hbar}$ | momento |
| girar | $e^{-i\hat{\mathbf J}\cdot\mathbf n\theta/\hbar}$ | momento angular |
| deslocar de uma célula | $\hat T_{\mathbf R}$ | momento cristalino |
| inverter o espaço | $\hat\Pi$ | paridade |

:::steps Paridade: zerar sem integrar
1. $\hat\Pi\,\psi(\mathbf{r}) = \psi(-\mathbf{r})$, com $\hat\Pi^2 = 1$: os autovalores são $\pm1$, par e ímpar.
? Orbitais s e d são pares; p e f, ímpares.
2. A posição é ímpar: $\hat\Pi\hat{\mathbf{r}}\hat\Pi = -\hat{\mathbf{r}}$.
? Virar o espaço vira o vetor.
3. Entre estados de mesma paridade, $\langle a|\hat{\mathbf{r}}|b\rangle = -\langle a|\hat{\mathbf{r}}|b\rangle = 0$.
? Só o zero é igual ao próprio oposto. Um cristal com centro de inversão não tem polarização espontânea pela mesma razão.
:::

## Rodar o filme ao contrário

Inverter o tempo mantém a posição e troca o sinal do momento e do spin. Para preservar $[\hat x, \hat p] = i\hbar$, o operador $\hat\Theta$ precisa trocar também o sinal de $i$: é antiunitário. Para uma partícula sem spin, é só conjugar a função de onda. Para spin 1/2, $\hat\Theta = -i\sigma_yK$, com $K$ a conjugação. E então, uma conta de uma linha muda tudo:

:::eq kramers

:::deep Por que os níveis vêm aos pares
$\hat\Theta^2 = (-i\sigma_y)(-i\sigma_y)^* = (-i\sigma_y)(-i\sigma_y) = -\sigma_y^2 = -1$, porque $-i\sigma_y$ é uma matriz real.

Seja $|\psi\rangle$ um nível de energia $E$. $\hat\Theta|\psi\rangle$ tem a mesma energia. Seria o mesmo estado, $\hat\Theta|\psi\rangle = e^{i\alpha}|\psi\rangle$? Aplique de novo: $\hat\Theta^2|\psi\rangle = \hat\Theta e^{i\alpha}|\psi\rangle = e^{-i\alpha}\hat\Theta|\psi\rangle = e^{-i\alpha}e^{i\alpha}|\psi\rangle = |\psi\rangle$. Mas $\hat\Theta^2 = -1$. Contradição: são dois estados.
:::

É o teorema de Kramers: com número ímpar de elétrons e sem campo magnético, **todo** nível é pelo menos duplo, por mais torto que seja o cristal. Nas bandas, $E_\uparrow(\mathbf{k}) = E_\downarrow(-\mathbf{k})$, e em $\mathbf{k} = 0$ e em pontos especiais da borda da zona as duas bandas de spin se tocam por obrigação. Os isolantes topológicos em duas dimensões nascem dessa obrigação.

## A fase que ninguém olhava

Mude o hamiltoniano bem devagar, dando uma volta completa: gire um campo magnético e traga-o de volta. O estado fundamental acompanha e termina onde começou, a menos de uma fase. Parte dela é a conhecida, $-\tfrac1\hbar\int E\,dt$. Em 1984, Michael Berry mostrou que sobra outra parte, que não depende do tempo gasto, só do caminho [@berry1984]:

:::eq berry-phase

Uma comparação ajuda. Ande na superfície da Terra com uma lança que você nunca gira. Do polo Norte desça ao equador, siga um quarto de volta e suba de novo ao polo. A lança chega apontando 90° para o lado. Ninguém a girou: foi a curvatura da esfera. Na fase de Berry, a "superfície" é a dos estados quânticos.

:::deep De onde vem a fórmula
Escreva $|\psi(t)\rangle = e^{i\gamma(t)}e^{-\frac{i}{\hbar}\int E\,dt}|n(\mathbf{R}(t))\rangle$ e ponha na equação de Schrödinger. O termo da energia cancela, e sobra $i\dot\gamma|n\rangle + |\dot n\rangle = 0$ na direção de $|n\rangle$. Feche com $\langle n|$: $\dot\gamma = i\langle n|\dot n\rangle = i\langle n|\nabla_{\mathbf R}n\rangle\cdot\dot{\mathbf{R}}$. Integre, e o tempo desaparece.

Trocar $|n\rangle$ por $e^{i\chi(\mathbf{R})}|n\rangle$ muda o integrando por um gradiente, que não contribui em uma volta fechada. Por isso só a volta completa é mensurável, a menos de $2\pi$.
:::

:::sim berry

O campo descreve um cone de abertura $\theta$. O ângulo sólido é $\Omega = 2\pi(1 - \cos\theta)$, e a fase do spin que segue o campo é $\gamma = -\Omega/2$. Em $60°$, $\Omega = \pi$ e $\gamma = -\pi/2$. A simulação soma os produtos $\langle n_j|n_{j+1}\rangle$ ao longo de uma volta em passos, e chega ao mesmo número. É assim que os programas calculam fases de Berry em cristais.

## No cristal, o caminho é a zona de Brillouin

Troque $\mathbf{R}$ por $\mathbf{k}$ e $|n\rangle$ pela parte periódica da onda de Bloch, $|u_{\mathbf{k}}\rangle$. O campo que faz a fase se chama curvatura de Berry, $\Omega_z(\mathbf{k})$. Ela tem consequências que se medem [@xiao2010]:

- **Um cone de Dirac.** Dar a volta em um ponto K do grafeno rende uma fase $\pi$, e ela desloca os degraus do efeito Hall quântico.
- **Uma zona inteira.** A soma da curvatura sobre a zona toda é $2\pi$ vezes um inteiro, o número de Chern, e a condutância Hall é esse inteiro vezes $e^2/h$.
- **A polarização.** A de um cristal, em uma dimensão, é uma fase de Berry da banda, e não uma soma de cargas.

As simetrias mandam aqui também. Inversão impõe $\Omega(\mathbf{k}) = \Omega(-\mathbf{k})$; inversão temporal, $\Omega(\mathbf{k}) = -\Omega(-\mathbf{k})$. Com as duas, a curvatura é zero em todo $\mathbf{k}$ sem degenerescência. Para ter efeito Hall sem campo, é preciso quebrar a do tempo.

## Exercícios

1. Sem fazer integrais: $\langle2p_x|x|1s\rangle$, $\langle2s|x|1s\rangle$ e $\langle3d_{xy}|x|1s\rangle$ são zero?
2. O campo dá uma volta no equador ($\theta = 90°$). Qual é a fase? O que ela faz com o estado?
3. O íon Fe³⁺ tem 5 elétrons d. O teorema de Kramers se aplica? E Fe²⁺, com 6?

:::deep Respostas
1. Só o primeiro pode ser diferente de zero. Os outros ligam estados de mesma paridade.
2. $\Omega = 2\pi$, $\gamma = -\pi$: o estado volta com o sinal trocado. É o mesmo sinal do giro de 360° de um spin 1/2.
3. Sim para Fe³⁺, com número ímpar. Para Fe²⁺, não: o cristal pode separar todos os níveis.
:::

## Teste o que ficou

:::quiz
? Um campo magnético é ligado em um material com número ímpar de elétrons. O que acontece com os pares de Kramers?
+ Podem se separar | Certo. O campo quebra a inversão temporal.
- Continuam juntos | Só enquanto a inversão temporal vale.
- Desaparecem | Os estados continuam lá, com energias diferentes.
? Você faz a mesma volta duas vezes mais devagar. O que acontece com a fase de Berry?
- Dobra | Quem dobra é a fase da energia.
- Cai à metade | Ela não depende do tempo.
+ Não muda | Isso. Ela só depende do caminho.
? Um cristal tem inversão espacial e temporal. O que se pode dizer da curvatura de Berry?
- É máxima em k = 0 | Uma função par e ímpar ao mesmo tempo só pode ser nula.
+ É zero onde as bandas não se tocam | Sim. Por isso o interesse em quebrar uma das duas.
- A soma dá um número de Chern diferente de zero | A inversão temporal sozinha já o anula.
:::
