---
lead: Em um isolante as cargas não andam, mas se esticam. Esse pequeno esticão, de milésimos de um átomo, enfraquece campos, multiplica capacitâncias e, em alguns cristais, fica congelado para sempre.
- ligar a polarização às cargas que ela deixa à mostra
- usar o campo D e as condições na fronteira
- ir da polarizabilidade do átomo à permissividade do material
- dizer quando o modelo simples falha
---
## Um átomo esticado

Ponha um átomo em um campo elétrico. O núcleo vai para um lado, a nuvem para o outro, até que a atração entre eles equilibre o campo. Sobra um [[electric-dipole]] proporcional ao campo, $\mathbf{p} = \alpha\mathbf{E}$, e $\alpha$ se chama polarizabilidade.

:::steps Estimar a polarizabilidade
1. Trate a nuvem como uma bola uniforme de raio $R$ e carga $-Ze$, e desloque o núcleo de $x$.
? É grosseiro, mas dá a ordem de grandeza.
2. O campo da nuvem no núcleo cresce em linha reta com $x$. No equilíbrio, $Ze\,E = \dfrac{(Ze)^2\,x}{4\pi\varepsilon_0R^3}$.
? É o campo de dentro de uma bola carregada, do capítulo {ch:electric-field}.
3. O dipolo é $p = Ze\,x = 4\pi\varepsilon_0R^3\,E$, e portanto $\alpha = 4\pi\varepsilon_0R^3$.
? A polarizabilidade é, a menos de constantes, o **volume** do átomo.
:::

Átomos grandes e moles, como o xenônio, polarizam-se muito. Átomos pequenos e duros, como o hélio, quase nada.

## Polarização e cargas à mostra

Um [[dielectric]] é um monte desses dipolos. O dipolo por volume é a polarização $\mathbf{P}$. Onde ela é uniforme, a ponta positiva de um dipolo encosta na negativa do vizinho, e nada aparece. Onde ela muda, sobra carga:

:::eq bound-charge

Na superfície de uma placa polarizada, aparece $+P$ de um lado e $-P$ do outro. Essas cargas fazem um campo contrário ao de fora. É por isso que o campo dentro é menor.

## O campo D

As cargas de polarização são chatas: dependem do campo que elas mesmas ajudam a fazer. O truque é juntá-las ao campo e guardar só as cargas livres:

:::eq d-field

Na fronteira entre dois meios, as equações de Maxwell fixam o que passa e o que salta [@griffithsem; @wolski]:

$$D_{1\perp} - D_{2\perp} = \sigma_f, \qquad \mathbf{E}_{1\parallel} = \mathbf{E}_{2\parallel}$$

:::care D não é "o campo no material"
O campo que empurra um elétron é $\mathbf{E}$. O $\mathbf{D}$ é um atalho de contabilidade. E o divergente não basta para determiná-lo: em um eletreto, uma barra com polarização permanente, $\mathbf{D}$ não é zero, embora não haja nenhuma carga livre.
:::

Com o capacitor cheio de dielétrico, a capacitância é multiplicada por $\varepsilon_r$ [@oscap]. Com a mesma carga, a tensão cai. A densidade de energia vira $\tfrac12\mathbf{E}\cdot\mathbf{D}$.

## Uma esfera no campo

A conta da esfera do capítulo {ch:boundary-problems}, agora com $\mathbf{D}$ contínuo na borda, dá um resultado bonito: o campo dentro é **uniforme**, e vale $3/(\varepsilon_r + 2)$ do campo de fora.

:::sim emsphere

Com $\varepsilon_r = 1$ a esfera não existe. Com $\varepsilon_r = 100$ ela quase imita um metal: o campo dentro vai a zero e, no polo, por fora, chega perto de três vezes o original. O fator $(\varepsilon_r - 1)/(\varepsilon_r + 2)$, que mede o dipolo da esfera, vai reaparecer no espalhamento da luz, em {ch:scattering}.

## Do átomo ao material

