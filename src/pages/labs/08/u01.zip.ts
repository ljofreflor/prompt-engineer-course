import { readFileSync } from "node:fs";
import { zipSync } from "fflate";

// Lista cerrada para dejar fuera soluciones, corridas del grupo y casos reservados.
const archivos = [
  "ordenes/oc-2041.json",
  "runs/u01-decode-lmstudio-gemma4.json",
  "u01/README.md",
  "u01/prelectura.md",
  "u01/representaciones.py",
  "u01/casa.json",
  "u01/hoja.md",
  "u01/clase1.ipynb",
  "u01/pilotos.json",
  "u01/mecanismos.py",
  "u01/documentos.py",
  "u01/laboratorio.py",
  "u01/modelo_local.py",
  "u01/run_decode_probe.py",
];

export function GET() {
  const entradas = Object.fromEntries(archivos.map((nombre) => {
    const ruta = "labs/08/" + nombre;
    return [ruta, readFileSync(ruta)];
  }));
  entradas["LEEME.txt"] = Buffer.from(
    "Curso 08 · Clase 1\n\nAbre labs/08/u01/prelectura.md y la guía README.md en esa carpeta.\n" +
    "Usa clase1.ipynb o abre una terminal aquí, junto a LEEME.txt, y ejecuta\n\n" +
    "python3 labs/08/u01/laboratorio.py comprobar\n\n" +
    "En Windows escribe python en lugar de python3. Si no responde, prueba con py.\n" +
    "Necesitas Python 3.10 o posterior. La práctica base funciona sin red.\n",
  );
  const zip = zipSync(entradas, { mtime: new Date(2026, 0, 1) });
  return new Response(zip, { headers: { "Content-Type": "application/zip" } });
}
