// Guarda en tmp/observaciones/<clase>.json lo que se anota con ?notas.
// Solo existe en `astro dev`. El sitio publicado no incluye esta ruta.
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CARPETA = join(process.cwd(), "tmp", "observaciones");
const MAXIMO = 40_000;
const CLASE = /^\d{2}-u\d{2}$/;
const LOCALES = new Set(["localhost", "127.0.0.1", "[::1]"]);

function leer(clase) {
  let texto;
  try {
    texto = readFileSync(join(CARPETA, clase + ".json"), "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  // Un archivo dañado detiene el guardado. Nunca se reemplaza por una lista vacía.
  const lista = JSON.parse(texto);
  if (!Array.isArray(lista)) throw new Error("El archivo no contiene una lista");
  return lista;
}

function escribir(clase, lista) {
  mkdirSync(CARPETA, { recursive: true });
  const destino = join(CARPETA, clase + ".json");
  writeFileSync(destino + ".parcial", JSON.stringify(lista, null, 2) + "\n", "utf8");
  renameSync(destino + ".parcial", destino);
}

/** Devuelve la observación con los campos conocidos, o null si no es válida. */
export function normalizar(o) {
  const cadena = (v, largo) => (typeof v === "string" ? v.trim().slice(0, largo) : "");
  const id = cadena(o?.id, 60);
  const texto = cadena(o?.texto, 8000);
  if (!/^[a-z0-9-]+$/i.test(id) || !texto || !Number.isInteger(o.lamina) || o.lamina < 1) return null;
  return {
    id,
    lamina: o.lamina,
    titulo: cadena(o.titulo, 300),
    cita: cadena(o.cita, 2000),
    texto,
    estado: o.estado === "resuelta" ? "resuelta" : "pendiente",
    creada: cadena(o.creada, 40),
  };
}

function atender(req, res) {
  const responder = (codigo, dato) => {
    res.statusCode = codigo;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.end(JSON.stringify(dato));
  };
  // Otra página abierta en el navegador no debe poder leer ni escribir aquí.
  const host = req.headers.host ?? "";
  const origen = req.headers.origin;
  if (!LOCALES.has(host.replace(/:\d+$/, "")) || (origen && origen !== "http://" + host)) {
    return responder(403, { error: "Solo desde el servidor local" });
  }
  const clase = new URL(req.url, "http://local").searchParams.get("clase") ?? "";
  if (!CLASE.test(clase)) return responder(400, { error: "Clase desconocida" });

  if (req.method === "GET") {
    try {
      return responder(200, leer(clase));
    } catch (error) {
      return responder(500, { error: "No se pudo leer el archivo: " + error.message });
    }
  }
  if (req.method !== "POST" || !/^application\/json\b/.test(req.headers["content-type"] ?? "")) {
    return responder(405, { error: "Método no admitido" });
  }
  const partes = [];
  let largo = 0;
  req.on("data", (parte) => {
    largo += parte.length;
    if (largo <= MAXIMO) partes.push(parte);
  });
  req.on("end", () => {
    if (largo > MAXIMO) return responder(413, { error: "Observación demasiado larga" });
    let cuerpo;
    try {
      cuerpo = JSON.parse(Buffer.concat(partes).toString("utf8"));
    } catch {
      return responder(400, { error: "JSON inválido" });
    }
    try {
      let lista = leer(clase);
      if (typeof cuerpo?.borrar === "string") {
        lista = lista.filter((o) => o.id !== cuerpo.borrar);
      } else {
        const nueva = normalizar(cuerpo);
        if (!nueva) return responder(400, { error: "Faltan datos de la observación" });
        const i = lista.findIndex((o) => o.id === nueva.id);
        if (i < 0) lista.push(nueva);
        else lista[i] = { ...lista[i], ...nueva };
      }
      escribir(clase, lista);
      responder(200, lista);
    } catch (error) {
      responder(500, { error: "No se pudo guardar: " + error.message });
    }
  });
}

/** @returns {import("vite").Plugin} */
export default function observacionesDev(base = "/") {
  return {
    name: "observaciones-dev",
    apply: "serve",
    configureServer(servidor) {
      servidor.middlewares.use((req, res, next) => {
        // Astro puede quitar la base antes de llegar aquí.
        const ruta = (req.url ?? "").split("?")[0];
        if (ruta === base + "__observaciones" || ruta === "/__observaciones") atender(req, res);
        else next();
      });
    },
  };
}
