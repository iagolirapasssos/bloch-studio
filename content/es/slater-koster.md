---
lead: En el grafeno, un orbital redondo en el plano ahorró todo el trabajo con direcciones. En el silicio no hay escapatoria: los orbitales p apuntan, los enlaces se inclinan, y el acoplamiento depende del ángulo. Dos páginas de trigonometría de 1954 resuelven el problema para cualquier cristal.
- descomponer un acoplamiento en σ y π
- montar una matriz con varios orbitales por átomo
- explicar para qué sirve el orbital s*
- desconfiar de un modelo que acierta el gap
---
## Orbitales que apuntan

Pon dos orbitales p lado a lado, paralelos. Se tocan levemente por los flancos: es el acoplamiento π. Ahora ponlos de punta, uno hacia el otro. El contacto es frontal, más fuerte y de signo opuesto: σ. Entre los dos casos, inclina el enlace poco a poco.

Un orbital p se comporta como un vector. Puede descomponerse en una parte a lo largo del enlace y otra perpendicular a él. La primera solo ve σ, la segunda solo π. John Slater y George Koster tabularon el resultado para s, p y d [@slater1954]:

:::eq slater-koster

:::sim skang

En 0° el acoplamiento es $V_{pp\sigma}$, en 90° es $V_{pp\pi}$, y en algún ángulo intermedio es **cero**. Con s y p, desaparece a 90°: lo que da el lóbulo positivo, lo quita el negativo.

:::idea Cuatro números en lugar de infinitos
Sin esta regla, cada dirección pediría un parámetro nuevo. Con ella, un cristal de un solo elemento, con orbitales s y p, necesita cuatro integrales por distancia: $V_{ss\sigma}$, $V_{sp\sigma}$, $V_{pp\sigma}$ y $V_{pp\pi}$. Con dos elementos, son cinco. La geometría hace el resto. Fue eso lo que convirtió a tight binding en un método práctico.
:::

## Montar el silicio

La celda tiene dos átomos, cada uno con $s, p_x, p_y, p_z$: una matriz de $8\times8$. Cada átomo tiene cuatro vecinos, en las direcciones $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$ y $(-1,-1,1)$. La receta vale para cualquier cristal:

:::eq bloch-sum

:::steps Un elemento de la matriz, completo
1. Queremos el acoplamiento entre $p_x$ de un átomo y $p_x$ del otro, en $\Gamma$. Las fases valen 1.
? En otro $\mathbf{k}$, cada vecino entraría con $e^{i\mathbf{k}\cdot\mathbf{d}}$.
2. En la dirección $(1,1,1)$, $\cos\theta = 1/\sqrt3$, y $\cos^2\theta = 1/3$. Lo mismo vale para los cuatro vecinos.
? El signo de la componente no importa en el cuadrado.
3. Cada uno aporta $\tfrac13V_{pp\sigma} + \tfrac23V_{pp\pi}$. Los cuatro: $\tfrac43\left(V_{pp\sigma} + 2V_{pp\pi}\right)$.
? La fórmula de la caja, con $\cos^2 = 1/3$ y $\sin^2 = 2/3$.
4. Con $V_{pp\sigma} = 2{,}72$ y $V_{pp\pi} = -0{,}72\ \mathrm{eV}$, el resultado es $1{,}71\ \mathrm{eV}$.
? Es el parámetro $V(x,x)$ publicado para el silicio. Algunos artículos dan las integrales, otros dan estas sumas. Comprueba siempre cuál es cuál antes de copiar un número.
:::

## El quinto orbital

Con s y p y primeros vecinos, la valencia del silicio sale muy buena, y la conducción, pésima. Su fondo cae en $\Gamma$, y el silicio se vuelve un semiconductor de gap directo. Falta algo que empuje la banda hacia abajo cerca de X. En el cristal real, son los orbitales d.

En 1983, Vogl, Hjalmarson y Dow sumaron un orbital s ficticio, más alto, llamado s*, y ajustaron trece parámetros para cada uno de dieciséis semiconductores [@vogl1983]. El modelo es pequeño y las bandas tienen la forma correcta.

:::sim semi

Apaga el s* y mira cómo el fondo de la conducción corre hacia $\Gamma$. Vuelve a encenderlo y recorre los materiales. El gap del silicio queda en 1,17 eV, indirecto, a 0,73 del camino hasta X. El germanio tiene el fondo en L. El arseniuro de galio, en $\Gamma$.

## Desconfía del gap correcto

| Magnitud | Modelo sp³s* | Medido a 300 K |
|---|---|---|
| Gap del silicio | 1,17 eV | 1,12 eV |
| Gap del germanio | 0,77 eV | 0,66 eV |
| Gap del arseniuro de galio | 1,55 eV | 1,42 eV |
| Silicio, masa a lo largo del eje | 0,74 | 0,98 |
| Silicio, masa transversal | **1,62** | **0,19** |
| Arseniuro de galio, masa | 0,12 | 0,063 |

Las medidas son de [@ioffesi; @ioffege; @ioffegaas]; la columna del modelo se calculó aquí, con los parámetros publicados. Parte de la diferencia en los gaps es temperatura: el del germanio sube a 0,74 eV cerca del cero absoluto [@ioffege]. Pero mira la masa transversal. El modelo se equivoca por un factor de ocho.

:::care Acertar lo que se ajustó no prueba nada
El gap es correcto porque los parámetros se eligieron para eso. La masa no entró en el ajuste, y ahí el modelo falla. Si tu pregunta es sobre pozos cuánticos o transporte, donde decide la masa, este modelo no sirve. El sp³d⁵s*, con los cinco orbitales d, se ajustó con un ojo en las masas [@boykin2004]. **Todo [[empirical-model]] tiene fecha de caducidad: averigua cuál es antes de usarlo.**
:::

La misma cautela vale cuando los átomos se mueven. Las integrales cambian con la distancia, y la ley más simple las hace caer con su cuadrado. Lejos del cristal en que se ajustó, un conjunto de números puede dejar de valer. Es la cuestión de la [[transferability]], discutida en [@goringe1997].

:::vello Cambiar de modelo y comparar
**Nuevo > Silicio** usa el sp³d⁵s* de Boykin y colaboradores y da un gap de 1,131 eV. Para el modelo de esta página hay proyectos listos: [arseniuro de galio](https://iagolirapasssos.github.io/vello-tb/#project=vogl-gaas) y [fosfuro de galio](https://iagolirapasssos.github.io/vello-tb/#project=vogl-gap). En **Modelo**, mira la lista de integrales. Activa **Gap y masas** en los dos y compara las masas, no solo el gap.
:::

## Comprueba lo que quedó

:::quiz
? Un orbital s y un p, con el enlace perpendicular al eje del p. El acoplamiento es...
- máximo | El máximo ocurre con el p apuntando al s.
+ cero | Correcto. Los dos lóbulos contribuyen con signos opuestos.
- igual a $V_{pp\pi}$ | Esa integral es entre dos orbitales p.
? ¿Qué hace el orbital s* en el modelo de Vogl?
+ Empuja la conducción hacia abajo cerca de X | Eso es. Imita el efecto de los orbitales d.
- Guarda los electrones internos del átomo | Ni siquiera entran en el modelo.
- Corrige la valencia | Ya salía bien sin él.
? Un modelo reproduce el gap medido con tres cifras. ¿Qué se puede concluir sobre las masas?
- Que también son correctas | La tabla de este capítulo muestra lo contrario.
- Que son erróneas | Puede que sean correctas.
+ Nada, hasta calcularlas y comparar | Sí. El gap entró en el ajuste, la masa quizá no.
:::
