---
lead: Diamante, silício e cobre têm elétrons de sobra. Um isola, outro faz computadores, o terceiro faz fios. A diferença cabe em uma contagem: quantos elétrons há por célula, e se eles param no meio de uma banda ou no topo dela.
- prever se um cristal pode ser isolante contando elétrons
- ler gap, tipo de gap e massas em um diagrama de bandas
- explicar o que é um buraco e o sinal do efeito Hall
- calcular os portadores do silício puro
---
## Uma banda cheia não conduz

Cada banda recebe dois elétrons por célula. Encha os estados de baixo para cima, como no gás de Sommerfeld, e olhe onde você parou.

Se a última banda ficou pela metade, há estados vazios coladinhos aos ocupados. Um campo elétrico mínimo empurra todos os $\mathbf{k}$ para o lado, sobram mais elétrons indo do que vindo, e passa corrente. É um metal.

Se a banda encheu até o topo, para cada elétron com velocidade $v$ há outro com $-v$. O campo empurra os $\mathbf{k}$, mas quem sai por um lado da zona entra pelo outro, e o conjunto continua cheio. **Banda cheia, corrente zero**, por mais elétrons que ela tenha. Para conduzir, alguém precisa saltar o [[gap]].

:::sim filling

Comece com 2 elétrons por célula e gap de 1,1 eV: um semicondutor. Passe para 1: metal, com o nível de Fermi no meio da banda. Volte para 2 e leve o gap a −0,4 eV. As bandas se cruzam em energia, a de baixo derrama elétrons na de cima, e surge um [[semimetal]].

:::idea A regra da contagem
Número **ímpar** de elétrons por célula: o cristal tem de ser metal, porque sobra uma banda pela metade. Número **par**: pode ser isolante, se houver um gap em todas as direções, ou metal, se as bandas se cruzarem. O berílio tem dois elétrons de valência por átomo e conduz, justamente por isso.
:::

A regra supõe que cada elétron ignora os outros, a não ser pela média. Quando a repulsão é forte, um cristal com número ímpar pode ser isolante. É o isolante de Mott, do capítulo {ch:correlation}.

## Ler um diagrama

| Cristal | Gap a 300 K | Tipo | Onde está o fundo da condução |
|---|---|---|---|
| Germânio | 0,66 eV | indireto | em L |
| Silício | 1,12 eV | indireto | perto de X |
| Arseneto de gálio | 1,42 eV | direto | em Γ |

Valores de [@ioffege; @ioffesi; @ioffegaas]. O tipo importa tanto quanto o tamanho. Um fóton quase não tem momento, e por isso só liga estados com o mesmo $\mathbf{k}$. No [[direct-gap|gap direto]] do arseneto de gálio, um elétron desce e emite luz de 871 nm, no infravermelho. No silício, o elétron do fundo da condução está longe em $\mathbf{k}$ do topo da valência. Precisa de uma vibração da rede para acertar a diferença, e isso é raro. Por isso há LEDs de arseneto de gálio, e não de silício.

## A massa que a banda dá

Perto do fundo, qualquer banda parece uma parábola. Compare com $\hbar^2k^2/2m$, e a curvatura vira uma massa:

:::eq eff-mass

É a [[effective-mass]]. Ela resume em um número tudo o que o cristal faz com o elétron. No arseneto de gálio, vale 0,063 da massa livre [@ioffegaas]: a banda é bem curva, o elétron é ágil, e o material serve para circuitos rápidos. No silício, os fundos são elipses, com massa 0,98 em uma direção e 0,19 nas outras duas [@ioffesi].

:::steps A massa de uma cadeia
1. Em uma cadeia, $E = -2|t|\cos ka$. Perto de $k = 0$, $E \approx -2|t| + |t|a^2k^2$.
? O cosseno é $1 - x^2/2$ para $x$ pequeno.
2. Comparando com $\hbar^2k^2/2m^*$: $m^* = \hbar^2/(2|t|a^2)$.
? Salto maior, elétron mais leve. É a primeira ponte entre os parâmetros de tight binding e uma medida.
3. Com $|t| = 1\ \mathrm{eV}$ e $a = 0{,}25\ \mathrm{nm}$, $m^* = 0{,}61\,m$.
? Bandas de alguns elétron-volts de largura dão massas próximas da livre. Não é acidente que o modelo de Drude funcione.
4. No topo da banda, a mesma conta dá $m^* = -0{,}61\,m$.
? A curvatura é para baixo. Uma força para a direita acelera o elétron para a esquerda. O próximo tópico conserta essa estranheza.
:::

