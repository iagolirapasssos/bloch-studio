---
lead: As equações estão prontas. Agora elas precisam caber em um computador. Dois truques fazem isso: escrever as ondas como soma de ondas planas, e trocar o caroço do átomo por algo mais macio.
- escrever as equações de Kohn-Sham como uma matriz de ondas planas
- contar ondas planas a partir da energia de corte
- explicar o que é e o que não é um pseudopotencial
- escolher um pseudopotencial de uma biblioteca testada
---
## Uma soma de ondas

O teorema de Bloch diz que, em um cristal, cada estado é uma onda plana vezes uma função periódica. E uma função periódica é uma soma de Fourier sobre os vetores $\mathbf{G}$ da rede recíproca. Junte:

:::eq pw-expansion

As incógnitas viraram os números $c_{\mathbf{G}}$, e a equação de Kohn-Sham, uma matriz. A diagonal é a energia cinética. Fora dela estão as componentes de Fourier do potencial. É o elétron quase livre de {ch:nearly-free}, levado a sério com centenas de ondas.

:::eq cutoff-eq

A [[cutoff-energy|energia de corte]] decide onde parar. Ondas de energia cinética alta descrevem detalhes finos. Se a função é suave, elas não fazem falta.

:::steps Quantas ondas para o silício?
1. Em unidades de Rydberg, uma onda de vetor $k$ tem energia $k^2$. O corte define uma esfera de raio $k_{\max} = \sqrt{E_{\text{corte}}}$.
? Com o comprimento em raios de Bohr.
2. Cada ponto $\mathbf{G}$ ocupa um volume $(2\pi)^3/V_c$. Logo $N \approx \dfrac{V_c\,E_{\text{corte}}^{3/2}}{6\pi^2}$.
? Volume da esfera dividido pelo volume por ponto.
3. $V_c = 270\ a_0^3$ e 20 Ry dão $N \approx 408$. Com 40 Ry, 1154.
? Dobrar o corte multiplica por 2,8 o tamanho da matriz. Dobrar a célula, por 2. E **o vácuo também custa**: uma folha de grafeno com 12 Å vazios paga por eles.
:::

A grande vantagem das ondas planas é ter **um** botão. Aumente o corte e o erro só diminui. Além disso, as forças saem sem correções, porque a base não anda com os átomos. Outros programas usam orbitais atômicos, como o SIESTA e o próprio VelloTB, com matrizes muito menores e mais cuidado para melhorar a base.

## O caroço atrapalha

Perto do núcleo do silício, o potencial é $-14/r$. O 1s vive espremido em centésimos de ångström, e os de valência oscilam ali para continuar ortogonais a ele. Descrever isso com ondas planas exigiria milhões delas. Mas as ligações acontecem longe do núcleo, e o caroço mal muda de um composto para outro.

Um [[pseudopotential]] troca núcleo e caroço por um potencial suave que, **fora de um raio $r_c$**, espalha os elétrons de valência do mesmo jeito. As regras foram fixadas por Hamann, Schlüter e Chiang em 1979 [@hsc1979]:

- os níveis de valência são os mesmos do átomo com todos os elétrons;
- além de $r_c$, as funções de onda coincidem;
- dentro de $r_c$, a carga total é a mesma: é a "norma conservada", que garante um bom comportamento também em outras energias.

:::sim epmsi

Aqui, três números bastam. Marvin Cohen e Thomas Bergstresser ajustaram em 1966 as componentes de Fourier do pseudopotencial do silício a dados ópticos [@cohenberg1966]. Não é DFT, porque os números vêm da experiência, mas a máquina é a mesma. Ponha a força em zero e suba devagar: você verá o gás de elétrons livres virar um semicondutor.

## As três famílias

- **Norma conservada.** Simples, robusta, corte alto. A versão moderna, ONCV, de Hamann, precisa de menos ondas [@oncv2013].
- **Ultrasuave.** David Vanderbilt abandonou a norma em troca de funções muito mais lisas, e repôs a carga que falta à parte [@vanderbilt1990]. Corte baixo para as ondas, e outro, maior, para a densidade.
- **PAW.** Peter Blöchl criou uma transformação que leva as ondas suaves de volta às verdadeiras [@paw1994]. Tem a economia do ultrasuave e recupera a função de onda perto do núcleo.

:::care Um pseudopotencial não é um detalhe
Ele é feito para um funcional: não misture um PBE com um cálculo LDA. Confira quantos elétrons ele trata como valência, já que em metais de transição os 3s e 3p costumam ser necessários. E nunca compare energias totais calculadas com pseudopotenciais diferentes: o zero de cada um é outro.
:::

Use bibliotecas testadas. A SSSP compara todos os pseudopotenciais livres de cada elemento e recomenda um, já com o corte [@sssp2018]. A PseudoDojo oferece ONCV com baterias de testes [@pseudodojo2018]. Um projeto de 2016 pôs 15 programas e 40 métodos para calcular os mesmos 71 cristais, e os melhores concordam entre si tão bem quanto experiências bem-feitas [@lejaeghere2016]. A continuação cobre 96 elementos [@bosoni2024].

## Como o computador trabalha

A energia cinética é diagonal no espaço de $\mathbf{G}$, e o potencial, no espaço real. O programa pula de um para o outro com transformadas rápidas de Fourier, e nunca monta a matriz inteira: só a aplica, como no Lanczos de {ch:numerical-la}. É o esquema descrito na revisão clássica de Payne e colaboradores [@payne1992].

## Exercícios

1. Uma célula de grafeno tem área de $18{,}7\ a_0^2$ e altura de 12 Å. Quantas ondas há com 30 Ry?
2. Um pseudopotencial ultrasuave pede 30 Ry para as ondas. Por que a densidade pede, no mínimo, 120?
3. Na simulação, a partir de qual corte o gap direto fica sempre a menos de 0,05 eV do valor com 12 Ry?

:::deep Respostas
1. $V_c = 18{,}7 \times 22{,}7 = 424\ a_0^3$, $N \approx 424 \times 164/59{,}2 \approx 1180$.
2. A densidade é o quadrado da onda: o vetor máximo dobra, e a energia quadruplica. Nos ultrasuaves, a carga reposta perto do núcleo pede ainda mais, de 8 a 12 vezes [@qeinput].
3. Em 3 Ry a diferença já é de 0,04 eV, mas é sorte: em 6 Ry ela volta a 0,07. Só a partir de 7,5 Ry ela fica sempre abaixo de 0,01 eV. Convergir é não sair mais da tolerância.
:::

## Teste o que ficou

:::quiz
? O que a energia de corte controla?
+ Quantas ondas planas entram na conta | Certo. Mais ondas, mais detalhe.
- Até que energia as bandas são calculadas | Isso depende do número de bandas pedido.
- A temperatura dos elétrons | Essa é a largura do smearing.
? O que um bom pseudopotencial reproduz?
- A função de onda perto do núcleo | Ali ele é diferente de propósito.
+ O comportamento da valência fora do raio de corte | Isso. É onde as ligações acontecem.
- A energia total do átomo | O caroço foi retirado da conta.
? Por que o vácuo custa em ondas planas?
- Porque há elétrons nele | Quase não há.
- Porque o vácuo tem energia | Não neste modelo.
+ Porque o número de ondas cresce com o volume da célula, cheia ou vazia | Sim. Orbitais localizados não têm esse problema.
:::
