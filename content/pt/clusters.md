---
lead: Chega o dia em que o notebook não basta. Um cluster são muitos computadores com uma fila na porta. Quem sabe pedir o tamanho certo espera menos, calcula mais e não gasta o recurso dos outros.
- escrever um pedido para uma fila
- medir se mais núcleos ajudam, antes de pedir
- saber o que se divide em um cálculo de bandas
- achar onde pedir horas de máquina no Brasil
---
## A etiqueta do lugar

Você entra por SSH em um **nó de entrada**, a recepção. Nele se edita arquivo e se pede trabalho. Não se calcula: ele é de todos. O trabalho vai para a fila, e um programa, quase sempre o **Slurm**, decide quando e onde ele roda.

```
#!/bin/bash
#SBATCH --job-name=si-k8
#SBATCH --ntasks=32
#SBATCH --time=02:00:00
#SBATCH --output=%x-%j.out
srun pw.x -nk 4 -in si.in > si.out
```

| comando | o que faz |
| --- | --- |
| `sbatch job.sh` | põe na fila |
| `squeue -u $USER` | mostra os seus |
| `scancel 1234` | cancela |
| `sacct -j 1234` | conta o que foi gasto |
| `sinfo` | mostra as filas e os nós livres |

Os comandos são os do guia oficial [@slurmquick]. O nome das filas e os limites mudam em cada centro: leia a página dele primeiro.

## Mais núcleos, menos tempo?

Em 1967, Gene Amdahl fez uma conta desanimadora [@amdahl1967]. Se 5% do programa não se divide, nem infinitos processadores o deixam mais de 20 vezes mais rápido:

:::eq amdahl

Vinte anos depois, John Gustafson respondeu que ninguém compra uma máquina maior para fazer o mesmo problema: faz-se um problema maior, e a parte que se divide cresce junto [@gustafson1988]. Os dois têm razão. O primeiro vale para o seu cálculo de hoje; o segundo, para o que você vai tentar depois.

:::sim speedup

:::steps Quanto pedir
1. Faça um teste curto, de poucos minutos, com 8, 16, 32 e 64 núcleos.
? Meça o tempo de um passo de autoconsistência, e não do cálculo inteiro.
2. Divida a aceleração pelo número de núcleos. Essa é a eficiência.
? Com 99% divisível e um pouco de conversa, 32 núcleos dão 72%, e 128, menos de 40%.
3. Peça o maior número que ainda dá 50% ou mais.
? Abaixo disso, dois cálculos lado a lado rendem mais que um cálculo apressado.
4. Peça um pouco mais de tempo do que precisa, e não dez vezes mais.
? Trabalhos curtos entram nos buracos da fila antes dos longos.
:::

## O que se divide em um cálculo de sólidos

Do mais fácil ao mais difícil:

1. **Cálculos independentes.** Dez volumes, vinte larguras, cinquenta deformações. Não conversam, e a aceleração é quase perfeita. Use um *job array*.
2. **Pontos k.** Cada um é uma matriz separada, e só a densidade é somada no fim. No Quantum ESPRESSO é o `-nk` [@qepar].
3. **Ondas planas e diagonalização.** Os processadores trocam dados o tempo todo. Precisa de rede rápida entre os nós, e é onde a curva entorta.

:::check Quantos grupos de pontos k
Com 29 pontos k irredutíveis e 32 processos, `-nk 32` deixa três grupos parados, e `-nk 8` dá 4 pontos para a maioria e 3 para alguns: o tempo é o do grupo mais cheio. Dividir 29 por 8 dá 3,6, e espera-se por 4. Eficiência: 91%.
:::

## Não se perder em mil cálculos

Com dez cálculos, pastas com nomes claros bastam. Com mil, alguém tem de lembrar o que gerou o quê. O **AiiDA** faz isso sozinho: guarda cada entrada, cada saída e a ligação entre elas, e refaz a cadeia quando você pede [@aiida2020]. Mesmo sem ele, siga duas regras: o arquivo de entrada nunca é editado depois de rodar, e cada pasta tem um texto de uma linha dizendo a pergunta.

:::vello Levar o estudo ao cluster
Na aba **Cluster**, escolha o sistema e os núcleos e aperte **Gerar o executável**. O pacote traz o programa, o estudo em `study.yaml` e um `job.slurm` pronto: não é preciso instalar nada lá. Para varrer larguras, use uma linha: `./vellotb run study.yaml --set structure.build.width=$SLURM_ARRAY_TASK_ID`. O arquivo `results.vellotb` volta para a página com todos os gráficos. Os detalhes estão em [cluster.md](https://github.com/iagolirapasssos/vello-tb/blob/main/docs/cluster.md) [@vellotb].
:::

## Onde conseguir horas, no Brasil

Comece pelo cluster da sua universidade. Depois há os nove centros nacionais do SINAPAD, como o CENAPAD-SP, na Unicamp [@cenapad]. Para projetos grandes há o **Santos Dumont**, no LNCC, em Petrópolis. Quem pede é um pesquisador com vínculo com instituição brasileira de ensino ou pesquisa, com uma proposta que justifique o tamanho; a avaliação leva de dois a três meses, e há um programa próprio para cursos [@sdumont].

O gráfico de eficiência do seu teste é a parte mais convincente da proposta. Ele mostra que você mediu.

## Exercícios

1. Um programa leva 100 min em um núcleo e 7 min em 16. Qual a eficiência? Que fração se divide, por Amdahl?
2. Você tem 50 deformações de 10 minutos em um núcleo, e 50 núcleos. Um cálculo por vez em 50 núcleos, ou 50 de uma vez?

:::deep Respostas
1. Aceleração 14,3, eficiência 89%. De $1/S = 1 - f + f/16$ vem $f = 99{,}2\%$.
2. Os 50 de uma vez: 10 minutos, sem conversa nenhuma entre eles.
:::

## Teste o que ficou

:::quiz
? Dobrar os núcleos deixou o cálculo mais lento. Como pode?
- A máquina está com defeito | É o esperado, em certo ponto.
+ A comunicação passou a custar mais do que a divisão poupa | Certo.
- O problema é grande demais | É o contrário: ele é pequeno demais para tantos núcleos.
? Você quer testar se o arquivo de entrada está certo. Onde?
- No nó de entrada, com todos os núcleos | Ele é de todos.
+ Na fila de teste, com um pedido curto | Isso.
- Na fila longa, por dois dias | Você descobre um erro de digitação dois dias depois.
? O que se divide melhor?
+ Cálculos independentes | Sim.
- Uma única matriz grande | Ela exige conversa constante.
- Ler um arquivo | O disco vira o gargalo.
:::
