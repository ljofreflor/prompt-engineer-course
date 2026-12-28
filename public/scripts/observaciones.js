/* Observaciones por lámina. Se carga solo con ?notas.
   Con el servidor local se guardan en tmp/observaciones. En el sitio publicado quedan
   en este navegador y se pueden descargar. */
(function () {
  "use strict";
  const { clase, servidor } = document.currentScript.dataset;
  const almacen = "observaciones-" + clase;
  const laminas = Array.from(document.querySelectorAll(".reveal .slides > section"));
  const lectura = document.body.classList.contains("u01-lectura");
  const tituloDe = (s) => s.querySelector("h1, h2")?.textContent.trim() ?? "";
  let lista = [];
  let destino = 0; // índice de la lámina que recibe la observación
  let cita = "";

  function crear(etiqueta, props = {}, ...hijos) {
    const { clase: c, ...resto } = props;
    const e = Object.assign(document.createElement(etiqueta), resto);
    if (c) e.className = c;
    e.append(...hijos);
    return e;
  }

  // --- Guardado
  async function pedir(cuerpo) {
    if (servidor) {
      const r = await fetch(servidor + "?clase=" + clase, cuerpo && {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo),
      });
      const dato = await r.json();
      if (!r.ok) throw new Error(dato.error);
      return dato;
    }
    let actual = JSON.parse(localStorage.getItem(almacen) ?? "[]");
    if (cuerpo) {
      if (cuerpo.borrar) actual = actual.filter((o) => o.id !== cuerpo.borrar);
      else if (actual.some((o) => o.id === cuerpo.id)) actual = actual.map((o) => (o.id === cuerpo.id ? cuerpo : o));
      else actual.push(cuerpo);
      localStorage.setItem(almacen, JSON.stringify(actual));
    }
    return actual;
  }
  async function guardar(cuerpo, exito) {
    try {
      lista = await pedir(cuerpo);
      aviso.textContent = exito ?? "";
      pintar();
      return true;
    } catch (error) {
      aviso.textContent = (cuerpo ? "No se guardó. " : "No se pudieron leer las observaciones. ") +
        (servidor ? "Revisa que el servidor local siga encendido. " : "") + "(" + error.message + ")";
      return false;
    }
  }

  // --- Láminas
  function actual() {
    if (!lectura && window.Reveal?.isReady?.()) return Math.max(0, laminas.indexOf(window.Reveal.getCurrentSlide()));
    const linea = innerHeight * 0.35;
    const i = laminas.findIndex((s) => s.getBoundingClientRect().bottom > linea);
    return i < 0 ? laminas.length - 1 : i;
  }
  // El título manda sobre el número, por si las láminas cambiaron de orden.
  function ubicar(o) {
    if (tituloDe(laminas[o.lamina - 1] ?? document.body) === o.titulo) return { i: o.lamina - 1, igual: true };
    const i = laminas.findIndex((s) => tituloDe(s) === o.titulo);
    return i >= 0 ? { i, igual: true } : { i: Math.min(o.lamina, laminas.length) - 1, igual: false };
  }
  function ir(i) {
    if (lectura) laminas[i].scrollIntoView();
    else window.Reveal.slide(i);
  }

  // --- Panel
  const abrir = crear("button", { type: "button", clase: "obs-abrir", textContent: "Observaciones" });
  abrir.setAttribute("aria-expanded", "false");
  abrir.setAttribute("aria-controls", "obs-panel");
  const encabezado = crear("h2", { id: "obs-titulo" });
  const nombre = crear("p", { clase: "obs-lamina" });
  const textoCita = crear("blockquote");
  const quitar = crear("button", { type: "button", textContent: "Quitar frase" });
  const bloqueCita = crear("div", { clase: "obs-cita", hidden: true }, textoCita, quitar);
  const area = crear("textarea", { rows: 4, maxLength: 8000, placeholder: "Qué cambiarías y por qué" });
  area.setAttribute("aria-labelledby", "obs-titulo");
  const enviar = crear("button", { type: "submit", clase: "obs-guardar", textContent: "Guardar" });
  const ayuda = crear("p", { clase: "obs-ayuda", textContent: "Selecciona una frase de la lámina para citarla." });
  const aviso = crear("p", { clase: "obs-aviso" });
  aviso.setAttribute("role", "status");
  const formulario = crear("form", {}, encabezado, nombre, bloqueCita, area, ayuda, enviar, aviso);
  const registro = crear("div", { clase: "obs-registro" });
  const cerrar = crear("button", { type: "button", clase: "obs-cerrar", textContent: "Cerrar" });
  const bajar = crear("button", { type: "button", textContent: "Descargar" });
  const lugar = crear("p", { clase: "obs-ayuda", textContent: servidor
    ? "Se guardan en tmp/observaciones/" + clase + ".json"
    : "Se guardan solo en este navegador. Descárgalas para compartirlas." });
  const panel = crear("aside", { id: "obs-panel", hidden: true }, cerrar, formulario, registro, bajar, lugar);
  panel.setAttribute("aria-label", "Observaciones de la clase");

  function apuntar() {
    if (area.value.trim() || cita) return; // un borrador conserva su lámina
    destino = actual();
    encabezar();
  }
  function encabezar() {
    encabezado.textContent = "Lámina " + (destino + 1);
    nombre.textContent = tituloDe(laminas[destino]);
    textoCita.textContent = cita;
    bloqueCita.hidden = !cita;
    ayuda.hidden = Boolean(cita);
  }
  function tomarSeleccion() {
    const s = getSelection();
    const texto = s?.toString().replace(/\s+/g, " ").trim();
    if (!texto || !s.anchorNode) return;
    const i = laminas.findIndex((l) => l.contains(s.anchorNode));
    // Con un borrador abierto solo se aceptan frases de la misma lámina.
    if (i < 0 || (area.value.trim() && i !== destino)) return;
    destino = i;
    cita = texto.slice(0, 2000);
    encabezar();
  }
  function ficha(o) {
    const { i, igual } = ubicar(o);
    const lugar = crear("button", { type: "button", clase: "obs-ir", textContent: (i + 1) + " · " + o.titulo });
    lugar.addEventListener("click", () => ir(i));
    const estado = crear("button", { type: "button", textContent: o.estado === "resuelta" ? "Reabrir" : "Marcar resuelta" });
    estado.addEventListener("click", () => guardar({ ...o, estado: o.estado === "resuelta" ? "pendiente" : "resuelta" }));
    const borrar = crear("button", { type: "button", textContent: "Borrar" });
    borrar.addEventListener("click", () => {
      if (confirm("¿Borrar esta observación?")) guardar({ borrar: o.id }, "Observación borrada.");
    });
    const e = crear("li", {}, lugar);
    if (!igual) e.append(crear("p", { clase: "obs-ayuda", textContent: "El título de la lámina cambió desde que la escribiste." }));
    if (o.cita) e.append(crear("blockquote", { textContent: o.cita }));
    e.append(crear("p", { clase: "obs-texto", textContent: o.texto }), crear("div", { clase: "obs-acciones" }, estado, borrar));
    return e;
  }
  function pintar() {
    const orden = [...lista].sort((a, b) => ubicar(a).i - ubicar(b).i);
    const pendientes = orden.filter((o) => o.estado !== "resuelta");
    const resueltas = orden.filter((o) => o.estado === "resuelta");
    const abiertas = registro.querySelector("details")?.open ?? false;
    abrir.textContent = (matchMedia("(max-width: 680px)").matches ? "Notas (" : "Observaciones (") + pendientes.length + ")";
    registro.replaceChildren(crear("h3", { textContent: "Pendientes (" + pendientes.length + ")" }));
    registro.append(pendientes.length ? crear("ul", {}, ...pendientes.map(ficha))
      : crear("p", { clase: "obs-ayuda", textContent: "Todavía no hay observaciones pendientes." }));
    if (resueltas.length) {
      registro.append(crear("details", { open: abiertas },
        crear("summary", { textContent: "Resueltas (" + resueltas.length + ")" }), crear("ul", {}, ...resueltas.map(ficha))));
    }
    bajar.hidden = !lista.length;
  }
  function mostrar(si) {
    panel.hidden = !si;
    abrir.setAttribute("aria-expanded", String(si));
    document.body.classList.toggle("obs-abierto", si);
    if (!lectura && window.Reveal?.isReady?.()) window.Reveal.layout();
    if (si) {
      apuntar();
      guardar(); // vuelve a leer, por si el archivo cambió
      area.focus({ preventScroll: true });
    } else abrir.focus({ preventScroll: true });
  }

  // El clic borra la selección, por eso se lee antes.
  abrir.addEventListener("pointerdown", tomarSeleccion);
  abrir.addEventListener("click", () => mostrar(panel.hidden));
  cerrar.addEventListener("click", () => mostrar(false));
  quitar.addEventListener("click", () => { cita = ""; encabezar(); apuntar(); area.focus(); });
  document.querySelector(".reveal").addEventListener("pointerup", () => { if (!panel.hidden) setTimeout(tomarSeleccion); });
  // Las teclas del panel no deben mover la presentación.
  for (const e of [abrir, panel]) e.addEventListener("keydown", (ev) => {
    ev.stopPropagation();
    if (ev.key === "Escape" && !panel.hidden) mostrar(false);
    if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey) && ev.target === area) formulario.requestSubmit();
  });
  formulario.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const texto = area.value.trim();
    if (!texto) { aviso.textContent = "Escribe la observación antes de guardar."; area.focus(); return; }
    enviar.disabled = true;
    const listo = await guardar({
      id: Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
      lamina: destino + 1, titulo: tituloDe(laminas[destino]), cita, texto,
      estado: "pendiente", creada: new Date().toISOString(),
    }, "Guardada.");
    enviar.disabled = false;
    if (!listo) return; // el texto sigue en el cuadro
    area.value = "";
    cita = "";
    getSelection()?.removeAllRanges();
    apuntar();
    area.focus({ preventScroll: true });
  });
  bajar.addEventListener("click", () => {
    const lineas = ["# Observaciones · " + clase, ""];
    for (const o of [...lista].sort((a, b) => a.lamina - b.lamina)) {
      lineas.push("## Lámina " + o.lamina + " · " + o.titulo, "", "Estado: " + o.estado, "");
      if (o.cita) lineas.push("> " + o.cita, "");
      lineas.push(o.texto, "");
    }
    const url = URL.createObjectURL(new Blob([lineas.join("\n")], { type: "text/markdown;charset=utf-8" }));
    crear("a", { href: url, download: "observaciones-" + clase + ".md" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  // Al cambiar entre proyección, lectura y aula se conserva ?notas.
  document.addEventListener("click", (ev) => {
    const a = ev.target.closest?.("a[href]");
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.searchParams.has("notas")) return;
    url.searchParams.set("notas", "");
    a.href = url.href;
  });
  addEventListener("beforeunload", (ev) => { if (area.value.trim()) ev.preventDefault(); });

  document.querySelector(".slide-topbar nav")?.prepend(abrir);
  document.body.append(panel);
  if (lectura) addEventListener("scroll", () => { if (!panel.hidden) apuntar(); }, { passive: true });
  else document.querySelector(".reveal").addEventListener("slidechanged", apuntar);
  apuntar();
  guardar();
})();
