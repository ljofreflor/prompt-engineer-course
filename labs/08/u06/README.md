# Taller 3. ¿Qué modelo elegirías para el dominio?

Compara dos candidatos sobre los mismos documentos reservados. La unidad de análisis es el documento. Conserva la respuesta original y el texto consultado. Las dos demostraciones siguientes sirven para practicar y quedan fuera de la estimación final.

## 1. Reproducir las comprobaciones

Desde la raíz, con Python 3.10 o posterior, ejecuta `make lab-08-u06` o el primer comando de esta secuencia. Los informes se imprimen y `--salida` guarda una copia.

```bash
python3 labs/08/u06/evaluate.py --salida labs/08/runs/u06-eval-report.json
python3 labs/08/u05/measure_inference.py --output labs/08/runs/u05-inference.json
python3 labs/08/u06/evaluate.py --u05 labs/08/runs/u05-inference.json \
  --repeticion 1 --salida labs/08/runs/u06-transferencia.json
python3 -m unittest discover -s labs/08/u06/tests -v
```

El atajo `make lab-08-transferencia` genera una simulación nueva de U5 y guarda la comparación en `labs/08/runs/u06-transferencia.json`. Para evaluar una medición propia usa directamente `--u05` con la ruta de esa medición. Guarda las corridas propias con nombres distintos a los del ejemplo.

El [ejemplo de U6](demo.json) contiene seis documentos, dos variantes de control y cuatro pares de preferencias preparadas. A acierta 3/6 y B 5/6. Solo B acierta en d2, d3 y d6. Solo A acierta en d4. La diferencia B menos A es 2/6. La lectura es descriptiva.

En la **transferencia de U5**, A designa el documento completo y B el recorte del mismo modelo. Fija de antemano una repetición, por defecto la primera. El informe conserva la entrada, la salida literal, la evidencia y la cobertura de cada candidato. En la simulación A conserva 3/3 y B 2/3. Busca `orden-02` (OC-073). El recorte omite $21.800 y el modelo se abstiene. Encontrarás `recuperacion` en el error de sistema y `monto` en `abstenciones_ante_omision`. En OC-109 el monto es ilegible desde el origen y abstenerse es un acierto. Repite con una corrida real de U5. Cada repetición usa los mismos documentos.

## 2. Construir y reservar la muestra

1. Declara tarea, umbral y daño crítico. Propón dos casos que podría ocultar un promedio público, por ejemplo emisión frente a recepción y total ilegible con una cotización visible. Registra cómo muestreas cada estrato. Si sobrerrepresentas casos difíciles, presenta resultados por estrato y declara qué población describe el promedio.
2. Dos personas etiquetan por separado el piloto antes de ver respuestas. Cada ficha registra ID, campo, etiqueta, fragmento, persona y versión de rúbrica. Guarda ambas fichas originales. En una tercera columna anota la decisión final y la razón. Para un monto ausente identifica el tramo inspeccionado y justifica la abstención.
3. Fija la rúbrica, la partición y los dos candidatos. Mantén las variantes de la misma orden en su grupo. Aparta plantillas completas si deseas medir generalización a estilos nuevos. Solo ahora abre los reservados. Si ajustas el modelo tras ver sus errores, consigue otros documentos para la prueba final.

### ¿Cuántos documentos independientes?

Cada par aporta una diferencia D de +1, 0 o −1 según acierte solo B, ambos o ninguno, o solo A, respectivamente. Llama q a la frecuencia de resultados discordantes y δ a la mejora mínima que justifica cambiar. Como D² vale 1 en los pares discordantes, la varianza de D es q menos el cuadrado de su media y está acotada por q.

Para un **cálculo orientativo** con nivel bilateral del 5 % y potencia del 80 %, usamos la aproximación normal y sustituimos ambas varianzas por q. Redondea hacia arriba `(1,96 + 0,84)² × q / δ²`. Con 20 discordancias en 100 pilotos y una mejora de diez puntos porcentuales, q = 0,20 y δ = 0,10. Se proyectan 157 documentos nuevos. Con q = 0,30 se proyectan 236. Son supuestos ilustrativos. Los seis documentos del ejemplo no estiman q con precisión.

