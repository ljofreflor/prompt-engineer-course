# Clase 1 · ¿Cuánto pasado necesitamos para predecir el futuro?

Una orden de compra ofrece tres cifras plausibles. Guarda por separado la cifra que crees que continuaría el texto y la que autoriza el documento. Al final tendrás que explicar por qué pueden diferir. Todos los textos son sintéticos.

**Antes de abrir los resultados**, prepara la [hoja de trabajo](hoja.md). La [guía autónoma](prelectura.md) incluye el diagnóstico previo, la lectura y el mapa del curso. El [cuaderno](clase1.ipynb) y la terminal usan los mismos módulos. Puedes completar toda la práctica desde la terminal.

## Preparación autónoma

Python 3.10 o posterior y una copia de `labs/08/u01/` junto a `labs/08/ordenes/oc-2041.json`. Sin paquetes de Python adicionales, red, credenciales, GPU ni servicios. Desde la raíz del repositorio o del paquete de alumnos, comprueba el entorno antes de la clase.

```bash
python3 --version
python3 labs/08/u01/laboratorio.py comprobar
```

En Windows escribe `python` en lugar de `python3` en todos los comandos de esta guía. Si no responde, prueba con `py`.

La demostración completa se reproduce con `python3 labs/08/u01/laboratorio.py`. En el repositorio, `make lab-08-u01` es equivalente y `make test-08-u01` comprueba el solucionario. Úsala **después** de hacer tus predicciones. Para trabajar en clase ejecuta una etapa a la vez, según la tabla. Si usas Jupyter, abre el cuaderno en su propia carpeta o desde la raíz. No necesita internet una vez instalado el entorno de cuadernos.

| Reloj | Añade la etapa a `python3 labs/08/u01/laboratorio.py` | Acción y evidencia |
|---|---|---|
| 17:00–17:36 | `inicio` | Vota sobre la orden, cuenta pares y compara dos historias con el mismo final. |
| 17:36–18:00 y 18:15–18:35 | `atencion` | Predice antes de revelar la traducción. Dibuja la máscara y calcula la fila después de la pausa. Contrasta tres ejecuciones. |
| 18:35–18:50 | `a` | Cuenta dígitos, calcula el costo y prueba una copia con y sin recorte. |
| 18:50–19:15 | `b` | Mueve la misma pista y elige un orden según los aciertos y citas. |
| 19:15–19:55 | `c` | Calcula el núcleo, evalúa tres configuraciones y audita el JSON. |
| 19:55–20:15 y 20:30–20:45 | `escala` | Compara dos planes y justifica una medición para decidir. |
| 20:45–21:30 | `pilotos` | Aplica tu configuración a los tres documentos, intercambia tablas y resuelve un caso individual. |

Son **240 minutos lectivos**. Las pausas van de 18:00 a 18:15 y de 20:15 a 20:30. En modalidad híbrida, cada pareja comparte la hoja y alterna quién ejecuta y quién cuestiona la conclusión. Trabajo formativo.

## ¿Qué hizo perder la pista?

