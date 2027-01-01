---
lead: Quase nenhum modelo interessante tem solução exata. A saída é sortear. Um algoritmo de 1953, com cinco linhas, permite calcular propriedades de sistemas com milhões de partículas, e ainda é usado todos os dias. Mais difícil que escrevê-lo é saber o tamanho do erro do resultado. Este capítulo ensina os dois.
- explicar por que sortear funciona onde somar é impossível
- deduzir a regra de Metropolis a partir do balanço detalhado
- calcular o erro de uma média com medidas correlacionadas
- reconhecer uma simulação que ainda não chegou ao equilíbrio
---
## Somar é impossível, sortear não

Uma rede de $10\times10$ spins tem $2^{100} \approx 1{,}3\times10^{30}$ arranjos. Listar um bilhão por segundo levaria mais que a idade do universo. Só que quase todos esses arranjos têm peso desprezível. A ideia do método de [[monte-carlo]] é visitar apenas os que importam, com a frequência certa.

Se conseguirmos uma sequência de arranjos em que cada um aparece na proporção do seu peso de Boltzmann, a média de qualquer grandeza é só a média simples ao longo da sequência. O problema muda de "somar tudo" para "produzir essa sequência".

## Uma cadeia com a memória certa

A sequência é construída passo a passo. O próximo arranjo é sorteado a partir do atual, e só dele: é uma [[markov-chain]]. Para que ela chegue à distribuição de Boltzmann, bastam duas condições [@walter2015]:

- **[[ergodicity|Ergodicidade]]:** de qualquer arranjo se pode chegar a qualquer outro.
- **[[detailed-balance|Balanço detalhado]]:** no equilíbrio, cada passagem é compensada pela passagem contrária.

:::eq balance

O segredo está em dividir os dois lados. Fica $w(A\to B)/w(B\to A) = p_B/p_A = e^{-(E_B - E_A)/k_BT}$. A função de partição, que não sabemos calcular, desapareceu. Só sobra a diferença de energia, que em geral depende de meia dúzia de vizinhos.

Em 1953, Nicholas Metropolis, Arianna e Marshall Rosenbluth, Augusta e Edward Teller propuseram uma solução simples para essa razão [@metropolis1953]: proponha uma mudança pequena e aceite com probabilidade

:::eq metropolis

Se a energia cai, aceita sempre. Se sobe, aceita às vezes. Em 1970, W. K. Hastings generalizou a regra para propostas que não são simétricas [@hastings1970].

:::steps O algoritmo, para o modelo de Ising
1. Escolha um spin ao acaso.
? Qualquer mudança serve como proposta, desde que propor a volta seja igualmente provável.
2. Calcule $\Delta E = 2 s_i(J\sum_{viz} s_j + h)$.
? Só os vizinhos entram. O custo não depende do tamanho da rede.
3. Sorteie $u$ entre 0 e 1. Se $u < e^{-\Delta E/k_BT}$, inverta o spin.
? Se $\Delta E \le 0$, a exponencial é maior ou igual a 1, e a inversão sempre acontece.
4. Se recusou, **conte o arranjo antigo outra vez** na média.
? Este é o erro mais comum de quem programa pela primeira vez. A recusa também é uma informação: diz que o arranjo atual pesa muito.
5. Repita. $N$ tentativas formam uma varredura, a unidade de tempo da simulação.
? É só uma unidade de contagem. O tempo do algoritmo não é o tempo de um relógio de laboratório.
:::

Em código, para uma rede de lado $L$ sem campo, com $J = k_B = 1$:

```
repetir N vezes:
    i = sorteia um lugar
    dE = 2 * s[i] * (s[direita] + s[esquerda] + s[acima] + s[abaixo])
    se dE <= 0 ou sorteio() < exp(-dE / T):
        s[i] = -s[i]
```

## Veja funcionar em um caso com gabarito

Antes de confiar em um programa, teste-o onde a resposta é conhecida. Aqui, uma única partícula em um potencial de dois vales. A curva exata se calcula com uma integral.

:::sim mcmc

