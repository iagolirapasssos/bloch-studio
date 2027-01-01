---
lead: Este es el capítulo para leer con la terminal abierta. Dos archivos de texto, dos comandos y diez segundos dan las bandas del silicio. El resto del capítulo es lo que separa a quien apretó el botón de quien sabe qué salió.
- escribir la entrada de un cálculo autoconsistente y de uno de bandas
- leer la salida y saber qué líneas importan
- extraer el gap con un programa corto y comprobarlo
- repetir la comparación en el navegador, con VelloTB
---
## Qué instalar

**Quantum ESPRESSO** es un conjunto de programas libres de ondas planas, mantenido por una comunidad internacional [@qe2009; @qe2017]. En Linux viene en los repositorios de la distribución. **PySCF** es una biblioteca de Python para moléculas y cristales, con orbitales localizados [@pyscf2020].

```bash
sudo apt install quantum-espresso     # Debian, Ubuntu, Mint
python3 -m venv dft && . dft/bin/activate && pip install pyscf
```

En Ubuntu 24.04, el paquete 6.7 tiene un defecto y se detiene con `buffer overflow detected`. La culpa no es de tu entrada: usa una versión más nueva del programa. Si falta `venv`, instala el paquete `python3-venv`.

Falta un archivo: el pseudopotencial. Descarga `Si.pz-vbc.UPF` de la [tabla antigua de Quantum ESPRESSO](https://pseudopotentials.quantum-espresso.org/legacy_tables/original-qe-pp-library/si) y ponlo en una carpeta `pseudo` [@qepseudo]. Es viejo y simple, ideal para aprender. Para investigar, usa las bibliotecas probadas del capítulo {ch:plane-waves}.

## Primer archivo: la densidad

Guárdalo como `si.scf.in`:

```text
&control
  calculation = 'scf'
  prefix      = 'si'
  outdir      = './tmp'
  pseudo_dir  = './pseudo'
/
&system
  ibrav     = 2
  celldm(1) = 10.2076
  nat       = 2
  ntyp      = 1
  ecutwfc   = 40
/
&electrons
  conv_thr = 1e-9
/
ATOMIC_SPECIES
  Si 28.0855 Si.pz-vbc.UPF
ATOMIC_POSITIONS alat
  Si 0.00 0.00 0.00
  Si 0.25 0.25 0.25
K_POINTS automatic
  8 8 8  0 0 0
```

Cada línea es una decisión que ya sabes tomar:

| Línea | Qué decide | Dónde lo aprendiste |
| --- | --- | --- |
| `ibrav = 2` | red cúbica centrada en las caras | {ch:lattices} |
| `celldm(1)` | $a$ en radios de Bohr: el mínimo de la curva de energía en LDA | {ch:relaxation} |
| `ecutwfc` | cuántas ondas planas, en Ry | {ch:plane-waves} |
| `conv_thr` | cuándo para el ciclo | {ch:kohn-sham} |
| `K_POINTS` | la malla, con o sin desplazamiento | {ch:convergence} |

El funcional no aparece: viene escrito en el pseudopotencial. No hay `ecutrho` ni smearing, y el programa usa entonces lo predeterminado: cuatro veces el corte, correcto para este tipo de pseudopotencial, y ocupaciones fijas, correctas para un aislante [@qeinput].

```bash
pw.x -in si.scf.in > si.scf.out
grep -E '^!|highest|convergence has' si.scf.out
```

```text
     highest occupied level (ev):     6.2066
!    total energy              =     -15.85297004 Ry
     convergence has been achieved in   7 iterations
```

:::care Lee antes de celebrar
La línea con `!` solo aparece cuando el ciclo converge. Sin ella, cualquier número del archivo es provisional. Comprueba también el número de electrones, los avisos en medio del texto y si la simetría encontrada es la que esperabas.
:::

## Segundo archivo: las bandas

Con la densidad lista, el potencial está fijo. Basta resolver la ecuación una vez en cada punto $\mathbf k$ de un camino. Copia el archivo como `si.bands.in` y cambia tres trozos:

```text
&control
  calculation = 'bands'
  verbosity   = 'high'
  ...
&system
  nbnd      = 8
  ...
K_POINTS crystal_b
4
  0.500 0.500 0.500  30
  0.000 0.000 0.000  40
  0.500 0.000 0.500  10
  0.625 0.250 0.625   1
```

Son los puntos L, $\Gamma$, X y U, con 30, 40 y 10 divisiones entre ellos. El `nbnd = 8` es obligatorio: sin él, el programa calcula solo las 4 bandas ocupadas de un aislante, y no hay gap que medir.

:::care El orden importa
El cálculo de bandas lee la densidad de `outdir`. Si cambias la red o el corte, rehaz **los dos**. Un cálculo de bandas sobre la densidad equivocada corre sin quejarse.
:::

## Sacar el gap de la salida

Un programa corto lee los bloques de energías y busca los bordes. Guárdalo como `gap.py`:

```python
import re
text = open("si.bands.out").read()
blocks = re.findall(r"k =(.*?)\(.*?bands \(ev\):\n\n(.*?)\n\n", text, re.S)
points = [(k.strip(), [float(x) for x in re.findall(r"-?\d+\.\d+", e)])
          for k, e in blocks]
filled = 4  # 8 / 2
top = max(points, key=lambda p: p[1][filled - 1])
bottom = min(points, key=lambda p: p[1][filled])
print(len(points), "k points")
print("top of valence     ", top[1][filled - 1], "eV at", top[0])
print("bottom of conduction", bottom[1][filled], "eV at", bottom[0])
print("gap", round(bottom[1][filled] - top[1][filled - 1], 3), "eV")
```

```bash
pw.x -in si.bands.in > si.bands.out
python3 gap.py
```

```text
81 k points
top of valence      6.2065 eV at 0.0000 0.0000 0.0000
bottom of conduction 6.7053 eV at -0.8500 0.0000 0.0000
gap 0.499 eV
```

:::sim sibands

:::steps Comprobar con lo que ya se sabe
1. El tope de la valencia está en $\Gamma$, y el fondo de la conducción al 85% del camino hasta X.
? Es el gap indirecto del capítulo {ch:semiconductors}, en el lugar correcto.
2. El gap de 0,50 eV es menos de la mitad del medido.
? Esperado: es LDA, y el capítulo {ch:gap-problem} dice por qué.
3. La banda de valencia tiene cerca de 12 eV de anchura.
? Las ocupadas suelen salir bien. Si dieran 5 o 30, habría un error de entrada.
4. El nivel 6,2065 no significa nada por sí solo.
? En un cristal infinito el cero de energía es arbitrario. Publica diferencias.
:::

## Una molécula en doce líneas

¿Cuánto cuesta desarmar el agua en átomos? PySCF responde en segundos:

```python
from pyscf import gto, dft

def energy(atoms, spin):
    mol = gto.M(atom=atoms, basis="def2-tzvp", spin=spin, verbose=0)
    calc = dft.UKS(mol)
    calc.xc = "pbe"
    return calc.kernel()

water = energy("O 0 0 0.1173; H 0 0.7572 -0.4692; H 0 -0.7572 -0.4692", 0)
parts = energy("O 0 0 0", 2) + 2 * energy("H 0 0 0", 1)
print("atomization energy:", round((parts - water) * 27.2114, 2), "eV")
```

```text
atomization energy: 10.0 eV
```

El `spin` es el número de electrones desapareados: 2 en el oxígeno, 1 en el hidrógeno. Olvidarlo es el error más común, y estropea la energía del átomo suelto, no la de la molécula. Cambia `"pbe"` por `"pbe0"`, `"scan"` o `"hf"` y repite la comparación del capítulo {ch:functionals}.

## El mismo hábito en el navegador

[VelloTB](https://iagolirapasssos.github.io/vello-tb/) tiene una DFT de ondas planas dentro de la página, escrita a partir del programa abierto [eminus](https://github.com/wangenau/eminus) y comprobada con sus energías de referencia [@vellotb; @vellotbval; @eminus2025]. Sirve para sistemas pequeños, y tiene una ventaja didáctica: hace la DFT y el tight binding de la **misma** estructura, con la misma malla.

:::steps Grafeno por los dos métodos
1. **Nuevo > Grafeno**, pestaña **Estudio**, y arriba elige **Los dos, comparados**.
? El panel muestra 2794 ondas planas, 8 electrones y la malla $15\times15\times1$. El tight binding tiene una matriz $2\times2$.
2. En **Opciones del DFT** están el funcional, PBE o LDA, el corte y el vacío. Déjalos en automático y pulsa **Correr**.
? Cuando hicimos esta cuenta, tardó 77 segundos en un núcleo. La DFT gastó 71 de ellos.
3. En **Resultados**, mira **Diferencia respecto al DFT**.
? Error cuadrático medio de 0,39 eV: 0,16 en la valencia y 0,53 en la conducción. El próximo capítulo explica de dónde viene.
4. Pide **Script con estas opciones**.
? Descarga un archivo de Python que rehace la cuenta en eminus o en PySCF. Es tu segunda opinión.
:::

## Cuando sale mal

| Síntoma | Causa probable | Qué hacer |
| --- | --- | --- |
| el ciclo oscila y no converge | metal tratado como aislante, o mezcla fuerte | smearing; `mixing_beta` menor |
| energía absurda | átomos superpuestos, unidad cambiada | dibuja la estructura y mide los enlaces |
| gap cero en un aislante | pocas bandas, o el funcional | cuenta los electrones; mira las ocupaciones |
| fuerzas que no suman cero | corte bajo | sube el corte |

## Ejercicios

1. Rehaz los dos cálculos con `ecutwfc` de 12, 20 y 30. ¿El gap converge antes o después que la energía total?
2. Escribe un bucle que varíe `celldm(1)` de 9,8 a 10,7 y ajusta la curva. ¿Qué red obtienes?
3. ¿Qué líneas cambiar para calcular el aluminio, un metal con un átomo por celda?

:::deep Respuestas
1. Antes. Es una diferencia entre niveles del mismo cálculo, y parte del error se cancela.
2. Alrededor de 10,208 radios de Bohr, o 5,402 Å.
3. `nat`, la especie y la masa, `celldm(1)`, las posiciones, una malla más densa y, en `&system`, `occupations = 'smearing'` con `smearing` y `degauss`.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué hacen falta dos cálculos para tener las bandas?
+ El primero halla la densidad en una malla, y el segundo usa ese potencial en una línea | Correcto. Una línea de puntos no daría una densidad correcta.
- Porque son funcionales diferentes | El funcional es el mismo.
- Para comprobar el resultado | El segundo no comprueba el primero: depende de él.
? La salida no tiene la línea con el signo de exclamación. ¿Qué hacer?
- Usar la última energía escrita | No es el resultado.
+ Averiguar por qué el ciclo no convergió | Eso es. Nada después de ahí es fiable.
- Correr las bandas de todos modos | Heredarían el error.
? ¿Qué debes guardar para que otro rehaga tu cuenta?
- Solo el gráfico | De él no se rehace nada.
- Solo las salidas | Ayudan, pero la entrada es la que define la cuenta.
+ Las entradas, los pseudopotenciales, la versión del programa y `gap.py` | Sí. Son pocos kilobytes, y valen el artículo.
:::
