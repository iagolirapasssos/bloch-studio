---
lead: Até aqui os átomos quase sempre ficaram parados. Solte-os. A dinâmica molecular é a ideia mais simples da física computacional: calcule a força, ande um femtossegundo, repita um milhão de vezes. O difícil é saber a força, e saber quando parar.
- escolher o passo de tempo e provar que ele serve
- escolher a fonte das forças: clássica, aprendida ou DFT
- separar o que se joga fora do que se mede
- reconhecer quando um potencial está fora do que ele conhece
---
## Newton, um passo por vez

Em 1964, Aneesur Rahman pôs 864 átomos de argônio em um computador e viu um líquido se comportar como líquido [@rahman1964]. Três anos depois, Loup Verlet publicou o jeito de andar no tempo que usamos até hoje [@verlet1967]. Esta é a forma mais comum, escrita depois, que guarda também as velocidades:

:::eq verlet

Ela parece simples demais. A sua virtude aparece depois de um milhão de passos: o erro da energia sobe e desce, mas não se acumula.

:::sim mdlj

:::steps Três experiências de um minuto
1. Deixe o sólido andar, e leia o erro da energia. Dobre o passo.
? O erro cresce perto de quatro vezes: o método é de segunda ordem. Em uma conta nossa de 20 unidades de tempo, o maior erro foi de 0,0005 para 0,0019 por átomo, de passo 0,005 para 0,01.
2. Suba o passo até 0,045.
? Os átomos andam tanto que entram uns nos outros. A força fica enorme e tudo voa.
3. Volte a 0,005, escolha o sólido e ligue o banho em **Aquecer**.
? A ordem cai de 0,95 para perto de 0,77 e para aí: os átomos tremem muito, mas não trocam de lugar. Nesta caixa pequena e cheia, o cristal não funde. Agora escolha o líquido, perto de 0,5, e ligue **Esfriar**: a ordem sobe até uns 0,8 e emperra, com defeitos.
:::

A regra do passo: dez a vinte passos por vibração mais rápida. Um sólido de carbono vibra em 20 fs, e pede 1 fs. Com hidrogênio, que vibra em 10 fs, 0,5 fs.

## De onde vem a força

:::eq lennard-jones

O potencial de Lennard-Jones da tela descreve bem o argônio, e mais nada com a mesma qualidade. Cada classe de material ganhou o seu:

- **Silício:** Stillinger e Weber, em 1985, somaram um termo que penaliza ângulos longe de 109,5° [@stillinger1985].
- **Metais:** Daw e Baskes, em 1983 e 1984, fizeram a energia depender da densidade de elétrons em que cada átomo está mergulhado [@daw1984].
- **Tudo, devagar:** calcular a força com DFT a cada passo. É a dinâmica *ab initio*, para centenas de átomos e dezenas de picossegundos.

## Potenciais aprendidos

Em 2007, Jörg Behler e Michele Parrinello juntaram as duas pontas: treine uma rede neural com milhares de cálculos de DFT, e use a rede no lugar da DFT [@behler2007]. O truque foi descrever a vizinhança de cada átomo de um modo que não muda quando se gira o cristal. Em 2010 vieram os potenciais com processos gaussianos [@bartok2010].

Hoje há **modelos universais**, já treinados para quase toda a tabela periódica. O MACE-MP, por exemplo, roda líquidos, sólidos e reações sem treino novo, com acerto às vezes qualitativo, às vezes quantitativo, e melhora com poucos dados do seu sistema [@mace2023]. O código é aberto, no [GitHub do projeto](https://github.com/ACEsuit/mace). Em um teste padronizado de encontrar cristais estáveis, esses modelos ficaram na frente dos demais métodos de aprendizado [@matbench2023].

:::care Ele não avisa quando não sabe
Uma rede treinada com cristais perto do equilíbrio responde com a mesma confiança sobre uma superfície quebrada. E o que ela copiou foi a DFT do treino, com os erros dela. Antes de usar: pegue vinte retratos da **sua** simulação, calcule as forças com DFT e compare. Mostre esse gráfico no artigo.
:::

## Os programas

O **LAMMPS** é o mais usado em materiais: aberto, com centenas de potenciais, do laptop ao supercomputador [@lammps2022; @lammpslic]. O **ASE**, em Python, é a cola: monta a estrutura e passa o trabalho a um programa de DFT, a um potencial clássico ou a um aprendido, com as mesmas linhas [@ase2017]. Para aprender, comece por ele.

Uma simulação completa tem quatro fases, e só a última vira número:

1. **Relaxar**, para tirar forças absurdas do começo.
2. **Aquecer** com um termostato, aos poucos. O de Bussi e colaboradores dá as flutuações certas [@bussi2007]; o que só reescala as velocidades, não.
3. **Esperar** até energia, pressão e volume pararem de derivar. Jogue isso fora.
4. **Medir**, com barra de erro que respeite a memória da série, como em {ch:uncertainty}.

## Exercícios

1. Quantos passos de 1 fs há em 1 ns? A 50 passos por segundo, quanto tempo leva?
2. Na tela, 0,005 unidades são 11 fs para o argônio. De onde vem essa conversão? Use massa 39,9 u, $\sigma = 0{,}34$ nm e $\varepsilon/k_B = 120$ K.
3. Por que um termostato muito forte estraga o coeficiente de difusão?

:::deep Respostas
1. Um milhão. 20 mil segundos, ou 5,6 horas.
2. A unidade de tempo é $\sigma\sqrt{m/\varepsilon} = 2{,}15$ ps.
3. Ele mexe nas velocidades, e a difusão depende de quanto tempo elas se lembram de si mesmas. Meça com o banho fraco ou desligado.
:::

## Teste o que ficou

:::quiz
? Sem termostato, a energia total sobe sem parar. O que houve?
+ O passo é grande, ou as forças não são a derivada da energia | Certo.
- O sistema está aquecendo sozinho, é normal | Sem banho, a energia total tem de ficar parada.
- Faltam átomos | Não tem a ver com o tamanho.
? Um potencial universal dá uma difusão bonita para o seu material. Antes de publicar...
- rode por mais tempo | Isso diminui a barra de erro, não o erro do modelo.
+ compare forças com DFT em retratos da própria simulação | Isso.
- troque a semente aleatória | Ajuda na estatística, não na física.
? Por que o começo da simulação é jogado fora?
- Para economizar disco | O motivo é outro.
- Porque o passo ainda é grande | O passo é o mesmo.
+ Porque ele ainda lembra a posição inicial, que você inventou | Sim.
:::
