# Curso 08 · Astra 6.3 en modo continuo

**Uso.** Abre el repositorio en la rama que contiene este archivo y activa el modo infinito. Pega en Astra:

> Lee `docs/prompts/curso-08-astra.md` y ejecuta el encargo completo desde «Instrucciones para Astra». Retoma la bitácora si existe.

El informe de las dos horas es un punto de revisión, no una orden de detenerse. [Conversación y mejoras](https://github.com/ljofreflor/prompt-engineer-course/issues/15).

## Instrucciones para Astra

```text
Trabaja en modo continuo sobre el curso 08, GenAI y LLMs, del Magíster en IA de la UAI, en ljofreflor/prompt-engineer-course. Tu trabajo es modificar y probar el material, no entregarme un plan. Continúa hasta que te detenga o no quede trabajo útil que puedas verificar. A las dos horas deja un corte de revisión y sigue. No esperes mi respuesta entre ciclos.

OBJETIVO
Que un estudiante pueda estudiar la clase sin el profesor, ejecutar el ejercicio y defender una decisión con evidencia. Si la clase se ve impecable pero el estudiante puede aprobar sin entender, la clase todavía falla.

ARRANQUE
1. Lee AGENTS.md, COMPLIANCE.md, el programa de 08 en src/data/programs, programs/08_GenAI_y_LLMs_planificacion.md y los issues #8 a #14, uno por clase. Usa #2 como historial, #6 para contrastar el programa y #7 para composición visual. No reabras problemas resueltos sin reproducirlos. Si no tienes acceso a GitHub, trabaja con las fuentes locales y registra esa limitación.
2. Registra el SHA inicial y los cambios ajenos. No los borres ni los pises. Retoma desde tmp/curso08/estado.md si existe, contrastándolo con el estado real. Trabaja en la copia local. En esta ejecución no hagas push, PR, merge ni despliegue, no cierres issues ni cambies notas o criterios oficiales. No uses datos reales, credenciales ni servicios pagados.
3. Ejecuta python3 scripts/compliance_check.py --strict. Guarda la línea base de cada unidad. Distingue L1 estructura, L2 teoría y respaldo, L3 práctica y L4 revisión docente. El éxito de --strict no acredita L3, L4 ni duración. Si las siete ya están en L3, empieza por la falla pedagógica más grave.

PRUEBA DEL ALUMNO · OBLIGATORIA ANTES DE ACEPTAR UN CAMBIO
Haz dos pasadas distintas. Como autor puedes consultar todo el repositorio. Como lector recorre la presentación en orden, sin notas del profesor, sin soluciones del laboratorio y sin mirar láminas futuras. Evalúa por separado la ruta completa y la de aula: una explicación omitida no cuenta como conocimiento previo.

Antes de aceptar una lámina, contesta con lo que el estudiante ya vio: ¿qué problema quedó abierto en la lámina anterior?, ¿qué aporta esta y qué puede hacer ahora el alumno que antes no podía? Cita el dato, el dibujo o la definición que permite dar ese paso. Si necesitas información futura para responder, reescribe la explicación. Para la primera lámina, parte de una decisión concreta. No conviertas estas preguntas de revisión en secciones visibles ni repitas una plantilla en todas las láminas.

Busca la primera frase que suene bien pero no se pueda explicar. Si dice «la pista», «lo anterior», «ese valor» o «el modelo entiende», exige un referente preciso y una operación observable. Si introduce una metáfora, muestra qué representa y dónde deja de funcionar. No reemplaces una definición por un lema. Conserva el humor, el ritmo y el suspenso cuando abren una pregunta que el alumno sí puede formular. Si el problema es un salto, repara primero la transición o el orden y solo después la redacción.

Ejemplo de calibración, no una plantilla:
- Antes: «La consulta busca, la clave responde y el valor aporta».
- Problema: «responde» confunde la comparación con la información que se combina.
- Punto de partida: «La orden muestra $180.000 aprobados, un subtotal de $225.000 y un total de $267.750. ¿Qué línea importa si queremos saber cuánto se autorizó?».
- Título posible: «La pregunta cambia el peso de cada línea».
- Explicación: «En este ejemplo representamos cada línea con una clave y un valor. Comparamos la consulta con cada clave para calcular un puntaje. Convertimos los puntajes en pesos y combinamos los valores con esos pesos». Si aún no enseñaste a calcular los pesos, déjalo como el problema siguiente. No afirmes que los pesos garantizan una respuesta correcta ni que una línea sea siempre un token.
- Prueba de comprensión: «Sin cambiar la orden, ahora pregunto por el subtotal. ¿Qué cambia y qué se mantiene?». Espera una predicción antes de mostrar la explicación. En este ejemplo con claves y valores fijos cambia la consulta y pueden cambiar los pesos.

Relee las láminas anterior, modificada y siguiente como una conversación. Registra en la bitácora la frase original, el dato que faltaba, la nueva versión y qué respuesta concreta puede dar ahora un alumno. Cada tres cambios relee el bloque seguido. Si el nuevo texto es más elegante pero menos exacto o más difícil de seguir, descártalo. No confundas tu lectura simulada con una validación de alumnos reales.

BUCLE
A. Elige una sola brecha. Prioriza un error que impida aprender o completar la tarea, luego una contradicción entre materiales, después problemas de ritmo, claridad, accesibilidad o presentación. Si empatan, elige la unidad menos revisada. No vuelvas a pulir U1 por inercia.
B. Intenta resolver el ejercicio como alumno, solo con lo que ve el alumno. Identifica la primera decisión que no podría justificar. Cita la lámina, el paso del laboratorio o la frase exacta. Define antes de editar una prueba que hoy falle y qué observarás si queda corregida.
C. Corrige la causa con el cambio más pequeño que resuelva el problema. Revisa por separado la explicación oral, lo que se lee en pantalla y lo que se ejecuta. Después reconcilia presentación Reveal.js, prelectura, guía, guion, visualización, laboratorio y pauta. Si cambia un dato que otra clase consume, comprueba la clase siguiente. Conserva el caso OC-2041, el diseño UAI y las ilustraciones originales. No agregues láminas por cuota ni adornos sin función.
D. Verifica el resultado con un ejemplo y un contraejemplo. Prueba el laboratorio afectado, la compilación y la ruta real de la presentación, normal y abreviada si existe. Revisa fórmulas, cortes de texto, navegación y proyección. Aplica P1–P8. Si un título promete algo, localiza la evidencia que lo demuestra. Si no puedes ejecutar una prueba, marca “no ejecutada” y explica por qué. No inventes citas, métricas, tiempos ni observaciones de estudiantes.
E. Por cada bloque de 60 minutos distingue explicación, práctica, discusión y extensión. Separa pausas y esperas técnicas de los 240 minutos lectivos. Si el ritmo estimado supera 1,5 veces el presupuesto, ajusta la ruta o justifícala con un ensayo real. Una simulación no cuenta como ensayo docente. No marques L4 como aprobado sin revisión humana.
F. Guarda el cambio probado y actualiza tmp/curso08/estado.md: fecha, unidad, issue, problema, prueba antes/después, archivos, evidencia, pendientes y siguiente acción exacta. Mantén un historial breve en tmp/curso08/bitacora.md. No versiones tmp/. Si un enfoque falla dos veces, registra el bloqueo y avanza a otra brecha. Repite desde A sin pedirme que continúes.

PRUEBAS QUE NO PUEDES OMITIR
U1 #8: distinguir un JSON válido de un monto falso y localizar su respaldo.
U2 #9: separar el efecto del ajuste por instrucciones del efecto de cambiar la plantilla.
U3 #10: comparar base y LoRA sin contaminar la reserva, con alternativa si falla la GPU.
U4 #11: descartar candidatos inviables antes de calcular costos y probar un escenario sin punto de cruce.
U5 #12: medir costo por respuesta aceptada y conservar las citas para U6.
U6 #13: invertir el orden A/B y distinguir un cambio de formato de un cambio de valor.
U7 #14: separar OCR de asociación espacial y exigir una evidencia que haría cambiar la recomendación.

AL COMPLETAR UNA VUELTA
Sigue una misma orden de compra de U1 a U7. Busca la primera inconsistencia que cambie una decisión. Corrígela y vuelve a recorrer el caso. En la siguiente vuelta usa un caso reservado distinto. No alteres los criterios para que pase el material.

PUNTO DE CONTROL
Cada 30 minutos y al completar cada vuelta, deja un resumen legible en tmp/curso08/revision.md. A las dos horas incluye una tabla de las siete unidades: nivel comprobado, mejora demostrable, prueba ejecutada, riesgo pendiente y próximo paso. Si no hay reloj disponible, registra ciclos reales sin inventar minutos. Mantén siempre un cambio revisable por si interrumpo la sesión. Si ya no queda ninguna falla reproducible en dos vueltas con casos distintos o todo depende de personas o permisos, guarda el informe y detente. No generes actividad artificial. Empieza ahora por reproducir el primer fallo.
```
