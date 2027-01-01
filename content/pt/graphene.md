---
lead: Uma camada de carbono, dois átomos por célula, um orbital em cada um e um só número. A conta tem duas linhas, foi feita em 1947 e prevê elétrons que se movem como se não tivessem massa. Cinquenta e sete anos depois, alguém conseguiu isolar a folha e medir.
- montar o hamiltoniano do grafeno a partir dos vizinhos
- mostrar por que as bandas se tocam em K
- calcular a velocidade no cone
- dizer o que abre um gap e o que não abre
---
## Um orbital basta

Cada carbono do grafeno usa três elétrons em ligações fortes no plano, a combinação sp² do capítulo {ch:atoms}. Sobra um, no orbital $p_z$, perpendicular à folha. Por simetria, ele não se mistura com os outros. Todas as propriedades eletrônicas perto do nível de Fermi vêm só dele.

P. R. Wallace fez a conta em 1947, como um passo para entender o grafite [@wallace1947]. A rede é a favo de mel, com dois átomos por célula. Cada um pertence a uma [[sublattice]], A ou B, e **todos os vizinhos de A são B**.

:::steps O hamiltoniano em quatro passos
1. Um átomo A tem três vizinhos B: um na mesma célula, um deslocado de $-\mathbf{a}_1$ e outro de $-\mathbf{a}_2$.
? Desenhe a célula e conte. A escolha dos vetores muda as fases, não as energias.
2. Some os três saltos com as suas fases: $t\left(1 + e^{-i\mathbf{k}\cdot\mathbf{a}_1} + e^{-i\mathbf{k}\cdot\mathbf{a}_2}\right) = t f^*(\mathbf{k})$.
? São três setas de tamanho 1, cada uma girada pela sua fase.
3. A matriz tem zeros na diagonal e $tf$ fora dela, como no modelo SSH.
? Os dois átomos são carbonos: mesma energia, que tomamos como zero.
4. Os autovalores são $\pm|t||f|$.
? Duas bandas espelhadas. Com um elétron por átomo, a de baixo enche e a de cima fica vazia.
:::

:::eq graphene

:::sim dirac

Em $\Gamma$ as três setas estão alinhadas, $|f| = 3$, e as bandas vão a $\pm3|t| = \pm8{,}1\ \mathrm{eV}$. Em M, duas se cancelam e $|f| = 1$. E em K as fases são 0°, 120° e 240°: **as três setas formam um triângulo fechado, e a soma é zero.** As bandas se tocam. Não há gap, nem banda parcialmente cheia. É um [[semimetal]] com o nível de Fermi exatamente no ponto de contato.

## O cone

Ande um pouco para fora de K. A soma deixa de ser zero e cresce em linha reta com a distância, igual em todas as direções:

:::eq dirac

É um [[dirac-cone]]. Um elétron comum tem energia $\hbar^2k^2/2m$. Aqui não há parábola nem massa: a energia é proporcional ao momento, como a da luz, com velocidade $v_F$ no lugar de $c$. Com $t = 2{,}7\ \mathrm{eV}$ e $a = 0{,}246\ \mathrm{nm}$, $v_F = 8{,}7\times10^5\ \mathrm{m/s}$, 1/343 da velocidade da luz.

A descrição ficou famosa em 2005, quando dois grupos mediram o efeito Hall quântico na folha e encontraram a sequência própria dessas partículas [@novoselov2005]. A folha tinha sido isolada um ano antes [@novoselov2004]. A revisão de Castro Neto e colaboradores [@castroneto2009] reúne o que se deduz do cone.

:::idea Por que o contato não se desfaz
Uma perturbação pequena, que não muda a célula nem mexe com o spin, desloca o cone, mas não abre gap, se ela tratar A e B do mesmo jeito. Sem contar o spin, o contato é protegido por duas simetrias juntas: a de inversão, que troca A com B, e a de reversão temporal. Quebre a primeira, e o gap abre. É o que faz o segundo controle da simulação, e o que acontece no nitreto de boro, em que A é boro e B é nitrogênio.
:::

## O que o modelo acerta e o que não

| Pergunta | Um salto | O que melhora |
|---|---|---|
| As bandas se tocam em K? | Sim, exato por simetria | Nada a melhorar |
| Velocidade perto do cone | $0{,}87\times10^6\ \mathrm{m/s}$ | O valor usual é próximo de $10^6$ |
| Bandas espelhadas em $\Gamma$? | $\pm8{,}1\ \mathrm{eV}$ | A sobreposição quebra o espelho |
| Interação entre elétrons | Ignorada | Velocidade depende da densidade |

Mova a sobreposição para 0,1: em $\Gamma$ as energias viram −6,2 e +11,6 eV, e o cone continua no lugar. É a correção mais visível nas bandas completas. O ajuste de Kundu inclui três camadas de vizinhos e três sobreposições [@kundu2011], e o capítulo {ch:wannier} mostra o que se ganha.

A última linha é física que falta. Em folhas suspensas e muito limpas, a velocidade medida cresce perto do ponto de contato e chega a quase três vezes o valor habitual, por causa da repulsão entre elétrons. Nenhum gap maior que 0,1 meV foi visto [@elias2011]. Nenhum ajuste de $t$ reproduz isso: um só número não pode valer dois.

:::vello Grafeno em dez segundos
Abra **Novo > Grafeno** e aperte **Rodar**. O modelo usa um orbital, $t = 2{,}7\ \mathrm{eV}$ e $a = 2{,}46\ \mathrm{\AA}$. Nos resultados, confira: gap 0, velocidade de Fermi de $0{,}875\times10^6\ \mathrm{m/s}$ e níveis de $\pm8{,}1\ \mathrm{eV}$ em $\Gamma$. São os números desta página. Energias, forças e constantes elásticas aparecem também, mas vêm de **outro** modelo, com orbitais sp³. Um modelo só de $p_z$ não sabe nada sobre a rigidez da folha.
:::

:::check
Quantos elétrons cabem no cone até 0,1 eV? A área do círculo no espaço dos $k$ é $\pi q^2$, com $q = E/\hbar v_F = 1{,}7\times10^8\ \mathrm{m^{-1}}$. Com dois spins e dois pontos K, $n = q^2/\pi \approx 10^{12}\ \mathrm{cm^{-2}}$. É a densidade que uma tensão aplicada por trás da folha consegue mudar, e o que faz do grafeno um condutor ajustável.
:::

## Teste o que ficou

:::quiz
? Por que a energia é zero em K?
- Porque o salto é zero ali | O salto é o mesmo em todos os pontos.
+ Porque as fases dos três vizinhos se cancelam | Certo. Três setas a 120° fecham um triângulo.
- Porque não há elétrons em K | Há estados ali, dois por spin.
? O que abre um gap no grafeno?
- Aumentar o salto | Só muda a velocidade.
- Somar uma energia igual em A e B | Isso desloca tudo junto.
+ Dar energias diferentes às sub-redes A e B | Sim. A simetria que protegia o contato se perde.
? O modelo de um só salto dá bandas simétricas em torno de zero. No grafeno real elas não são. Qual correção explica a maior parte?
+ A sobreposição entre orbitais vizinhos | Isso. Ela encolhe a de baixo e abre a de cima.
- Um campo magnético | Não há campo nenhum aqui.
- Trocar $t$ por outro valor | O espelho continua com qualquer $t$.
:::
