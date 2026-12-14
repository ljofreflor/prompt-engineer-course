# U6 · Evaluación pareada de extracción

Desde la raíz, ejecuta `make lab-08-u06` o `python3 labs/08/u06/evaluate.py`. El ejemplo usa la biblioteca estándar de Python 3.10 o posterior. El archivo `demo.json` contiene documentos y predicciones sintéticos dibujados para la clase, además de preferencias asignadas para practicar la concordancia.

## Taller

1. Declara el escenario y el criterio de aceptación. En el ejemplo, los tres campos deben coincidir con las etiquetas del documento. La fecha usa ISO, el monto usa pesos chilenos sin separadores y la ausencia de evidencia se registra con `null`.
2. Etiqueta dos casos piloto en forma independiente. Registra acuerdo y desacuerdos. Escribe cómo tratar campos ilegibles, subtotales y fechas alternativas.
3. Congela la rúbrica. Para una corrida propia, crea un JSON con la estructura del ejemplo. Usa los mismos casos para ambos candidatos. Anota modelo, versión, instrucciones y parámetros. Si incorporas un juez, guarda sus veredictos A/B en identidad del candidato después de normalizar el orden.
4. Compara `resultados`, la tasa de aceptación y la diferencia pareada. Mira los controles de formato y de monto por separado. El script excluye las variantes de la tasa principal para que un documento con varias versiones no pese más que otro.
5. Entrega las configuraciones, el informe JSON y una recomendación de cuatro líneas. Explica una limitación del conjunto y qué resultado te haría revisar la decisión.

El ejemplo muestra seis documentos principales, dos controles y cuatro pares anotados. Sirve para ensayar el método. El tamaño de la muestra permite una lectura descriptiva. Se pueden comparar resultados propios con `python3 labs/08/u06/evaluate.py --archivo ruta.json`. Conserva las etiquetas reservadas hasta fijar el protocolo y usa un conjunto nuevo si vuelves a ajustar el modelo con los errores observados.
