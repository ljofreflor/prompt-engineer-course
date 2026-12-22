# El pollito azul · Curso 08, clase 1

Las imágenes de los experimentos de la [clase 1](../../../../src/content/slides/08-genai-llms/u01.ts). Los números corresponden a la edición de 99 láminas. Selecciona una imagen para verla en tamaño completo.

| [Tres cortes de «casa»](07-cajas-casa.png) | [Vecinos de una palabra](08-vecinos-palabras.png) |
| --- | --- |
| ![c, a, s, a en cuatro fichas, c y asa en dos, casa en una](07-cajas-casa.png) | ![El pollito agrupa casas, animales y vehículos](08-vecinos-palabras.png) |
| **Láminas 13–15.** ¿Qué cortes admite el vocabulario? La fila central es la codificación de «casa» sin espacio con `o200k_base`. | **Láminas 28–29.** ¿Dónde va «banco»? Las parejas sugieren asociaciones. Son ilustraciones, sin distancias medidas. |

| A · Tokenización | B · Posición en el contexto | C · Muestreo |
| --- | --- | --- |
| [![El pollito ensambla el importe con cuatro bloques](04-fichas-tokenizacion.png)](04-fichas-tokenizacion.png) | [![El pollito mira el comienzo del papel con una lupa mientras la estrella está en el centro](05-pista-en-el-centro.png)](05-pista-en-el-centro.png) | [![El pollito hace girar una ruleta de cuatro sectores desiguales](06-ruleta-muestreo.png)](06-ruleta-muestreo.png) |
| **Láminas 53–55.** ¿Cuántos dígitos ves y cuántas piezas tuvo que mover el pollito? | **Láminas 60–61.** ¿Qué cambiaría si moviéramos la estrella al principio o al final, manteniendo el largo del documento? | **Láminas 67–71.** ¿En qué se diferencia elegir siempre el sector más grande de hacer girar la rueda? |
| El tokenizador BPE de aula representa `$180.000` con cuatro piezas. Las dos piezas numéricas contienen seis dígitos en total. | La estrella sigue dentro de la ventana. Para comprobar si la posición influye, hay que mover la evidencia y comparar aciertos y citas. | Los sectores ilustran probabilidades distintas. Para calcular, usar la tabla de la lámina 68. En esa simulación la respuesta más probable copia el borrador. |

## Escenas anteriores

| [Márkov y Oneguin](00-markov-oneguin.png) | [Pollito en pana · El trigrama](01-ventana-trigrama.png) | [Memoria recurrente](02-maleta-recurrencia.png) | [Atención](03-hilos-atencion.png) |
| --- | --- | --- | --- |
| ![El pollito clasifica vocales y consonantes](00-markov-oneguin.png) | ![El pollito ve «ad» en ambas frases y duda entre «a» y «o»](01-ventana-trigrama.png) | ![Maleta del pollito como memoria](02-maleta-recurrencia.png) | ![Hilos con distintos grosores conectan al pollito con las pistas](03-hilos-atencion.png) |