Com salto de 0,05 quase tudo é aceito, mas a partícula rasteja e leva muito tempo para conhecer os dois vales. Com salto de 4, a maior parte é recusada: menos de uma proposta em cada cinco passa. No meio há um valor bom, e uma taxa de aceitação entre um quarto e a metade costuma ser um ponto de partida razoável. Olhe a leitura do tempo de autocorrelação enquanto muda o salto.

Agora ponha o salto em 0,5 e abaixe a temperatura para 0,08. A partícula fica em um vale só. O histograma parece bonito, liso, convergido. E está errado pela metade.

:::care O erro que não aparece no gráfico
Uma simulação presa parece perfeitamente estável. Nenhuma barra de erro calculada a partir dela acusa o problema, porque ela não sabe o que não visitou. Defenda-se: parta de pontos bem diferentes (tudo alinhado e tudo embaralhado) e só aceite o resultado se os dois chegarem ao mesmo lugar.
:::

## O tamanho do erro

Uma média sem erro não é um resultado. O começo da simulação ainda lembra a partida e tem que ser jogado fora: é a [[thermalization]]. Do resto, sai a média. Mas arranjos seguidos são parecidos, e mil medidas parecidas não valem mil. O [[autocorrelation]] $\tau$ diz de quantos em quantos passos a simulação esquece onde estava, e corrige a conta [@walter2015]:

:::eq mc-error

:::steps Dez mil medidas que valem cem
1. Você fez $N = 10\,000$ medidas da magnetização, com desvio padrão $\sigma = 0{,}1$. A conta ingênua dá $0{,}1/\sqrt{10\,000} = 0{,}001$.
? Ela supõe que cada medida é independente das outras.
2. O tempo de autocorrelação é $\tau = 50$. O número de medidas que contam é $N/2\tau = 100$.
? Some a função de autocorrelação até ela sumir no ruído. Um método mais simples é juntar as medidas em blocos cada vez maiores e ver o erro crescer até estacionar.
3. O erro verdadeiro é $0{,}1\sqrt{2\times50/10\,000} = 0{,}01$.
? Dez vezes maior que o ingênuo. Um "efeito" de cinco desvios vira um de meio desvio e desaparece.
:::

:::try Faça você mesmo
Escreva o algoritmo de Ising em sua linguagem preferida, para $L = 16$. Compare a energia por spin em $T = 2{,}5$ com $-1{,}133$, o valor para este tamanho com bordas coladas. Na rede infinita ele é $-1{,}106$: a diferença vem do tamanho, e não de um erro seu. Depois meça com blocos de 1, 10, 100 e 1000 varreduras e veja o erro crescer. Se ele nunca parar de crescer, a sua simulação é curta demais.
:::

## O que veio depois

O algoritmo de 1953 muda um spin por vez. Perto de uma transição, isso fica muito lento, e a cura, com aglomerados inteiros, está em {ch:criticality}. Em outra direção, a pesquisa recente usa redes neurais generativas, treinadas para produzir arranjos independentes de uma vez. Um exemplo de 2019 usa redes autorregressivas e obtém também a energia livre, que o Metropolis comum não dá [@wu2019]. O mesmo princípio de sortear com o peso certo ajusta modelos em estatística, em aprendizado de máquina [@carleo2019] e no capítulo sobre {ch:uncertainty}.

## Teste o que ficou

:::quiz
? Por que a função de partição não precisa ser conhecida no algoritmo de Metropolis?
- Porque vale 1 | Ela é um número enorme.
+ Porque só a razão entre dois pesos entra, e nela Z se cancela | Certo.
- Porque o algoritmo é aproximado | Com tempo bastante, ele amostra a distribuição exata.
? O que fazer quando a proposta é recusada?
- Tentar até aceitar, sem registrar nada | Isso distorce as médias.
+ Contar de novo o arranjo atual | Sim. Faz parte da regra.
- Voltar ao arranjo inicial | Não há motivo para isso.
? Duas simulações iguais dão 0,712 ± 0,001 e 0,745 ± 0,001. O que é mais provável?
- O acaso | Uma diferença de mais de vinte desvios não é acaso.
- O modelo tem dois valores verdadeiros | Antes de concluir isso, desconfie dos erros.
+ Os erros foram calculados sem levar em conta a autocorrelação, ou falta equilíbrio | Isso. É o primeiro lugar onde procurar.
:::
