---
lead: Já sabemos quais estados existem e quais estão ocupados. Falta pô-los em movimento. Duas regras curtas dizem como um elétron de Bloch responde a um campo, e uma equação de contabilidade junta tudo em uma condutividade. No caminho, um resultado estranho: sem colisões, uma força constante não leva o elétron a lugar nenhum.
- usar as duas equações semiclássicas
- prever a oscilação de Bloch e dizer por que ela não aparece em um fio
- calcular a condutividade a partir das bandas
- separar o que vem da banda do que vem das colisões
---
## Duas regras

Um elétron de Bloch com $\mathbf{k}$ bem definido está espalhado pelo cristal todo. Para falar de posição, some estados de $\mathbf{k}$ próximos e forme um pacote, como no capítulo {ch:waves}. O pacote anda com a velocidade de grupo, e os campos empurram o seu $\mathbf{k}$:

:::eq semiclassical

A primeira equação lê a velocidade na inclinação da banda. A segunda se parece com a de Newton, mas só entram as forças **externas**. A força dos íons já está dentro de $E(\mathbf{k})$. Chama-se *semiclássica* porque trata o pacote como partícula, embora a banda seja quântica. Vale quando os campos variam pouco dentro do pacote e não são fortes a ponto de fazê-lo saltar de banda [@tongssp].

## Empurrar e voltar

Aplique um campo constante. O $k$ cresce sem parar, chega à beirada da zona e reaparece do outro lado. Enquanto isso a velocidade, que é a inclinação da banda, sobe, cai, fica negativa e volta a zero. O elétron avança, para, recua e recomeça. É a [[bloch-oscillation]].

:::eq bloch-period

:::sim blochosc

Com "nunca", o vaivém é perfeito. Escolha colisões a cada 0,3 ps, menos de um período, e o elétron é devolvido ao fundo da banda antes de completar a volta. Surge uma deriva. **São as colisões que permitem uma corrente contínua.**

:::steps Por que isso não acontece em um fio de cobre
1. Em um fio comum, o campo é bem menor que $1\ \mathrm{V/m}$. Mesmo com $1\ \mathrm{V/m}$ e $a = 0{,}3\ \mathrm{nm}$, o período seria $T_B = 13{,}8\ \mathrm{\mu s}$.
? $h/e = 4{,}14\times10^{-15}\ \mathrm{V\,s}$, dividido por $3\times10^{-10}\ \mathrm{V}$.
2. O tempo entre colisões é $2{,}5\times10^{-14}\ \mathrm{s}$.
? O elétron percorre um pedaço de $2\times10^{-9}$ da zona antes de recomeçar.
3. Aumente o período da rede para 10 nm, empilhando dois semicondutores em camadas, e o campo para $10^6\ \mathrm{V/m}$. Agora $T_B = 0{,}41\ \mathrm{ps}$.
? É uma super-rede. A zona fica trinta vezes menor, e as amostras frias têm colisões mais raras que isso.
4. O elétron oscilando emite ondas de cerca de 2 THz.
? Em 1993 essa emissão foi detectada, com frequência ajustável pelo campo de 0,5 a mais de 2 THz [@waschke1993].
:::

Três anos depois, o vaivém foi visto com átomos frios de césio em uma rede feita de luz, com a força aplicada acelerando a rede [@bendahan1996]. Lá não há vibrações nem impurezas, e o teorema de Bloch aparece puro.

## A contabilidade de Boltzmann

Um metal tem elétrons demais para seguir um a um. A [[boltzmann-equation]] conta quantos há em cada $\mathbf{k}$. Os campos empurram a distribuição inteira, e as colisões a trazem de volta em um tempo $\tau$. No regime estacionário, a bola de Fermi fica deslocada por um $\delta k = -e\mathcal{E}\tau/\hbar$. Quase tudo se cancela, e sobra a casca:

:::eq boltzmann-sigma

A derivada $-\partial f/\partial E$ é um pico de poucos $k_BT$ em torno do nível de Fermi. É ela que diz que **só os elétrons da casca conduzem**, e eles o fazem a $v_F$, não à velocidade de deriva.

:::check A fórmula contém a de Drude
Para elétrons livres, $g(E_F) = 3n/2E_F$ e $E_F = \tfrac12mv_F^2$. Então $\tfrac13e^2\cdot\dfrac{3n}{2E_F}\cdot v_F^2\,\tau = \dfrac{ne^2\tau}{m}$. O resultado é o mesmo, e a história é outra: em vez de todos os elétrons andando devagar, poucos andando muito depressa.
:::

## O que limita o tempo livre

As fontes de colisão somam as suas taxas: $1/\tau = 1/\tau_{\text{defeitos}} + 1/\tau_{\text{vibrações}}$. É a regra de Matthiessen, uma boa aproximação. Os defeitos não dependem da temperatura. As vibrações, sim: acima da temperatura ambiente há um número delas proporcional a $T$, e a resistividade dos metais cresce em linha reta. No frio elas somem, e sobra um piso que mede a pureza da amostra.

Nos semicondutores puros a história se inverte. O tempo entre colisões também cai com o calor, mas o número de portadores cresce como uma exponencial e ganha a disputa.

## Calcular de verdade

As bandas saem de tight binding ou DFT. Delas saem $v$ e $g(E)$ sem nenhum parâmetro novo. O $\tau$ é o elo fraco: calculá-lo exige as vibrações e o acoplamento delas com os elétrons. Muita gente usa um valor constante, tirado de uma medida, e programas como o BoltzTraP2 fazem essa conta a partir de um arquivo de bandas [@madsen2018]. Com $\tau$ constante, algumas razões não dependem dele. É o caso da tensão que surge entre as pontas quente e fria de um material, o efeito Seebeck.

:::care O que se pode afirmar
Com $\tau$ constante, um programa entrega $\sigma/\tau$. Publicar $\sigma$ em siemens por metro exige dizer de onde veio o $\tau$. Um artigo que não diz isso não pode ser reproduzido.
:::

Em um campo magnético, a segunda equação faz $\mathbf{k}$ dar voltas sobre a [[fermi-surface]], em um plano perpendicular ao campo, sem mudar de energia. Contar essas órbitas em campos fortes é a maneira clássica de medir a forma dela. E há um termo que falta na primeira equação, ligado à geometria das ondas $u_{\mathbf{k}}$. Ele fica para o capítulo {ch:topology}.

## Teste o que ficou

:::quiz
? Qual a velocidade de um elétron de Bloch no topo de uma banda?
+ Zero | Certo. No topo a inclinação é zero.
- Máxima | A velocidade máxima fica onde a banda é mais inclinada, no meio.
- Igual a $\hbar k/m$ | Isso vale só para o elétron livre.
? Em um cristal perfeito, sem colisões, um campo elétrico constante produz...
- uma corrente que cresce para sempre | Seria assim para elétrons livres, sem rede.
+ um vaivém sem deslocamento médio | Sim. É a oscilação de Bloch.
- uma corrente constante | Para isso são necessárias colisões.
? Você calculou $\sigma/\tau$ com um programa. O que falta para obter a condutividade?
- O gap | Ele já está nas bandas.
- A massa do elétron | As bandas já a contêm.
+ Um tempo entre colisões, medido ou calculado | Isso. E é preciso dizer de onde ele veio.
:::
