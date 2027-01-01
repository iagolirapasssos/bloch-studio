---
lead: Há dezenas de programas de DFT, e a boa notícia é que eles concordam. A escolha não é sobre quem tem razão. É sobre o que o seu problema exige, o que o seu computador aguenta e quem vai responder quando você travar.
- separar os programas pelo tipo de base e de caroço
- escolher um, com um motivo que você consegue escrever
- levar o mesmo cálculo de um programa a outro
- saber o que pode e o que não pode ser comparado
---
## Três perguntas que separam tudo

Todos resolvem as equações do capítulo {ch:kohn-sham}. O que muda é como escrevem as funções de onda, e como tratam os elétrons de dentro.

- **A base é de ondas ou de átomos?** Ondas planas melhoram com um número só, o corte, e servem para qualquer cristal. Orbitais atômicos usam muito menos funções, e por isso chegam a sistemas maiores, mas converge-se a base à mão.
- **Os elétrons do caroço entram na conta?** Com [[pseudopotential]] ou PAW, não. Programas de todos os elétrons são a régua dos outros, e custam mais.
- **Você pode ler e mudar o código?** Com código aberto, outros refazem a sua conta sem pagar.

## Lado a lado

| programa | base | licença | quando pensar nele |
| --- | --- | --- | --- |
| Quantum ESPRESSO | ondas planas | aberta, GPL | cristais, fônons, começar sem gastar |
| ABINIT | ondas planas | aberta, GPL | resposta a campos, GW |
| VASP | ondas planas, PAW | paga, por grupo | o seu grupo já usa |
| GPAW | ondas, grade ou átomos | aberta | tudo em Python |
| SIESTA | orbitais atômicos | aberta, GPL | centenas ou milhares de átomos, transporte |
| CP2K | gaussianas e ondas | aberta, GPL | líquidos, dinâmica molecular |
| WIEN2k | todos os elétrons | paga | conferir, elementos pesados |
| FHI-aims | todos os elétrons, orbitais | paga ou acadêmica | moléculas e cristais com a mesma régua |

As descrições vêm dos artigos dos próprios programas [@qe2017; @abinit2020; @kresse1996; @gpaw2024; @siesta2020; @cp2k2020; @wien2k2020], e as licenças, da lista da Wikipédia e das páginas oficiais [@wikidft; @vasplic]. Licença muda: confira antes de decidir.

:::care A licença do VASP é do grupo
Ela é vendida a um grupo de pesquisa definido, em um só lugar, e não a estudantes avulsos nem a departamentos inteiros [@vasplic]. Usar a cópia de um amigo de outro grupo viola o contrato, e uma revista ou um avaliador pode perguntar.
:::

## Eles concordam?

Em 2016, um grupo grande comparou 40 maneiras de fazer a mesma conta de PBE, em 71 elementos e 15 programas. Os métodos modernos dão curvas de energia por volume praticamente iguais, com diferenças do tamanho das que separam experimentos cuidadosos [@lejaeghere2016]. Em 2024, a comparação foi ampliada para 960 cristais, com uma referência de todos os elétrons [@bosoni2024].

Então, se o seu resultado difere do publicado, a causa quase nunca é o programa. É o funcional, o pseudopotencial, a malha, o corte ou a estrutura.

:::steps Levar um cálculo de um programa a outro
1. Exporte a mesma estrutura, em CIF ou POSCAR, com todas as casas decimais.
? Uma rede arredondada para duas casas já muda a energia.
2. Use o mesmo funcional, até no nome: PBE e PBEsol são outros.
? No silício, a troca muda a rede em cerca de 0,04 Å.
3. Converta as unidades. 1 Ry são 13,606 eV, e 1 Hartree são 27,211 eV.
? O corte do Quantum ESPRESSO é dado em Ry; o do VASP, em eV; o do ABINIT, em Hartree.
4. Converja **de novo** no programa novo, e compare diferenças de energia.
? A energia total absoluta depende do pseudopotencial e não se compara entre programas.
:::

:::vello Um DFT no navegador, e os arquivos para os outros
A IDE faz DFT com ondas planas e PBE, inspirada no código aberto [eminus](https://github.com/wangenau/eminus), sem instalar nada. É boa para aprender e para sistemas de poucos átomos. Quando ela não bastar, abra o material, vá a **Estrutura > Arquivos**, e baixe os arquivos de entrada para SIESTA, Quantum ESPRESSO ou VASP: o caminho das bandas vai junto. Depois traga as bandas de volta e compare com o tight binding, como no capítulo {ch:tb-vs-dft} [@vellotb].
:::

## Uma recomendação

Se ninguém ao seu redor usa DFT, comece pelo **Quantum ESPRESSO**: é aberto, tem tutoriais, e a biblioteca SSSP já diz o pseudopotencial e o corte de cada elemento [@sssp2018]. Se alguém ao seu lado usa outro, comece pelo dele. Uma pessoa que responde vale mais que qualquer diferença desta tabela.

## Exercícios

1. Você quer a energia de adsorção de CO em uma lâmina de 200 átomos. Que tipo de base considerar, e por quê?
2. Um artigo usou VASP com corte de 400 eV. Quanto é isso em Ry, e por que não basta copiar o número?
3. Duas energias totais, de dois programas, diferem em 300 eV. Há um erro?

:::deep Respostas
1. Orbitais atômicos custam menos com muito vácuo, porque vácuo não tem função de base. Cuidado com o erro de sobreposição da base. Ondas planas também servem, com mais computador.
2. 29,4 Ry. O corte certo depende do pseudopotencial, e cada programa tem os seus.
3. Não. Os zeros são diferentes. Compare uma diferença, como a energia de formação.
:::

## Teste o que ficou

:::quiz
? O seu gap do silício com PBE é 0,6 eV, e o medido, 1,1. O que fazer?
- Trocar de programa | Todos dão 0,6 com PBE.
+ Trocar de método: híbrido ou GW | Certo. O erro é do funcional.
- Aumentar o corte até dar 1,1 | Ele converge em 0,6.
? O que não se compara entre dois programas?
- O parâmetro de rede | Compara-se, e costuma bater.
- A diferença de energia entre duas fases | É justamente o que se compara.
+ A energia total absoluta | Isso. O zero depende do tratamento do caroço.
? Qual é o melhor motivo para escolher um programa?
+ Ele faz o que o problema pede, e há quem ajude | Sim.
- É o mais citado | Citação não converge cálculo.
- É o que dá o valor esperado | Escolher pelo resultado é enganar a si mesmo.
:::
