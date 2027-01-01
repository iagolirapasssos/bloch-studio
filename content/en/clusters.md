---
lead: The day comes when the laptop is not enough. A cluster is many computers with a queue at the door. Those who know how to ask for the right size wait less, calculate more and do not waste the resources of others.
- write a request for a queue
- measure whether more cores help, before asking
- know what can be split in a band calculation
- find where to ask for machine time in Brazil
---
## The manners of the place

You enter by SSH into a **login node**, the reception. There you edit files and request work. You do not calculate: it belongs to everyone. The job goes to the queue, and a program, almost always **Slurm**, decides when and where it runs.

```
#!/bin/bash
#SBATCH --job-name=si-k8
#SBATCH --ntasks=32
#SBATCH --time=02:00:00
#SBATCH --output=%x-%j.out
srun pw.x -nk 4 -in si.in > si.out
```

| command | what it does |
| --- | --- |
| `sbatch job.sh` | puts it in the queue |
| `squeue -u $USER` | shows yours |
| `scancel 1234` | cancels |
| `sacct -j 1234` | tells what was spent |
| `sinfo` | shows the queues and the free nodes |

The commands are those of the official guide [@slurmquick]. The names of the queues and the limits change at each centre: read its page first.

## More cores, less time?

In 1967, Gene Amdahl did a discouraging calculation [@amdahl1967]. If 5% of the program cannot be split, not even infinitely many processors make it more than 20 times faster:

:::eq amdahl

Twenty years later, John Gustafson replied that nobody buys a larger machine to do the same problem: one does a larger problem, and the part that can be split grows with it [@gustafson1988]. Both are right. The first holds for your calculation of today; the second, for the one you will try next.

:::sim speedup

:::steps How much to ask for
1. Do a short test, a few minutes long, with 8, 16, 32 and 64 cores.
? Measure the time of one self-consistency step, and not of the whole calculation.
2. Divide the speedup by the number of cores. That is the efficiency.
? With 99% that can be split and a little talking, 32 cores give 72%, and 128, less than 40%.
3. Ask for the largest number that still gives 50% or more.
? Below that, two calculations side by side yield more than one hurried calculation.
4. Ask for a little more time than you need, and not ten times more.
? Short jobs fit into the gaps of the queue before the long ones.
:::

## What can be split in a calculation of solids

From the easiest to the hardest:

1. **Independent calculations.** Ten volumes, twenty widths, fifty strains. They do not talk, and the speedup is almost perfect. Use a *job array*.
2. **K-points.** Each is a separate matrix, and only the density is summed at the end. In Quantum ESPRESSO it is `-nk` [@qepar].
3. **Plane waves and diagonalization.** The processors exchange data all the time. It needs a fast network between the nodes, and it is where the curve bends.

:::check How many groups of k-points
With 29 irreducible k-points and 32 processes, `-nk 32` leaves three groups idle, and `-nk 8` gives 4 points to most and 3 to a few: the time is that of the fullest group. Dividing 29 by 8 gives 3.6, and one waits for 4. Efficiency: 91%.
:::

## Not getting lost in a thousand calculations

With ten calculations, folders with clear names are enough. With a thousand, someone has to remember what generated what. **AiiDA** does this by itself: it keeps each input, each output and the link between them, and redoes the chain when you ask [@aiida2020]. Even without it, follow two rules: the input file is never edited after running, and each folder has a one-line text stating the question.

:::vello Taking the study to the cluster
In the **Cluster** tab, choose the system and the cores and press **Generate the executable**. The package brings the program, the study in `study.yaml` and a ready `job.slurm`: nothing has to be installed there. To sweep widths, use one line: `./vellotb run study.yaml --set structure.build.width=$SLURM_ARRAY_TASK_ID`. The file `results.vellotb` goes back to the page with all the charts. The details are in [cluster.md](https://github.com/iagolirapasssos/vello-tb/blob/main/docs/cluster.md) [@vellotb].
:::

## Where to get hours, in Brazil

Start with the cluster of your university. Then there are the nine national centres of SINAPAD, such as CENAPAD-SP, at Unicamp [@cenapad]. For large projects there is **Santos Dumont**, at LNCC, in Petrópolis. The request is made by a researcher linked to a Brazilian teaching or research institution, with a proposal that justifies the size; the evaluation takes two to three months, and there is a separate programme for courses [@sdumont].

The efficiency plot of your test is the most convincing part of the proposal. It shows that you measured.

## Exercises

1. A program takes 100 min on one core and 7 min on 16. What is the efficiency? What fraction can be split, by Amdahl?
2. You have 50 strains of 10 minutes on one core, and 50 cores. One calculation at a time on 50 cores, or 50 at once?

:::deep Answers
1. Speedup 14.3, efficiency 89%. From $1/S = 1 - f + f/16$ comes $f = 99.2\%$.
2. The 50 at once: 10 minutes, with no talking at all between them.
:::

## Test what stayed

:::quiz
? Doubling the cores made the calculation slower. How can that be?
- The machine is broken | It is expected, at a certain point.
+ Communication started to cost more than the splitting saves | Right.
- The problem is too large | The opposite: it is too small for so many cores.
? You want to test whether the input file is right. Where?
- On the login node, with all the cores | It belongs to everyone.
+ In the test queue, with a short request | Exactly.
- In the long queue, for two days | You find a typo two days later.
? What can be split best?
+ Independent calculations | Yes.
- A single large matrix | It requires constant talking.
- Reading a file | The disk becomes the bottleneck.
:::
