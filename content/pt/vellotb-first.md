---
lead: Chega de contas à mão. Este capítulo é um roteiro para o computador ao lado: abrir uma IDE gratuita, calcular o grafeno, conferir cada número com o que você já sabe e só então estragar um átomo para ver o que acontece. O hábito que importa não é apertar o botão. É não acreditar nele.
- fazer um cálculo completo, da estrutura ao relatório
- conferir um resultado com três testes independentes
- estudar um defeito com uma supercélula
- repetir um cálculo com um programa
---
## Antes de abrir

O [VelloTB](https://iagolirapasssos.github.io/vello-tb/) roda no navegador, sem instalar nada e sem enviar os seus dados a um servidor. É de código aberto, e o repositório traz a tabela de validação contra valores publicados [@vellotb; @vellotbval]. As abas seguem a ordem do raciocínio: **Estrutura**, **Modelo**, **Estudo**, **Resultados**, **Figuras** e **Artigo**.

:::idea Escreva a previsão primeiro
Antes de rodar, anote o que espera: há gap? De que tamanho? Quantas bandas? Um cálculo sem previsão só pode ser aceito. Com uma previsão, ele pode ser **testado**.
:::

## O primeiro cálculo

:::steps Grafeno, do começo ao fim
1. **Novo > Grafeno**. Em **Estrutura**, confira: rede de favo, $a = 2{,}46\ \mathrm{\AA}$, dois átomos.
? Se a estrutura estiver errada, nada do que vem depois importa. Olhe o desenho e conte os vizinhos.
2. Em **Modelo**, leia o que está escolhido: um orbital $p_z$ por átomo, salto de $2{,}7\ \mathrm{eV}$ entre primeiros vizinhos [@castroneto2009].
? O nome do artigo de onde vieram os números aparece embaixo de cada modelo. É a sua citação.
3. Em **Estudo**, deixe tudo em **Auto** e aperte **Rodar** (Ctrl + Enter).
? No automático, cada parte só roda se fizer sentido para a estrutura.
4. Em **Resultados**, compare com a sua previsão.
? Quando fiz este cálculo, levou 10 segundos em um só núcleo.
:::

O que apareceu, e de onde você já conhece cada número:

| Resultado | Valor | Onde conferir |
|---|---|---|
| Orbitais | 2 | Dois átomos, um orbital cada |
| Gap | 0 | Capítulo {ch:graphene}: as fases se cancelam em K |
| Níveis em $\Gamma$ | $\pm8{,}1\ \mathrm{eV}$ | $\pm3t$ |
| Velocidade de Fermi | $0{,}875\times10^6\ \mathrm{m/s}$ | $\sqrt3\,a\,t/2\hbar = 0{,}874\times10^6$ |
| Área da célula | $5{,}22\ \mathrm{\AA^2}$ | $\sqrt3\,a^2/2 = 5{,}24$ |

A última linha não bate exatamente. A área da tabela é a de **equilíbrio**, calculada pela energia total, e a sua conta usou o $a$ que estava na estrutura. São perguntas diferentes com o mesmo nome. Aprender a notar isso vale mais que o cálculo.

:::care Três testes para qualquer resultado
1. **Um limite conhecido.** O modelo tem um caso em que a resposta é exata? Rode-o primeiro.
2. **A [[convergence]].** Dobre os pontos $\mathbf{k}$. Se o número mudar, ele ainda não é um resultado.
3. **Outro caminho.** Troque o modelo, ou use **Comparar com DFT**. O que os dois dizem igual é mais seguro que o que só um diz.
:::

## Estragar um átomo

Agora uma pergunta de pesquisa em miniatura: o que uma vacância faz com o grafeno?

:::steps Uma vacância em uma supercélula
1. Em **Estrutura > Multiplicar a célula**, use $5\times5$.
? Evite múltiplos de 3. Com eles, o ponto K cai sobre $\Gamma$ da zona menor, e o cone se mistura com o efeito do defeito.
2. Em **Remover átomos**, tire um só. Sobram 49.
? Se ele era da [[sublattice]] A, ficam 24 de A e 25 de B.
3. **Previsão:** aparece um estado com energia zero, morando só em B.
? Com saltos só entre A e B, há mais incógnitas em B do que equações para zerá-las. A álgebra garante ao menos uma solução com energia zero, em todo $\mathbf{k}$.
4. Ligue **Bandas** e **Estados nos átomos**, desligue **Luz** e **Condutância**, e rode.
? Desligar o que não responde à pergunta economiza tempo e evita distração.
5. Procure a banda plana em zero e veja em que átomos ela mora.
? Em uma conta independente, o estado fica em zero em todo $\mathbf{k}$, com 100% do peso em B. O nível seguinte começa em 0,67 eV com $5\times5$ e em 0,42 eV com $7\times7$, no ponto K da zona menor: esse intervalo depende do tamanho da célula, e portanto **não** é uma propriedade de uma vacância isolada.
:::

O cálculo ignora que os átomos em volta do buraco se deslocam, e que um estado meio cheio em energia zero tende a ficar magnético. Escreva isso ao lado do resultado. Um cálculo honesto vem com a lista do que ficou de fora.

## Repetir com um programa

Apertar botões dez vezes produz dez chances de errar. A aba **VelloScript** roda o mesmo estudo dentro de um laço. Este programa, adaptado do guia do projeto, calcula o gap de treze nanotubos e desenha o gráfico:

```
let gaps = []
for n in 4..=16 {
  let r = await study({
    model: {use: "graphene-pz", frames: "scalar"},
    structure: {build: {kind: "nanotube", n: n, m: 0, cells: 1}},
    study: {optics: false, transport: false, energy: false}
  })
  gaps.push(r.gap.value)
}
plot("Gap of (n, 0) tubes", {"n": Array.from({length: 13}, (_, i) => i + 4), "Gap (eV)": gaps}, {dots: true})
```

Você já sabe o que esperar: valores perto de zero em 6, 9, 12 e 15, e os outros caindo com $1/n$. Se não for isso, a culpa é do programa, do modelo ou da sua previsão, e descobrir qual das três é o trabalho. Depois, tire a opção `frames`, que aqui desliga a curvatura, e veja o que muda.

## Guardar

Um resultado que não pode ser refeito não é um resultado. Salve o arquivo do projeto, e não só a figura: ele contém a estrutura, o modelo e todas as opções. Anote a versão do programa. Os dados saem em CSV, JSON ou HDF5, e a aba **Artigo** escreve um rascunho com métodos, equações e referências do que foi calculado. É um rascunho: o texto final e a responsabilidade são seus.

:::check
Rode os casos $n = 9$ e $n = 10$ do laço e compare com o capítulo {ch:ribbons-tubes}. Com $t = 2{,}7\ \mathrm{eV}$ e folha plana, os valores são 0 e 0,95 eV. Sem programar, eles pedem **Modelo > Eixos dos orbitais** em **sem ângulos**. No automático, os orbitais seguem a superfície, e este modelo, que não tem a parte σ, exagera a curvatura: dá cerca de 0,20 e 0,75 eV.
:::

## Teste o que ficou

:::quiz
? Você dobrou o número de pontos k, e o gap mudou de 0,50 para 0,43 eV. O que fazer?
- Publicar 0,43, o mais preciso | Você não sabe se ele já parou de mudar.
+ Dobrar outra vez, até que pare de mudar | Certo. Só então há um resultado.
- Usar a média | Média de números não convergidos não é nada.
? Por que evitar uma supercélula $6\times6$ para uma vacância no grafeno?
+ Porque K se dobra sobre Γ, e o cone se mistura com o efeito do defeito | Isso. Compare tamanhos da mesma família.
- Porque é grande demais | O tamanho não é o problema.
- Porque o programa não aceita | Aceita. O problema é a interpretação.
? O programa dá uma área de célula diferente da que você calculou com o $a$ da estrutura. A causa mais provável é...
- um erro no programa | Possível, mas não comece por aí.
- erro de arredondamento | 0,3% é grande demais para isso.
+ que ele informa a área de equilíbrio, e não a da estrutura dada | Sim. Leia o rótulo antes de comparar.
:::
