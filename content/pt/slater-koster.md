---
lead: No grafeno, um orbital redondo no plano poupou todo o trabalho com direções. No silício não há como escapar: os orbitais p apontam, as ligações se inclinam, e o acoplamento depende do ângulo. Duas páginas de trigonometria de 1954 resolvem o problema para qualquer cristal.
- decompor um acoplamento em σ e π
- montar uma matriz com vários orbitais por átomo
- explicar para que serve o orbital s*
- desconfiar de um modelo que acerta o gap
---
## Orbitais que apontam

Coloque dois orbitais p lado a lado, paralelos. Eles se tocam de leve pelos flancos: é o acoplamento π. Agora coloque-os de ponta, um na direção do outro. O contato é frontal, mais forte e de sinal oposto: σ. Entre os dois casos, incline a ligação aos poucos.

Um orbital p se comporta como um vetor. Pode ser decomposto em uma parte ao longo da ligação e outra perpendicular a ela. A primeira só enxerga σ, a segunda só π. John Slater e George Koster tabelaram o resultado para s, p e d [@slater1954]:

:::eq slater-koster

:::sim skang

Em 0° o acoplamento é $V_{pp\sigma}$, em 90° é $V_{pp\pi}$, e em algum ângulo no meio ele é **zero**. Com s e p, ele some a 90°: o que o lóbulo positivo dá, o negativo tira.

:::idea Quatro números no lugar de infinitos
Sem essa regra, cada direção pediria um parâmetro novo. Com ela, um cristal de um só elemento, com orbitais s e p, precisa de quatro integrais por distância: $V_{ss\sigma}$, $V_{sp\sigma}$, $V_{pp\sigma}$ e $V_{pp\pi}$. Com dois elementos, são cinco. A geometria faz o resto. Foi isso que tornou tight binding um método prático.
:::

## Montar o silício

A célula tem dois átomos, cada um com $s, p_x, p_y, p_z$: uma matriz de $8\times8$. Cada átomo tem quatro vizinhos, nas direções $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$ e $(-1,-1,1)$. A receita vale para qualquer cristal:

:::eq bloch-sum

:::steps Um elemento da matriz, por inteiro
1. Queremos o acoplamento entre $p_x$ de um átomo e $p_x$ do outro, em $\Gamma$. As fases valem 1.
? Em outro $\mathbf{k}$, cada vizinho entraria com $e^{i\mathbf{k}\cdot\mathbf{d}}$.
2. Na direção $(1,1,1)$, $\cos\theta = 1/\sqrt3$, e $\cos^2\theta = 1/3$. O mesmo vale para os quatro vizinhos.
? O sinal da componente não importa no quadrado.
3. Cada um contribui com $\tfrac13V_{pp\sigma} + \tfrac23V_{pp\pi}$. Os quatro: $\tfrac43\left(V_{pp\sigma} + 2V_{pp\pi}\right)$.
? A fórmula da caixa, com $\cos^2 = 1/3$ e $\sin^2 = 2/3$.
4. Com $V_{pp\sigma} = 2{,}72$ e $V_{pp\pi} = -0{,}72\ \mathrm{eV}$, o resultado é $1{,}71\ \mathrm{eV}$.
? É o parâmetro $V(x,x)$ publicado para o silício. Alguns artigos dão as integrais, outros dão essas somas. Confira sempre qual é qual antes de copiar um número.
:::

## O quinto orbital

Com s e p e primeiros vizinhos, a valência do silício sai muito boa, e a condução, péssima. O fundo dela cai em $\Gamma$, e o silício vira um semicondutor de gap direto. Falta alguma coisa que empurre a banda para baixo perto de X. No cristal real, são os orbitais d.

Em 1983, Vogl, Hjalmarson e Dow somaram um orbital s fictício, mais alto, chamado s*, e ajustaram treze parâmetros para cada um de dezesseis semicondutores [@vogl1983]. O modelo é pequeno e as bandas têm a forma certa.

:::sim semi

Desligue o s* e veja o fundo da condução correr para $\Gamma$. Religue e percorra os materiais. O gap do silício fica em 1,17 eV, indireto, em 0,73 do caminho até X. O germânio tem o fundo em L. O arseneto de gálio, em $\Gamma$.

## Desconfie do gap certo

| Grandeza | Modelo sp³s* | Medido a 300 K |
|---|---|---|
| Gap do silício | 1,17 eV | 1,12 eV |
| Gap do germânio | 0,77 eV | 0,66 eV |
| Gap do arseneto de gálio | 1,55 eV | 1,42 eV |
| Silício, massa ao longo do eixo | 0,74 | 0,98 |
| Silício, massa transversal | **1,62** | **0,19** |
| Arseneto de gálio, massa | 0,12 | 0,063 |

As medidas são de [@ioffesi; @ioffege; @ioffegaas]; a coluna do modelo foi calculada aqui, com os parâmetros publicados. Parte da diferença nos gaps é temperatura: o do germânio sobe a 0,74 eV perto do zero absoluto [@ioffege]. Mas olhe a massa transversal. O modelo erra por um fator de oito.

:::care Acertar o que foi ajustado não prova nada
O gap está certo porque os parâmetros foram escolhidos para isso. A massa não entrou no ajuste, e nela o modelo falha. Se a sua pergunta é sobre poços quânticos ou transporte, em que a massa decide, este modelo não serve. O sp³d⁵s*, com os cinco orbitais d, foi ajustado de olho nas massas [@boykin2004]. **Todo [[empirical-model]] tem um prazo de validade: descubra qual é antes de usar.**
:::

A mesma cautela vale quando os átomos se movem. As integrais mudam com a distância, e a lei mais simples as faz cair com o quadrado dela. Longe do cristal em que foi ajustado, um conjunto de números pode deixar de valer. É a questão da [[transferability]], discutida em [@goringe1997].

:::vello Trocar de modelo e comparar
**Novo > Silício** usa o sp³d⁵s* de Boykin e colaboradores e dá gap de 1,131 eV. Para o modelo desta página há projetos prontos: [arseneto de gálio](https://iagolirapasssos.github.io/vello-tb/#project=vogl-gaas) e [fosfeto de gálio](https://iagolirapasssos.github.io/vello-tb/#project=vogl-gap). Em **Modelo**, veja a lista de integrais. Ligue **Gap e massas** nos dois e compare as massas, não só o gap.
:::

## Teste o que ficou

:::quiz
? Um orbital s e um p, com a ligação perpendicular ao eixo do p. O acoplamento é...
- máximo | O máximo ocorre com o p apontando para o s.
+ zero | Certo. Os dois lóbulos contribuem com sinais opostos.
- igual a $V_{pp\pi}$ | Essa integral é entre dois orbitais p.
? O que o orbital s* faz no modelo de Vogl?
+ Empurra a condução para baixo perto de X | Isso. Ele imita o efeito dos orbitais d.
- Guarda os elétrons internos do átomo | Eles nem entram no modelo.
- Corrige a valência | Ela já saía boa sem ele.
? Um modelo reproduz o gap medido com três casas. O que se pode concluir sobre as massas?
- Que elas também estão certas | A tabela deste capítulo mostra o contrário.
- Que elas estão erradas | Pode ser que estejam certas.
+ Nada, até calculá-las e comparar | Sim. O gap entrou no ajuste, a massa talvez não.
:::
