---
lead: Acenda a luz sobre um semicondutor e elétrons saltam de uma banda para outra. A que ritmo? Uma única fórmula, tão útil que Fermi a chamou de regra de ouro, responde a essa pergunta e a todas as parecidas.
- calcular a chance de uma transição provocada por uma perturbação
- deduzir e aplicar a regra de ouro
- dizer quando ela vale e quando falha
- usar regras de seleção
---
## Uma perturbação que se liga

O estado começa em $|i\rangle$, um autoestado de $\hat H_0$. Em $t = 0$ aparece $\hat V(t)$. Tire do estado as fases que você já conhece, escrevendo $|\psi(t)\rangle = \sum_n c_n(t)\,e^{-iE_nt/\hbar}|n\rangle$. Sem perturbação, os $c_n$ ficam parados. Com ela, movem-se devagar: é a [[interaction-picture]] [@zw806c4].

Em primeira ordem, a amplitude de chegar a $|f\rangle$ é

:::eq first-amplitude

Leia como uma transformada de Fourier: **a perturbação só provoca um salto de energia $\hbar\omega_{fi}$ se tiver essa frequência dentro dela**. Um fóton de luz vermelha, de 1,9 eV, não arranca um elétron de um gap de 3 eV, e mais luz não muda isso. Só um laser muito intenso consegue, somando dois fótons, e isso já é segunda ordem.

## De uma chance a um ritmo

Para uma perturbação constante, a integral dá $P_{fi} = \dfrac{4|V_{fi}|^2}{(E_f - E_i)^2}\sin^2\dfrac{(E_f - E_i)t}{2\hbar}$. Para um único estado final, isso só oscila. Mas um sólido oferece uma multidão de estados finais, tão juntos que se contam por uma densidade $\rho(E)$. Some sobre todos, e a oscilação vira um crescimento constante:

:::eq golden-eq

:::deep A soma que vira uma reta
A função $\sin^2(xt/2\hbar)/x^2$, com $x = E_f - E_i$, é um pico em $x = 0$, de altura $t^2/4\hbar^2$ e largura da ordem de $2\pi\hbar/t$. A área cresce só com $t$: a integral vale $\pi t/2\hbar$.

Se $\rho$ e $|V_{fi}|^2$ variam pouco dentro do pico, saem da integral. Sobra $4|V_{fi}|^2\rho\cdot\pi t/2\hbar = (2\pi/\hbar)|V_{fi}|^2\rho\,t$. Divida por $t$ e está pronto.
:::

A fórmula tem três ingredientes, e cada um responde a uma pergunta. **$|V_{fi}|^2$**: a perturbação liga os dois estados? **$\rho$**: há para onde ir? **$E_f = E_i$** (ou $E_i \pm \hbar\omega$, se ela oscila): a energia fecha?

## Um nível que se desfaz

:::sim golden

Aqui a conta exata é possível: um nível ligado a 121 outros é uma matriz $122 \times 122$. A chance de ainda estar no nível cai como $e^{-\Gamma t}$, e a regra de ouro acerta $\Gamma$. Repare nos três regimes. No comecinho, a queda é quadrática, e não exponencial. Depois vem a exponencial. Bem mais tarde, a partir de $t = 2\pi\hbar/\delta$, **o estado volta em parte**, porque os níveis são igualmente espaçados e as fases quase se reencontram. Com um contínuo de verdade, $\delta \to 0$ e a volta nunca chega. É assim que uma equação que não distingue passado de futuro produz algo que parece irreversível.

:::check
Com $v = 0{,}07$ e $\delta = 0{,}1$ (e $\hbar = 1$), $\Gamma = 2\pi \times 0{,}0049/0{,}1 = 0{,}308$, a vida é $3{,}25$ e a volta começa em $62{,}8$.
:::

Um estado que vive $\tau = 1/\Gamma$ não tem energia exata: a linha dele tem largura $\hbar\Gamma$. É por isso que as bandas medidas por fotoemissão são borradas, e a largura do borrão diz quanto tempo o elétron vive naquele estado.

## Luz e regras de seleção

