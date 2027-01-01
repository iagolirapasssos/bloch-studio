---
lead: A DFT acerta redes e vibrações em poucos por cento, e erra o gap do silício por mais da metade. Este capítulo explica por que isso não é defeito do programa, e o que fazer a respeito.
- distinguir o gap de Kohn-Sham, o fundamental e o óptico
- explicar o erro com a energia de meio elétron
- escolher entre híbridos, mBJ, DFT+U e GW
- escrever sobre um gap calculado sem prometer demais
---
## O escândalo em números

Nosso silício deu 0,50 eV em LDA e 0,64 em PBE. O medido, perto do zero absoluto, é 1,17. O germânio sai metálico em muitas contas do tipo. John Perdew e Mel Levy já escreviam em 1983 que os gaps da LDA ficam cerca de 40% abaixo dos medidos [@perdewlevy1983].

A primeira reação é procurar o erro. A segunda, mais produtiva, é perguntar: **de que gap estamos falando?**

## Três gaps com o mesmo nome

- **Fundamental:** o custo de tirar um elétron de um lugar e pôr outro bem longe dali. Mede-se com fotoemissão direta e inversa.
- **Óptico:** o menor fóton que o material absorve. O elétron e o buraco ainda se atraem, e o gap é menor pela energia dessa ligação.
- **De Kohn-Sham:** a distância entre o último nível ocupado e o primeiro vazio do sistema auxiliar, aquele de elétrons que não interagem.

:::eq fund-gap

O gap fundamental é definido por energias totais de estado fundamental, com um elétron a mais e um a menos. A DFT exata daria cada uma delas corretamente. O problema é que o gap de **Kohn-Sham** é outra coisa.

## Meio elétron

Que energia tem um átomo com 1,5 elétron? A pergunta parece sem sentido, mas tem resposta: é a média no tempo entre ter 1 e ter 2. John Perdew, Robert Parr, Mel Levy e Jose Balduz mostraram em 1982 que a energia exata é feita de **retas** entre os inteiros [@pplb1982].

:::sim fracn

:::steps O que as inclinações contam
1. James Janak mostrou que a inclinação de $E(N)$ é a energia do último nível: $\partial E/\partial f_i = \varepsilon_i$ [@janak1978].
? Vale para qualquer funcional, exato ou aproximado.
2. Na energia exata, a inclinação à esquerda de um inteiro é $-I$, e à direita, $-A$.
? O **bico** no inteiro é o gap fundamental.
3. A LDA dá uma curva suave. No hélio, ela passa 2,9 eV abaixo da própria corda em $N = 1{,}5$.
? Ela acha vantajoso espalhar meio elétron aqui e meio ali. É o [[self-interaction|erro de autointeração]] visto por outro ângulo.
4. Resultado: o nível 1s da LDA fica em $-15{,}5$ eV, quando a energia para tirar o elétron é 24,6.
? A curva é rasa demais de um lado do inteiro e íngreme demais do outro.
:::

Há ainda uma segunda parte. Mesmo com o funcional **exato**, o gap de Kohn-Sham não seria o fundamental. Ao entrar um elétron a mais, o potencial de troca e correlação pula por uma constante. Perdew e Levy, e Lu Jeu Sham e Michael Schlüter, publicaram isso lado a lado em 1983 [@perdewlevy1983; @shamschluter1983]:

:::eq xc-disc

A LDA e as GGAs não têm salto nenhum.

:::idea O resumo em uma frase
Você pediu a um modelo de elétrons independentes, feito para acertar a densidade, a energia de uma experiência que põe e tira elétrons.
:::

## Subindo a escada dos remédios

**A tesoura.** Suba todas as bandas vazias pela diferença medida. Serve para desenhar espectros. Não prevê nada: você já precisa saber a resposta.

**Híbridos.** Misturar troca exata endireita a curva de $E(N)$. Com a HSE, estimamos 1,16 eV para o nosso silício (a distância de $\Gamma$ a X calculada, menos a descida até o fundo da condução, tirada da PBE). O preço é de dezenas de vezes mais tempo.

:::care A armadilha que quase nos pegou
Na primeira tentativa com HSE, a distância de $\Gamma$ a X deu 1,73 eV. A troca exata tem uma soma própria sobre pontos $\mathbf q$, e usávamos $2\times2\times2$. Com $4\times4\times4$ ela caiu para 1,30. O erro era maior que o efeito procurado, e o programa não avisou.
:::

**mBJ.** Um potencial, e não um funcional de energia, moldado para gaps. Custa como uma GGA. Em um teste com 472 sólidos e 12 funcionais, Pedro Borlido e colegas o acharam o melhor na média, seguido da HSE [@borlido2019]. Ele não dá forças nem redes confiáveis.

**DFT+U.** Em óxidos de metais de transição, os elétrons d ficam presos ao átomo, e a LDA os espalha. A correção cobra por ocupações fracionárias:

