---
lead: Solo falta una pieza, y nadie la conoce por completo. Hay más de 400 aproximaciones publicadas. Este capítulo explica las familias, qué acierta cada una y cómo elegir sin caer en la tentación de elegir la que da el resultado deseado.
- explicar la LDA, la GGA, la meta-GGA y los híbridos
- prever el signo del error de cada familia en redes y enlaces
- reconocer el error de autointeracción
- elegir un funcional y justificarlo por escrito
---
## LDA: cada punto por su cuenta

La biblioteca abierta Libxc reúne esos cientos de fórmulas en un solo lugar [@libxc]. Empecemos por la más simple.

Existe un sistema para el que $E_{xc}$ se conoce casi con exactitud: un gas de electrones de densidad uniforme. David Ceperley y Berni Alder la calcularon en 1980, con simulaciones de Monte Carlo [@ceperley1980]. La aproximación local de la densidad, la [[lda]], hace lo obvio: en cada punto del material, usa el valor del gas uniforme con esa densidad.

:::eq lda-eq

:::deep De dónde viene el exponente 4/3
En el gas uniforme, la única distancia es el espacio entre electrones, $r_s \propto n^{-1/3}$. El intercambio es una energía de Coulomb, y va como $1/r_s \propto n^{1/3}$ por electrón. Hay $n$ electrones por volumen, luego la energía por volumen va como $n^{4/3}$. La constante, $\tfrac34(3/\pi)^{1/3}$, sale de la integral de intercambio de ondas planas. El potencial es la derivada: $v_x = -(3n/\pi)^{1/3}$.
:::

Un átomo no tiene nada de uniforme, y cabía esperar un desastre. No lo es. Para el silicio, la LDA da la red con un error del 0,5%. Funciona mejor de lo que merece porque obedece reglas exactas: el hueco alrededor de cada electrón quita exactamente un electrón.

## GGA: mirar la pendiente

El paso siguiente es mirar también la rapidez con que varía la densidad. La [[gga]] más usada en sólidos es la PBE, de John Perdew, Kieron Burke y Matthias Ernzerhof, de 1996. Todos sus parámetros vienen de condiciones exactas, y ninguno de ajuste a experimentos [@pbe1996]:

:::eq pbe-eq

:::sim enhance

La PBE abarata tener bordes en la densidad. Los átomos separados tienen más bordes que una molécula o un cristal, y por eso debilita los enlaces que la LDA exagera. A veces los debilita demasiado. La PBEsol reduce el $\mu$ y acierta mejor las redes de sólidos, a costa de las energías de moléculas [@pbesol2008].

| Silicio, calculado aquí | LDA | PBE | medido |
| --- | --- | --- | --- |
| $a$ (Å) | 5,402 | 5,476 | 5,431 |
| $B$ (GPa) | 94 | 87 | 98 |
| gap (eV) | 0,50 | 0,64 | 1,17 |

## Más ingredientes

Perdew comparó el camino con una escalera de Jacob: cada peldaño usa más información, cuesta más y llega más cerca del cielo de la precisión.

| Peldaño | Usa | Ejemplos | Coste |
| --- | --- | --- | --- |
| 1. LDA | $n$ | LDA | 1 |
| 2. GGA | $n, \nabla n$ | PBE, PBEsol | 1 |
| 3. meta-GGA | y la densidad de energía cinética | SCAN, r²SCAN | unos pocos |
| híbridos | y los orbitales ocupados | PBE0, HSE06 | decenas o más |

La SCAN obedece las 17 condiciones exactas conocidas que un funcional de ese peldaño puede obedecer [@scan2015], y la r²SCAN la hace más fácil de converger [@r2scan2020]. Los [[hybrid-functional|híbridos]] cambian una parte del intercambio aproximado por el de Hartree-Fock. En la PBE0, un cuarto [@pbe0]. En la HSE, ese cuarto solo vale a corta distancia, lo que hace viable la cuenta en sólidos [@hse2003]:

:::eq hybrid-eq

:::steps Siete moléculas, siete métodos
1. Calculamos con PySCF la energía de separar en átomos H₂, N₂, O₂, F₂, H₂O, CH₄ y CO.
? Las mismas geometrías y la misma base para todos, para que solo cambie el método.
2. Error medio, sin signo, frente a valores de referencia [@mgae109]: Hartree-Fock 3,5 eV; LDA 1,5; PBEsol 0,80; PBE 0,42; SCAN 0,19; PBE0 0,18; B3LYP 0,09.
? La escalera aparece. Pero B3LYP se ajustó a moléculas como estas, y eso no prueba que sea el mejor para un metal.
3. El signo importa: Hartree-Fock enlaza de menos en todas; la LDA, de más en todas.
? Por eso funciona mezclar los dos.
:::

