---
lead: Este é o último capítulo, e ele acompanha um estudo inteiro, pequeno e honesto: pergunta, leitura, programa, comparação, um modelo que falha e o que se faz com isso. Você pode repeti-lo em uma tarde, e continuar de onde ele para.
- levar uma pergunta até um manuscrito
- rodar o estudo no VelloTB, com e sem programar
- melhorar um modelo sem trapacear
- saber o que falta para publicar
---
## A pergunta

**Esticar uma fita estreita de grafeno aumenta ou diminui o gap?** Cabe em uma frase, tem resposta em número e os três finais são interessantes: aumenta, diminui, ou depende.

O que já se sabe? Três leituras bastam para começar:

- Fitas armchair têm gap, em três famílias conforme o número de linhas, e as ligações da borda são cerca de 12% mais fortes [@son2006].
- No grafeno inteiro, abrir um gap só puxando exige mais de 20% de deformação [@pereira2009].
- Sun e colaboradores já responderam à nossa pergunta com DFT: o gap faz um zigue-zague [@sun2008]. Lu e Guo a estudaram com tight binding [@lu2010].

Então não é novo, e ótimo: um primeiro projeto deve ter resposta conhecida. A nossa pergunta fica menor e mais útil: **o modelo mais simples possível, com um orbital por átomo, acerta isso? Se não, qual é o menor conserto?**

## O plano, escrito antes

| decisão | escolha | por quê |
| --- | --- | --- |
| estrutura | fitas armchair de 12, 13 e 14 linhas | uma de cada família, e as mesmas da DFT |
| modelo | $t = 2{,}7$ eV, $t(d) = t\,e^{-3{,}37(d/d_0 - 1)}$ | o do grafeno esticado na literatura [@pereira2009] |
| deformação | de −8% a +10%, de 1 em 1 | a faixa da DFT |
| largura | encolhe 0,17 vez o que o comprimento cresce | coeficiente de Poisson |
| prova | posição dos extremos e gaps em repouso | números publicados [@sun2008] |

## Rodar

Sem programar: em **Estrutura**, escolha Fita, armchair, largura 13. Em **Modelo**, "Graphene pz, hoppings that follow the distance". Em **Estudo**, uma varredura do gap com a deformação em x. Programando, na aba **VelloScript**:

```
let strain = []
for s in -8..=10 { strain.push(s) }
let curves = {"Strain (%)": strain}
for n in [12, 13, 14] {
  let gap = []
  for s in strain {
    let r = await study({
      model: "graphene-pz-strain",
      structure: {build: {kind: "ribbon", edge: "armchair", width: n, passivate: true},
        steps: [{op: "strain", e: [s / 100, 0 - 0.17 * s / 100, 0]}]},
      study: {dos: false, optics: false, transport: false, charges: false, masses: false,
        energy: false, eos: false, elastic: false, phonons: false}
    })
    gap.push(r.gap.value)
  }
  curves["N = {n}"] = gap
}
plot("Gap of stretched ribbons (eV)", curves, {dots: true})
```

:::vello O que saiu
Rodamos este estudo no VelloTB 1.10, no navegador, em 31 de dezembro de 2026: poucos segundos para as três fitas. Refizemos a conta com outro programa, escrito em separado para este livro, e os gaps coincidem até 0,001 eV. Essa segunda conta é a que move a tela abaixo [@vellotb].
:::

:::sim stretch

## Onde o modelo falha

A forma está certa: o zigue-zague aparece nas três fitas, e cada família começa em um ponto diferente dele. Os números em repouso, não:

| gap em repouso (eV) | 12 | 13 | 14 |
| --- | --- | --- | --- |
| modelo simples | 0,735 | 0,714 | 0,000 |
| com bordas +12% | 0,607 | 0,858 | 0,123 |
| DFT [@sun2008] | 0,55 | 0,90 | 0,19 |

O modelo simples diz que a fita de 14 linhas é um metal. A DFT diz que não. Aqui há dois caminhos.

**O errado:** mexer em $t$, no expoente e no Poisson até as curvas coincidirem. Com três botões você ajusta quase tudo, e não aprende nada. **O certo:** perguntar que física falta. A resposta já estava na leitura: as ligações das duas bordas são mais curtas, e por isso mais fortes, em 12% [@son2006]. Esse número não veio do nosso ajuste. Veio de outro trabalho.

Com ele, os três gaps em repouso ficam a no máximo 0,07 eV da DFT, e cinco dos seis pontos de virada se aproximam dos dela:

| deformação do extremo | bordas +12% | DFT |
| --- | --- | --- |
| 12, gap quase zero | −3,5% | −4,5% |
| 12, gap máximo | +3,7% | +5,0% |
| 13, gap máximo | −1,1% | −0,8% |
| 13, gap quase zero | +5,7% | +7,3% |
| 14, gap quase zero | +0,8% | +1,3% |
| 14, gap máximo | +8,1% | +9,5% |

