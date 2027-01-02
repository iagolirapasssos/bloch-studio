---
lead: Um cristal de átomos cria bandas e gaps para os elétrons. Um cristal de furos em silício faz o mesmo com a luz. Tudo o que você aprendeu sobre sólidos volta aqui, com uma vantagem: agora é você quem escolhe a rede.
- escrever Maxwell como um problema de autovalor
- calcular o gap de um espelho de camadas
- explicar como um defeito prende a luz
- dizer o que são metamateriais e guias topológicos
---
## A luz tem um hamiltoniano

Elimine $\mathbf{E}$ das equações de Maxwell em um material sem perdas, com $\varepsilon_r(\mathbf{r})$ qualquer [@joannopoulos]:

:::eq master-h

O operador é hermitiano, e isso traz de graça tudo de {ch:spectral}: frequências reais, modos perpendiculares entre si e um princípio variacional. Com $\varepsilon_r$ periódico, vem também o teorema de Bloch, $\mathbf{H}_{\mathbf{k}}(\mathbf{r}) = e^{i\mathbf{k}\cdot\mathbf{r}}\,\mathbf{u}_{\mathbf{k}}(\mathbf{r})$, com o mesmo vetor de onda e a mesma zona de Brillouin de {ch:bloch}.

| | Elétrons | Luz |
|---|---|---|
| Campo | $\psi$, um número complexo | $\mathbf{H}$, um vetor sem divergente |
| Autovalor | $E$ | $\omega^2/c^2$ |
| Quem desenha | $V(\mathbf{r})$ | $\varepsilon_r(\mathbf{r})$ |
| Interação | elétrons se repelem | fótons quase não se veem |
| Escala | fixada por $\hbar$ e $m_e$ | nenhuma |

A última linha é preciosa. Encolha o desenho pela metade, e todas as frequências dobram; nada mais muda. Um protótipo de centímetros, testado com micro-ondas, prevê um de micrometros para a luz.

O princípio variacional diz onde o campo quer ficar:

$$\omega_0^2 \;\le\; c^2\,\frac{\int|\nabla\times\mathbf{E}|^2\,dV}{\int\varepsilon_r|\mathbf{E}|^2\,dV}$$

As frequências baixas põem o campo elétrico nas regiões de $\varepsilon_r$ alto. A banda seguinte precisa ser perpendicular à primeira, e é empurrada para as regiões de $\varepsilon_r$ baixo. A diferença entre as duas é o gap. É o mesmo argumento das duas ondas estacionárias de {ch:nearly-free}.

## Uma dimensão: o espelho de camadas

Em uma pilha de duas camadas a conta é exata:

:::eq phc-eq

É a fórmula de Kronig e Penney, com outros nomes.

:::sim emphc

O gap é mais largo quando cada camada tem um quarto de onda:

:::eq qw-gap

:::steps Um espelho para 1,55 μm
1. Com silício ($n_1 = 3{,}5$) e sílica ($n_2 = 1{,}5$), as espessuras são $d_1 = \dfrac{\lambda}{4n_1} = 111\ \mathrm{nm}, \quad d_2 = \dfrac{\lambda}{4n_2} = 258\ \mathrm{nm}$.
? Um quarto de onda em cada uma, na luz do centro.
2. A largura relativa do gap é $\dfrac{4}{\pi}\arcsin\dfrac{3{,}5 - 1{,}5}{3{,}5 + 1{,}5} = 52\%$.
? Ele vai de 1,23 a 2,10 μm, com luz de frente.
3. Com só $N = 4$ pares no ar, $R = \left[\dfrac{1 - (n_2/n_1)^{2N}}{1 + (n_2/n_1)^{2N}}\right]^2 = 99{,}5\%$.
? Um espelho de prata fica perto de 97% no visível, e absorve o resto. Este não absorve.
:::

Um contraste de índice minúsculo ainda abre um gap em uma dimensão, mas pede muitas camadas. Os espelhos dos detectores de ondas gravitacionais e dos lasers de chip são feitos assim.

## Duas e três dimensões

Em mais dimensões, o gap precisa existir em todas as direções e nas duas polarizações ao mesmo tempo, e isso exige contraste alto. Em 1987, Eli Yablonovitch propôs usar um gap completo para proibir um átomo de emitir, e Sajeev John, para localizar a luz pela desordem [@yablonovitch1987; @john1987]. Faltava um desenho. A resposta de Kai-Ming Ho, Che Ting Chan e Costas Soukoulis, em 1990, foi a rede do diamante [@ho1990].

