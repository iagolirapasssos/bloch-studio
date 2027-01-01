---
lead: O modelo mínimo tem um salto por ligação e mais nada. Cada termo novo custa parâmetros e responde a uma pergunta diferente. Este capítulo é um catálogo: o que cada um faz, quanto muda e quando vale o trabalho. No fim, um campo magnético transforma uma banda simples em um fractal.
- decidir que termos um problema pede
- resolver um problema com orbitais que se sobrepõem
- estimar o efeito do acoplamento spin-órbita
- pôr um campo magnético nos saltos
---
## Comece pela pergunta

| Se a pergunta envolve... | Some | Custo |
|---|---|---|
| Energias longe do nível de Fermi | Sobreposição e segundos vizinhos | Poucos números |
| Elementos pesados, spin, topologia | Spin-órbita | Um número por elemento; a matriz dobra |
| Campo magnético | Fase nos saltos | Nenhum parâmetro |
| Campo elétrico, dopagem | Energia de cada átomo | Nenhum ou poucos |
| Átomos diferentes, bordas polares | Cargas autoconsistentes | Resolver várias vezes |
| Magnetismo, estados muito localizados | Repulsão no mesmo átomo | Um número, e muito cuidado |
| Átomos fora do lugar | Leis de distância | Ajustadas ou publicadas |

Somar tudo não melhora um modelo. Cada parâmetro que você não consegue justificar é um lugar para esconder um erro.

## Orbitais que se sobrepõem

Orbitais de átomos vizinhos ocupam em parte o mesmo espaço. A integral do produto dos dois é a [[overlap]], $S$. Com ela a equação ganha uma matriz do lado direito:

:::eq gen-eig

:::steps O efeito em dois átomos
1. Sem sobreposição: $E = \varepsilon \mp |t|$. Simétrico.
? O que o ligante desce, o antiligante sobe.
2. Com ela: $E = (\varepsilon \mp |t|)/(1 \pm s)$. Com $\varepsilon = 0$, $|t| = 2{,}7$ e $s = 0{,}1$: $-2{,}45$ e $+3{,}00\ \mathrm{eV}$.
? O estado antiligante sobe mais do que o ligante desce.
3. No grafeno, em $\Gamma$, os três vizinhos se somam: $-8{,}1/1{,}3 = -6{,}2$ e $8{,}1/0{,}7 = 11{,}6\ \mathrm{eV}$.
? Os mesmos valores da simulação do capítulo {ch:graphene}.
4. Em K, a soma das fases é zero, e a sobreposição não faz nada.
? Por isso o modelo ortogonal é tão bom perto do cone.
:::

## Spin preso à órbita

Perto de um núcleo pesado, o elétron anda a uma fração da velocidade da luz, e a relatividade liga o spin dele ao seu giro. O termo é $\lambda\,\mathbf{L}\cdot\mathbf{S}$, dentro de cada átomo. É o [[spin-orbit]].

Nos orbitais p, seis estados iguais se separam em quatro, que sobem $\lambda/2$, e dois, que descem $\lambda$. A distância é $\tfrac32\lambda$. No topo da valência do silício ela vale 0,044 eV [@ioffesi], e no arseneto de gálio, 0,34 eV [@ioffegaas]: oito vezes mais, com átomos uma linha abaixo na tabela periódica.

:::deep Pouco pode ser muito
Em 2005, Charles Kane e Eugene Mele mostraram que, no grafeno, um spin-órbita minúsculo bastaria para mudar o tipo do material: abriria um gap no interior e deixaria canais condutores na borda, um para cada spin [@kane2005]. No carbono o gap é pequeno demais para usar. A ideia, porém, criou a busca pelos isolantes topológicos, e átomos mais pesados cumpriram a promessa. O capítulo {ch:topology} conta o resto.
:::

## Um campo magnético, sem parâmetro nenhum

O campo não muda o tamanho dos saltos. Muda a **fase**: ao dar uma volta fechada, o elétron ganha uma fase de $2\pi$ vezes o fluxo dentro dela, medido em unidades de $h/e$, o [[flux-quantum]].

