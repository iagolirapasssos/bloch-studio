---
lead: Em 1928, Paul Dirac quis uma equação quântica que respeitasse a relatividade. Saíram dela, sem que ele pedisse, o spin, o magnetismo do elétron e a antimatéria. Quase oitenta anos depois, ela reapareceu dentro de um lápis.
- montar a equação de Dirac com matrizes
- mostrar que o spin e o fator g = 2 saem dela
- deduzir o acoplamento spin-órbita e a estrutura fina
- dizer quando um cálculo de sólido precisa de relatividade
---
## Uma raiz quadrada de matrizes

A relatividade diz $E^2 = p^2c^2 + m^2c^4$. A equação de Schrödinger pede $E$, e não $E^2$. Dirac procurou uma raiz **linear** no momento [@dirac1928]:

:::eq dirac-h

Eleve ao quadrado. Para os termos cruzados sumirem e o resto dar certo, é preciso $\alpha_i\alpha_j + \alpha_j\alpha_i = 2\delta_{ij}$, $\alpha_i\beta + \beta\alpha_i = 0$ e $\beta^2 = 1$. Números não fazem isso. Matrizes, sim. As três de Pauli anticomutam entre si, mas falta uma quarta, e não existe quarta em $2\times2$. O menor tamanho que serve é $4\times4$:

$$\alpha_i = \begin{pmatrix}0&\sigma_i\\\sigma_i&0\end{pmatrix}, \qquad \beta = \begin{pmatrix}I&0\\0&-I\end{pmatrix}$$

A função de onda ganhou quatro componentes. Duas são o spin. As outras duas correspondem a energias negativas, $E = -\sqrt{p^2c^2 + m^2c^4}$, e foram lidas, depois de alguma luta, como a antipartícula do elétron. Carl Anderson fotografou o pósitron em 1932.

:::check
$\hat H^2$ em blocos: a diagonal é $c^2(\boldsymbol\sigma\cdot\mathbf{p})^2 + m^2c^4 = p^2c^2 + m^2c^4$, e fora dela $mc^3(\boldsymbol\sigma\cdot\mathbf{p} - \boldsymbol\sigma\cdot\mathbf{p}) = 0$.
:::

## De volta às velocidades baixas

Elétrons em sólidos quase sempre andam muito abaixo de $c$. Nesse caso, as duas componentes de baixo são pequenas, e podem ser eliminadas com a mesma partição de Löwdin do capítulo {ch:perturbation}.

:::steps De quatro componentes para duas
1. Escreva o estado como $(\chi, \eta)$, com a energia medida a partir de $mc^2$: $E\chi = V\chi + c\,\boldsymbol\sigma\cdot\mathbf{p}\,\eta$ e $(E - V + 2mc^2)\,\eta = c\,\boldsymbol\sigma\cdot\mathbf{p}\,\chi$.
? São as duas linhas da matriz em blocos.
2. Como $2mc^2 = 1{,}02\ \mathrm{MeV}$ é enorme, $\eta \approx \dfrac{\boldsymbol\sigma\cdot\mathbf{p}}{2mc}\chi$.
? É da ordem de $v/2c$: por isso se chama a componente pequena.
3. De volta na primeira: $E\chi = \left[\dfrac{(\boldsymbol\sigma\cdot\mathbf{p})^2}{2m} + V\right]\chi$.
? Sem campo magnético, $(\boldsymbol\sigma\cdot\mathbf{p})^2 = p^2$, e aí está Schrödinger.
4. Com campo, $\mathbf{p}$ vira $\boldsymbol\pi = \mathbf{p} + e\mathbf{A}$, e $(\boldsymbol\sigma\cdot\boldsymbol\pi)^2 = \pi^2 + e\hbar\,\boldsymbol\sigma\cdot\mathbf{B}$.
? As componentes de $\boldsymbol\pi$ não comutam entre si, e o que sobra é o campo. O termo novo, $\tfrac{e\hbar}{2m}\boldsymbol\sigma\cdot\mathbf{B}$, é um ímã com $g = 2$. O valor medido é 2,0023, e a diferença vem da eletrodinâmica quântica.
:::

Um passo adiante na expansão, aparecem três correções [@simonsdirac]:

:::eq fw-h

A primeira diz que a massa cresce com a velocidade. A última, de Darwin, existe só onde o potencial é muito curvo: para um núcleo, afeta os estados s. A do meio é o [[spin-orbit]]. Uma maneira de vê-lo: no referencial do elétron, o campo elétrico do núcleo parece em parte magnético, e esse campo age sobre o spin. Um fator 2 dessa imagem simples precisa ser corrigido, e a equação de Dirac já o traz certo.

## A estrutura fina

Juntas, as três correções dão um resultado que só depende de $n$ e de $j$:

:::eq fine-structure

:::sim finestructure

