---
lead: Todos os elétrons do universo são exatamente iguais. Não parecidos: iguais. Dessa frase saem a tabela periódica, a dureza da mesa em que você se apoia e o ímã da geladeira.
- escrever estados simétricos e antissimétricos
- usar um determinante de Slater
- calcular as integrais direta e de troca
- explicar por que a troca parece uma força magnética
---
## Trocar sem mudar nada

Duas bolas de bilhar iguais ainda podem ser seguidas com os olhos. Dois elétrons que se cruzam, não: não existe trajetória, nem marca, nem teste que diga qual é qual. Se você os troca, nenhuma medida pode notar. O operador de troca $\hat P_{12}$ comuta com tudo o que se mede, e aplicá-lo duas vezes não faz nada: $\hat P_{12}^2 = 1$. Os autovalores são $+1$ e $-1$.

A natureza usa os dois, e cada tipo de partícula fica sempre com o mesmo [@zw806c8]:

:::eq exchange-sym

[[boson|Bósons]] têm spin inteiro: fótons, fônons, átomos de hélio-4. [[fermion|Férmions]] têm spin meio inteiro: elétrons, prótons, nêutrons. A ligação entre spin e simetria só se prova com relatividade. Aqui ela é um fato.

Com dois estados ocupados, $a$ e $b$, o estado permitido é $\tfrac{1}{\sqrt2}\left(|a\rangle|b\rangle \pm |b\rangle|a\rangle\right)$. Com o sinal de menos e $a = b$, sobra zero: dois elétrons não cabem no mesmo estado. É o [[pauli-principle]].

## Distância sem força

:::sim exchange

Nesta caixa as partículas **não interagem**. Mesmo assim, compare as três opções. Diferentes: 32% da caixa de distância típica. Simétrica: 20%. Antissimétrica: 41%, com a diagonal vazia. Só a simetria já afasta umas e aproxima outras. O vazio em volta de cada elétron, feito pelos outros de mesmo spin, se chama buraco de troca.

## Muitos elétrons: o determinante

Para $N$ elétrons, é preciso antissimetrizar todas as trocas. O determinante faz isso sozinho [@slater1929]:

:::eq slater-n

Cada $\phi$ inclui o spin. Um determinante sozinho é a melhor descrição possível de elétrons que se evitam **só** por Pauli. Escolher os orbitais que dão a menor energia é o método de Hartree-Fock. O estado exato de elétrons que se repelem é uma soma de muitos determinantes, e o que falta a um só é, por definição, a energia de correlação.

:::check
Quantos determinantes? Com 10 elétrons em 20 orbitais com spin, são $\binom{20}{10} = 184\,756$. Com 20 em 80, $3{,}5\times10^{18}$. É a parede exponencial outra vez.
:::

## A repulsão tem dois pedaços

Dois elétrons, orbitais $a$ e $b$, repulsão $e^2/4\pi\varepsilon_0r_{12}$. Calcule a energia média na parte espacial simétrica ou antissimétrica. Dos quatro termos do produto, dois são iguais e dois são cruzados:

:::eq direct-exchange

$J_{ab}$, a integral **direta**, é a repulsão entre duas nuvens de carga: física clássica. $K_{ab}$, a integral de **troca**, não tem parente clássico. Ela vem dos termos em que os rótulos aparecem trocados.

:::steps Da simetria ao magnetismo
1. O estado completo, espaço vezes spin, é antissimétrico. Logo espaço simétrico anda com o spin antissimétrico, o [[singlet]], e espaço antissimétrico, com o [[triplet]].
? O spin decide a forma da parte espacial, sem que haja força nenhuma sobre ele.
2. $E_{\text{singleto}} = E_0 + J_{ab} + K_{ab}$ e $E_{\text{tripleto}} = E_0 + J_{ab} - K_{ab}$, com $K_{ab} > 0$.
? Com os mesmos orbitais, os elétrons do tripleto se evitam e se repelem menos. No átomo de verdade os orbitais se reajustam, e o ganho aparece como mais atração do núcleo.
3. A diferença $2K_{ab}$ pode ser escrita como uma energia entre spins: $-2K_{ab}\,\mathbf{S}_1\cdot\mathbf{S}_2/\hbar^2$, mais uma constante.
? $\mathbf{S}_1\cdot\mathbf{S}_2$ vale $\hbar^2/4$ e $-3\hbar^2/4$: a distância é 1.
4. No hélio excitado, $1s2s$, o tripleto fica 0,80 eV abaixo do singleto [@nisthe].
? A força magnética entre os dois spins seria dez mil vezes menor. O alinhamento é eletricidade disfarçada.
:::

É a origem da regra de Hund, que manda ocupar orbitais diferentes com spins paralelos, e do ferromagnetismo do ferro. Mas atenção ao sinal: entre átomos vizinhos que trocam elétrons por salto, vence o efeito contrário, antiferromagnético, que o capítulo {ch:second-quantization} calcula.

:::care "Força de troca" é jeito de falar
Não há uma quinta força na natureza. Há a repulsão elétrica de sempre, calculada em estados com a simetria certa. Em DFT, o termo "de troca" do funcional tenta acertar justamente esse $K$, e quase todos os seus defeitos famosos vêm de não acertar por completo.
:::

## Exercícios

1. Três bósons e três estados: quantos estados do conjunto existem? E para férmions?
2. Mostre que duas linhas proporcionais em um determinante de Slater dão zero, e diga o que isso significa para posições iguais com o mesmo spin.
3. Um átomo de hélio-3 tem 2 prótons, 1 nêutron e 2 elétrons. É bóson ou férmion?

:::deep Respostas
1. Bósons: 10. Férmions: 1. Partículas distinguíveis teriam 27.
2. Um determinante com linhas dependentes é nulo. Dois elétrons com o mesmo spin nunca estão no mesmo ponto.
3. Cinco férmions: spin total meio inteiro, logo férmion. O hélio-4, com seis, é bóson, e por isso os dois líquidos se comportam de modo tão diferente.
:::

## Teste o que ficou

:::quiz
? Dois elétrons no mesmo orbital espacial. O que se pode dizer dos spins?
+ Formam um singleto | Certo. O espaço é simétrico, então o spin é antissimétrico.
- Formam um tripleto | Aí a parte espacial seria antissimétrica, e nula.
- Qualquer coisa | A simetria não deixa escolha.
? Por que o tripleto do hélio excitado tem energia menor?
- Porque os spins se atraem magneticamente | Esse efeito é dez mil vezes menor.
+ Porque a troca muda a forma das nuvens e, nele, os elétrons ficam mais presos ao núcleo | Isso. Com orbitais fixos parece que só a repulsão cai; no átomo de verdade, o que mais conta é a atração do núcleo.
- Porque tem menos elétrons | São dois nos dois casos.
? O que um único determinante de Slater deixa de fora?
- O princípio de Pauli | Ele está embutido no determinante.
- A energia de troca | Ela também está lá, exata.
+ A correlação entre os movimentos dos elétrons | Sim. É preciso somar vários determinantes.
:::
