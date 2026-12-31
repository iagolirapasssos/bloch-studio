---
lead: Ninguém sabe onde vai cair a próxima moeda, mas todo mundo sabe onde vão cair um milhão delas. A física estatística vive dessa diferença. Este capítulo monta as três ferramentas do módulo inteiro (média, variância e curva em sino) e termina em uma lei da natureza, a difusão.
- calcular média e variância de um sorteio
- explicar por que a largura de uma soma cresce com √N
- usar a curva em sino e reconhecer quando ela não vale
- ligar um passeio aleatório à equação da difusão
---
## O que um sorteio deixa prever

Jogue uma moeda cem vezes. Você não acerta a sequência, mas acerta o total: perto de 50 caras, quase nunca 20. O que se prevê não é cada resultado, e sim a forma do conjunto. Dois números resumem essa forma. A [[mean]] diz onde está o centro. A [[variance]] diz o quanto os resultados se espalham em volta dele:

:::eq mean-variance

A raiz da variância, $\sigma$, chama-se desvio padrão e tem a mesma unidade de $x$. Para uma moeda que vale $+1$ ou $-1$ com chances iguais, a média é $0$ e $\sigma^2 = 1$.

Agora some muitos sorteios. Se eles são [[independent]], isto é, se um não muda as chances do outro, vale uma regra simples: as médias se somam, e as variâncias também. Os desvios padrão, não. É essa diferença que faz a física estatística funcionar.

:::idea A raiz que salva tudo
Com $N$ sorteios iguais, a soma cresce como $N$ e a largura como $\sqrt{N}$. A incerteza relativa cai como $1/\sqrt{N}$. Com $N = 100$, ela é da ordem de 10%. Com os $10^{22}$ átomos de um grão de sal, é de uma parte em cem bilhões. Por isso uma mesa não treme, embora os seus átomos tremam sem parar.
:::

## O passeio aleatório

Dê a cada caminhante uma moeda. Cara, um passo para a frente; coroa, um para trás. Depois de $N$ passos, onde ele está? Esse é o [[random-walk]], e ele aparece em todo canto: uma molécula no ar, um defeito que salta em um cristal, uma cadeia de polímero, a oscilação de um preço.

:::sim walk

Deixe a chance em 0,5 e mude o número de passos de 100 para 400. A mancha dobra de largura, e não quadruplica. Agora mude a chance para 0,55. O centro começa a andar, e, com passos suficientes, a deriva sempre vence o espalhamento.

Troque o tipo de passo de moeda para "qualquer valor até √3". Os sorteios são outros, mas o histograma final é o mesmo. Isso não é coincidência.

## Por que o sino aparece em toda parte

Some muitos sorteios independentes, de qualquer tipo, desde que a variância de cada um seja finita. O total segue a [[gaussian]]:

:::eq clt

Este é o teorema central do limite [@nistnormal]. Todo detalhe do sorteio original some, e sobram só $\mu$ e $\sigma^2$. Guarde bem a ideia, porque ela volta no capítulo sobre o {ch:renormalization}: ao olhar de longe, quase tudo deixa de importar [@sethna].

:::steps Sessenta caras em cem: é suspeito?
1. O número de caras tem média $100\times\tfrac12 = 50$ e variância $100\times\tfrac14 = 25$. Logo, $\sigma = 5$.
? Uma cara vale 1 ou 0. A variância disso é $\tfrac12 - \tfrac14 = \tfrac14$, e as variâncias se somam.
2. Sessenta caras estão a $10/5 = 2$ desvios padrão do centro.
? Medir a distância em unidades de $\sigma$ é o primeiro passo em qualquer teste estatístico.
3. Pela curva em sino, a chance de 60 ou mais é 0,0287. A soma exata, termo a termo, dá 0,0284.
? A área foi contada a partir de 59,5, porque o número de caras é inteiro. Sem essa correção, o sino daria 0,023.
4. Uma moeda honesta faz isso cerca de uma vez em 35.
? É raro, mas não prova nada. Quem faz 35 testes deve esperar ver um caso assim. Este é o erro mais comum ao ler dados.
:::