## Tres enfermedades conocidas

**Autointeracción.** En el simulador de H₂⁺ de {ch:many-body}, hay un solo electrón. Aun así, la PBE falla por 2,2 eV, hacia abajo, cuando la molécula se separa: con medio electrón en cada lado, el intercambio aproximado descuenta más que la repulsión del electrón consigo mismo, y la división sale demasiado barata. Perdew y Alex Zunger propusieron en 1981 una corrección que resta eso orbital por orbital [@perdewzunger1981]. Los funcionales comunes dispersan demasiado los electrones, y el defecto pesa en estados d, f, defectos y transferencia de carga [@cohen2008].

**Correlación fuerte.** La separación del H₂. Vuelve en {ch:gap-problem}.

**Dispersión.** Dos capas de grafito se atraen porque las fluctuaciones de una responden a las de la otra. Ningún funcional local ve eso, ya que las nubes apenas se tocan. Las salidas son sumar un término $-C_6/R^6$, como el D3 de Stefan Grimme [@grimme2010], o usar funcionales no locales como la vdW-DF [@vdwdf2004].

## Cómo elegir

- **Red y estabilidad de un sólido común:** PBEsol o r²SCAN. La PBE, si necesitas comparar con la literatura.
- **Capas, moléculas sobre superficies:** suma dispersión, siempre.
- **Gap y niveles de defectos:** HSE06 o GW.
- **Óxidos de metales de transición:** DFT+U o híbrido, y di qué U y por qué.

:::care Elige antes de ver el resultado
Correr diez funcionales y publicar el que coincidió con el experimento no es predecir, es escoger a dedo. Decide por lo que se sabe de materiales parecidos, prueba un segundo funcional e informa los dos. La diferencia entre ellos es tu mejor estimación de la incertidumbre.
:::

:::story Energía correcta, densidad equivocada
En 2017, un grupo probó 128 funcionales en átomos y vio que las densidades mejoraron hasta comienzos de los años 2000 y después empeoraron, cuando la moda pasó a ser ajustar muchos parámetros solo a la energía [@medvedev2017]. En 2021, DeepMind entrenó una red neuronal, la DM21, con sistemas de carga fraccionaria, para atacar justamente la autointeracción y la correlación fuerte [@dm21]. La búsqueda sigue abierta, y una discusión entre muchos especialistas resume los rumbos [@teale2022].
:::

## Ejercicios

1. Por la tabla del silicio, ¿cuál será el signo del error de la LDA y de la PBE para la red del aluminio?
2. Calcula $F_x$ de la PBE en $s = 1$ y el límite para $s$ grande.
3. ¿Por qué mezclar intercambio de Hartree-Fock aumenta el gap?

:::deep Respuestas
1. La LDA suele dar redes pequeñas, y la PBE, un poco grandes. Es tendencia, no ley.
2. $1 + 0{,}804 - 0{,}804/(1 + 0{,}2195/0{,}804) = 1{,}172$. El límite es $1{,}804$.
3. Los electrones ocupados dejan de repelerse a sí mismos, y sus energías bajan. Los estados vacíos no tienen ese descuento.
:::

## Prueba lo que quedó

:::quiz
? Un colega dice que PBE "no tiene parámetros empíricos". ¿Qué quiere decir eso?
- Que es exacta | Falla el gap del silicio casi por la mitad.
+ Que sus números vienen de condiciones teóricas, y no de ajuste a medidas | Correcto. Eso no garantiza el acierto.
- Que no tiene números | Los tiene: μ y κ, por ejemplo.
? Calculas la distancia entre capas del grafito con PBE pura, y casi no se enlazan. ¿Qué falta?
- Más puntos k | No cambia la física que falta.
- Espín-órbita | Es minúsculo en el carbono.
+ Las fuerzas de dispersión | Eso es. Suma D3 o usa un funcional no local.
? Dos funcionales dan 5,40 y 5,48 Å. ¿Qué informas?
+ Los dos, con el nombre de cada uno, y la diferencia como incertidumbre | Sí. Es honesto y útil.
- Solo el más cercano a la medida | Eso esconde el error del método.
- La media | La media de dos errores no es una teoría.
:::
