---
lead: Llega el día en que el portátil no basta. Un clúster son muchas computadoras con una cola en la puerta. Quien sabe pedir el tamaño correcto espera menos, calcula más y no gasta el recurso de los demás.
- escribir una petición para una cola
- medir si más núcleos ayudan, antes de pedir
- saber qué se reparte en un cálculo de bandas
- encontrar dónde pedir horas de máquina en Brasil
---
## Las normas del lugar

Entras por SSH en un **nodo de entrada**, la recepción. En él se editan archivos y se pide trabajo. No se calcula: es de todos. El trabajo va a la cola, y un programa, casi siempre **Slurm**, decide cuándo y dónde corre.

```
#!/bin/bash
#SBATCH --job-name=si-k8
#SBATCH --ntasks=32
#SBATCH --time=02:00:00
#SBATCH --output=%x-%j.out
srun pw.x -nk 4 -in si.in > si.out
```

| comando | qué hace |
| --- | --- |
| `sbatch job.sh` | lo pone en la cola |
| `squeue -u $USER` | muestra los tuyos |
| `scancel 1234` | cancela |
| `sacct -j 1234` | dice lo que se gastó |
| `sinfo` | muestra las colas y los nodos libres |

Los comandos son los de la guía oficial [@slurmquick]. El nombre de las colas y los límites cambian en cada centro: lee primero su página.

## ¿Más núcleos, menos tiempo?

En 1967, Gene Amdahl hizo una cuenta desalentadora [@amdahl1967]. Si el 5% del programa no se reparte, ni infinitos procesadores lo hacen más de 20 veces más rápido:

:::eq amdahl

Veinte años después, John Gustafson respondió que nadie compra una máquina mayor para hacer el mismo problema: se hace un problema mayor, y la parte que se reparte crece con él [@gustafson1988]. Los dos tienen razón. El primero vale para tu cálculo de hoy; el segundo, para el que intentarás después.

:::sim speedup

:::steps Cuánto pedir
1. Haz una prueba corta, de pocos minutos, con 8, 16, 32 y 64 núcleos.
? Mide el tiempo de un paso de autoconsistencia, y no del cálculo entero.
2. Divide la aceleración entre el número de núcleos. Esa es la eficiencia.
? Con 99% repartible y un poco de conversación, 32 núcleos dan 72%, y 128, menos del 40%.
3. Pide el mayor número que todavía dé 50% o más.
? Por debajo de eso, dos cálculos en paralelo rinden más que un cálculo apurado.
4. Pide un poco más de tiempo del que necesitas, y no diez veces más.
? Los trabajos cortos entran en los huecos de la cola antes que los largos.
:::

## Qué se reparte en un cálculo de sólidos

De lo más fácil a lo más difícil:

1. **Cálculos independientes.** Diez volúmenes, veinte anchuras, cincuenta deformaciones. No conversan, y la aceleración es casi perfecta. Usa un *job array*.
2. **Puntos k.** Cada uno es una matriz aparte, y solo la densidad se suma al final. En Quantum ESPRESSO es el `-nk` [@qepar].
3. **Ondas planas y diagonalización.** Los procesadores intercambian datos todo el tiempo. Necesita una red rápida entre nodos, y es donde la curva se dobla.

:::check Cuántos grupos de puntos k
Con 29 puntos k irreducibles y 32 procesos, `-nk 32` deja tres grupos parados, y `-nk 8` da 4 puntos a la mayoría y 3 a algunos: el tiempo es el del grupo más lleno. Dividir 29 entre 8 da 3,6, y se espera por 4. Eficiencia: 91%.
:::

## No perderse en mil cálculos

Con diez cálculos, carpetas con nombres claros bastan. Con mil, alguien tiene que recordar qué generó qué. **AiiDA** lo hace solo: guarda cada entrada, cada salida y el vínculo entre ellas, y rehace la cadena cuando se lo pides [@aiida2020]. Aun sin él, sigue dos reglas: el archivo de entrada nunca se edita después de correr, y cada carpeta tiene un texto de una línea que dice la pregunta.

:::vello Llevar el estudio al clúster
En la pestaña **Clúster**, elige el sistema y los núcleos y pulsa **Generar el ejecutable**. El paquete trae el programa, el estudio en `study.yaml` y un `job.slurm` listo: no hace falta instalar nada allí. Para barrer anchuras, usa una línea: `./vellotb run study.yaml --set structure.build.width=$SLURM_ARRAY_TASK_ID`. El archivo `results.vellotb` vuelve a la página con todos los gráficos. Los detalles están en [cluster.md](https://github.com/iagolirapasssos/vello-tb/blob/main/docs/cluster.md) [@vellotb].
:::

## Dónde conseguir horas, en Brasil

Empieza por el clúster de tu universidad. Después están los nueve centros nacionales del SINAPAD, como el CENAPAD-SP, en la Unicamp [@cenapad]. Para proyectos grandes está el **Santos Dumont**, en el LNCC, en Petrópolis. Lo pide un investigador vinculado a una institución brasileña de enseñanza o investigación, con una propuesta que justifique el tamaño; la evaluación tarda de dos a tres meses, y hay un programa propio para cursos [@sdumont].

El gráfico de eficiencia de tu prueba es la parte más convincente de la propuesta. Muestra que mediste.

## Ejercicios

1. Un programa tarda 100 min en un núcleo y 7 min en 16. ¿Cuál es la eficiencia? ¿Qué fracción se reparte, según Amdahl?
2. Tienes 50 deformaciones de 10 minutos en un núcleo, y 50 núcleos. ¿Un cálculo a la vez en 50 núcleos, o 50 de una vez?

:::deep Respuestas
1. Aceleración 14,3, eficiencia 89%. De $1/S = 1 - f + f/16$ sale $f = 99{,}2\%$.
2. Los 50 de una vez: 10 minutos, sin ninguna conversación entre ellos.
:::

## Prueba lo que quedó

:::quiz
? Duplicar los núcleos hizo el cálculo más lento. ¿Cómo puede ser?
- La máquina está averiada | Es lo esperado, a partir de cierto punto.
+ La comunicación pasó a costar más de lo que ahorra el reparto | Correcto.
- El problema es demasiado grande | Al revés: es demasiado pequeño para tantos núcleos.
? Quieres probar si el archivo de entrada está bien. ¿Dónde?
- En el nodo de entrada, con todos los núcleos | Es de todos.
+ En la cola de prueba, con una petición corta | Eso es.
- En la cola larga, por dos días | Descubres una errata dos días después.
? ¿Qué se reparte mejor?
+ Cálculos independientes | Sí.
- Una sola matriz grande | Exige conversación constante.
- Leer un archivo | El disco se vuelve el cuello de botella.
:::