En la lámina 7 cuenta los pares que empiezan en C y en V. ¿Qué fracción de cada grupo termina en V? Compara ПРАВИЛ con АИПРВЛ. La etapa `inicio` guarda los dos recuentos y reconstruye las frecuencias de la lámina 9 en `oneguin_1913`. Usa los recuentos publicados por [Márkov, traducción de 2006, pp. 594, 596 y 597](https://www.alpha60.de/research/markov/DavidLink_AnExampleOfStatistical_MarkovTrans_2007.pdf#page=6). Son 19.999 pares en 20.000 letras. No se requiere descargar la novela.

Pasa a «La orden fue aprobad_» y «El pago fue aprobad_». Las dos terminaciones son vocales y las dos vienen detrás de «ad». Para decidir la letra tuviste que volver al sujeto. En la orden de compra la pista que importa cambia. Ahora necesitas distinguir «autorizada» de «subtotal». Anota tu predicción antes de mirar cada resultado y conserva el primer intento.

## ¿Qué se conserva al juntar dos piezas?

Ejecuta `python3 labs/08/u01/representaciones.py` o usa el cuaderno. Examina `casa.json`, una muestra de doce textos medida con `tiktoken` 0.14.0 y `o200k_base`. El programa funciona sin esa biblioteca. Los vectores y puntajes del ejercicio son didácticos.

1. Predice los IDs de `"casa"`, `"Casa"` y `" casa"`. Anota si se trata de una o varias piezas. Verifica el efecto de mantener un espacio real en lugar de la cadena vacía.
2. Compara las listas de `comparar()`. ¿En qué orden aplicaste la concatenación y la tokenización? ¿Reconstruir el mismo texto obliga a que coincidan las sumas de vectores?
3. Usa `aprendizaje(1)`. Recalcula el primer paso según la [guía](prelectura.md) y cambia el objetivo a gris con `paso((0, 0), objetivo=1)`. ¿Qué se invierte?

Para contrastar los datos con el tokenizador real, desde `labs/08/u01` y con `tiktoken` instalado ejecuta `python3 -c "import representaciones as r; r.verificar_tokenizador()"`. Solo esta comprobación opcional puede requerir red para obtener el vocabulario.

## Dos predicciones para una orden

Lee solo el campo `texto` de [OC-2041](../ordenes/oc-2041.json). Anota el fragmento que autoriza la cifra. Después trabaja con esta reconstrucción de aula, separada del original.

> Se aprobaron $180.000 para las resmas y, tras revisar el tóner, el subtotal y el IVA, el monto aprobado fue ___

Sustituye solo el primer monto por $225.000. Un trigrama predice la pieza siguiente a partir de las dos últimas. Inspecciona la tabla entrenada con tres ejemplos «fue $180.000», «fue $180.000» y «fue $225.000». Compara el sufijo antes y después de escribir el signo de pesos. ¿Qué puede saber el trigrama y qué puede justificar un lector de la orden?

## ¿Cómo se predice sin conocer la palabra siguiente?

En la lámina 34 conserva el español «orden aprobada». En «1. Mezclar», anota qué estado de entrada tiene más peso y predice una palabra. Pulsa «1. Revelar» y luego «2. Mezclar». Dibuja qué información interviene al calcular los nuevos pesos. ¿Qué parte de la traducción ya está escrita? Anota la segunda predicción antes de pulsar «2. Revelar». Compara las dos mezclas con el resumen fijo.

## De la consulta a la combinación

En las láminas 41 y 42 vuelves a OC-2041. Cada pista se representa con una clave y un valor. El subtotal tiene clave 0 y valor 4. La aprobación tiene clave ln 2 y valor 10. Son números inventados para representar una señal interna de la red. El resultado de la mezcla tampoco es un precio.

Conserva las pistas y cambia la consulta. Con 1 buscas la aprobación, con −1 el subtotal y con 0 no favoreces a ninguno. Multiplica la consulta por cada clave, toma las dos exponenciales, divide cada una por la suma y combina los valores con esos pesos. ¿Cómo cambia la mezcla? Comprueba tu explicación en `consulta_oc` del registro de `inicio`. Conserva la salida 8. En el paso siguiente las dos líneas quedan iguales y se agrega una tercera.

Usa [mecanismos.py](mecanismos.py). La tercera posición es la respuesta, que al entrenar ya está escrita. Tapa lo que queda a la derecha de la segunda. Con consulta 1, dimensión 1, claves 0, ln(2), 9 y valores 4, 10, 100, exponencia las afinidades visibles, divide por la suma y combina valores. Anota tu predicción antes de la pausa. Al volver, contrasta con Python.

1. Corre la fila original. Cambia únicamente el tercer valor a 1.000. Restaura 100 y desactiva la máscara. Con la máscara puesta, prueba también la consulta −1. Copia el código que corriste y registra pesos y salidas. Explica por qué la referencia coincide con las dos líneas anteriores.
2. Permuta juntos los dos primeros pares clave–valor con consulta fija. Prueba otra vez con un sesgo de ln(2) en la segunda columna. Es una intervención artificial, diferente de la señal sinusoidal de 2017.
3. Repite la permutación en la fila 1. Identifica qué par pertenece ahora al conjunto visible. ¿Hasta dónde alcanza la equivalencia que observaste en la fila 2?

## A · ¿Cuántas unidades cobran y cuántas cifras hay?

`UAI-bytes-0-v1` asigna a cada byte UTF-8 su ID. `UAI-bytes-64-v1` aprende 64 fusiones BPE, en el corpus didáctico fijado en el código. Ambos separan palabras, grupos de hasta tres dígitos y signos antes de fusionar, sin unidades especiales. Una pieza incompleta se imprime en hexadecimal. Se reconstruyen los bytes juntos antes de volver al texto.

Contrasta folio, fecha, $10.450, $10.540, $180.000, $225.000, 180000, español y términos técnicos. Registra IDs, piezas y el caso en que contar piezas numéricas falle al contar dígitos. Busca también un empate. Para mil copias del campo `texto` de OC-2041 usa una tarifa ficticia de 2 CLP por mil tokens de entrada. Excluye la consigna, la respuesta y cualquier descuento. Un costo menor en este ejemplo no permite inferir calidad de un modelo ni una tarifa para todo el español.

**Prueba de copia.** Con los mismos tokenizadores, lee dos órdenes breves equivalentes en español e inglés. En ambas el total aprobado va al final, con la misma cifra y puntuación. Un lector literal copia una cifra solo si ve la etiqueta, el importe y el punto final. Conserva los primeros 48 tokens y repite sin recorte. Para cada versión registra longitud, último fragmento visible y acierto. ¿Cambió el costo, se perdió el dato o se leyó mal un número visible?

El límite de 48 es una condición elegida para el ejercicio. El corpus de las fusiones está en español. Dos frases y una regla de copia permiten estudiar este recorte. Para hablar del desempeño de un modelo en un idioma harían falta muchas órdenes comparables y respuestas del modelo.

## B · ¿Qué cambia al mover la pista?

En A el recorte podía eliminar la prueba. Ahora toda la entrada cabe. Usamos otra orden, P01, para comprobar si la ubicación de la aprobación importa aun cuando esté disponible. En [documentos.py](documentos.py), P01 ampliado tiene cinco bloques. Se mueve solo «Total aprobado $10.540.» al primero, tercero y quinto. Folio, fecha, borrador y copia de archivo mantienen su orden relativo. Se antepone la misma consigna. Antes de comparar, verifica con `Counter` el multiconjunto de IDs de la entrada completa. La igualdad de longitudes o de conjuntos sin multiplicidad sería insuficiente.

Compara un lector que solo consulta los extremos con otro que recorre los cinco bloques. Ambos buscan la etiqueta literal. Registra por posición el monto exacto, si la cita lo respalda y los casos sin respuesta. Un empate también cuenta. Explica qué parte del efecto estaba programada. Propón dónde pondrías la aprobación, qué harías si las posiciones empatan y qué prueba te haría cambiar el diseño.

## C · ¿Qué puede cambiar el muestreo?

Los cuatro puntajes de partida son logaritmos naturales de 0,60, 0,25, 0,10 y 0,05. Para (T, p) igual a (1, 0,80), (2, 0,80) y (1, 0,90), anticipa primero los candidatos. Compara cada variante con la primera. Divide los puntajes por T, normaliza con softmax, ordena, conserva el prefijo mínimo que alcance p y vuelve a normalizar. Comprueba la suma y contrasta con escoger el máximo.

En el simulador cada candidato representa una **continuación completa** para aislar el muestreo. Un generador real decide token a token. A toma la primera cifra monetaria, B busca «Total aprobado», C se abstiene y D contesta en prosa. A y B pueden producir el mismo texto. `--regla etiqueta` hace que A también verifique la etiqueta. No cambia los puntajes. En cada configuración se reutilizan las semillas 0, 1 y 2. Fijar la semilla controla esta secuencia pseudoaleatoria en el mismo entorno. En un servidor pueden cambiar el modelo, el orden de operaciones o el muestreador.

Cuenta por separado las salidas distintas y los aciertos exactos de monto sobre tres intentos en P01. Una respuesta idéntica tres veces podría repetir el borrador tres veces. Elige una configuración para copiar y otra para proponer titulares. Justifica qué riesgo aceptas en cada tarea.

## Escalamiento

Calcula ambos productos con seis operaciones por parámetro y token. En `escala`, lee la curva de pérdida estimada en nats por token entre 0,5 y 4 mil millones de parámetros. Para cada tamaño se elige el número de tokens que mantiene el presupuesto de entrenamiento. Se evalúa la ecuación 10 del [apéndice D.2 de Hoffmann et al.](https://arxiv.org/pdf/2203.15556) con los coeficientes publicados y redondeados. Es una reconstrucción del ajuste. No se entrenó ningún modelo. Separa la hipótesis de pérdida, el costo de servir y el acierto en órdenes.

## Casos piloto

Etiquetas compartidas **para calibrar**. Mantén aparte los documentos reservados del proyecto. Copia literalmente los datos y usa la fecha del documento. En OC-2041 es la fecha de emisión.

| Caso | Documento | Folio esperado | Fecha esperada | Monto esperado |
| --- | --- | --- | --- | --- |
| P01 | Folio F-018. Fecha 07/06/2027. Borrador $10.450. Total aprobado $10.540. | F-018 | 07/06/2027 | $10.540 |
| P02 | Fecha 14/06/2027. Referencia anterior F-018. Folio F-020. Total aprobado $21.000. | F-020 | 14/06/2027 | $21.000 |
| P03 | Folio F-023. Fecha 05/07/2027. Monto solicitado $7.940. En revisión. | F-023 | 05/07/2027 | `null` |

### Si no puedes ejecutar la demo

Audita estas tres salidas de aula sin conexión. Corresponden a P01, P02 y P03, en ese orden. Anota por separado sintaxis, esquema, valores y respaldo. Para una ausencia comprueba el documento entero. Es una práctica manual de corrección. Registra las repeticiones del laboratorio cuando puedas ejecutarlo.

```text
{"folio":"F-018","fecha":"07/06/2027","monto":"$10.450"}
El folio es F-020, la fecha es 14/06/2027 y el total es $21.000.
{"folio":"F-023","fecha":"05/07/2027","monto":null}
```

### Consigna común

```text
Extrae el folio, la fecha y el total aprobado del documento.
Devuelve únicamente un objeto JSON con las claves folio, fecha y monto.
Copia los valores textuales. Para un campo ausente, devuelve null.
Documento:
[documento]
```

### Línea base y revisión

```bash
python3 labs/08/u01/laboratorio.py pilotos --temperatura 1 --top-p 0.8 --semilla 0
python3 labs/08/u01/laboratorio.py pilotos --temperatura 1 --top-p 0.8 --semilla 0 --regla etiqueta
```

Elige tus parámetros. Para la referencia voraz añade `--voraz`, que ignora T y p al elegir. Revisa los archivos en la ruta impresa de `sandbox/` o usa `--salida` con una carpeta nueva. Cada corrida tiene un `registro.json`. Pilotos añade `linea-base.csv`, nueve filas con caso, repetición, configuración, versión, salida, validez, campos y citas. Importa las columnas de texto como texto. La cita la busca el evaluador en la fuente, no la generó el modelo. Las reglas literales solo se validaron en estas plantillas. Una abstención requiere examinar el documento completo, incluso si dice «En revisión».

Intercambia la tabla, explica un error con dos hipótesis y ensaya un solo cambio. Conserva la predicción previa, la prueba, el código y tu decisión para U2. Termina individualmente con el documento nuevo que entrega el docente.

## Variante opcional con LM Studio en el Mac

Usa únicamente los documentos sintéticos. Carga un modelo local y habilita su servidor en el puerto 1234. Especifica el identificador real, revisión de pesos, cuantización, plantilla y versión del motor. La prueba documental se limita a `127.0.0.1`.

```bash
export OPENAI_MODEL="identificador-local"
export REVISION="pesos, cuantización, plantilla y versión del motor"
python3 labs/08/u01/modelo_local.py --etapa b --version "$REVISION"
python3 labs/08/u01/modelo_local.py --etapa c --version "$REVISION"
python3 labs/08/u01/modelo_local.py --etapa pilotos --config 1 --version "$REVISION"
python3 labs/08/u01/run_decode_probe.py
```

B repite tres veces por posición. C repite por piloto y por las tres configuraciones. En pilotos elige 1, 2 o 3 según el orden de C. Registra respuestas distintas y tasas con denominador, aunque empaten o contradigan la hipótesis. Confirma la configuración efectiva en el servidor. Para atribuir un efecto de posición en el modelo real, exporta los IDs con la plantilla del motor y compara sus frecuencias. El cliente verifica IDs del tokenizador de aula y reporta longitudes disponibles del servidor. Sin esos IDs reales, la comparación queda exploratoria.

El último comando conserva el [sondeo original](run_decode_probe.py) de una frase con cinco muestras por temperatura. Su [corrida histórica](../runs/u01-decode-lmstudio-gemma4.json) corresponde a esa frase. Usa la ruta Python sin servidor si el modelo no está disponible.

## Material de referencia

[Índice y lecturas por actividad](prelectura.md#material-de-referencia)