:::eq peierls

Se o fluxo por célula for uma fração $p/q$, a repetição só volta depois de $q$ células. A zona encolhe, e a banda se parte em $q$ pedaços [@tongqhe]. Em 1976, Douglas Hofstadter desenhou as energias para todas as frações e encontrou uma figura que contém cópias de si mesma [@hofstadter1976].

:::sim butterfly

Destaque 1/5: cinco sub-bandas, com o fundo em −2,966. Aumente o denominador, e as asas ganham asas. Um número racional e o seu vizinho irracional têm espectros parecidos, mas contagens de bandas completamente diferentes.

:::steps Dá para ver isso no laboratório?
1. Um quantum de fluxo é $h/e = 4136\ \mathrm{T\,nm^2}$. Em um cristal com $a = 0{,}25\ \mathrm{nm}$, a célula tem $0{,}0625\ \mathrm{nm^2}$.
? A conta pede 66 mil tesla.
2. Os maiores campos contínuos disponíveis para usuários são de cerca de 45 T [@maglab].
? Falta um fator de mil. Não é questão de esperar ímãs melhores.
3. Então aumente a célula. Grafeno sobre nitreto de boro forma um [[moire]] com período de até uns 13 nm.
? As duas redes são quase iguais, e a diferença se repete de longe em longe.
4. Com 13 nm, um quantum por célula custa 28 T.
? Em 2013 três grupos viram os primeiros sinais da borboleta nesse sistema; um deles é [@dean2013].
:::

No grafeno comum, em campo fraco, a mesma fase dá os níveis de Landau. Eles não ficam igualmente espaçados: $E_n = v_F\sqrt{2e\hbar Bn}$. Com 10 T, o primeiro fica em 0,10 eV [@castroneto2009], quatro vezes $k_BT$ em temperatura ambiente. É por isso que o efeito Hall quântico do grafeno sobrevive fora do frio extremo.

## Deixar a carga se acomodar

Se a borda de uma fita tem átomos diferentes, a carga muda de lugar, e a energia de cada átomo muda com ela. Resolve-se o modelo, calculam-se as cargas, corrigem-se as energias e repete-se até parar de mudar. O método SCC-DFTB tornou isso sistemático, com parâmetros tirados de DFT [@elstner1998]. A mesma ideia de ciclo volta no capítulo {ch:kohn-sham}.

:::vello Onde ligar cada termo
Em **Modelo**: **Orbitais com overlap** para a sobreposição, **Acoplamento spin-órbita**, **Cargas autoconsistentes (SCC)** e **Hubbard U**. Em **Campos e carga**: campo elétrico, magnético e dopagem. Ligue **um de cada vez** e anote o que mudou. O projeto **MoS2 com spin-órbita** mostra um caso em que o termo é essencial, e **Fita zigzag magnética**, o papel do $U$.
:::

## Teste o que ficou

:::quiz
? Você quer a velocidade dos elétrons do grafeno perto do nível de Fermi. Que correção é dispensável?
+ A sobreposição | Certo. Em K a soma das fases é zero, e ela quase não atua.
- O valor do salto | Ele decide a velocidade.
- A distância entre os átomos | Entra na fórmula.
? Um campo magnético entra em um modelo tight binding...
- multiplicando os saltos por um número menor | O tamanho deles não muda.
+ como uma fase em cada salto | Isso. O que conta é o fluxo em cada volta fechada.
- como uma força nos átomos | Os núcleos não entram nesta conta.
? Por que o acoplamento spin-órbita é essencial no arseneto de gálio e desprezível no grafeno?
- Porque o arseneto de gálio tem gap | O gap não tem relação com isso.
- Porque o grafeno é plano | A forma ajuda, mas o motivo principal é outro.
+ Porque cresce depressa com a carga do núcleo | Sim. Carbono tem 6 prótons; gálio e arsênio, mais de 30.
:::