A onda de luz visível tem centenas de nanômetros, e um átomo, décimos. Para o átomo, o campo é uniforme, $\hat V = -\hat{\mathbf{d}}\cdot\mathbf{E}(t)$, com $\hat{\mathbf{d}} = -e\hat{\mathbf{r}}$. Tudo depende de $\langle f|\hat{\mathbf{r}}|i\rangle$, e a simetria zera quase todos esses números [@zw806c4]:

- **Paridade.** $\hat{\mathbf{r}}$ troca de sinal na inversão. Os dois estados precisam ter paridades opostas.
- **Momento angular.** $\Delta\ell = \pm1$ e $\Delta m = 0, \pm1$: o fóton leva uma unidade.
- **Momento cristalino.** O fóton quase não tem momento, e o salto entre bandas é vertical no diagrama.

Por isso o 2s do hidrogênio, que não pode cair no 1s com um fóton só, vive cerca de um décimo de segundo, e o 2p, 1,6 nanossegundo. E por isso o silício, de gap indireto, é um péssimo emissor de luz.

:::steps A vida do 2p do hidrogênio
1. A emissão espontânea tem ritmo $A = \dfrac{\omega^3 d^2}{3\pi\varepsilon_0\hbar c^3}$, com $d = e\,|\langle1s|\mathbf{r}|2p\rangle|$.
? É a regra de ouro em que os estados finais são os modos da luz.
2. A integral dos orbitais dá $|\langle1s|z|2p_z\rangle| = \dfrac{2^{15/2}}{3^5}a_0 = 0{,}745\,a_0$.
? Só a componente $z$ contribui, por simetria.
3. $\hbar\omega = 10{,}2\ \mathrm{eV}$, $\omega = 1{,}55\times10^{16}\ \mathrm{s^{-1}}$ e $d = 6{,}3\times10^{-30}\ \mathrm{C\,m}$ dão $A = 6{,}3\times10^8\ \mathrm{s^{-1}}$.
? A vida é $1/A = 1{,}6\ \mathrm{ns}$ [@wiese2009].
:::

:::care Quando a regra de ouro falha
Ela pede um meio-termo no tempo: longo o bastante para o pico ficar estreito, curto o bastante para o estado inicial não ter se esvaziado. E pede muitos estados finais. Para **dois** níveis, use Rabi: não há ritmo, há um vaivém [@zw805two].
:::

## Exercícios

1. Se a densidade de estados finais triplica e o elemento de matriz cai à metade, o que acontece com o ritmo?
2. Quais transições são permitidas por dipolo: 3d → 2p, 3d → 2s, 3p → 3s, 2p → 2p?
3. Um elétron em um metal é espalhado a cada 30 fs. Qual é a largura em energia do seu estado?

:::deep Respostas
1. Cai para $3/4$ do valor.
2. 3d → 2p e 3p → 3s, com $\Delta\ell = -1$. As outras têm $\Delta\ell = -2$ e $0$.
3. $\hbar/\tau = 0{,}658/30 = 22\ \mathrm{meV}$.
:::

## Teste o que ficou

:::quiz
? Por que a chance total cresce em linha reta com o tempo, se cada estado final só oscila?
- Porque a perturbação aumenta | Ela é constante.
+ Porque o pico em energia sobe com t² e estreita com 1/t, e a área cresce com t | Certo. É a soma sobre muitos estados que cria o ritmo.
- Porque a energia não se conserva | Ela se conserva cada vez melhor com o tempo.
? Uma luz tem energia de fóton menor que o gap. O que acontece se você dobrar a intensidade?
+ Continua sem absorção de um fóton | Isso. Falta frequência, e não força.
- A absorção dobra | Dobrar zero dá zero.
- Passa a absorver metade | O gap não é um limiar de intensidade.
? Um pico de emissão ficou duas vezes mais largo. O que isso sugere?
- O estado passou a viver o dobro | Largura e vida andam ao contrário.
- O gap dobrou | A posição do pico diria isso.
+ O estado passou a viver a metade do tempo | Sim, se a largura vem da vida do estado.
:::
