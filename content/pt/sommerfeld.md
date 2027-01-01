---
lead: Troque uma única peça do modelo de Drude, a estatística, e quase tudo entra no lugar. Os elétrons são férmions e enchem os estados de baixo para cima. O último deles anda a cerca de mil quilômetros por segundo, mesmo no zero absoluto, e só os da beirada participam da festa.
- calcular a energia, a temperatura e a velocidade de Fermi de um metal
- explicar por que os elétrons quase não guardam calor
- separar elétrons e vibrações em uma medida de calor específico
- dizer o que o gás quântico ainda não explica
---
## Um andar para cada elétron

Em 1928, Arnold Sommerfeld refez as contas de Drude com a estatística que Fermi e Dirac tinham acabado de propor [@sommerfeld1928; @fermi1926]. Os elétrons continuam livres dentro de uma caixa. A diferença é o princípio de Pauli: cada onda aceita no máximo dois, um de cada [[spin]].

As ondas que cabem na caixa são pontos de uma grade no espaço dos $\mathbf{k}$. Os elétrons ocupam os pontos de menor energia, e o conjunto cheio é uma bola. A casca dessa bola é a [[fermi-surface]], e a energia dela, a [[fermi-energy]]:

:::eq fermi-energy

Só a densidade de elétrons entra na conta. O capítulo {ch:quantum-gases} chegou à mesma fórmula por outro caminho.

:::steps O cobre outra vez
1. Com $n = 8{,}47\times10^{28}\ \mathrm{m^{-3}}$, a energia de Fermi é $7{,}03\ \mathrm{eV}$.
? A energia térmica a 300 K é $k_BT = 0{,}026\ \mathrm{eV}$, 270 vezes menor.
2. Dividindo por $k_B$, a temperatura de Fermi é $82\,000\ \mathrm{K}$.
? É a temperatura em que o gás começaria a parecer clássico. O cobre derrete a 1358 K: para os elétrons, todo metal sólido está gelado.
3. A velocidade na casca é $v_F = \sqrt{2E_F/m} = 1{,}57\times10^6\ \mathrm{m/s}$.
? Treze vezes a térmica clássica, e praticamente igual em qualquer temperatura.
4. O livre caminho médio é $v_F\tau = 39\ \mathrm{nm}$.
? Com o mesmo $\tau$ de antes. É a correção prometida no capítulo anterior.
:::

## Só a beirada se mexe

A [[density-of-states]] diz quantos lugares existem em cada energia:

:::eq dos-free

:::sim fermigas

Leve o cobre de 0 a 10 000 K. A área cheia mal muda. Um elétron do fundo não pode ganhar $k_BT$, porque os estados logo acima já têm dono. Só os que estão a poucos $k_BT$ da borda têm para onde ir, e eles são uma fração da ordem de $T/T_F$: a 300 K, menos de um em cem.

Isso resolve um mistério que assombrou os físicos por décadas. Pela conta clássica, os elétrons de um metal deveriam somar $\tfrac32R$ ao calor específico, 50% a mais que os átomos sozinhos. Nada parecido é medido em temperatura ambiente. A contribuição existe, mas é cem vezes menor, e cresce em linha reta com a temperatura:

:::eq gamma-el

:::idea Como ver os elétrons
Esfrie o metal a poucos kelvins. A parte das vibrações cai com $T^3$, a dos elétrons só com $T$, e em algum momento ela vence. Divida a medida por $T$ e faça o gráfico contra $T^2$: sai uma reta. **Onde ela corta o eixo é o $\gamma$ dos elétrons**, e a inclinação é o $A$ das vibrações.
:::

## O teste, metal por metal

| Metal | $E_F$ (eV) | $\gamma$ livre (mJ/mol K²) | $\gamma$ medido | Razão |
|---|---|---|---|---|
| Sódio | 3,24 | 1,09 | 1,38 | 1,26 |
| Potássio | 2,12 | 1,67 | 2,08 | 1,25 |
| Cobre | 7,03 | 0,50 | 0,695 | 1,38 |
| Prata | 5,50 | 0,64 | 0,646 | 1,00 |
| Alumínio | 11,67 | 0,91 | 1,35 | 1,48 |
| Berílio | 14,35 | 0,49 | 0,17 | 0,34 |

As energias e os $\gamma$ livres foram calculados aqui; as medidas estão em [@wikigamma]. Para uma teoria que ignora os átomos por completo, é um acerto notável. A razão entre medido e calculado costuma ser lida como a massa do elétron dentro do metal, em unidades da massa livre. Ela reúne o efeito do cristal, das vibrações e da repulsão entre elétrons.

Com a velocidade e o calor corretos, a razão de Wiedemann-Franz passa a $2{,}44\times10^{-8}$, a linha quântica da tabela do capítulo {ch:drude}.

:::check
Quanto calor os elétrons do cobre guardam a 300 K? $\gamma T = 0{,}695\times10^{-3}\times300 = 0{,}21\ \mathrm{J/(mol\,K)}$. As vibrações guardam perto de $3R = 24{,}9$. Os elétrons são menos de 1% do total.
:::

## O que continua sem resposta

O gás de Sommerfeld conserta o calor, a velocidade e a razão de Lorenz. Mesmo assim, quatro perguntas simples ficam de pé:

- Por que o diamante não conduz, se tem mais elétrons por volume que o cobre?
- Por que o sinal do efeito Hall se inverte no berílio e, em campo forte, no alumínio?
- Por que o elétron anda 39 nm sem esbarrar nos átomos?
- Por que o berílio guarda só um terço do calor previsto?

As quatro têm a mesma resposta. Falta colocar os átomos de volta, no lugar em que eles estão: em uma rede. É o próximo capítulo.

:::deep Quando os elétrons ficam pesados
Em alguns compostos de cério, urânio e itérbio, o $\gamma$ medido é centenas de vezes maior que o do sódio, como se o elétron pesasse centenas de vezes mais. São os férmions pesados. Eles nascem da interação entre elétrons, que este capítulo desprezou, e são um dos campos em que a teoria de bandas simples não basta. O capítulo {ch:correlation} volta ao assunto.
:::

## Teste o que ficou

:::quiz
? Por que a maioria dos elétrons de um metal não participa do calor específico?
- Porque estão presos aos átomos | No modelo eles são todos livres.
+ Porque os estados logo acima deles já estão ocupados | Certo. O princípio de Pauli trava quem está longe da borda.
- Porque são leves demais | A massa não é o motivo.
? Você comprime um metal e a densidade de elétrons sobe 10%. A energia de Fermi...
+ sobe perto de 6,6% | Isso. Ela cresce com $n^{2/3}$, e $1{,}1^{2/3} = 1{,}066$.
- sobe 10% | O expoente é 2/3, não 1.
- não muda | Ela depende só da densidade.
? No gráfico de $C/T$ contra $T^2$, o que é o ponto em que a reta corta o eixo vertical?
- A temperatura de Fermi | Ela é muito maior que qualquer ponto do gráfico.
- O coeficiente das vibrações | Esse é a inclinação.
+ O coeficiente $\gamma$ dos elétrons | Sim. É proporcional à densidade de estados no nível de Fermi.
:::
