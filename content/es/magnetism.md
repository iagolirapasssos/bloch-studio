---
lead: Un imán de nevera sujeta un papel porque billones de billones de electrones giran del mismo modo, sin que nadie lo ordene. El motivo no es magnético. Es la repulsión eléctrica sumada al principio de Pauli.
- distinguir diamagneto, paramagneto y ferromagneto
- usar la ley de Curie y la curva de Brillouin
- explicar por qué el intercambio alinea los espines
- leer un lazo de histéresis
---
## Casi todo responde, pero débil

Aplica un campo $H$ a un material y mide la magnetización $M$. La razón es la [[susceptibility]] $\chi$. Hay tres comportamientos:

- **Diamagneto**, $\chi$ pequeño y negativo: el material se aleja del imán. Agua, cobre, silicio, tú.
- **Paramagneto**, $\chi$ pequeño y positivo: hay espines sueltos, que el campo alinea un poco y el calor desordena.
- **Ferromagneto**, magnetización incluso **sin** campo: hierro, cobalto, níquel.

:::care Sin mecánica cuántica, nada
Por la física clásica, la magnetización de cualquier material en equilibrio es **cero**, siempre. El campo magnético no hace trabajo, y desaparece de la cuenta de la energía. Niels Bohr y Hendrika van Leeuwen lo probaron por separado. Todo imán es un objeto cuántico.
:::

## Espines sueltos

Un ion con espín $S$ tiene $2S+1$ niveles en un campo, separados por $g\mu_BB$. La distribución de Boltzmann decide cuántos iones quedan en cada uno. El resultado solo depende de $B/T$.

:::eq curie-law

En 1952, Warren Henry midió sales de cromo, hierro y gadolinio cerca del helio líquido, en campos de hasta 5 teslas [@henry1952]. Todos los puntos de cada ion cayeron en una sola curva, con el techo en 3, 5 y 7 magnetones de Bohr: el número de electrones desapareados.

:::sim paramag

## Qué alinea los espines

:::steps No es la fuerza entre imanes
1. Dos imanes de un magnetón, a 2,5 Å, interactúan con $\mu_0\mu_B^2/4\pi r^3 = 5{,}5\times10^{-25}$ J.
? Dividido entre $k_B$, son 0,04 K. Cualquier calor por encima los desordena.
2. El hierro sigue ordenado hasta 1043 K [@wikicurie].
? Falta un factor de veinte mil. La fuerza tiene que ser otra.
3. En 1928, Werner Heisenberg vio que era el **intercambio** [@heisenberg1928]: dos electrones de igual espín se evitan, y así se repelen menos.
? Es la cuenta del capítulo {ch:identical-particles}. La energía es eléctrica, del orden de electronvoltios.
:::

:::eq heisenberg-h

Con $J > 0$ los vecinos quedan paralelos. Con $J < 0$, opuestos: es el [[antiferromagnet]], cuya magnetización total es cero. En los óxidos el signo suele ser ese, porque los electrones ganan energía saltando por encima del oxígeno, y solo saltan adonde hay sitio para su espín. Es el **superintercambio**, propuesto por Hendrik Kramers en 1934 y desarrollado por Philip Anderson en 1950 [@anderson1950]. El orden alternado se vio en 1949, con neutrones, en el óxido de manganeso: aparecieron picos de Bragg nuevos, de una celda dos veces mayor [@shull1949].

En el hierro los electrones magnéticos también conducen, y la cuenta se hace con bandas. Voltear espines cuesta energía cinética, porque hay que ocupar estados más altos, y ahorra repulsión. Vale la pena cuando hay muchos estados en el nivel de Fermi. Es el criterio de Stoner, $I\,g(E_F) > 1$, y explica por qué son imanes justo los metales con un pico estrecho de electrones $3d$ ahí.

La pérdida del orden en caliente es la transición de fase de los capítulos {ch:phase-transitions} y {ch:ising-2d}.

## Por qué un clavo no es un imán