:::check
Com $Z = 1$, a distância entre $2p_{3/2}$ e $2p_{1/2}$ é $\alpha^4mc^2/32 = 45{,}3\ \mu\mathrm{eV}$, como no espectro do hidrogênio [@hyperfine]. Em $Z = 32$, o do germânio, $Z^4$ é um milhão.
:::

Segundo Dirac, $2s_{1/2}$ e $2p_{1/2}$ têm a mesma energia. Em 1947, Willis Lamb e Robert Retherford mediram uma diferença, hoje conhecida como 1057 MHz ou 4 μeV [@hyperlamb]. Ela vem do vácuo do campo eletromagnético, e explicá-la deu origem à eletrodinâmica quântica moderna.

## Quando um sólido precisa de Dirac

Perto do núcleo, o elétron é rápido: $v/c \approx Z/137$ no 1s. No ouro, com $Z = 79$, isso é mais que a metade da velocidade da luz. As camadas s encolhem, as d se afastam, e a cor do ouro muda por causa disso.

- **Átomos leves (C, Si).** A relatividade fica escondida no pseudopotencial. O spin-órbita conta só em detalhes finos, como o topo da valência.
- **Átomos médios (Ga, As, Mo).** Sem spin-órbita, os gaps saem errados em cerca de um décimo de eV, e as massas dos buracos também saem erradas.
- **Átomos pesados (W, Pb, Bi).** Ele pode mudar o tipo do material. Sem ele, o seleneto de bismuto não seria um isolante topológico.

## Dirac no grafeno

Perto do ponto K, os elétrons do grafeno obedecem a $\hat H = v_F\,\boldsymbol\sigma\cdot\mathbf{p}$. É a equação de Dirac em duas dimensões, sem massa, com $v_F \approx c/300$ no lugar de $c$. Mas leia com cuidado: esse $\boldsymbol\sigma$ não é o spin. É o pseudospin, que diz em qual dos dois átomos da célula o elétron está.

:::story O paradoxo de Klein
Em 1929, Oskar Klein notou que, pela equação de Dirac, uma barreira altíssima fica **transparente**, ao contrário da de Schrödinger. Com elétrons comuns, seria preciso um campo absurdo. Em 2006, Mikhail Katsnelson, Kostya Novoselov e Andre Geim mostraram que no grafeno bastam barreiras comuns: de frente, a transmissão é de 100% [@katsnelson2006]. A razão é o pseudospin: voltar para trás exigiria invertê-lo, e um potencial suave não faz isso. É ótimo para a mobilidade e péssimo para quem quer um transistor que desligue.
:::

:::care Relativístico, mas não por velocidade
Os elétrons do grafeno andam 300 vezes mais devagar que a luz. A equação é parecida por causa da rede, e não da relatividade. A relatividade de verdade no grafeno é o spin-órbita, e ela é minúscula.
:::

## Exercícios

1. Confira que $\sigma_x\sigma_y + \sigma_y\sigma_x = 0$ e calcule $(\boldsymbol\sigma\cdot\mathbf{p})^2$.
2. Em um nível p, $\lambda\,\mathbf{L}\cdot\mathbf{S}/\hbar^2$ separa $j = 3/2$ de $j = 1/2$. Ache as duas energias.
3. Acrescente $\Delta\sigma_z$ ao hamiltoniano do grafeno. Que energias saem, e o que é $\Delta$?

:::deep Respostas
1. $\sigma_x\sigma_y = i\sigma_z$ e $\sigma_y\sigma_x = -i\sigma_z$. Os termos cruzados somem, e fica $p^2I$.
2. $+\lambda/2$ para $j = 3/2$ (quatro estados) e $-\lambda$ para $j = 1/2$ (dois). A soma ponderada é zero.
3. $E = \pm\sqrt{v_F^2p^2 + \Delta^2}$: $\Delta$ faz o papel de $mc^2$, e o gap é $2\Delta$. É o que acontece no nitreto de boro, em que os dois átomos são diferentes.
:::

## Teste o que ficou

:::quiz
? Por que a equação de Dirac precisa de matrizes 4×4?
- Porque o espaço-tempo tem quatro dimensões | É coincidência: em duas dimensões de espaço bastam matrizes 2×2.
+ Porque é o menor tamanho com quatro matrizes que anticomutam | Certo. Em 2×2 só há três.
- Porque o elétron tem quatro spins | São dois spins e dois sinais de energia.
? Em qual destes cálculos o spin-órbita não pode faltar?
- Comprimento de ligação do diamante | O carbono é leve.
- Bandas π do grafeno em escala de eV | O efeito é minúsculo ali.
+ Topo da valência de um semicondutor com bismuto | Isso. O Z alto torna o efeito comparável ao gap.
? O que o símbolo σ representa no hamiltoniano do grafeno perto de K?
- O spin do elétron | A matemática é igual, o significado não.
+ O peso da onda em cada um dos dois átomos da célula | Sim. É o pseudospin.
- A carga do elétron | A carga não é uma matriz.
:::
