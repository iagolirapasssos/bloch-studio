---
lead: Em três dimensões, cada átomo pode ir para três lados, e as curvas se multiplicam. Este capítulo ensina a lê-las no silício e mostra como nêutrons as medem, um ponto de cada vez.
- contar os ramos acústicos e ópticos de qualquer cristal
- ler um diagrama de dispersão de fônons
- usar energia e momento cristalino em um espalhamento
- tirar velocidades do som das constantes elásticas
---
## Contar os ramos

Uma célula com $p$ átomos tem $3p$ coordenadas. Para cada $\mathbf k$, a [[dynamical-matrix]] é $3p\times3p$ e tem $3p$ frequências:

:::eq dyn-matrix

- **3 são acústicas.** Mover o cristal inteiro não custa nada, e há três direções para movê-lo.
- **As outras $3p-3$ são ópticas.** Nelas, os átomos da célula se movem uns contra os outros.

Cobre, com um átomo, tem 3 ramos. Silício, com dois, tem 6. Um mineral com 30 átomos na célula tem 90.

Cada ramo tem ainda uma **polarização**. Se os átomos se movem ao longo da onda, ela é longitudinal (L), como o som no ar. Se de lado, transversal (T), como em uma corda. Daí as siglas LA, TA, LO e TO.

## O silício por inteiro

:::sim siphonon

Calculamos estas curvas com a DFT, medindo a resposta da densidade a cada onda de deslocamento [@baroni2001]. Os pontos são frequências medidas, da base do Instituto Ioffe [@ioffesim]. G. Nilsson e G. Nelin mediram o silício inteiro com nêutrons em 1972 e o compararam com o germânio [@nilsson1972].

:::steps O que ler na figura
1. Perto de $\Gamma$, três retas que saem do zero.
? A inclinação é a velocidade do som. A longitudinal é a mais íngreme: comprimir custa mais que torcer.
2. Os três ópticos se juntam em $\Gamma$, em 15,3 THz.
? Os dois átomos são iguais e não têm carga. Em um cristal iônico o LO ficaria acima do TO, pelo campo elétrico que ele cria.
3. Os TA achatam cedo, em 4 THz.
? São modos em que as ligações quase só giram. A rede do diamante é aberta e resiste pouco a isso. Eles voltam no capítulo {ch:thermal}, e com surpresa.
4. Aperte a rede em 1%. Os ópticos sobem 3%; o TA em X desce 8%.
? O sinal trocado é raro, e tem consequência que se mede com uma régua.
:::

:::check O cálculo contra a elasticidade
Na direção [100], $v_L = \sqrt{C_{11}/\rho}$ e $v_T = \sqrt{C_{44}/\rho}$. Com os valores medidos, 166 e 79,6 GPa e $\rho = 2329\ \mathrm{kg/m^3}$, dá 8,44 e 5,85 km/s. As inclinações das nossas curvas dão 8,5 e 5,1. A longitudinal bate; a transversal sai 14% baixa. Esses modos moles são exigentes, e pedem malhas mais densas que a nossa.
:::

## O quantum de vibração

Cada modo é um oscilador independente, e a mecânica quântica só lhe permite energias em degraus de $\hbar\omega$. Um degrau é um [[phonon]]. O capítulo {ch:oscillator} fez essa conta. Fônons são [[boson|bósons]], não têm número fixo, e a quantidade média em cada modo é a de Planck:

:::eq planck-n

O fônon óptico do silício tem 64 meV. A temperatura ambiente $k_BT$ vale 26 meV, e só há 0,09 deles por modo, em média. Os TA, de 18 meV, estão presentes à razão de 1 por modo.

:::idea Momento que não é bem momento
Um fônon carrega $\hbar\mathbf k$ nas contas de choque, mas o cristal não ganha movimento com ele. É **momento cristalino**: conserva-se a menos de um vetor $\hbar\mathbf G$, que a rede inteira absorve.
:::

## Medir com nêutrons

Para ver um fônon é preciso uma sonda com **comprimento de onda** da ordem da distância entre átomos e **energia** da ordem da do fônon. Só assim a mudança se nota.

