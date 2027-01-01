---
lead: Um número sem incerteza não é uma medida, é uma opinião. Em cálculo o erro não vem de um ponteiro que treme, e por isso muita gente pensa que ele não existe. Existe, e são pelo menos quatro.
- separar erro de conta, de convergência, de modelo e de estatística
- dar barra de erro a uma média de simulação
- escrever um resultado com o número certo de algarismos
- validar antes de prever
---
## Quatro erros, quatro remédios

| erro | pergunta | remédio |
| --- | --- | --- |
| de conta | Calculei o que queria? | refazer um caso conhecido |
| de convergência | O número parou de mudar? | dobrar cada parâmetro ({ch:convergence}) |
| estatístico | E se eu sorteasse de novo? | médias por bloco, várias sementes |
| de modelo | A natureza faz isso? | comparar com medidas de materiais parecidos |

Os três primeiros você derruba com trabalho. O quarto, não: nenhum corte de energia conserta o gap da PBE ({ch:gap-problem}). Por isso eles são informados em separado.

## Escrever um resultado

O guia internacional de incerteza separa duas formas de avaliá-la: pela **estatística** de repetições, e por **outra informação**, como a especificação de um aparelho ou a comparação com uma tabela [@gum2008]. Nas duas, o resultado vem com a incerteza e a unidade:

- $1{,}247 \pm 0{,}002$ eV, ou $1{,}247(2)$ eV.
- A incerteza leva um ou dois algarismos, e o valor para na mesma casa.
- Diga o que o ± quer dizer: um desvio, dois, ou a maior diferença vista.

Erros independentes se somam em quadrado:

:::eq combine-err

:::check Qual erro manda
Corte: 2 meV. Malha: 5 meV. Vácuo: 1 meV. Juntos, $\sqrt{4 + 25 + 1} = 5{,}5$ meV. Zerar o erro do corte e do vácuo só melhora de 5,5 para 5. Ataque a malha.
:::

## A média que engana

Uma simulação dá 4096 medidas. A fórmula da escola divide o desvio padrão por $\sqrt{4096} = 64$. Só que medidas vizinhas são quase iguais, e medir duas vezes a mesma coisa não conta duas vezes.

:::sim blocking

:::steps O método dos blocos
1. Divida a série em blocos e tire a média de cada um.
? Médias de blocos longos já esqueceram umas das outras.
2. Calcule a barra de erro usando as médias dos blocos como se fossem as medidas.
? Com blocos pequenos ela sai pequena demais.
3. Aumente os blocos até a barra parar de crescer.
? O patamar é a resposta, como mostraram Flyvbjerg e Petersen em 1989 [@flyvbjerg1989]. Na tela, com memória de 20 passos, ele fica seis vezes acima do valor ingênuo.
:::

Se nunca houver patamar, a simulação é curta demais, e a resposta honesta é "não sei ainda".

## O erro do modelo

Ele se mede por comparação. Calcule, com o **mesmo** método, cinco ou dez materiais parecidos cujo valor medido você conhece. A diferença média diz para que lado o método erra. O espalhamento em torno dela é a sua barra de erro para o material novo.

Kurt Lejaeghere e dezenas de colegas fizeram isso em escala: 40 maneiras de resolver a mesma PBE concordam entre si muito melhor do que a PBE concorda com a experiência [@lejaeghere2016]. Precisão de 1 meV não é exatidão de 1 meV.

:::care Você é fácil de enganar
Quem espera 1,1 eV procura erros quando sai 0,9 e para de procurar quando sai 1,1. Físicos de partículas resolvem isso escondendo a resposta de si mesmos até a análise estar pronta [@klein2005]. Você pode fazer uma versão simples: decida os critérios de convergência **antes**, e procure erros com o mesmo empenho quando o número agrada.
:::

:::vello Um quadro de validação pronto
O VelloTB publica, modelo por modelo, o valor do artigo de origem ao lado do valor que o programa dá, em [validation.md](https://github.com/iagolirapasssos/vello-tb/blob/main/docs/validation.md) [@vellotbval]. Copie a ideia: faça a mesma tabela para o seu trabalho, com três a dez casos conhecidos, e ponha-a no material suplementar.
:::

## Exercícios

1. Escreva direito: gap de 1,24738 eV, com incerteza de 0,0163 eV.
2. Em seis semicondutores, o seu método erra o gap em −0,45, −0,52, −0,38, −0,61, −0,49 e −0,55 eV. Ele dá 1,20 eV para um sétimo, parecido. O que você prevê?
3. Na tela, ponha memória 60 e 512 medidas. Dá para confiar na barra de erro?

:::deep Respostas
1. $1{,}247 \pm 0{,}016$ eV.
2. Erro médio −0,50, espalhamento 0,08. Previsão: $1{,}70 \pm 0{,}08$ eV, dizendo que foi corrigida e como.
3. Não. São só umas quatro memórias independentes: não há patamar.
:::

## Teste o que ficou

:::quiz
? Você dobrou o corte e o gap mudou 1 meV. O gap está certo até 1 meV?
- Sim | Só o erro do corte é desse tamanho.
+ Não: a conta convergiu, o modelo pode errar muito mais | Certo.
- Depende do computador | Não.
? O resultado saiu igual ao esperado na primeira tentativa. E agora?
- Publicar | Erros também acertam por acaso.
+ Conferir com o mesmo rigor de um resultado estranho | Isso.
- Apertar os parâmetros até melhorar | Aí você escolhe a resposta.
? O patamar dos blocos não apareceu. O que escrever?
+ Que a simulação é curta para essa grandeza | Sim.
- O último ponto da curva | Ele ainda está subindo.
- O erro ingênuo | É o menor e o mais errado.
:::