:::eq hubbard-u

:::steps Por que ela abre um gap
1. Com a ocupação $n$ de um orbital, a correção é $\tfrac U2\,n(1-n)$.
? Vale zero para $n=0$ e $n=1$, e é máxima no meio: uma penalidade para quem se divide.
2. A derivada é $U\left(\tfrac12 - n\right)$.
? Pelo teorema de Janak, é o quanto o nível anda.
3. O nível cheio desce $U/2$, o vazio sobe $U/2$. A distância cresce em $U$.
? É a energia de repulsão que o modelo de Hubbard cobra.
:::

Essa forma simples é a de Sergei Dudarev e colegas, testada no óxido de níquel [@dudarev1998]. O valor de $U$ não deveria ser escolhido para dar o gap certo: Matteo Cococcioni e Stefano de Gironcoli mostraram como calculá-lo com a própria DFT, medindo a resposta das ocupações a um empurrão [@cococcioni2005]. A revisão de Burak Himmetoglu e colegas discute quando confiar no método [@himmetoglu2014].

**GW.** Aqui muda a pergunta. Em vez da densidade, calcula-se diretamente o que acontece com um elétron que entra: ele empurra os outros, se cerca de uma nuvem que o blinda e vira uma **quase-partícula**. Lars Hedin escreveu as equações em 1965 [@hedin1965]. A correção de primeira ordem parte das bandas da DFT:

:::eq gw-eq

Em 1986, Mark Hybertsen e Steven Louie obtiveram assim os gaps do diamante, do silício, do germânio e do LiCl em bom acordo com o experimento [@hybertsen1986]. O guia de Dorothea Golze, Marc Dvorak e Patrick Rinke é um bom ponto de partida, aberto e moderno [@golze2019].

## Quanto cada um erra

Um estudo com semicondutores binários comparou os métodos com 56 gaps medidos [@abedi2022]. O erro médio, sem sinal:

| Método | erro (eV) | quando usar |
| --- | --- | --- |
| PBEsol | 1,99 | redes e forças, nunca gaps |
| HSE06 | 0,78 | gap e geometria juntos |
| $G_0W_0$ | 0,57 | o espectro, com cuidado e tempo |
| mBJ | 0,52 | gaps de muitos materiais |

Os números dependem do conjunto escolhido, que aqui inclui isolantes de gap grande. Leia a tabela como uma **ordem de grandeza** da incerteza, e nunca como garantia para o seu material.

:::vello Compare antes de concluir
O VelloTB oferece LDA e PBE [@vellotb]. Os gaps que ele mostrar nesse modo são de Kohn-Sham. Use-os para **tendências**: como o gap muda com a largura, a deformação ou a dopagem. Se um modelo de tight binding foi ajustado a essas bandas, ele herdou o erro.
:::

## Exercícios

1. Com a LDA, $E(\mathrm{He}) = -2{,}835$ e $E(\mathrm{He^+}) = -1{,}861$ hartree. Calcule a energia de ionização pela diferença e compare com o nível 1s.
2. Um óxido tem gap de 0,8 eV em PBE. Com $U = 4$ eV aplicado a orbitais d puros, um cheio e outro vazio, que gap você espera no máximo?
3. O fóton mais fraco que um cristal absorve tem 2,0 eV, e a ligação do par elétron-buraco vale 0,3 eV. Qual é o gap fundamental?

:::deep Respostas
1. $0{,}974$ hartree $= 26{,}5$ eV, contra 24,6 medidos. O nível 1s dizia 15,5. Diferenças de energia total são muito melhores que níveis.
2. $0{,}8 + 4 = 4{,}8$ eV. Na prática é menos: as bordas têm mistura de oxigênio, que o $U$ não empurra.
3. $2{,}0 + 0{,}3 = 2{,}3$ eV.
:::

## Teste o que ficou

:::quiz
? Com o funcional exato, o gap de Kohn-Sham seria o medido?
- Sim, por definição | A exatidão vale para a densidade e a energia total.
+ Não: faltaria o salto do potencial | Certo. Só a soma dos dois é o gap fundamental.
- Só em metais | Em metais não há gap a discutir.
? Alguém escolheu $U$ para o gap bater com o medido e anunciou que "a teoria prevê o gap". O que há de errado?
- Nada, se o valor for realista | O número que entrou não pode ser o que sai.
- $U$ não muda gaps | Muda, e muito.
+ O gap foi usado no ajuste, e não previsto | Isso. O teste está nas grandezas que não entraram.
? Qual afirmação um cálculo em PBE sustenta melhor?
+ "O gap diminui quando a fita alarga" | Sim. O erro é parecido nas duas e a tendência sobrevive.
- "O gap é 0,64 eV" | Como número absoluto, ele está subestimado.
- "O material absorve a partir de 0,64 eV" | A absorção é o gap óptico, outra grandeza, e este cálculo não a dá.
:::
