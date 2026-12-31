---
lead: Até aqui, o tempo não existia: só perguntamos onde o sistema acaba. Agora queremos o filme. Uma equação simples, que é só contabilidade de probabilidade, descreve moléculas em uma célula, íons em um canal, átomos em uma superfície e boatos em uma rede.
- escrever a equação mestre de um sistema simples
- distinguir estado estacionário de equilíbrio
- simular uma história exata com o algoritmo de Gillespie
- dizer quando o ruído muda o resultado, e não só o borra
---
## Contabilidade de probabilidade

Um sistema pode estar em vários estados, numerados por $n$, e salta de um para outro ao acaso. O que se conhece são os ritmos: $w_{nm}$ é a chance, por unidade de tempo, de saltar de $m$ para $n$. Supomos que o futuro só depende do estado de agora. É a hipótese de Markov, a mesma da [[markov-chain|cadeia]] do capítulo sobre {ch:monte-carlo}, com um relógio de verdade.

Então a probabilidade de cada estado muda por dois motivos: o que entra e o que sai.

:::eq master

É a equação mestre [@weber2017]. Não há física nova nela. A física está nos ritmos. Escrita com uma matriz, ela é $d\mathbf{p}/dt = \mathbf{Q}\,\mathbf{p}$, e, mais uma vez, tudo se resolve com autovalores. Um deles é sempre zero e dá o [[steady-state]]. Os outros têm parte real negativa e dizem com que rapidez o resto desaparece.

:::steps O caso mais simples: dois estados
1. Um canal iônico abre com ritmo $k_a$ e fecha com ritmo $k_f$. Se $p$ é a chance de estar aberto, $dp/dt = k_a(1-p) - k_f\,p$.
? Entra quem estava fechado e abriu. Sai quem estava aberto e fechou.
2. No estado estacionário, $p^* = k_a/(k_a + k_f)$.
? Iguale a derivada a zero.
3. A diferença até ele cai como $e^{-(k_a + k_f)t}$.
? O autovalor diferente de zero é $-(k_a+k_f)$. Repare que os ritmos se somam: até o fechamento ajuda a chegar mais depressa.
4. Com $k_a = 2\ \mathrm{s^{-1}}$ e $k_f = 8\ \mathrm{s^{-1}}$: $p^* = 0{,}2$, e a memória dura $1/10\ \mathrm{s}$.
? Uma medida a cada segundo já dá amostras independentes.
:::

## Parado não é o mesmo que em equilíbrio

No estado estacionário, nada muda nas probabilidades. Mas isso pode acontecer de duas formas. No equilíbrio térmico, cada passagem é compensada pela inversa: é o [[detailed-balance]], e nenhuma corrente existe. Fora dele, o que entra em cada estado é igual ao que sai, mas por caminhos diferentes. Há um rodízio.

:::idea O teste do ciclo
Pegue três estados. Multiplique os ritmos no sentido $1\to2\to3\to1$ e no sentido contrário. Se os dois produtos são iguais em todos os ciclos, há balanço detalhado. Se não são, o sistema gira, e alguém está pagando a conta: uma bateria, uma molécula de ATP, uma diferença de temperatura. Esse critério é de Andrey Kolmogorov. Toda máquina, viva ou não, viola-o.
:::

O preço desse giro é o assunto de {ch:nonequilibrium}.

## Nascer e morrer

Uma célula fabrica moléculas de uma proteína a um ritmo fixo $k$, e cada molécula some com ritmo $\gamma$. O número $n$ sobe e desce de um em um. Uma equação comum daria $dn/dt = k - \gamma n$, com final em $\bar n = k/\gamma$. A equação mestre dá a distribuição inteira, que é a de Poisson:

:::eq poisson

A variância é igual à média. Com $\bar n = 10\,000$, a flutuação é de 1%, e ninguém a nota. Com $\bar n = 20$, ela é de 22%, e duas células idênticas têm quantidades bem diferentes.

:::sim jumps

## Sortear histórias exatas