:::care Quando o sino não vale
O teorema tem duas exigências, e as duas falham no mundo real. A primeira é a variância finita. Na simulação, escolha "saltos sem limite": de vez em quando um único salto é maior que todos os outros somados, e o histograma nunca vira um sino. A segunda é a independência. Perto de uma transição de fase, cada átomo passa a depender de todos os outros, e a soma deixa de ser um sino. É aí que os próximos capítulos ficam interessantes.
:::

## Do passeio à difusão

Troque um caminhante por uma multidão. Se cada um anda ao acaso, saem mais pessoas de um lugar cheio do que de um vazio, apenas porque há mais gente lá. O resultado, visto de longe, é um fluxo do cheio para o vazio. Ninguém empurra ninguém.

Em números: um passo de tamanho $a$ a cada intervalo $\tau$ dá $\langle x^2\rangle = Na^2 = (a^2/\tau)\,t$. Juntando com a conservação do número de pessoas, sai uma equação para a densidade:

:::eq diffusion

com $D = a^2/2\tau$. Ela é a equação da [[diffusion]], e a primeira ponte deste módulo entre o mundo dos sorteios e o das equações [@sethna]. Em 1905, Albert Einstein usou esse raciocínio para grãos suspensos em água e mostrou que medir $\langle x^2\rangle$ em um microscópio equivale a contar átomos [@einstein1905]. O capítulo {ch:langevin} refaz a conta.

:::steps Quanto tempo o cheiro leva para atravessar um cômodo
1. Suponha $D = 10^{-5}\ \mathrm{m^2/s}$, a ordem de grandeza para uma molécula no ar.
? É um dado de entrada deste exemplo. O valor de cada molécula é diferente, mas a potência de dez é essa.
2. Para andar $x = 1\ \mathrm{m}$, $t = x^2/2D = 1/(2\times10^{-5}) = 5\times10^4\ \mathrm{s}$.
? Vem de $\langle x^2\rangle = 2Dt$, resolvida para o tempo.
3. São quase 14 horas. O cheiro do café chega em segundos.
? Então não é a difusão que o traz, é o ar em movimento. Uma conta que discorda da experiência também ensina.
4. Para $x = 1\ \mathrm{\mu m}$, o tempo cai um trilhão de vezes: $5\times10^{-8}\ \mathrm{s}$.
? O tempo vai com o quadrado da distância. A difusão é péssima em um quarto e ótima dentro de uma célula ou de um transistor.
:::

## O que levar daqui

Três frases sustentam o resto do módulo. O que se soma são variâncias. A soma de muitas partes independentes é um sino. E o acaso, visto de longe, segue uma equação sem nenhum acaso. A pergunta do próximo capítulo é de onde vêm as probabilidades quando o sistema é um pedaço de matéria, e não uma moeda.

## Teste o que ficou

:::quiz
? Um passeio de 100 passos espalha 10 passos. Quantos passos são precisos para espalhar 30?
- 300 | A largura não cresce em proporção a N.
+ 900 | Certo. A largura vai com √N: três vezes mais largura pede nove vezes mais passos.
- 1000 | Perto, mas a conta exata é 30² = 900.
? O que é preciso para a soma de muitos sorteios seguir a curva em sino?
- Que cada sorteio já siga uma curva em sino | Uma moeda não segue, e a soma dela segue.
+ Que eles sejam independentes e tenham variância finita | Isso. O resto dos detalhes some.
- Que a média seja zero | A média só desloca o centro.
? A difusão leva partículas do lugar cheio para o vazio porque...
- elas se repelem | O modelo não tem nenhuma força entre elas.
- cada uma sente onde há menos gente | Cada uma anda ao acaso, sem saber nada das outras.
+ há mais partículas para sair do lugar cheio | Sim. É só contagem.
:::
