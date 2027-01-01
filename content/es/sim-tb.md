---
lead: Un modelo tight binding cabe en veinte líneas de código. Entonces, ¿por qué usar un programa? Porque ya cometió los errores por ti: los signos, las unidades, las fases. Y porque cada uno se hizo para una pregunta distinta.
- elegir el programa por la pregunta
- escribir el tuyo, para tener con qué comparar
- distinguir modelo ajustado, DFTB y xTB
- mover un modelo de un programa a otro
---
## Primero, veinte líneas

Antes de instalar nada, haz el grafeno a mano. Este programa da las bandas en un punto, y sirve de juez para todos los demás:

```
import numpy as np
t = -2.7                                   # eV
a = 2.46                                   # Å
a1 = a * np.array([1, 0])
a2 = a * np.array([0.5, np.sqrt(3) / 2])
def H(k):
    f = 1 + np.exp(-1j * k @ a1) + np.exp(-1j * k @ a2)
    return np.array([[0, t * f], [np.conj(t * f), 0]])
K = np.array([4 * np.pi / (3 * a), 0])
print(np.linalg.eigvalsh(H(np.zeros(2))))  # [-8.1  8.1]
print(np.linalg.eigvalsh(H(K)))            # [0  0]
```

Un programa de verdad tiene que repetir estos números: $\pm8{,}1$ eV en $\Gamma$ y cero en K. Si no los repite, entendiste mal alguna convención suya, y es mejor descubrirlo aquí.

## Quién hace qué

| programa | lo que hace mejor | cómo se usa |
| --- | --- | --- |
| VelloTB | materiales reales con parámetros publicados, del dibujo al artículo | navegador, sin instalar |
| PythTB | modelos y topología: fases de Berry, números de Chern | Python |
| Kwant | transporte: conecta hilos a un dispositivo y calcula la conductancia | Python |
| WannierTools | topología a partir de Wannier: arcos de Fermi, estados de superficie | archivos de texto |
| KITE | miles de millones de orbitales, con desorden | Python y C++ |
| DFTB+ | energía, fuerzas y dinámica, con parámetros sacados de la DFT | archivos de texto |
| xTB | geometría de moléculas grandes, casi toda la tabla periódica | línea de comandos |

Fuentes: [@vellotb; @pythtb; @kwant2014; @wanniertools2018; @kite2020; @dftbplus2020; @gfn2]. Todos son abiertos.

## Tres cosas con el mismo nombre

"Tight binding" hoy quiere decir al menos tres cosas, y la diferencia importa a la hora de creer en un número.

- **Modelo ajustado.** Los saltos vienen de bandas medidas o calculadas ({ch:wannier}). Sirve para bandas, luz y transporte del material en que se ajustó. No conoce la energía total.
- **DFTB.** Las integrales se calculan una vez con DFT, se guardan en tablas por par de elementos, y se suman a una repulsión ajustada [@elstner1998]. Da fuerzas, y por tanto geometría y dinámica, unas cien veces más deprisa que la DFT [@dftbweb]. Solo sirve para pares que tienen tabla.
- **xTB.** Parámetros por elemento, y no por par, elegidos para acertar geometrías, vibraciones e interacciones débiles de moléculas [@gfn2]. El gap que da no es su fuerte.

:::steps Elegir en cuatro preguntas
1. ¿Necesitas fuerzas, para relajar o calentar? Entonces DFTB+ o xTB.
? Un modelo solo de bandas no sabe dónde quieren estar los átomos.
2. ¿El sistema tiene hilos, contactos, o no se repite? Kwant.
? Resuelve la dispersión sin montar una celda enorme.
3. ¿La pregunta es un número entero, una fase, un estado de superficie? PythTB o WannierTools.
? El primero para modelos de papel, el segundo para un material con funciones de Wannier.
4. ¿Es un material o una nanoestructura, y quieres bandas, luz, conductancia y defectos? VelloTB.
? Ya trae los parámetros, con el artículo del que salieron.
:::

## Pasar un modelo a otro

El formato común es el `_hr.dat` de Wannier90: cada línea da la celda vecina, los dos orbitales y el salto, parte real e imaginaria [@pizzi2020]. PythTB, WannierTools y VelloTB lo leen. Para DFTB, el formato es el `.skf`.

:::care Dónde se pierden los números
Cuatro convenciones cambian de un programa a otro: el signo de $t$; si la fase usa la posición del átomo o solo la de la celda; la unidad de $\mathbf k$, en fracciones o en Å⁻¹; y el factor 2 del espín. Las bandas no cambian con la segunda, pero la curvatura de Berry punto a punto, sí.
:::

:::vello La misma prueba en la IDE
Abre **Nuevo > Grafeno**, pulsa **Correr**, y compara con las veinte líneas: $\pm8{,}1$ eV en $\Gamma$. Después ve a la pestaña **VelloScript**, en **Ejemplos**, y corre **Gap y ancho de cintas**: 18 cintas en pocos segundos, y aparecen las tres familias del capítulo {ch:ribbons-tubes}. La biblioteca es la misma que usa el programa, con la tabla de comprobación en [validation.md](https://github.com/iagolirapasssos/vello-tb/blob/main/docs/validation.md) [@vellotbval].
:::

## Ejercicios

1. Corre las veinte líneas en M, que está en $(\pi/a)(1, 1/\sqrt3)$. ¿Qué da?
2. Añade energía $+\Delta$ en el primer átomo y $-\Delta$ en el segundo. ¿Cuánto es el gap? ¿Qué material imita eso?
3. Quieres la conductancia de un nanotubo con una vacante. Cita dos programas de la tabla que sirvan.

:::deep Respuestas
1. $\pm2{,}7$ eV: en M, $|f| = 1$.
2. $2\Delta$, en K. Imita al nitruro de boro.
3. Kwant y VelloTB, que calculan la conductancia de Landauer. DFTB+ también hace transporte.
:::

## Prueba lo que quedó

:::quiz
? ¿Puede un modelo de $p_z$ ajustado a las bandas del grafeno decir la posición de un átomo adsorbido?
- Sí, minimizando la energía de las bandas | Falta la repulsión entre los átomos.
+ No: no tiene fuerzas | Correcto. Usa DFT o DFTB.
- Solo con más puntos k | No es cuestión de malla.
? Dos programas dan las mismas bandas y curvaturas de Berry distintas en cada k. Lo más probable es...
- que uno esté mal | Antes de eso, lee las convenciones.
+ una convención de fase distinta | Eso es. La suma sobre la zona debe coincidir.
- falta de convergencia | El modelo es exacto en cada k.
? ¿Para qué escribir las veinte líneas, si hay programas listos?
+ Para tener un resultado conocido con que probar cualquiera | Sí.
- Para calcular más deprisa | Los programas son más rápidos.
- Para no tener que citar a nadie | Siempre se cita la fuente del método y de los parámetros.
:::
