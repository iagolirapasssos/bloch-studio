---
lead: Un sólido está hecho de átomos, y casi todo lo que hace lo deciden los pocos electrones externos de cada uno. Este capítulo muestra dónde están esos electrones, por qué la tabla periódica tiene la forma que tiene y qué piezas usaremos para construir bandas.
- usar los números cuánticos para nombrar un orbital y contar sus nodos
- calcular energías del hidrógeno y de iones de un electrón
- escribir la configuración electrónica de un átomo y hallar su valencia
- construir un híbrido sp³ y decir hacia dónde apunta
---
## Un protón y un electrón

El hidrógeno es el único átomo neutro que se resuelve en papel. El electrón siente la atracción del núcleo, que cae como $1/r$, y la ecuación de Schrödinger devuelve energías en escalones:

:::eq hydrogen-levels

El signo negativo quiere decir "ligado": hay que pagar esa energía para llevar el electrón lejos. Con $Z = 1$ y $n = 1$, son $13{,}6\ \mathrm{eV}$ [@zwiebachh]. El valor medido para arrancar el electrón del hidrógeno es $13{,}5984\ \mathrm{eV}$ [@nisth].

:::steps De dónde viene la diferencia entre 13,6057 y 13,5984
1. La fórmula con el núcleo quieto da $13{,}6057\ \mathrm{eV}$, la energía de Rydberg.
? Supone un protón infinitamente pesado. Pero el protón también se mueve un poco, tirado por el electrón.
2. La corrección cambia la masa del electrón por $m/(1 + m/m_p)$, con $m/m_p = 1/1836$.
? Es la masa reducida, la misma idea que se usa para la Tierra y la Luna girando en torno a su centro común.
3. El resultado es $13{,}6057/(1 + 1/1836) = 13{,}5983\ \mathrm{eV}$, a una diezmilésima de eV del valor medido.
? Lo que sobra viene de la relatividad y de efectos más finos. Una teoría de una línea acierta cinco cifras.
:::

La escala de tamaño también sale de la cuenta. Es el [[bohr-radius]], $a_0 = 0{,}529\ \mathrm{\AA}$. La onda del estado más bajo es

:::eq hydrogen-1s

## Tres números para cada onda

Cada solución tiene un nombre hecho de tres números:

- **$n$, el número principal** ($1, 2, 3, \dots$): fija la energía en el hidrógeno y el tamaño aproximado.
- **$\ell$, el momento angular** ($0$ hasta $n - 1$): fija la forma. Las letras s, p, d, f quieren decir $\ell = 0, 1, 2, 3$.
- **$m$, la orientación** ($-\ell$ hasta $\ell$): fija la dirección. Son $2\ell + 1$ opciones.

Juntos definen un [[orbital]]. El electrón tiene además el [[spin]], con dos valores. Para un $n$ dado existen $n^2$ orbitales, y por tanto sitio para $2n^2$ electrones: 2, 8, 18.

:::sim orbital

Usa la simulación para comprobar la regla de los nodos. El orbital de número $n$ y momento $\ell$ tiene $n - \ell - 1$ esferas donde la onda se anula, y $\ell$ planos o conos [@zwiebachh]. El 2s tiene una esfera, el 2p tiene un plano, el 3d xz tiene dos planos, y el 3d z², dos conos. El total es siempre $n - 1$, como en el pozo de {ch:quantum}.

Mira también el gráfico de la derecha. En el 1s del hidrógeno, la distancia más probable es $53\ \mathrm{pm}$, exactamente $a_0$. Sube la carga a $Z = 6$: el orbital encoge seis veces. Es lo que ocurre con los electrones internos de un átomo de carbono, que quedan pegados al núcleo y no participan en nada.

## Muchos electrones: la tabla periódica

Con dos electrones o más, la repulsión entre ellos impide la solución exacta. La imagen de orbitales sobrevive como buena aproximación, con dos novedades.

La primera es el [[screening]]. Un electrón externo no ve la carga entera del núcleo, porque los de dentro la esconden en parte. Un electrón s pasa más tiempo cerca del núcleo que uno p, ve más carga y está más ligado. Por eso, en un mismo $n$, el orden de energía es s, p, d.

La segunda es el [[pauli-principle]]: cada orbital admite como máximo dos electrones, con espines opuestos. Sin esa regla, todos los electrones caerían en el 1s y toda la química desaparecería. Con ella, los pisos se van llenando.

| Átomo | Configuración externa | Electrones de valencia |
|---|---|---|
| C ($Z = 6$) | 2s² 2p² | 4 |
| Na ($Z = 11$) | 3s¹ | 1 |
| Al ($Z = 13$) | 3s² 3p¹ | 3 |
| Si ($Z = 14$) | 3s² 3p² | 4 |
| Cr ($Z = 24$) | 3d⁵ 4s¹ | 6 |
| Fe ($Z = 26$) | 3d⁶ 4s² | 8 |
| Cu ($Z = 29$) | 3d¹⁰ 4s¹ | 11, con 1 fuera de la capa d llena |