:::steps Por que nêutrons, e não raios X comuns
1. Um nêutron com $\lambda = 1{,}5\ \mathrm{\AA}$ tem $E = h^2/2m\lambda^2 = 36$ meV.
? Criar um fônon de 18 meV tira metade da energia dele. Mede-se com facilidade.
2. Um raio X com o mesmo $\lambda$ tem 8,3 keV.
? A mudança é de duas partes em um milhão. Hoje se consegue, em grandes síncrotrons, com muito esforço.
3. Meça a energia e a direção antes e depois.
? As duas diferenças dão $\hbar\omega$ e $\mathbf k$: um ponto da curva.
:::

:::eq neutron-laws

Bertram Brockhouse e Alec Stewart fizeram isso pela primeira vez em 1955, em um cristal de alumínio [@brockhouse1955]. Brockhouse construiu para isso o espectrômetro de três eixos: um cristal escolhe a energia que entra, a amostra espalha, e outro cristal mede a que sai [@brockhousenobel]. O trabalho lhe deu metade do Nobel de 1994; a outra metade foi para Clifford Shull, que usou os mesmos nêutrons para ver onde os átomos estão [@nobel1994].

Há um caminho mais barato para os modos em $\Gamma$: a luz. No **espalhamento Raman**, um laser visível perde a energia de um fônon óptico. É rápido, cabe em uma mesa e serve até para contar as camadas de um floco de grafeno.

## A lista de compras de um cristal

Muitas vezes basta saber **quantos** modos há em cada frequência: a [[phonon-dos]], $g(\omega)$. Perto de zero ela cresce com $\omega^2$, porque o número de ondas dentro de uma esfera de raio $k$ cresce com $k^3$. É tudo o que o próximo capítulo precisa.

:::vello Vibrações no VelloTB
Em **Estudo**, a parte **Fônons** move os átomos um a um, mede as forças e monta a matriz dinâmica [@vellotb]. No grafeno, com o modelo sp³ de energia total que o programa escolhe sozinho, a frequência mais alta sai em 51 THz, ou 1701 cm⁻¹. Troque o carbono por boro e nitrogênio e veja quais ramos se separam.
:::

## Exercícios

1. Quantos ramos acústicos e ópticos têm o grafeno, o NaCl e uma perovskita ABO₃?
2. Um nêutron de 36 meV sai do cristal com 18 meV. O que ele criou, e qual a frequência?
3. A que temperatura há, em média, um fônon óptico por modo no silício?

:::deep Respostas
1. Grafeno e NaCl têm 2 átomos na célula primitiva: 3 acústicos e 3 ópticos. A perovskita tem 5: 3 e 12.
2. Um fônon de 18 meV, ou $18/4{,}136 = 4{,}4$ THz.
3. $e^{\hbar\omega/k_BT} = 2$, logo $T = 64\ \mathrm{meV}/(k_B\ln 2) \approx 1070$ K.
:::

## Teste o que ficou

:::quiz
? Um cálculo de fônons deu ramos acústicos que não chegam a zero em $\Gamma$. O que aconteceu?
+ Erro numérico: mover o cristal inteiro não pode custar energia | Certo. Os programas têm uma correção para isso, a regra da soma acústica.
- O cristal é instável | Instabilidade daria frequências imaginárias, e não esse deslocamento.
- É um material sem som | Todo cristal tem som.
? Por que LO e TO se separam em $\Gamma$ no GaAs e não no silício?
- Porque o GaAs é mais pesado | A massa muda todos juntos.
- Porque o GaAs tem mais átomos por célula | Os dois têm 2.
+ Porque os átomos do GaAs têm cargas diferentes, e o LO cria um campo elétrico | Isso. No silício os dois são iguais.
? O que os nêutrons medem em um choque com um fônon?
- A posição do átomo atingido | O fônon é do cristal inteiro.
+ A energia e o vetor de onda dele, pela diferença entre antes e depois | Sim. Cada choque dá um ponto da curva.
- Só a temperatura do cristal | Ela sai da intensidade, com mais trabalho.
:::