Resolver a equação mestre no papel é raro. Em 1977, Daniel Gillespie descreveu um modo de sortear histórias com exatamente as probabilidades certas, sem dividir o tempo em pedacinhos [@gillespie1977]. A ideia é perguntar direto: quanto falta para o próximo evento, e qual será ele?

:::eq gillespie

:::steps Um passo à mão
1. Há $n = 15$ moléculas, com $k = 20$ e $\gamma = 1$, em tempos de vida. Os ritmos são 20 para nascer e 15 para morrer. O total é $W = 35$.
? Cada uma das 15 moléculas pode morrer, e os ritmos se somam.
2. Sorteie $u = 0{,}30$. A espera é $\Delta t = -\ln(0{,}30)/35 = 0{,}034$.
? A espera segue uma exponencial. O logaritmo transforma um sorteio uniforme em um exponencial.
3. Sorteie outro número. Com chance $20/35 = 57\%$, nasce uma; com $43\%$, morre uma.
? Cada evento ganha na proporção do seu ritmo.
4. Atualize $n$, recalcule os ritmos e repita.
? Nenhum passo de tempo foi escolhido, e não há erro de discretização. A lentidão aparece quando há eventos demais por segundo.
:::

Ao calcular médias, pese cada estado pelo tempo em que o sistema ficou nele, e não pelo número de visitas. É o erro mais comum com este algoritmo.

## Quando o ruído decide

Na simulação, escolha "Com reforço": as moléculas aceleram a própria produção. A equação comum tem agora dois finais estáveis, e escolhe um pelo ponto de partida, para sempre. A equação mestre conta outra história. O sistema fica muito tempo em um estado e então, por uma flutuação rara, salta para o outro. O histograma tem dois morros.

Aumente o tamanho do sistema. Os saltos vão ficando raros, em uma queda exponencial. No limite infinito, eles somem, e a equação comum volta a valer. Já vimos isso: é uma transição de primeira ordem, desta vez em um sistema fora do equilíbrio térmico.

:::care Média de muitos não é um típico
Com dois morros, a média cai no vale, onde quase nunca há ninguém. Medir a média de um milhão de células pode descrever uma célula que não existe. O mesmo erro aparece com opiniões, salários e materiais com domínios.
:::

## Onde isso entra em um sólido

Átomos que saltam em uma superfície durante o crescimento de um cristal, vacâncias que andam, defeitos que capturam elétrons: todos têm ritmos da forma $\nu\,e^{-E_a/k_BT}$, com a barreira $E_a$ calculada por teoria do funcional da densidade. O algoritmo de Gillespie, com esses ritmos, é chamado de Monte Carlo cinético e alcança segundos ou horas, enquanto uma simulação que segue cada átomo fica em bilionésimos de segundo. E a versão contínua da equação mestre, para passos muito pequenos, é o próximo capítulo.

Na pesquisa de hoje, a equação mestre é também um objeto matemático ativo. A revisão de Weber e Frey, de 2017, mostra como escrevê-la como uma soma sobre caminhos e como calcular eventos raros com isso [@weber2017]. Epidemias em redes de contato usam a mesma linguagem [@pastor2015].

## Teste o que ficou

:::quiz
? No estado estacionário de um motor molecular em funcionamento há...
- balanço detalhado | Então ele não andaria para lado nenhum, em média.
+ probabilidades constantes e correntes diferentes de zero | Certo. Parado nas probabilidades, girando nos estados.
- probabilidades que oscilam sempre | No estado estacionário elas não mudam.
? No algoritmo de Gillespie, a espera até o próximo evento é curta quando...
+ há muitos eventos possíveis, ou eventos rápidos | Sim. A espera média é 1/W.
- o número sorteado u está perto de zero | Aí ela é longa.
- o sistema está perto do equilíbrio | O equilíbrio não é o que decide.
? Uma célula tem em média 25 cópias de uma molécula, que nasce e morre ao acaso. Qual a flutuação típica?
- 1 cópia | Seria assim se a variância fosse 1.
+ 5 cópias, ou 20% | Isso. √25 = 5.
- 25 cópias | Essa é a variância, e não o desvio padrão.
:::