Las configuraciones vienen de la base de datos del NIST [@nistconf]. Compara carbono y silicio: misma capa externa, misma estructura de cristal. La tabla periódica agrupa en columnas los átomos con la misma [[valence]], y por eso los sólidos de una columna se parecen.

:::care Cuidado con la regla de llenado
La regla escolar "llena 4s antes de 3d" falla en el cromo y en el cobre. Las energías de 3d y 4s son tan próximas que deciden los detalles de la repulsión entre electrones. Cuando la configuración importe, consulta una tabla medida en vez de confiar en la regla.
:::

## Orbitales como piezas de montaje

En un sólido, los electrones internos siguen ligados a sus átomos. Solo los de valencia se mezclan con los vecinos. Dos cosas deciden cuánto:

- **El alcance.** Un orbital 4s se extiende bastante más allá del átomo y se solapa mucho con los vecinos. Un 3d queda recogido, se solapa poco y conserva mucho de su carácter de átomo. Esa diferencia hace que el hierro sea un imán.
- **La dirección.** Los orbitales s son redondos. Los orbitales p apuntan a lo largo de un eje. Eso obliga a ciertos cristales a tener enlaces en ángulos definidos.

En el silicio, los enlaces apuntan a los vértices de un tetraedro. Ningún orbital s o p lo hace solo, pero una combinación sí. Es el [[hybrid|híbrido]] sp³:

:::eq sp3

:::deep Cuenta: hacia dónde apunta el híbrido
Un orbital $p_x$ vale, en cada dirección, un número proporcional al coseno del ángulo con el eje x. Por eso la suma $p_x + p_y + p_z$ es proporcional al coseno del ángulo con la dirección $(1, 1, 1)$: es un orbital p inclinado. Sumar el s agranda el lóbulo positivo y encoge el negativo, y el resultado apunta hacia un solo lado.

Los otros tres híbridos cambian dos signos: $(1, -1, -1)$, $(-1, 1, -1)$, $(-1, -1, 1)$. El ángulo entre dos de ellos sale del producto escalar: $\cos\theta = (1 - 1 - 1)/3 = -1/3$, es decir, $\theta = 109{,}5°$. Es el ángulo del tetraedro, y es el ángulo medido en el diamante.

Comprueba también que son perpendiculares como estados: el producto del primero con el segundo es $\frac14(1 + 1 - 1 - 1) = 0$.
:::

:::vello Esto ya es tight binding
Cuando elijas "orbitales s y p" en un proyecto de tight binding, estarás eligiendo estas piezas. Cada átomo de silicio entra con cuatro orbitales, 3s, 3p$_x$, 3p$_y$ y 3p$_z$, y los electrones internos quedan escondidos en los parámetros. En VelloTB hay un ejemplo que dibuja los orbitales resultantes en cada átomo de un nanotubo: abre el proyecto [orbitales en un nanotubo](https://iagolirapasssos.github.io/vello-tb/#project=tube-orbitals).
:::

:::check
¿Cuál es la energía del electrón que queda en el ion $\mathrm{He}^+$? Tiene $Z = 2$ y $n = 1$: $-13{,}6\times4 = -54{,}4\ \mathrm{eV}$. ¿Y en el estado $n = 2$ del mismo ion? $-54{,}4/4 = -13{,}6\ \mathrm{eV}$, igual al fundamental del hidrógeno. Compruébalo en la simulación, con $Z = 2$ y el orbital 2s.
:::

## Prueba lo que quedó

:::quiz
? ¿Cuántos electrones caben en total en la subcapa 3d?
- 6 | Serían tres orbitales, el caso de la subcapa p.
+ 10 | Correcto. Con ℓ = 2 hay 2ℓ + 1 = 5 orbitales, con dos electrones en cada uno.
- 18 | Ese es el total de la capa n = 3 entera.
? ¿Por qué el carbono y el silicio forman cristales con la misma estructura?
- Porque tienen el mismo número de electrones | El carbono tiene 6 y el silicio tiene 14.
+ Porque tienen la misma configuración de valencia, s²p² | Sí. Son los electrones externos los que hacen los enlaces.
- Porque tienen el mismo tamaño | El átomo de silicio es bastante mayor.
? Un orbital 3d se solapa menos con los vecinos que un 4s. ¿Qué cambia eso en el sólido?
+ El electrón 3d conserva más de su carácter de átomo | Eso es. Las bandas d son estrechas, y el magnetismo viene de ellas.
- El electrón 3d conduce mejor | Menos solapamiento hace más difícil saltar de un átomo a otro.
- Nada, porque solo importa el número de electrones | La forma y el alcance de los orbitales deciden el acoplamiento.
:::
