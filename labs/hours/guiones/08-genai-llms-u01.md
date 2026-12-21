# Guion 08/u01 · Arquitectura y comportamiento del transformer

Corpus: `labs/08/ordenes/oc-2041.json` (Andes Insumos, sintético, Ley 21.719). El guion dicta lo que ya está en la lámina. No agrega mecanismo, cifra ni respuesta que la presentación no muestre. La respuesta del chequeo se lee de la lámina; en vivo se puede pausar antes de esa línea.

Papers del syllabus, en este orden de bloque: Vaswani et al. 2017 (bloque 1); Jurafsky y Martin cap. 2 y Liu et al. 2024 (bloque 2); Jurafsky y Martin cap. 7 (bloque 3); Kaplan et al. 2020 y Hoffmann et al. 2022 (bloque 4). Referente del bloque 3, no paper: Karpathy, nn-zero-to-hero, clases 7–8 (https://github.com/karpathy/nn-zero-to-hero).

## Apertura — la escena antes de la cifra

Aún no se dice 225000. Primera lámina: «El contrato y la orden no coinciden» (Andes Insumos, OC-2041 sintética). Segunda: «OC-2041 opone el aprobado al subtotal impreso». Hay dos campos: el monto aprobado (solo resmas) y el subtotal impreso (suma el tóner no pedido). Finanzas firmó un extracto. Chequeo en lámina: el pago lo autoriza el monto aprobado.

- Apertura 5 min — escena y dos campos, sin la cifra.

Recién en «La línea no pedida arma el subtotal» aparecen las cifras del corpus: resmas 180000, tóner no pedido 45000, subtotal impreso 225000, total con IVA 267750. Chequeo: 225000 es el subtotal impreso; el contrato sigue en 180000.

## El mapa del curso (15 min)

Sección: «El mapa del curso».

- Créditos 5 min — «Estudiamos el modelo, no la plataforma»: 28 h lectivas, 92 autónomas, 4 créditos. Pipelines → AI.Ops; agentes → Prompt Engineering; topología → Diseño de Sistemas. OC-2041 se explica aquí. Chequeo: hoy no se elige nube ni proveedor.
- Evaluación 5 min — «El proyecto grupal pesa el 40%»: talleres 30% (Eval 1 = u03, Eval 2 = u05, Eval 3 = u06), escrito 25%, proyecto 40%, participación 5%. Asistencia 75% / 60% híbrida; atraso >15 min = inasistencia. Chequeo: pesa más el proyecto. Pide evidencia por campo, como en OC-2041.
- Puente 5 min — «Hoy la traza; el peso chileno vuelve después»: CLP, soberanía y abierto/cerrado en u04–u05. El lab es la traza del subtotal, no una cotización. Chequeo: un ranking no cierra la unidad.

## Unidad

Portada: «Cada token nuevo solo ve lo ya escrito».

- Tesis — «Sonar bien no prueba el campo». 225000 puede sonar a total y no ser el aprobado. Chequeo: la gramática no autoriza la firma.
- Al finalizar — «Al terminar nombras la causa»: autorregresión, tokenización y posición, decodificación (variabilidad y reproducibilidad), escalamiento. Chequeo: más parámetros no borran el prefijo.
- Contrato — «JSON válido puede mentir el monto». Un JSON con 225000 parsea y es el subtotal. Si no hay evidencia, null. Chequeo: el schema no absuelve el monto.

## Bloque 1 — El prefijo miente primero (60 min)

Fuente en lámina: Vaswani et al. 2017 (atención causal y máscara).

- Exposición 20 min — Dictar «El modelo solo continúa el prefijo» (autorregresión: un token, se añade, se repite; no es un índice). «El token emitido vuelve al contexto». «El decodificador no mira el futuro»: atención causal; el generativo es sólo decodificador; el encoder de NLP ve la secuencia entera. «La máscara apaga el futuro»: M pone −∞ en el futuro. «Alargar la orden no es lineal»: costo cuadrático. Chequeos ya escritos: el paso 2 no ve la orden completa; la temperatura no borra el «2»; atender al futuro no corrige lo emitido; M no muestra el dígito que falta; alargar no es gratis.
- Ejemplo 15 min — «Dos continuaciones, un solo prefijo»: A hacia 180000, B hacia 225000. Si sale «1» no cierra 225000; si sale «2» no cierra 180000. «Un «2» cierra en el subtotal»: el prefijo «El total aprobado es 2» ya no admite 180000. Chequeo: más VRAM no abre el futuro.
- Trabajo 20 min — «Lo ya emitido no se reescribe». Opciones A/B/C en la lámina. Respuesta: B. Lab «Anota el token que cambió el paso»: si el primer token es «2», la cifra condicionada es 225000.
- Cierre 5 min — Una frase que ya está en la lámina: regenerar o verificar fuera del lazo. La máscara no se corrige con memoria.

## Bloque 2 — La misma cifra, distinto costo (60 min)

Fuentes en lámina: Jurafsky y Martin cap. 2 (tokens); Liu et al. 2024 (posición). La caché reutiliza K y V; no es una sexta lectura.

- Exposición 20 min — «El modelo ve subpalabras, no el monto»: «$180.000» y «180000» son secuencias distintas; el conteo lo mide el lab, no se inventa. «El punto de miles parte la cifra»: el costo es en tokens. «La caché acelera y no resegmenta»: ventana llena no significa uso uniforme. «El centro del contexto rinde peor» y «La ventana larga no se usa pareja». Chequeos: no es temperatura; no se afirma «4 tokens más» sin tokenizador; vaciar la caché no elige el aprobado; el aprobado no va al centro; ventana larga no es uso uniforme.
- Ejemplo 15 min — «El aprobado no va al medio»: abrir con 225000 y esconder 180000 al medio invita a copiar el impreso. Tres posiciones, misma decodificación: inicio, centro, final. Si falla solo al centro, la causa es la posición.
- Trabajo 20 min — «La escritura cambió la secuencia». Respuesta: B, la tokenización. Lab «Cuenta tokens y mueve el aprobado»: al mover solo el aprobado cambia el acierto, no el vocabulario.
- Cierre 5 min — Segmentación y posición se registran por separado. Ninguna de las dos es temperatura.

## Bloque 3 — Temperatura no reescribe (60 min)

Fuente en lámina: Jurafsky y Martin cap. 7. Referente, dicho en la lámina y no como paper: Karpathy, clases 7–8, temperatura dentro del lazo.

- Exposición 20 min — «La temperatura reescala los logits»: alta aplana, baja concentra. «Más temperatura, más cola»: diversidad no es fidelidad al aprobado. «El schema no valida el campo»: top-p recorta la cola; un JSON con 225000 puede ser válido y falso. Chequeos: subir la temperatura no recupera 180000 si ya salió «2»; la cola no corrige el subtotal; el schema no prueba el campo.
- Ejemplo 15 min — «Dos temperaturas, el mismo prefijo»: desde «El total aprobado es 2» las dos corridas siguen desde «2». Cambia la dispersión, no el campo. «Cero no cierra la misma salida»: temperature = 0 no fija motor, plantilla ni empates. Si el folio cambia y no hay registro, todavía no hay causa.
- Trabajo 20 min — «Sin registro no hay atribución». Respuesta: B. Lab «Cinco pasadas, un control por vez»: anotar temperature, top_p, modelo y plantilla. Un folio distinto sin ese registro no se atribuye a la temperatura.
- Cierre 5 min — La temperatura no reescribe el monto aprobado ni cambia la tokenización.

## Bloque 4 — Escalar no borra el prefijo (60 min)

Fuentes en lámina: Kaplan et al. 2020 y Hoffmann et al. 2022. IsoFLOP de entrenamiento no es el costo de servir (u05).

- Exposición 20 min — «La pérdida escala de forma suave»: con cómputo fijo, Kaplan prioriza más parámetros y parar antes de converger. Esa ley no reescribe el prefijo de OC-2041. «Igual cómputo, otro reparto»: más parámetros dejan menos tokens de train; no es la factura de inferencia. «Modelo y datos escalan juntos»: Hoffmann escala parámetros y tokens a la par. Chequeos: la ley no promete leer el aprobado; el gráfico no es u05; más parámetros con el mismo cómputo no ganan si no crecen los tokens.
- Ejemplo 15 min — «El tamaño no absuelve el subtotal»: un modelo chico bien entrenado puede extraer el monto; copiar 225000 se reproduce en el chico y en el grande si el prefijo ya lo dijo. Chequeo: lo que no cura el tamaño es ese prefijo.
- Trabajo 20 min — «Más parámetros no borran el prefijo». Respuesta: A. Lab «La entrega es la traza, no el ranking»: causa etiquetada y 180000 con evidencia en el texto.
- Cierre 5 min — Lecturas: «Cinco papers, cuatro mecanismos». Karpathy no es la sexta lectura. Síntesis: «El criterio es el monto con evidencia». Cierre: «La línea base es la traza». Lo que sigue es otra señal de entrenamiento, no un truco de decodificación.