Informa los conteos del piloto, una alternativa para q y el tamaño factible. Si q es cero en un piloto pequeño, amplíalo o justifica un supuesto positivo. Una mejora δ requiere q al menos igual a δ. Si hay pocos pares discordantes o dependencia entre órdenes, revisa la aproximación mediante simulación o un análisis pareado acorde con el agrupamiento. Cuando corresponda, añade un intervalo para la media de D remuestreando documentos completos o grupos independientes. Explica sus límites.

## 3. Auditar las decisiones

Usa la estructura de `demo.json`. Cada caso tiene ID único, texto, etiqueta de referencia y predicciones A y B. El formato base exige exactamente `folio`, `fecha` y `monto`, cadenas o `null`. Indica fecha ISO y monto en pesos sin separadores. Cuando uses las salidas de U5 conserva la cuarta clave `evidencia`, con las mismas tres claves y sus citas literales. Para exigirla en otros casos utiliza `"exige_evidencia": true`. Si cada modelo vio un texto distinto, conserva `entradas` por candidato y documenta el cambio. Con `--u05` el evaluador recupera el protocolo y verifica automáticamente los recortes registrados.

- Revisa `formato_valido`, `valor_correcto`, `cita_coincide` y `faltas_de_recuperacion`. Que una cita aparezca literalmente solo comprueba su presencia. Una persona debe comprobar que justifica el significado del campo. Un valor erróneo y una omisión de recuperación pueden coexistir.
- Para el juicio de explicaciones, pide a dos personas una preferencia independiente por par. Evalúa si cada explicación identifica el campo y lo justifica con una cita pertinente. Conserva el empate cuando ambas cumplen en igual medida. Calcula acuerdo y kappa antes de resolver diferencias. Para campos con valor exacto, prevalece la etiqueta contrastada con la fuente.
- Solicita además un juicio real en conversaciones independientes con las mismas explicaciones en orden A/B y B/A. Puedes usar la instrucción siguiente.

> Según el documento y el campo solicitado, elige la explicación que identifica el campo correcto y justifica su valor o su abstención con una cita pertinente. Si las dos cumplen en igual medida, declara empate. Responde primera, segunda o empate y cita el fragmento decisivo. No premies la extensión.

Registra el modelo juez, la versión, la configuración, ambas respuestas originales y la instrucción. Pasa de posición a identidad antes de escribir `juez_AB` y `juez_BA`. Si gana «primera» en ambos órdenes, se registran A y B. Repite para investigar variación entre ejecuciones. Prueba también explicaciones de extensión similar y oculta la autoría. Si no hay juez disponible, registra la comprobación pendiente y conserva las fichas humanas.

Cada fila de `preferencias` enlaza `id`, `campo` y `fragmento` con `humano_1`, `humano_2`, `juez_AB` y `juez_BA`. El ejemplo conserva las cuatro decisiones. Las personas coinciden 3/4 y el acuerdo esperado es 0,375, por lo que κ = 0,60. En d4 una persona elige A y otra empate. La fecha de emisión es el 15 de julio y el día 18 corresponde a la recepción. En d2 cambia el veredicto del juez al invertir el orden. Explica cada caso con la fuente.

## 4. Prueba de transferencia y entrega

```bash
python3 labs/08/u06/evaluate.py --archivo casos-reservados.json \
  --salida labs/08/runs/u06-reservados.json
```

El programa puntúa predicciones existentes. Obtén primero las respuestas de ambos candidatos y guárdalas sin correcciones. Registra modelo, versión, instrucciones y parámetros en `protocolo`. Agrega una variante que cambie solo el formato y otra que cambie solo el monto. Usa `variante_de` y `campo_control`. El informe las excluye de la tasa principal. Distingue si el valor cambió cuando correspondía y si el nuevo valor es correcto.

Entrega conjunto versionado y partición, rúbrica, tamaño justificado, dos fichas humanas, veredictos reales en ambos órdenes, informe JSON y análisis de errores con citas. Explica un desacuerdo o documenta el acuerdo si nadie discrepó. Recomienda un candidato, señala un límite y describe qué resultado modificaría la decisión.
