---
lead: Um elétron passa por cem átomos sem bater em nenhum. Em 1928, um estudante de 22 anos descobriu por quê. O resultado dele cabe em uma linha, vale para qualquer cristal e é a base de tudo o que vem depois. É também a origem do nome deste livro.
- enunciar o teorema de Bloch e dizer de onde ele vem
- explicar por que um cristal perfeito não atrapalha o elétron
- distinguir momento e momento cristalino
- achar bandas e gaps com o modelo de Kronig e Penney
---
## A pergunta do estudante

Felix Bloch chegou a Leipzig em 1927 e se tornou o primeiro doutorando de Werner Heisenberg. A tese, *Sobre a mecânica quântica dos elétrons em redes cristalinas*, ficou pronta em 1928 [@leipzig; @bloch1929]. A pergunta era a mesma que deixamos aberta: como um elétron atravessa uma floresta de íons sem ser espalhado?

A resposta usa só simetria. O cristal repete. Quem está em uma célula vê exatamente o que veria na seguinte. Então podemos escolher estados em que a *probabilidade* de achar o elétron também se repete. A onda, porém, não precisa ser igual: pode mudar de fase, porque a fase some no quadrado.

:::steps O teorema em quatro passos
1. Desloque a onda por um vetor da rede $\mathbf{R}$. O cristal fica igual, e portanto a energia também.
? O deslocamento comuta com o [[hamiltonian|hamiltoniano]]. Dá para escolher estados que são autovetores dos dois ao mesmo tempo.
2. Para esses estados, deslocar só multiplica por um número: $\psi(\mathbf{r}+\mathbf{R}) = c(\mathbf{R})\,\psi(\mathbf{r})$, com $|c| = 1$.
? Se $|c|$ fosse maior que 1, a onda explodiria ao andar pelo cristal.
3. Dois deslocamentos seguidos valem um só: $c(\mathbf{R}_1)\,c(\mathbf{R}_2) = c(\mathbf{R}_1+\mathbf{R}_2)$.
? Só uma exponencial transforma soma em produto. Logo $c = e^{i\mathbf{k}\cdot\mathbf{R}}$, e o $\mathbf{k}$ é o nome do estado.
4. Defina $u(\mathbf{r}) = e^{-i\mathbf{k}\cdot\mathbf{r}}\psi(\mathbf{r})$. Ao deslocar por $\mathbf{R}$, as duas fases se cancelam, e $u$ se repete.
? É a forma mais conhecida do teorema, na fórmula abaixo.
:::

:::eq bloch

Nada foi dito sobre o tamanho do potencial, a forma dos átomos ou o tipo de cristal. **Se a estrutura se repete, os estados são ondas de Bloch.**

## Três consequências

**O cristal perfeito não resiste.** Uma [[bloch-wave]] é um estado estacionário, espalhado pelo cristal todo. Um elétron que está nela fica nela. A resistência vem do que quebra a repetição: vibrações, impurezas, contornos. O próprio Bloch dedicou a maior parte da tese a calcular a parte das vibrações [@leipzig].

**O problema infinito cabe em uma célula.** Basta achar $u$ em uma célula, para cada $\mathbf{k}$. Em um cristal com $10^{23}$ átomos, resolve-se uma conta do tamanho da célula muitas vezes. Todo programa de estrutura eletrônica, de tight binding a DFT, começa por aqui.

**O $\mathbf{k}$ só importa a menos de um vetor $\mathbf{G}$.** Trocar $\mathbf{k}$ por $\mathbf{k}+\mathbf{G}$ não muda a fase de nenhuma célula. Por isso todos os estados cabem na zona de Brillouin, e para cada $\mathbf{k}$ há uma escada de energias $E_1(\mathbf{k}), E_2(\mathbf{k}), \dots$ Cada degrau, visto em função de $\mathbf{k}$, é uma [[band|banda]].

