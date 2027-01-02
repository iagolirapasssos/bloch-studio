---
lead: Las cargas en reposo producen campo eléctrico. Las cargas en movimiento producen además otra cosa, que solo actúa sobre lo que se mueve y siempre de lado. Con eso se hacen motores, imanes de resonancia y la física de los electrones en campo.
- calcular el movimiento de una carga en un campo magnético
- hallar el campo de hilos, espiras y solenoides
- usar el potencial vector
- separar B, H y M dentro de un material
---
## La fuerza que empuja de lado

:::eq lorentz-f

La parte magnética es perpendicular a la velocidad. Por eso **no hace trabajo**: cambia la dirección y nunca la energía. En un campo uniforme, la carga gira en círculo, y la frecuencia no depende de la velocidad. Para un electrón en 1 T, $f = \dfrac{eB}{2\pi m} = 28{,}0\ \mathrm{GHz}$. Más rápido quiere decir círculo mayor, en el mismo tiempo. Eso permitió los primeros ciclotrones, y es lo que da la masa efectiva de los electrones en un semiconductor.

Sumada sobre las cargas de un hilo, la fuerza es $I\,d\mathbf{l}\times\mathbf{B}$. Sumada sobre los electrones de una placa, da el [[hall-effect]] del capítulo {ch:drude}.

## El campo de las corrientes

Cada trozo de corriente contribuye con la ley de Biot-Savart [@osmag]:

:::eq biot-savart

Para un hilo recto y largo, la suma da círculos alrededor del hilo. A 1 cm de un hilo con 10 A, $B = \dfrac{\mu_0I}{2\pi r} = \dfrac{1{,}26\times10^{-6}\times10}{2\pi\times0{,}01} = 0{,}2\ \mathrm{mT}$, unas cuatro veces el campo de la Tierra. En el eje de una espira de radio $R$, $B(z) = \dfrac{\mu_0IR^2}{2(R^2 + z^2)^{3/2}}$.

:::sim emcoils

Pon la distancia en 10 cm, igual al radio. La curvatura en el centro desaparece, y el campo queda plano: es el par de Helmholtz. Invierte una corriente y el campo se vuelve una rampa, cero en el medio. Ese segundo arreglo atrapa átomos fríos y desplaza la rebanada de una resonancia magnética.

## La ley de Ampère

Así como Coulomb se vuelve Gauss, Biot-Savart se vuelve dos leyes locales:

:::eq ampere-eq

Con simetría, la primera entrega el campo sin integrales. Dentro de un solenoide largo con $n$ vueltas por metro, $B = \mu_0nI$: con 1000 vueltas por metro y 5 A, 6,3 mT. Fuera, casi nada.

La segunda dice que no hay cargas magnéticas. Parte un imán por la mitad y tendrás dos imanes. Nadie ha encontrado un [[magnetic-monopole|monopolo]] elemental, y en {ch:em-field-theory} verás por qué los físicos siguen buscando.

## El potencial vector

Como $\nabla\cdot\mathbf{B} = 0$, siempre existe un $\mathbf{A}$ con $\mathbf{B} = \nabla\times\mathbf{A}$. No es único: sumar un gradiente no cambia nada. Con la elección $\nabla\cdot\mathbf{A} = 0$, cada componente obedece a una ecuación de Poisson, y la solución imita la del potencial eléctrico [@tongem]:

$$\mathbf{A}(\mathbf{r}) = \frac{\mu_0}{4\pi}\int\frac{\mathbf{J}(\mathbf{r}')}{|\mathbf{r} - \mathbf{r}'|}\,d^3r'$$

En la física clásica parece solo un atajo. En la cuántica, es él quien entra en el hamiltoniano, por la sustitución del capítulo {ch:dirac-equation}.

De lejos, cualquier circuito pequeño se vuelve un dipolo, con [[magnetic-moment]] $\mathbf{m}$ igual a corriente por área:

$$\mathbf{B}_{\mathrm{dip}} = \frac{\mu_0}{4\pi r^3}\left[3(\mathbf{m}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}} - \mathbf{m}\right], \qquad U = -\mathbf{m}\cdot\mathbf{B}$$

## Imanes y materia

Un electrón que gira en una órbita es una espira minúscula. Su espín también tiene momento magnético, y ese número es la propiedad de una partícula elemental medida con más precisión: $g/2 = 1{,}001\,159\,652\,180\,59(13)$, en magnetones de Bohr [@fan2023].

Sumando los momentos por volumen se llega a la magnetización $\mathbf{M}$. Equivale a una corriente ligada, $\nabla\times\mathbf{M}$, que se junta con el campo:

:::eq h-eq

| | Dentro de un solenoide con hierro | Dentro de un imán de barra, sin corriente |
|---|---|---|
| $\mathbf{H}$ | fijado por la corriente | apunta contra $\mathbf{M}$ |
| $\mathbf{B}$ | enorme, casi todo de $\mathbf{M}$ | apunta a favor de $\mathbf{M}$ |

En el hierro saturado, $M_s = 1{,}71\times10^6\ \mathrm{A/m}$, y $\mu_0M_s = 1{,}26\times10^{-6}\times1{,}71\times10^6 = 2{,}15\ \mathrm{T}$. Para pasar mucho de ahí hacen falta corrientes enormes o superconductores. De dónde viene la alineación de los espines es asunto del capítulo {ch:magnetism}: no es la fuerza entre imanes, que es demasiado débil, sino el intercambio cuántico.

:::care ¿Cuál es el campo magnético, B o H?
Lo que desvía un electrón e induce tensión es $\mathbf{B}$. $\mathbf{H}$ es útil porque es lo que controla la corriente del laboratorio. Por eso el eje horizontal de los gráficos de histéresis es $H$.
:::

## Ejercicios

1. Dos hilos paralelos llevan corrientes en el mismo sentido. ¿Se atraen o se repelen? ¿Cuál es la fuerza por metro con 1 A en cada uno, a 1 m?
2. Halla el campo dentro de un hilo grueso de radio $a$ con corriente uniforme.
3. Muestra que un campo eléctrico $E$ y uno magnético $B$ cruzados dejan pasar recto solo las cargas con $v = E/B$.

:::deep Respuestas
1. Se atraen, con $\mu_0/2\pi = 2\times10^{-7}\ \mathrm{N/m}$. Fue la definición del amperio hasta 2019.
2. $B = \mu_0Ir/2\pi a^2$, y crece en línea recta hasta la superficie.
3. La fuerza total es $q(E - vB)$, cero solo a esa velocidad, sea cual sea la carga.
:::

## Prueba lo que quedó

:::quiz
? ¿Puede un campo magnético constante acelerar un electrón hasta energías mayores?
- Sí, si es fuerte | La intensidad no cambia la dirección de la fuerza.
+ No, la fuerza es siempre perpendicular a la velocidad | Correcto. Solo lo curva.
- Solo si el electrón parte del reposo | En reposo, ni siquiera siente la fuerza.
? Duplicas la velocidad de un electrón en un campo uniforme. El tiempo de una vuelta
- cae a la mitad | El círculo también se duplica.
+ no cambia | Eso es, mientras la velocidad sea baja frente a la luz.
- se duplica | Radio y velocidad crecen juntos.
? Dentro de un imán de barra permanente, sin ninguna corriente, $\mathbf{H}$
- es cero | No hay corriente libre, pero $\mathbf{M}$ termina en las puntas.
- apunta como $\mathbf{M}$ | Es $\mathbf{B}$ quien hace eso.
+ apunta contra $\mathbf{M}$ | Sí. Es el campo desmagnetizante.
:::