## O buraco

Tire um elétron do topo de uma banda cheia. Em vez de acompanhar os bilhões que ficaram, acompanhe a vaga. Uma banda cheia não leva corrente. Sem um elétron de carga $-e$ e velocidade $v$, ela leva $+ev$: a mesma corrente de **uma partícula positiva com velocidade $v$**. E como a massa negativa e a carga negativa trocam de sinal juntas, a vaga responde aos campos como uma partícula de carga positiva e massa positiva. É o [[hole]].

Aqui se resolve o mistério do efeito Hall. No berílio e no alumínio, partes da [[fermi-surface]] envolvem regiões vazias em vez de cheias. Nelas a corrente é de buracos, e o sinal pode se inverter. No alumínio, isso só aparece em campo magnético forte. Não é preciso nenhuma carga positiva de verdade andando pelo metal.

## Quantos portadores o calor cria

:::eq intrinsic

:::steps O silício puro a 300 K
1. $N_c = 3{,}2\times10^{19}$ e $N_v = 1{,}8\times10^{19}\ \mathrm{cm^{-3}}$ [@ioffesi]. A média geométrica é $2{,}4\times10^{19}$.
? São os estados disponíveis perto das beiradas das bandas.
2. $E_g/2k_BT = 1{,}12/(2\times0{,}02585) = 21{,}7$, e $e^{-21{,}7} = 3{,}9\times10^{-10}$.
? O 2 aparece porque o nível de Fermi fica no meio do gap.
3. $n_i = 9{,}4\times10^{9}\ \mathrm{cm^{-3}}$.
? A tabela do Instituto Ioffe traz $1\times10^{10}$. Para comparar, há $5\times10^{22}$ átomos por cm³: um elétron livre para cada cinco trilhões de átomos.
4. A 10 °C a mais, o número dobra.
? Está no expoente. Por isso o termistor é um termômetro tão sensível, e o silício quente demais deixa de funcionar como projetado.
:::

Entre semicondutor e isolante não há fronteira nítida, só o tamanho do gap. O diamante é o silício com ligações mais fortes.

:::vello Pedir as bandas
No VelloTB, abra **Novo > Silício** e ligue **Bandas** e **Gap e massas**. A janela de resultados diz o gap, se ele é direto ou indireto e em que ponto está cada extremo. As massas vêm da curvatura nesses pontos. Compare com a tabela deste capítulo e desconfie de tudo que não bater: modelos ajustados às energias podem errar as curvaturas.
:::

:::check
Com $E_g = 0{,}66\ \mathrm{eV}$, o expoente do germânio é $e^{-12{,}8} = 2{,}9\times10^{-6}$, sete mil vezes o do silício. Por isso os primeiros transistores, de germânio, falhavam com o calor.
:::

## Teste o que ficou

:::quiz
? Um cristal tem três elétrons de valência por célula. Sem repulsão forte, ele é...
+ necessariamente um metal | Certo. Uma banda fica pela metade.
- necessariamente um isolante | Com número ímpar, sempre sobra uma banda parcialmente cheia.
- um semicondutor, se o gap for pequeno | O gap não adianta: o nível de Fermi está dentro de uma banda.
? Por que uma banda cheia não leva corrente?
- Porque os elétrons dela estão parados | Eles se movem, e depressa.
+ Porque para cada velocidade há outra oposta, e o campo não muda isso | Isso. Não há estado vazio para mudar a conta.
- Porque ela está longe do nível de Fermi | Mesmo encostada nele, cheia ela não conduz.
? Dois semicondutores têm o mesmo gap. No primeiro a banda de condução é mais curva. O que isso diz?
- Que ele tem mais elétrons | A curvatura não conta elétrons.
- Que o gap dele é direto | São coisas independentes.
+ Que os elétrons dele são mais leves | Sim. A massa efetiva é o inverso da curvatura.
:::
