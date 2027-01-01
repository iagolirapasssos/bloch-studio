---
lead: El artículo no es un informe de lo que hiciste. Es un argumento para convencer a una persona cansada e inteligente de que algo es verdad. Escribir es donde se descubre que todavía faltaba pensar.
- escribir en el orden que funciona, que no es el de la lectura
- construir un resumen de cinco frases
- montar el archivo en LaTeX
- cortar lo que no sirve
---
## Empieza por el final

George Whitesides, químico de Harvard, enseña a su grupo a escribir el esquema del artículo al **comienzo** de la investigación, y no al final [@whitesides2004]. Un esquema con la pregunta, las figuras que la responden y los huecos entre ellas dice qué cálculo hacer mañana.

:::steps El orden de escribir
1. **Una frase.** ¿Qué se sabe ahora que no se sabía?
? Si tienes dos, quizá sean dos artículos.
2. **Las figuras**, en el orden de la historia, con leyendas completas.
? De tres a cinco bastan para un primer artículo.
3. **Resultados.** Un párrafo por cada cosa que muestra la figura.
? Di lo que se ve, con número, y solo después lo que significa.
4. **Métodos.** Copia del cuaderno mientras te acuerdas.
? La lista está en {ch:reproducible}.
5. **Discusión**, y después **introducción**.
? Solo ahora sabes qué hace falta presentar.
6. **Resumen y título**, al final.
? Son las partes más leídas. Dedícales un día entero.
:::

## Contexto, contenido, conclusión

Brett Mensh y Konrad Kording resumen la estructura de cualquier cosa bien escrita en tres tiempos: **contexto, contenido, conclusión**. Vale para el artículo, para la sección y para el párrafo [@mensh2017]. La primera frase dice de qué se trata, el medio trae lo nuevo, y la última dice qué llevarse.

La introducción tiene cuatro párrafos posibles: por qué importa el tema; lo que ya se sabe, con citas; **lo que falta**; lo que hace este trabajo y lo que encontró. No guardes el resultado para el final. No es una novela policíaca.

:::check Un resumen de cinco frases
Con el proyecto de {ch:project}: **(1)** Las cintas estrechas de grafeno tienen un gap que depende de la anchura. **(2)** Ya se sabe que los saltos entre vecinos explican la forma de la respuesta al estiramiento; falta medir el error del modelo más simple y hallar el menor arreglo. **(3)** Calculamos el gap de cintas armchair de 12, 13 y 14 filas entre −8% y +10% de deformación con un tight binding de un orbital. **(4)** El gap sube y baja en zigzag, y, con enlaces de borde 12% más fuertes, los extremos caen a menos de 1,6% de deformación de los valores publicados con DFT. **(5)** El modelo sirve para elegir anchuras antes de un cálculo caro.
:::

## Frases que aguantan peso

| en vez de | escribe |
| --- | --- |
| "excelente concordancia" | "diferencia máxima de 0,07 eV" |
| "es bien sabido que" | la afirmación, con la fuente |
| "se observó que el gap disminuye" | "el gap disminuye 150 meV por cada 1%" |
| "por primera vez" | nada, o "no encontramos trabajo anterior" |
| "prueba que" | "es compatible con", "sugiere" |

El inglés es la lengua de los artículos, y tu primera versión puede ser en español. Las frases cortas se traducen bien y se revisan bien.

## El archivo

En física se usa **LaTeX**. Escribes texto con comandos, y el programa se ocupa de la numeración, las citas y las fórmulas. La plantilla de la American Physical Society se llama REVTeX:

```
\documentclass[aps,prb,reprint]{revtex4-2}
\usepackage{graphicx}
\begin{document}
\title{Strain-driven gaps in armchair graphene nanoribbons}
\author{Your Name}
\affiliation{Your University, City, Country}
\begin{abstract} Five sentences. \end{abstract}
\maketitle
The gap closes near $\varepsilon = 6\%$ (Fig.~\ref{fig:gap}), against
7.3\% in density functional theory~\cite{sun2008}.
\begin{figure} \includegraphics[width=\columnwidth]{gap.pdf}
\caption{\label{fig:gap} Gap against strain.} \end{figure}
\bibliography{refs}
\end{document}
```

Zotero exporta el `refs.bib`. **Overleaf** compila en el navegador, sin instalar nada.

:::vello Un borrador de métodos
La pestaña **Artículo** escribe métodos, ecuaciones, parámetros, resultados y límites **a partir de lo calculado**, en tres idiomas, y exporta en REVTeX con las figuras y las referencias de los parámetros. Úsala como lista de comprobación: si algo está ahí y no en tu texto, lo olvidaste. La introducción, la discusión y las conclusiones son tuyas: el programa no sabe por qué hiciste la pregunta [@vellotb].
:::

## Cortar

Espera dos días. Imprímelo. Léelo en voz alta: donde tú tropiezas, el lector se cae. Para cada párrafo, pregunta qué se pierde sin él. Después pide a alguien ajeno al tema que te cuente el artículo. Lo que la persona cuente es lo que está escrito, no lo que quisiste decir.

## Ejercicios

1. Escribe las cinco frases del resumen de {ch:vellotb-paper}, sin abrir el resumen original. Después compara.
2. Arregla: "Los resultados muestran claramente una buena concordancia con la literatura."

:::deep Una salida para la segunda
"Los gaps difieren como máximo 0,07 eV de los de Sun y colaboradores, para las tres anchuras." Quién, cuánto, en qué casos.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué se escribe primero?
- El resumen | Resume algo que todavía no existe.
+ La frase central y las figuras | Correcto.
- Las referencias | Vienen con el texto.
? ¿Dónde contar el resultado principal por primera vez?
+ En el título o en el resumen | Eso es.
- En la conclusión, para crear suspense | El lector ya se fue.
- En el material suplementario | Casi nadie lo abre.
? Un párrafo bonito no ayuda al argumento. ¿Qué hacer?
- Dejarlo, costó trabajo | El trabajo fue tuyo; la atención es del lector.
- Moverlo a la introducción | Ahí también estorba.
+ Cortarlo, y guardarlo en otro archivo | Sí.
:::