Na prática, usa-se mais uma placa fina de silício com furos. O desenho prende a luz no plano, e a reflexão total a segura na vertical.

## Defeitos que servem

Tire um furo. Como um dopante em {ch:semiconductors}, o defeito cria um nível dentro do gap. A luz naquela frequência não tem para onde ir: é uma cavidade, com volume perto de $(\lambda/n)^3$ e $Q$ que passa de um milhão. Tire uma fila de furos e tem-se um guia, que faz curvas fechadas. O [[photonic-crystal]] vira uma placa de circuito para a luz.

## Metamateriais

Se os detalhes são muito menores que a onda, ela não os vê: sente um material médio, com $\varepsilon$ e $\mu$ efetivos. Anéis de metal cortados respondem ao campo magnético como minúsculos circuitos RLC, e logo acima da ressonância $\mu$ fica negativo. Victor Veselago havia mostrado em 1968 que, com $\varepsilon$ e $\mu$ negativos juntos, a luz refrata para o lado contrário [@veselago1968]. Em 2001, Richard Shelby, David Smith e Sheldon Schultz mediram isso com micro-ondas em um prisma de fios e anéis [@shelby2001].

O passo seguinte foi usar uma mudança de coordenadas como projeto. As equações de Maxwell têm a mesma forma em qualquer sistema de coordenadas, e uma deformação do espaço equivale a um material. John Pendry, David Schurig e David Smith mostraram como desviar a luz em torno de um objeto [@pendry2006].

:::care O que um [[metamaterial]] não faz
Ele obedece a Kramers-Kronig. Índice negativo só existe perto de uma ressonância, em faixa estreita e com perdas. No visível, as perdas do metal são pesadas. Um manto que esconda um objeto grande em todas as cores violaria a causalidade.
:::

## Topologia com luz

O [[chern-number]] é uma propriedade das ondas de Bloch, e não dos elétrons. Duncan Haldane e Srinivas Raghu notaram que bandas de luz também podem tê-lo, se um material magnético quebrar a inversão do tempo. Na borda surge um guia de mão única, em que a luz não pode voltar ao encontrar um obstáculo [@haldaneraghu]. Em 2009, Zheng Wang e colegas viram isso com micro-ondas, contornando uma peça de metal [@wang2009].

Na luz visível, a resposta magnética é fraca demais, e a pesquisa segue por outros caminhos: cadeias de ressonadores, guias torcidos e pseudospins. Nem todos têm a proteção total contra a volta, e a revisão de Tomoki Ozawa e colegas separa os casos [@ozawa2019].

## Exercícios

1. Por que o operador $\hat\Theta$ é escrito para $\mathbf{H}$, e não para $\mathbf{E}$?
2. Mostre que a primeira banda começa em $\omega = 0$ com $\omega \approx ck/n_{\mathrm{ef}}$. Quem é $n_{\mathrm{ef}}$ na pilha?
3. O que muda nas bandas se $\varepsilon_r$ for multiplicado por 4 em toda parte?

:::deep Respostas
1. Com $\mathbf{E}$ a equação é $\nabla\times\nabla\times\mathbf{E} = (\omega/c)^2\varepsilon_r\mathbf{E}$, um problema generalizado, com $\varepsilon_r$ no papel da matriz de sobreposição.
2. Expanda a fórmula até a segunda ordem: $n_{\mathrm{ef}}^2 = (d_1n_1^2 + d_2n_2^2)/a$, a média de $\varepsilon_r$.
3. Todas as frequências caem pela metade, e a forma das bandas fica igual.
:::

## Teste o que ficou

:::quiz
? Você quer um cristal fotônico que funcione com metade do comprimento de onda. Basta
+ reduzir todas as dimensões pela metade, se o índice for o mesmo | Certo. Não há escala própria.
- dobrar o índice | Isso muda a frequência, mas índices não dobram à vontade.
- trocar o material | Não é necessário.
? Por que um espelho de camadas reflete melhor que um de prata?
- Porque as camadas são mais duras | A dureza não entra.
+ Porque ele reflete por interferência, sem absorver | Isso.
- Porque o vidro é mais reflexivo | Cada superfície reflete pouco.
? O guia de mão única de Haldane e Raghu precisa de
- um índice negativo | Não tem relação.
+ um material que quebre a inversão do tempo | Certo. Só assim o número de Chern pode não ser zero.
- luz polarizada | A topologia está nas bandas.
:::
