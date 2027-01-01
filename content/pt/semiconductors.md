---
lead: Troque um átomo de silício em cada cinco milhões por fósforo, e a resistência do cristal cai centenas de milhares de vezes. Nenhum outro material responde tanto a tão pouco. É essa sensibilidade que cabe no seu bolso, bilhões de vezes.
- explicar por que um pouco de fósforo solta tantos elétrons
- estimar a energia e o tamanho do estado de uma impureza
- usar a lei de ação das massas
- ler as três regiões da curva de portadores com a temperatura
---
## O cristal puro quase não conduz

No capítulo {ch:bands} contamos os elétrons que o calor levanta através do gap. No silício a 300 K são cerca de $10^{10}$ por cm³, para $5\times10^{22}$ átomos. Cada um deixa um buraco. Com tão poucos portadores, a resistividade do silício puro é de $3{,}2\times10^5$ Ω·cm [@ioffesi]. A do cobre é mais de cem bilhões de vezes menor.

Durante anos, medidas em semicondutores não se repetiam de um laboratório para outro. O motivo só ficou claro com a teoria de bandas de Alan Wilson, em 1931 [@wilson1931]: quem mandava na condução eram as impurezas, em quantidades que ninguém sabia medir.

## Um elétron a mais, quase solto

O fósforo está à direita do silício na tabela periódica. Quatro dos seus cinco elétrons fazem as ligações. O quinto sobra, preso só pela carga $+e$ que o íon tem a mais. É um átomo de hidrogênio dentro do cristal, com duas diferenças: a massa é a efetiva, e a atração é enfraquecida pela permissividade do silício. O átomo que doa se chama [[donor]].

:::eq shallow-donor

:::check Os números do silício
Com $m^*\approx0{,}26\,m$ e $\varepsilon_r = 11{,}7$, a energia sai $13{,}6\times0{,}26/11{,}7^2 = 26$ meV, e o raio, $0{,}053\times11{,}7/0{,}26 = 2{,}4$ nm. O valor medido para o fósforo é 45 meV [@ioffesi]. O modelo erra perto do núcleo, onde a blindagem falha, mas acerta o essencial: o elétron está preso por uma energia parecida com a do calor ambiente, e o seu estado cobre milhares de átomos.
:::

O boro está do outro lado, com um elétron a menos. Ele toma um da valência e deixa um buraco quase solto, também com 45 meV. É um [[acceptor]]. Com doadores, o material é do **tipo n**; com aceitadores, do **tipo p**.

## A gangorra

Elétrons e buracos se criam aos pares e se destroem aos pares. No equilíbrio, o ritmo de destruição é proporcional a $np$, e o de criação só depende da temperatura. Logo o produto é fixo, com dopagem ou sem ela.

:::eq mass-action

:::steps Silício com 10¹⁶ fósforos por cm³
1. A 300 K quase todos os doadores soltaram o seu elétron: $n \approx 10^{16}\ \mathrm{cm^{-3}}$.
? Um átomo trocado em cinco milhões, e um milhão de vezes mais elétrons.
2. $p = n_i^2/n = (10^{10})^2/10^{16} = 10^4\ \mathrm{cm^{-3}}$.
? Os buracos caem um milhão de vezes. São os portadores **minoritários**.
3. $E_c - E_F = k_BT\ln(N_c/n) = 0{,}0259\times\ln(2{,}9\times10^{19}/10^{16}) = 0{,}21$ eV.
? O nível de Fermi subiu do meio do gap para perto da condução.
:::

:::sim carriers

## As três regiões

1. **Congelada**, no frio: os elétrons voltam para os doadores. É por isso que muito chip comum para de funcionar perto do zero absoluto.
2. **Patamar**, no meio: $n = N_d - N_a$, sem depender da temperatura. É onde a eletrônica mora.
3. **Intrínseca**, no quente: os pares do próprio cristal vencem a dopagem. Em silício com $10^{15}$ doadores isso ocorre perto de 270 °C; no germânio, perto de 120.

:::care Quando há fósforo demais
Os estados das impurezas têm uns 2 nm de raio. Perto de $4\times10^{18}$ por cm³, eles se sobrepõem, formam uma banda própria e o material vira um metal, mesmo no zero absoluto [@rosenbaum1983]. A simulação trata cada doador como se estivesse sozinho, e por isso erra acima dessa dopagem: ela mostra doadores não ionizados que já não existem.
:::

## Como se sabe quantos são

O efeito Hall, do capítulo {ch:drude}, dá o sinal e o número dos portadores. A resistividade dá o produto $n\mu$. Juntas, as duas medidas separam quantidade de [[mobility|mobilidade]]. Foi assim que Gerald Pearson e John Bardeen mapearam, em 1949, o silício com boro e com fósforo [@pearson1949]. Hoje dá para mover e medir um átomo dopante de cada vez [@koenraad2011].

:::story Um número que mudou
Por décadas, os livros traziam $n_i = 1{,}45\times10^{10}$ para o silício a 300 K. Medidas melhores foram baixando o valor, e em 2003 Pietro Altermatt e colegas chegaram a $9{,}65\times10^9$, ao levar em conta que a própria dopagem estreita o gap [@altermatt2003]. Como a corrente de um diodo vai com $n_i^2$, a diferença é de mais de duas vezes. Um valor de tabela também tem data.
:::

## Exercícios

1. Silício com $10^{17}$ fósforos e $4\times10^{16}$ boros por cm³. Ache $n$ e $p$ a 300 K, com $n_i = 10^{10}$.
2. No GaAs, $m^* = 0{,}067\,m$ e $\varepsilon_r = 12{,}9$. Qual é a energia de um doador? E o raio?
3. Um chip esquenta 10 °C. Quanto muda $n_i$ no silício? O que isso faz com as correntes de fuga?

:::deep Respostas
1. Os boros consomem parte dos elétrons: $n = 6\times10^{16}$ e $p = 10^{20}/6\times10^{16} = 1{,}7\times10^3\ \mathrm{cm^{-3}}$. É a **compensação**.
2. $13{,}6\times0{,}067/12{,}9^2 = 5{,}5$ meV e $0{,}053\times12{,}9/0{,}067 = 10$ nm. Já a 77 K estão quase todos soltos.
3. $n_i$ cresce 2,2 vezes, e $n_i^2$, quase 5. A fuga que vem de $n_i$ mais que dobra; a que vem de $n_i^2$ quintuplica.
:::

## Teste o que ficou

:::quiz
? Um cristal de silício do tipo n tem carga elétrica total de que sinal?
- Negativa | Os elétrons a mais vieram com núcleos de carga a mais.
+ Nenhum: ele é neutro | Certo. "n" fala do portador que se move, e não da carga do cristal.
- Positiva | Os doadores ionizados são positivos, mas os elétrons continuam lá.
? Ao dopar com fósforo, o que acontece com os buracos?
- Continuam iguais | O produto $np$ é que fica igual.
+ Diminuem na mesma proporção em que os elétrons aumentam | Isso.
- Aumentam | Mais elétrons significam mais encontros, e menos buracos.
? Para eletrônica que trabalha a 400 °C, qual material é melhor?
- Germânio, de gap pequeno | Ele já seria intrínseco muito antes.
- Silício mais puro | Quanto mais puro, mais cedo ele fica intrínseco.
+ Um de gap largo, como o nitreto de gálio | Sim. $n_i$ cai como $e^{-E_g/2k_BT}$.
:::
