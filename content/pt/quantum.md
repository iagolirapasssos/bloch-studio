---
lead: Em 1927, dois pesquisadores atiraram elétrons em um cristal de níquel e viram o padrão que só ondas produzem. Este capítulo dá a você a parte da mecânica quântica que os sólidos usam: uma equação, o que ela prevê e como resolvê-la.
- calcular o comprimento de onda de um elétron
- ler a equação de Schrödinger e dizer o que cada termo faz
- explicar por que prender um elétron cria níveis de energia
- estimar quando o tunelamento importa
---
## O elétron também é uma onda

Clinton Davisson e Lester Germer mediam como elétrons ricocheteavam no níquel. Com elétrons de 54 eV, apareceu um pico forte a 50° do feixe [@davisson1927; @hyperdg]. Bolinhas não fazem isso. Ondas fazem, quando o espaçamento dos átomos combina com o comprimento de onda.

A regra que liga as duas descrições é a de Louis de Broglie. O momento de uma partícula fixa o seu comprimento de onda:

:::eq debroglie

A constante $h$ é a [[planck-constant]], e $\hbar = h/2\pi$. No sistema internacional atual, $h$ tem um valor exato por definição: $6{,}62607015\times10^{-34}\ \mathrm{J\,s}$ [@codata2022].

:::steps O elétron de Davisson e Germer
1. A energia cinética é $E = p^2/2m$. Com $E = 54\ \mathrm{eV} = 8{,}65\times10^{-18}\ \mathrm{J}$ e $m = 9{,}11\times10^{-31}\ \mathrm{kg}$, sai $p = \sqrt{2mE} = 3{,}97\times10^{-24}\ \mathrm{kg\,m/s}$.
? Um elétron-volt é a energia que um elétron ganha ao atravessar 1 volt: $1{,}602\times10^{-19}\ \mathrm{J}$. Aqui a relatividade não importa, porque 54 eV é muito menos que os 511 keV da massa do elétron.
2. O comprimento de onda é $\lambda = h/p = 1{,}67\times10^{-10}\ \mathrm{m} = 0{,}167\ \mathrm{nm}$.
? É do tamanho da distância entre átomos. Por isso o cristal funciona como uma grade para o elétron.
3. O experimento, com planos separados por $0{,}092\ \mathrm{nm}$ e ângulo de 65° [@hyperdg], dá $\lambda = 2d\,\mathrm{sen}\,\theta = 0{,}167\ \mathrm{nm}$.
? É a lei de Bragg, do capítulo de difração. A onda prevista por de Broglie e a medida no cristal são a mesma.
:::

Um atalho para guardar: um elétron de 1 eV tem $\lambda = 1{,}23\ \mathrm{nm}$, e o comprimento cai com a raiz da energia.

## A equação

Se há uma onda, há uma equação de onda. Erwin Schrödinger a publicou em 1926 [@schrodinger1926]. Para um elétron com energia bem definida, em uma dimensão, ela é

:::eq schrodinger

Leia como uma contabilidade de energia. O primeiro termo é a energia cinética: quanto mais a [[wavefunction]] $\psi$ se curva, mais rápido o elétron anda. O segundo é a [[potential-energy]] naquele ponto. A soma tem que dar a mesma energia $E$ em toda parte. Onde $V$ é baixo, a onda se curva muito, e onde $V$ é alto, se curva pouco.

A onda não é a densidade do elétron espalhado como geleia. O que ela dá é uma probabilidade, a [[born-rule]]: a chance de encontrar o elétron entre $x$ e $x + dx$ é $|\psi(x)|^2\,dx$ [@tongqm]. Um elétron é sempre encontrado inteiro.

:::idea É um problema de autovalores
A equação diz: "uma operação aplicada a $\psi$ devolve $\psi$ vezes um número". É a mesma frase do capítulo de matrizes. Divida o espaço em 500 pontos, e a derivada segunda vira uma tabela que liga cada ponto aos dois vizinhos. As energias permitidas são os autovalores. A simulação logo abaixo faz exatamente isso no seu aparelho.
:::

## Prender cria níveis

Coloque o elétron entre duas paredes que ele não atravessa, a uma distância $L$. A onda precisa ser zero nas duas paredes, como a corda de um violão. Só cabem meios comprimentos de onda inteiros, e cada um tem a sua energia:

:::eq box

:::sim well

Comece pelo poço infinito com 1 nm. Os níveis são $0{,}376$, $1{,}50$, $3{,}38$ e $6{,}02\ \mathrm{eV}$, na razão $1 : 4 : 9 : 16$ [@zwiebach11]. Agora estreite o poço para 0,5 nm. Tudo fica quatro vezes mais alto. Menos espaço custa mais energia, porque a onda é obrigada a se curvar mais. É a versão quantitativa de "curto em um lugar, largo no outro", do capítulo {ch:waves}.

Três lições saem daqui e valem para qualquer potencial que prenda:

- **As energias são discretas.** Só algumas ondas se encaixam.
- **A menor energia não é zero.** Um elétron preso nunca fica parado.
- **Cada nível tem um nó a mais que o anterior.** Contar [[node|nós]] é o jeito mais rápido de ordenar estados.