Que campo um átomo sente dentro de um cristal? Não é o campo médio $\mathbf{E}$, porque esse inclui o campo do próprio átomo. Retirando uma bolinha em volta dele, Lorentz achou, para um gás ou uma rede cúbica, $\mathbf{E}_{\mathrm{loc}} = \mathbf{E} + \dfrac{\mathbf{P}}{3\varepsilon_0}$. Com isso sai a relação de Clausius-Mossotti:

:::eq clausius-eq

:::check
O argônio tem $\alpha/4\pi\varepsilon_0 = 1{,}64\times10^{-30}\ \mathrm{m^3}$. No líquido, $N = 2{,}11\times10^{28}\ \mathrm{m^{-3}}$: $\dfrac{N\alpha}{3\varepsilon_0} = \dfrac{4\pi}{3}\times2{,}11\times10^{28}\times1{,}64\times10^{-30} = 0{,}145$, e $\varepsilon_r = \dfrac{1 + 2\times0{,}145}{1 - 0{,}145} = 1{,}51$. As medidas dão cerca de 1,5.
:::

A mesma relação avisa onde se quebra. Se $N\alpha$ chegasse a $3\varepsilon_0$, $\varepsilon_r$ iria a infinito: cada dipolo alinharia os vizinhos sem ajuda de fora. É a ideia, simplificada, do que acontece em um [[ferroelectric]], como o titanato de bário, em que a rede inteira se desloca e fica polarizada. Em cristais covalentes, como o silício, os elétrons não pertencem a um átomo só, e Clausius-Mossotti não serve. Ali $\varepsilon_r = 11{,}7$ vem das transições entre bandas, como em {ch:optics}.

:::story O isolante que salvou o transistor
A porta de um transistor é um capacitor. Com 2 nm de óxido de silício, $\dfrac{C}{A} = \dfrac{\varepsilon_0\varepsilon_r}{d} = \dfrac{8{,}85\times10^{-12}\times3{,}9}{2\times10^{-9}} = 1{,}7\times10^{-2}\ \mathrm{F/m^2}$. Para encolher o transistor, era preciso mais capacitância, e portanto menos espessura. Só que abaixo de 2 nm os elétrons atravessam por tunelamento. A saída foi trocar o material: com óxido de háfnio, de $\varepsilon_r$ perto de 20, a mesma capacitância cabe em 10 nm, e o vazamento despenca.
:::

## Exercícios

1. Um bloco tem polarização uniforme $P$ perpendicular às faces. Quais são $E$ e $D$ dentro dele, sem cargas livres?
2. Um capacitor ligado à bateria recebe um dielétrico. Ele é puxado para dentro ou empurrado para fora?
3. Metade da área de um capacitor é preenchida com $\varepsilon_r$. Qual é a capacitância?

:::deep Respostas
1. $E = -P/\varepsilon_0$ e $D = 0$.
2. Puxado, com a bateria ligada ou não. As bordas do campo agarram os dipolos.
3. $C_0(1 + \varepsilon_r)/2$: dois capacitores em paralelo.
:::

## Teste o que ficou

:::quiz
? Uma placa tem polarização uniforme. Onde há carga de polarização?
- Em todo o volume | O divergente de um campo uniforme é zero.
+ Só nas superfícies | Certo. É onde a polarização termina.
- Em lugar nenhum, porque a placa é neutra | A soma é zero, mas há carga nas duas faces.
? Um capacitor carregado e isolado recebe um dielétrico. A tensão
+ cai | Isso. A carga é a mesma e a capacitância cresce.
- cresce | Ao contrário.
- não muda | Não mudaria se ele estivesse ligado à bateria.
? Por que Clausius-Mossotti falha no silício?
- Porque ele não é cúbico | A rede dele é cúbica.
- Porque ele é um metal | É um semicondutor.
+ Porque os elétrons são compartilhados, e não presos a cada átomo | Sim. Falta o "átomo isolado" da dedução.
:::
