---
lead: La persona que más va a necesitar rehacer tu cálculo eres tú, dentro de seis meses, con un revisor esperando. No recuerda nada. Todo en este capítulo es un favor para ella.
- organizar una carpeta que se explique sola
- usar git con cinco comandos
- publicar datos con un DOI
- escribir lo que otra persona necesita para rehacerlo
---
## El tamaño del problema

En 2016 la revista *Nature* preguntó a unos 1500 científicos si alguna vez habían intentado, sin éxito, repetir un experimento. La mayoría dijo que sí [@baker2016]. En cálculo debería ser fácil: la computadora no tiene días malos. No lo es, porque el artículo dice "usamos PBE", y no dice la versión, el pseudopotencial, la malla y el archivo.

## Una carpeta que se explica sola

Estas reglas vienen de dos guías cortas, escritas por gente que ya perdió datos [@sandve2013; @wilson2017]:

```
cintas/
LEEME.md          la pregunta, quién lo hizo, cómo rehacerlo
datos/brutos/     lo que dio el programa, nunca editado
datos/limpios/    tablas hechas por los scripts
scripts/          01_calcular, 02_tabular, 03_figuras
figuras/          generadas, nunca retocadas a mano
texto/
```

1. **El dato bruto es sagrado.** Ningún programa escribe encima.
2. **Cada número del artículo sale de un script.** Nada de copiar de la pantalla a la hoja de cálculo.
3. **Nombres que se ordenan:** `2026-12-31_agnr13_e+02.csv`, y no `final_ahora_si2.csv`.
4. **¿Usaste números al azar? Guarda la semilla.**

## El cuaderno

Un archivo de texto, una entrada por día, cuatro líneas: qué intenté, qué esperaba, qué salió, qué haré mañana. La segunda línea es la más importante. Escrita antes, convierte un número extraño en un descubrimiento o en un error. Escrita después, no vale nada.

## Git en cinco comandos

**Git** guarda fotografías de tu carpeta, con fecha y un recado. Se puede volver a cualquiera.

```
git init                              # una vez, en la carpeta
git add scripts LEEME.md              # lo que entra en la foto
git commit -m "malla 12 convergida"   # toma la foto
git log --oneline                     # lista las fotos
git push                              # manda una copia a GitHub
# solo la primera vez, antes del push: une la carpeta al repositorio creado en el sitio
git remote add origin URL && git push -u origin HEAD
```

Una foto por idea, con un recado que diga **por qué**. Los archivos enormes quedan fuera, en un repositorio de datos. Contraseñas y claves nunca entran: lo que fue a GitHub una vez debe tratarse como público.

## Publicar los datos

En 2016, un grupo grande resumió lo que los datos necesitan para servir a otros: poder ser **encontrados**, **accedidos**, **combinados** y **reutilizados**. En inglés las iniciales dan FAIR [@wilkinson2016]. En la práctica:

:::steps Del repositorio al DOI
1. Elige formatos abiertos: CSV, JSON, CIF, texto.
? Un archivo que solo abre en un programa de pago muere con él.
2. Escribe en el LEEME qué es cada columna, con su unidad.
? ¿"gap" en eV? ¿directo o el menor? ¿en qué k?
3. Pon una licencia.
? Sin ella, nadie puede reutilizar, aunque tú quieras.
4. Deposita en **Zenodo** y cita el DOI en el artículo.
? Lo mantiene el CERN, es gratuito, acepta 50 GB por registro, y el archivo publicado ya no cambia: una corrección se vuelve versión nueva [@zenodo].
:::

:::vello El archivo del proyecto es el método
En la IDE, **Proyecto > Guardar en YAML** guarda estructura, modelo, malla y estudios en un texto de pocas líneas. Pon ese archivo en el repositorio y cita la versión que aparece en **Ayuda**. Quien abra el archivo rehace tu cuenta con un botón. Los programas en VelloScript van junto, en la carpeta de scripts [@vellotb].
:::

## La sección de métodos que funciona

Prueba simple: ¿un colega rehace el primer punto del gráfico solo con lo que está escrito? Para DFT eso pide programa y versión, funcional, pseudopotencial con nombre de archivo, corte, malla, smearing con su anchura, criterio de fuerzas, celda y vacío. Para tight binding: orbitales, parámetros con la fuente, alcance, ley con la distancia, lo que se despreció.

## Ejercicios

1. Abre una carpeta tuya de hace un año. ¿Podrías rehacer hoy la figura principal? ¿Qué falta?
2. Pide a un colega que rehaga tu primer cálculo solo con el LEEME. Anota cada pregunta que haga.

## Prueba lo que quedó

:::quiz
? Encontraste un valor equivocado en un dato bruto. ¿Qué hacer?
- Corregirlo en el archivo | Nadie sabrá que hubo corrección.
+ Dejar el archivo, y excluir el punto en el script, con un comentario que diga por qué | Correcto.
- Borrar el archivo | Nunca.
? "Los datos están disponibles previa petición a los autores." ¿Es esto reproducible?
- Sí, basta con pedir | Los autores cambian de correo, de empleo y de tema.
+ Poco: un DOI no depende de que alguien responda | Eso es.
- Solo en experimentos | Vale también para cálculos.
? ¿Qué recado de commit ayuda más?
- "cambios" | ¿Cuáles?
- "versión final" | No lo será.
+ "vacío de 10 a 15 Å: el gap cambió 4 meV" | Sí. Qué, por qué y cuánto.
:::