:::story
Em 2023, o Nobel de Química foi para os pontos quânticos, cristais tão pequenos que os elétrons sentem as paredes. No seleneto de cádmio, o gap vai de cerca de 1,8 eV no cristal grande a perto de 3 eV nos menores grãos, de pouco mais de 1 nm [@nobel2023]. O material é o mesmo, e a cor muda só com o tamanho. É a fórmula do poço funcionando em um frasco.
:::

## Paredes de verdade vazam

Escolha "Poço finito" na simulação, com 1 nm e 5 eV. O primeiro nível cai de $0{,}376$ para $0{,}272\ \mathrm{eV}$, porque a onda entra um pouco na parede e tem mais espaço. Dentro da parede, onde $E < V$, ela não oscila: morre exponencialmente.

:::eq decay

Se a parede é fina, a onda chega do outro lado antes de morrer. É o [[tunnelling|tunelamento]]. A chance de atravessar uma barreira de largura $L$ cai com $e^{-2\kappa L}$ [@zwiebachw]:

:::eq tunnel

:::steps Quanto passa por uma barreira
1. Um elétron de $1\ \mathrm{eV}$ encontra uma barreira de $5\ \mathrm{eV}$. Faltam $4\ \mathrm{eV}$, e $\kappa = \sqrt{2m\times4\ \mathrm{eV}}/\hbar = 10{,}2\ \mathrm{nm^{-1}}$.
? O número útil é $\hbar^2/2m = 0{,}0381\ \mathrm{eV\,nm^2}$. Com ele, $\kappa = \sqrt{4/0{,}0381}$, sem potências de dez.
2. Com $L = 0{,}3\ \mathrm{nm}$: $T \approx 16\cdot0{,}2\cdot0{,}8\cdot e^{-6{,}15} = 0{,}0055$.
? A fração $E/V_0$ é 0,2, e $1 - E/V_0$ é 0,8. O resultado exato, sem a aproximação de barreira grossa, também é 0,0055.
3. Com $L = 0{,}6\ \mathrm{nm}$: $T \approx 1{,}2\times10^{-5}$.
? Dobrar a espessura não corta pela metade, corta quase 500 vezes. É uma exponencial.
:::

Essa sensibilidade é uma ferramenta. No microscópio de tunelamento, uma ponta fica a menos de um nanômetro de uma superfície. Para um metal com barreira de 4,5 eV, afastar a ponta $0{,}1\ \mathrm{nm}$ divide a corrente por cerca de 9. Medir corrente vira medir altura, com resolução de um átomo.

## Dois poços: a primeira molécula

Escolha "Dois poços" na simulação. Cada nível do poço sozinho se divide em dois, muito próximos. Com poços de 1 nm, parede de 5 eV e 0,3 nm entre eles, o par mais baixo fica em $0{,}2690$ e $0{,}2745\ \mathrm{eV}$. Baixe a parede e a separação cresce.

Você já viu isso. São dois estados de mesma energia com um acoplamento $V$, e a separação é $2V$, como no capítulo {ch:matrices}. O acoplamento nasceu do tunelamento. O estado de baixo tem a onda com o mesmo sinal nos dois poços, e o de cima tem sinais opostos, com um nó no meio. Troque "poço" por "átomo" e você tem a ligação química. Troque dois poços por $10^{23}$ e você tem uma banda.

## A mola quântica

O último potencial da simulação é uma parábola, a energia de uma mola. Os níveis ficam igualmente espaçados [@tongqm]:

:::eq oscillator

Átomos em um cristal vibram em torno do seu lugar como pesos em molas. Por isso a vibração de um sólido só aceita pacotes de energia de tamanho $\hbar\omega$. Eles se chamam [[phonon|fônons]], e a parte sobre vibrações é toda sobre eles.

:::care O que ficou de fora
Este capítulo trata um elétron de cada vez, sem relatividade. Dois fatos sobre muitos elétrons vão entrar aos poucos: o [[spin]], que dá a cada elétron dois estados internos, e o [[pauli-principle]], que proíbe dois elétrons de ocupar o mesmo estado. Sem eles não existe tabela periódica nem metal.
:::

## Teste o que ficou

:::quiz
? Um elétron está em um poço infinito de largura L. Você reduz a largura à metade. O que acontece com a energia do estado fundamental?
- Dobra | A dependência é com 1/L², e não com 1/L.
+ Fica quatro vezes maior | Certo. Metade da largura obriga a onda a se curvar quatro vezes mais.
- Fica igual | O tamanho da caixa aparece na fórmula.
? O que |ψ(x)|² representa?
- A carga do elétron espalhada no espaço | O elétron é sempre detectado inteiro.
+ A densidade de probabilidade de encontrar o elétron em x | Sim, é a regra de Born.
- A energia do elétron em x | A energia é a mesma em todos os pontos.
? Dois poços iguais são aproximados. O que se vê nos níveis de energia?
+ Cada nível se divide em dois, e a separação cresce com a proximidade | Exato. É o mesmo mecanismo da ligação química e das bandas.
- Todos os níveis sobem juntos | Um dos dois desce, e é por isso que existe ligação.
- Nada, porque há uma parede no meio | A onda atravessa a parede por tunelamento.
:::