Si el hierro se ordena solo, ¿por qué un clavo no atrae a otro? Porque se divide en **dominios**, cada uno todo alineado, apuntando a lados distintos. Así el campo no sale del material, y ahorra energía. Un campo externo hace crecer los dominios a favor. Para que el clavo recuerde, hace falta que no vuelvan.

El modelo más simple de esa memoria es el de Edmund Stoner y Peter Wohlfarth, de 1948 [@stoner1948]: un grano demasiado pequeño para dividirse, con una dirección preferida, la **anisotropía**. Girar la magnetización exige pasar por encima de una barrera.

:::sim hyst

Un material **blando**, para transformadores, quiere un lazo fino. Uno **duro**, para motores, quiere un lazo ancho y alto. Los campeones juntan hierro, que da el momento, con tierras raras, que dan la anisotropía, como el Nd₂Fe₁₄B [@coey2011].

## Ondas de espín

Voltear un espín solo sale caro: se pelea con todos los vecinos. Sale más barato repartir la desviación entre muchos, cada uno un poco girado. Es una onda, y su cuanto es el [[magnon|magnón]].

:::eq magnon-eq

:::sim magnon

Como las ondas largas no cuestan casi nada, el calor siempre crea algunas, y la magnetización cae con $T^{3/2}$ ya en frío. En dos dimensiones son tantas que destruirían el orden a cualquier temperatura, si todas las direcciones fueran iguales. El CrI₃ tiene una sola capa y es un imán hasta 45 K, porque su anisotropía impone un coste mínimo a las ondas [@huang2017].

## El magnetismo de hoy

- **Magnetorresistencia gigante.** En 1988, el grupo de Albert Fert apiló capas finas de hierro y cromo y vio caer la resistencia casi a la mitad cuando un campo alineaba los hierros [@baibich1988]. Peter Grünberg halló lo mismo. En 1997 ya leía discos duros [@nobel2007].
- **Skyrmiones.** Remolinos de espín que no se deshacen con una deformación suave. En 2009 se vieron formando una red en el MnSi [@muhlbauer2009].
- **Altermagnetos.** Un tercer tipo de orden: magnetización total cero, como en el antiferromagneto, pero con bandas separadas por espín, como en el ferromagneto [@smejkal2022]. En 2024 esa separación se midió por fotoemisión en el MnTe [@krempasky2024].

## Ejercicios

1. ¿Qué fracción de la saturación alcanza una sal de Gd³⁺ a 300 K en 5 teslas? Usa la ley de Curie, con $J = 7/2$ y $g = 2$.
2. En un polvo de granos de Stoner y Wohlfarth, con ejes en todas las direcciones, ¿por qué la remanencia es 1/2?
3. Calculas el MnO por DFT con una celda de dos átomos y obtienes un ferromagneto. ¿Qué está mal?

:::deep Respuestas
1. $M/M_s = g(J+1)\mu_BB/3k_BT = 2\times4{,}5\times0{,}672\times(5/300)/3 = 3{,}4\%$.
2. Sin campo, cada grano vuelve a su eje, del lado del campo. La media de $\cos\theta$ en media esfera es $\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta = 1/2$.
3. La celda tiene un solo manganeso, y repetida solo puede dar espines iguales. Usa una celda con al menos dos, y compara las energías.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué energía mantiene alineados los espines del hierro?
- La fuerza entre imanes minúsculos | Pierde contra el calor por encima de 0,04 K.
+ La repulsión eléctrica, reducida cuando los espines son iguales | Correcto: es el intercambio.
- La gravedad | Es despreciable entre electrones.
? ¿Un antiferromagneto perfecto se pega a la nevera?
+ No: los momentos se cancelan, aunque haya orden | Eso es.
- Sí, más fuerte que el hierro | No queda momento.
- Solo en caliente | En caliente el orden desaparece.
? Para el núcleo de un transformador, quieres un lazo de histéresis...
- ancho | Cada vuelta gastaría el área del lazo en calor.
- que no exista | Sin ferromagnetismo el núcleo no ayuda.
+ fino y alto | Sí: mucha magnetización, poca pérdida.
:::