:::care ħk não é o momento
O produto $\hbar\mathbf{k}$ se chama [[crystal-momentum]]. Para um elétron livre ele é o momento. No cristal, não: a onda de Bloch mistura $\mathbf{k}, \mathbf{k}+\mathbf{G}, \dots$, e a rede pode absorver qualquer $\hbar\mathbf{G}$. Ele se conserva nas colisões **a menos** de um $\hbar\mathbf{G}$, a mesma regra da difração do capítulo {ch:reciprocal}.
:::

## Ver as bandas nascerem

Em 1931, Kronig e Penney resolveram o cristal mais simples possível: uma fila de barreiras retangulares [@kronig1931]. Dentro de cada célula a onda é um seno ou uma exponencial, e sabemos ligar uma à outra. Impondo o teorema de Bloch de uma célula para a próxima, sobra uma condição:

:::eq kp

O lado direito é um número que se calcula para cada energia. Quando ele cai entre −1 e 1, existe um $k$ e a onda atravessa. Quando passa de 1, nenhum $k$ real serve. Aquela energia é proibida.

:::sim kronig

Com as barreiras do início, a primeira banda vai de 0,49 a 1,54 eV, e o primeiro gap mede 1,02 eV. Suba a altura para 12 eV: a banda encolhe para 0,44 eV de largura, e ficamos perto dos níveis de um poço isolado. Baixe para 0,1 eV: os gaps quase somem, e a curva cheia encosta na tracejada, do elétron livre.

:::idea Dois caminhos para o mesmo lugar
De um lado, elétrons quase livres com um potencial fraco. Do outro, átomos quase isolados com um pouco de tunelamento. O próximo capítulo parte do primeiro lado. A parte de tight binding parte do segundo. O cristal de verdade está no meio, e as duas descrições se encontram.
:::

## Quantos estados há em uma banda

Em um cristal de $N$ células, só servem os $\mathbf{k}$ em que um número inteiro de ondas cabe no comprimento. São exatamente $N$ dentro da zona. Com dois spins, cada banda recebe $2N$ elétrons, dois por célula. Este é o número que separa metais de isolantes, no capítulo {ch:bands}.

:::check
Um centímetro de uma cadeia com $a = 0{,}5\ \mathrm{nm}$ tem $2\times10^7$ células. Os valores de $k$ ficam separados por $2\pi/L = 628\ \mathrm{m^{-1}}$, em uma zona de largura $1{,}26\times10^{10}\ \mathrm{m^{-1}}$. A banda é feita de pontos, mas ninguém os vê separados.
:::

:::story O que o autor não viu
Bloch contou mais tarde que, no começo, não percebeu a importância das faixas proibidas para distinguir metais de isolantes [@leipzig]. Outros deram esse passo pouco depois. Uma boa lição de pesquisa: quem abre a porta nem sempre vê a sala inteira.
:::

## Teste o que ficou

:::quiz
? O que o teorema de Bloch exige do cristal?
- Que o potencial seja fraco | Ele vale para potenciais de qualquer tamanho.
+ Que a estrutura se repita | Só isso. A prova usa apenas a simetria de translação.
- Que os átomos sejam iguais | A célula pode ter átomos diferentes, desde que se repita.
? Por que um cristal perfeito, sem vibrações, não teria resistência elétrica?
- Porque os elétrons passam longe dos átomos | Eles passam por cima deles o tempo todo.
- Porque os átomos são pequenos | O tamanho não entra na conta.
+ Porque as ondas de Bloch são estados estacionários do cristal inteiro | Certo. Só o que quebra a repetição espalha.
? No modelo de Kronig-Penney, uma energia em que o lado direito vale 1,3 está...
+ em um gap | Isso. Nenhum cosseno de $k$ real chega a 1,3.
- no topo de uma banda | No topo ou no fundo, ele vale exatamente 1 ou −1.
- em uma banda | Nas bandas ele fica entre −1 e 1.
:::
