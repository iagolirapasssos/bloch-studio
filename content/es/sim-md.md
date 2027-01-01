---
lead: Hasta aquí los átomos casi siempre estuvieron quietos. Suéltalos. La dinámica molecular es la idea más simple de la física computacional: calcula la fuerza, avanza un femtosegundo, repite un millón de veces. Lo difícil es saber la fuerza, y saber cuándo parar.
- elegir el paso de tiempo y demostrar que sirve
- elegir la fuente de las fuerzas: clásica, aprendida o DFT
- separar lo que se descarta de lo que se mide
- reconocer cuándo un potencial está fuera de lo que conoce
---
## Newton, paso a paso

En 1964, Aneesur Rahman puso 864 átomos de argón en una computadora y vio a un líquido comportarse como líquido [@rahman1964]. Tres años después, Loup Verlet publicó la forma de avanzar en el tiempo que usamos hasta hoy [@verlet1967]. Esta es la forma más común, escrita después, que guarda también las velocidades:

:::eq verlet

Parece demasiado simple. Su virtud aparece después de un millón de pasos: el error de la energía sube y baja, pero no se acumula.

:::sim mdlj

:::steps Tres experimentos de un minuto
1. Deja correr el sólido, y lee el error de la energía. Duplica el paso.
? El error crece unas cuatro veces: el método es de segundo orden. En una cuenta nuestra de 20 unidades de tiempo, el mayor error pasó de 0,0005 a 0,0019 por átomo, del paso 0,005 al 0,01.
2. Sube el paso hasta 0,045.
? Los átomos avanzan tanto que se meten unos en otros. La fuerza se vuelve enorme y todo sale volando.
3. Vuelve a 0,005, elige el sólido y pon el baño en **Calentar**.
? El orden cae de 0,95 a cerca de 0,77 y ahí se queda: los átomos tiemblan mucho, pero no cambian de lugar. En esta caja pequeña y llena, el cristal no se funde. Ahora elige el líquido, cerca de 0,5, y pon **Enfriar**: el orden sube hasta unos 0,8 y se atasca, con defectos.
:::

La regla del paso: de diez a veinte pasos por la vibración más rápida. Un sólido de carbono vibra en 20 fs, y pide 1 fs. Con hidrógeno, que vibra en 10 fs, 0,5 fs.

## De dónde viene la fuerza

:::eq lennard-jones

El potencial de Lennard-Jones de la pantalla describe bien el argón, y nada más con la misma calidad. Cada clase de material tuvo el suyo:

- **Silicio:** Stillinger y Weber, en 1985, sumaron un término que penaliza ángulos lejos de 109,5° [@stillinger1985].
- **Metales:** Daw y Baskes, en 1983 y 1984, hicieron que la energía dependiera de la densidad de electrones en que está inmerso cada átomo [@daw1984].
- **Todo, despacio:** calcular la fuerza con DFT en cada paso. Es la dinámica *ab initio*, para cientos de átomos y decenas de picosegundos.

## Potenciales aprendidos

En 2007, Jörg Behler y Michele Parrinello unieron los dos extremos: entrena una red neuronal con miles de cálculos de DFT, y usa la red en lugar de la DFT [@behler2007]. El truco fue describir el entorno de cada átomo de un modo que no cambia al girar el cristal. En 2010 llegaron los potenciales con procesos gaussianos [@bartok2010].

Hoy hay **modelos universales**, ya entrenados para casi toda la tabla periódica. El MACE-MP, por ejemplo, corre líquidos, sólidos y reacciones sin entrenamiento nuevo, con acierto a veces cualitativo, a veces cuantitativo, y mejora con pocos datos de tu sistema [@mace2023]. El código es abierto, en el [GitHub del proyecto](https://github.com/ACEsuit/mace). En una prueba estándar de encontrar cristales estables, esos modelos quedaron por delante de los demás métodos de aprendizaje [@matbench2023].

:::care No avisa cuando no sabe
Una red entrenada con cristales cerca del equilibrio responde con la misma confianza sobre una superficie rota. Y lo que copió fue la DFT del entrenamiento, con sus errores. Antes de usarla: toma veinte instantáneas de **tu** simulación, calcula las fuerzas con DFT y compara. Muestra ese gráfico en el artículo.
:::

## Los programas

El **LAMMPS** es el más usado en materiales: abierto, con cientos de potenciales, del portátil al supercomputador [@lammps2022; @lammpslic]. El **ASE**, en Python, es el pegamento: arma la estructura y pasa el trabajo a un programa de DFT, a un potencial clásico o a uno aprendido, con las mismas líneas [@ase2017]. Para aprender, empieza por él.

Una simulación completa tiene cuatro fases, y solo la última se vuelve número:

1. **Relajar**, para quitar fuerzas absurdas del comienzo.
2. **Calentar** con un termostato, poco a poco. El de Bussi y colaboradores da las fluctuaciones correctas [@bussi2007]; el que solo reescala las velocidades, no.
3. **Esperar** hasta que energía, presión y volumen dejen de derivar. Descártalo.
4. **Medir**, con barra de error que respete la memoria de la serie, como en {ch:uncertainty}.

## Ejercicios

1. ¿Cuántos pasos de 1 fs hay en 1 ns? A 50 pasos por segundo, ¿cuánto tarda?
2. En la pantalla, 0,005 unidades son 11 fs para el argón. ¿De dónde sale esa conversión? Usa masa 39,9 u, $\sigma = 0{,}34$ nm y $\varepsilon/k_B = 120$ K.
3. ¿Por qué un termostato muy fuerte estropea el coeficiente de difusión?

:::deep Respuestas
1. Un millón. 20 mil segundos, o 5,6 horas.
2. La unidad de tiempo es $\sigma\sqrt{m/\varepsilon} = 2{,}15$ ps.
3. Modifica las velocidades, y la difusión depende de cuánto tiempo se recuerdan a sí mismas. Mide con el baño débil o apagado.
:::

## Prueba lo que quedó

:::quiz
? Sin termostato, la energía total sube sin parar. ¿Qué pasó?
+ El paso es grande, o las fuerzas no son la derivada de la energía | Correcto.
- El sistema se calienta solo, es normal | Sin baño, la energía total tiene que quedarse quieta.
- Faltan átomos | No tiene que ver con el tamaño.
? Un potencial universal da una difusión bonita para tu material. Antes de publicar...
- corre más tiempo | Eso reduce la barra de error, no el error del modelo.
+ compara fuerzas con DFT en instantáneas de la propia simulación | Eso es.
- cambia la semilla aleatoria | Ayuda a la estadística, no a la física.
? ¿Por qué se descarta el comienzo de la simulación?
- Para ahorrar disco | El motivo es otro.
- Porque el paso todavía es grande | El paso es el mismo.
+ Porque todavía recuerda la posición inicial, que te inventaste | Sí.
:::