A ordem está certa nos seis. Cinco dos seis ficam perto demais do repouso, por cerca de um ponto percentual. Isso é um erro **sistemático**, e o texto tem de dizê-lo. O conserto seguinte, se alguém o fizer, deve explicar isso.

:::care Duas coisas que a leitura atenta mostrou
O artigo de DFT dá duas posições diferentes para o mesmo máximo da fita de 12 linhas: 5,0% em um trecho, 9,5% em outro. As outras fitas e o passo do zigue-zague apontam para 5,0%, e foi o que usamos. E a PBE e as suas parentes erram gaps ({ch:gap-problem}): "perto da DFT" não é "perto do experimento". Anote dúvidas assim no caderno, e ponha-as no texto.
:::

## Por que o zigue-zague?

Um bom artigo explica. Uma fita só aceita certas ondas de través, como uma corda presa nas pontas: são retas paralelas no espaço recíproco ({ch:ribbons-tubes}). O gap é a distância do ponto de Dirac à reta mais próxima. Esticar **desloca o ponto de Dirac** de lado. Ele se aproxima de uma reta e o gap fecha; passa por ela e o gap abre; chega ao meio do caminho, e a reta seguinte fica mais perto. Uma ida e volta em linha reta, com viradas bruscas.

Essa explicação faz uma previsão: fitas mais largas têm retas mais juntas, e portanto zigue-zagues mais curtos e mais baixos. Confira na tela.

## Do resultado ao manuscrito

:::steps O que falta, em ordem
1. Guarde programa, dados e versão em um repositório, e a cópia congelada no Zenodo.
? {ch:reproducible}. Os dois programas deste capítulo estão em [calculos](https://github.com/iagolirapasssos/bloch-studio/tree/main/calculos).
2. Dê barra de erro: repita com expoente 3,0 e 3,7, Poisson 0 e 0,3, e borda 10% e 14%.
? Já fizemos para um ponto: mudando um número de cada vez, a fita de 13 fecha entre 5,2% e 6,7% de deformação. Mudando os três juntos, entre 4,6% e 7,7%. A DFT diz 7,3%, dentro da faixa maior, mas só com Poisson perto de zero: este teste não decide se a diferença é de parâmetro ou de física ({ch:uncertainty}).
3. Três figuras: a estrutura, os zigue-zagues contra a DFT, e as retas com o ponto de Dirac.
? {ch:figures}.
4. Cinco frases de resumo, e depois o texto.
? {ch:writing} já traz uma versão. A aba **Artigo** dá o rascunho dos métodos.
5. Pergunte a si mesmo o que um revisor vai perguntar: "o que há de novo?"
? Como está, pouco: é uma reprodução com um conserto. Vale como exercício, relatório de iniciação científica ou aula. Para virar artigo, precisa do passo seguinte.
:::

:::try Cinco continuações que você pode fazer
1. O mesmo para fitas com defeitos. O fechamento do gap sobrevive a 1% de lacunas?
2. Cisalhar em vez de esticar.
3. Fitas de um C₆₀ aberto: há um estudo original do autor do VelloTB, ainda sem revisão por pares, com dados e programas abertos [@vellotbstrain].
4. Refazer três pontos com DFT, com o que você aprendeu em {ch:dft-practice}.
5. Procurar na literatura quem mediu isso, e comparar.
:::

## Exercícios

1. Na tela, com a borda em 12%, ache a menor largura da família do 13 (13, 16, 19, 22) que fecha o gap antes de 4%.
2. Refaça a tabela dos extremos com a borda em 0%. Qual dos seis fica pior com o conserto?
3. Escreva o parágrafo de limitações deste estudo.

:::deep Respostas
1. A de 19, que fecha em 3,9%. A de 16 fecha em 4,6%.
2. O fechamento da fita de 12: sem o conserto ele cai em −4,3%, quase em cima da DFT; com ele, em −3,5%. Um acerto isolado do modelo pior não o torna melhor, mas tem de aparecer no texto.
3. Deve ter, pelo menos: um orbital por átomo, sem curvatura nem corrugação; estrutura esticada à mão, sem relaxar; comparação só com DFT, cujo gap também erra; três larguras.
:::

## Teste o que ficou

:::quiz
? O modelo simples errou. Qual conserto ensina alguma coisa?
- Ajustar todos os parâmetros às curvas da DFT | Você copiou a resposta.
+ Acrescentar uma física que outro trabalho já mediu ou calculou | Certo.
- Trocar de material | A pergunta era sobre este.
? O nosso modelo concorda com a DFT até 0,07 eV. Ele concorda com a natureza até 0,07 eV?
- Sim | A DFT não é a natureza.
- Não, por isso o estudo não serve | Ele responde a outra pergunta.
+ Não se sabe: falta comparar com medidas | Isso.
? E agora?
+ Escolher uma pergunta sua, pequena, e começar | Boa pesquisa.
- Ler mais dez livros antes | Você vai ler enquanto faz.
- Esperar uma ideia genial | Elas chegam no meio do trabalho.
:::
