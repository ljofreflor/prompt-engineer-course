/* Proyección de 08/u01. La alternativa de cada experimento está en el HTML.
   Cada escena se reconstruye al volver a la lámina. */
(function () {
  "use strict";

  const numero = (x, precision = 2) => x.toFixed(precision).replace(".", ",");
  const fmtPct = (x) => numero(100 * x, 1) + " %";
  const ancho = 1080;
  const alto = 232;

  // La ruta de aula salta las láminas cuyo rótulo dice Prelectura, Consulta o Lecturas.
  // Las flechas y el índice siguen abriendo cualquier lámina. Solo se activa con ?aula.
  if (typeof location !== "undefined" && new URLSearchParams(location.search).has("aula") && !document.body.classList.contains("u01-lectura")) {
    document.querySelector(".reveal")?.addEventListener("ready", () => {
      const clase = window.Reveal;
      const ruta = clase.getSlides().flatMap((lamina, i) =>
        /^(Prelectura|Consulta|Lecturas)/.test(lamina.querySelector(".uai-kicker")?.textContent ?? "") ? [] : i + 1);
      function recorrer(direccion) {
        const numero = clase.getIndices().h + 1;
        const destino = ruta[ruta.indexOf(numero) + direccion];
        const avance = direccion > 0;
        if (!ruta.includes(numero) || !destino || clase.isOverview() ||
            clase.availableFragments()[avance ? "next" : "prev"]) {
          if (avance) clase.next();
          else clase.prev();
          return;
        }
        clase.slide(destino - 1, 0, avance ? -1 : Number.MAX_SAFE_INTEGER);
      }
      clase.addKeyBinding({keyCode: 78, key: "N", description: "Avanzar en la ruta de aula"}, () => recorrer(1));
      clase.addKeyBinding({keyCode: 80, key: "P", description: "Volver en la ruta de aula"}, () => recorrer(-1));
      const enlace = document.createElement("a");
      enlace.textContent = "Aula (N/P)";
      enlace.href = "?" + location.hash;
      enlace.title = "N avanza, P vuelve. Salir de la ruta de aula";
      document.querySelector(".slide-topbar nav")?.prepend(enlace);
      clase.on("slidechanged", () => { enlace.href = "?#" + clase.getCurrentSlide().id; });
    }, { once: true });
  }

  // Texto que se completa como en un terminal. Al entrar se escribe la partida letra por letra.
  // Al avanzar aparece el resultado pieza por pieza, línea tras línea.
  (function () {
    const clase = typeof document !== "undefined" && document.querySelector?.(".reveal");
    if (!clase || !clase.querySelector(".u01-completa")) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)");
    const espera = (ms) => new Promise(listo => setTimeout(listo, ms));
    let turno = 0, terminar = () => {};
    clase.querySelectorAll(".u01-partida").forEach(partida => {
      const textos = document.createTreeWalker(partida, NodeFilter.SHOW_TEXT), nodos = [];
      while (textos.nextNode()) nodos.push(textos.currentNode);
      nodos.forEach(nodo => nodo.replaceWith(...[...nodo.data].map(letra => {
        const span = document.createElement("span");
        span.textContent = letra;
        return span;
      })));
    });
    const partes = (linea, cual) => [...linea.querySelectorAll(cual === "partida" ? ".u01-partida span" : ".u01-resultado b")];
    function cursor(panel, pieza) {
      panel.querySelector(".u01-cursor")?.classList.remove("u01-cursor");
      pieza?.classList.add("u01-cursor");
    }
    async function escribir(panel, cual) {
      const mio = ++turno;
      terminar();
      const lineas = [...panel.querySelectorAll(".u01-completa__linea")].map(linea => partes(linea, cual));
      const fin = () => cursor(panel, cual === "partida" ? lineas[0].at(-1) : lineas.at(-1).at(-1));
      terminar = () => { lineas.flat().forEach(pieza => pieza.classList.remove("u01-oculto")); fin(); };
      if (quieto.matches) return terminar();
      lineas.flat().forEach(pieza => pieza.classList.add("u01-oculto"));
      cursor(panel);
      await espera(cual === "partida" ? 350 : 150);
      for (const piezas of lineas) {
        // Una partida larga se escribe más rápido, para no hacer esperar a la sala.
        const ritmo = cual === "partida" ? Math.min(45, 1300 / piezas.length) : 260;
        for (const pieza of piezas) {
          if (mio !== turno) return;
          pieza.classList.remove("u01-oculto");
          cursor(panel, pieza);
          await espera(ritmo);
        }
      }
      if (mio === turno) fin();
    }
    function entrar() {
      const panel = window.Reveal.getCurrentSlide()?.querySelector(".u01-completa");
      turno++;
      terminar();
      terminar = () => {};
      // Al volver desde la lámina siguiente el resultado ya se mostró.
      if (panel && !panel.querySelector(".u01-resultado.visible")) escribir(panel, "partida");
    }
    clase.addEventListener("ready", entrar);
    clase.addEventListener("slidechanged", entrar);
    clase.addEventListener("fragmentshown", (e) => {
      if (e.fragment.matches(".u01-resultado")) escribir(e.fragment.closest(".u01-completa"), "resultado");
    });
    clase.addEventListener("fragmenthidden", (e) => {
      if (!e.fragment.matches(".u01-resultado")) return;
      turno++;
      terminar();
      const panel = e.fragment.closest(".u01-completa");
      cursor(panel, partes(panel, "partida").length ? partes(panel.querySelector(".u01-completa__linea"), "partida").at(-1) : null);
    });
  })();

  window.Uai08Lesson = function (host, c, movimiento) {
    host.replaceChildren();
    host.dataset.cine = "manual";
    const raiz = d3.select(host);
    const botones = raiz.append("div").attr("class", "u01-controles");
    const svg = raiz.append("svg").attr("viewBox", `0 0 ${ancho} ${alto}`)
      .attr("role", "img").attr("aria-label", host.getAttribute("aria-label"));
    const estado = raiz.append("output").attr("aria-live", "polite").attr("aria-atomic", "true");
    const duracion = movimiento ? 290 : 0;
    const texto = (padre, x, y, s, tam = 25, peso = 400, ancla = "middle") =>
      padre.append("text").attr("x", x).attr("y", y).attr("text-anchor", ancla)
        .attr("font-size", tam).attr("font-weight", peso).attr("fill", c.negro).text(s);
    function caja(padre, x, y, w, h, fondo = c.soft) {
      return padre.append("rect").attr("x", x).attr("y", y).attr("width", w)
        .attr("height", h).attr("rx", 4).attr("fill", fondo);
    }
    function estrella(padre, x, y) {
      padre.append("path").attr("transform", `translate(${x},${y})`)
        .attr("d", d3.symbol().type(d3.symbolStar).size(330)()).attr("fill", c.negro);
    }
    function mover(objeto) {
      objeto.interrupt();
      return duracion ? objeto.transition().duration(duracion) : objeto;
    }
    // Las teclas de los botones no deben avanzar la presentación.
    function opciones(etiqueta, nombres, inicial, aplicar) {
      const grupo = botones.append("div").attr("role", "group").attr("aria-label", etiqueta);
      const lista = grupo.selectAll("button").data(nombres).join("button")
        .attr("type", "button").text(d => d);
      const seleccionar = (i) => lista.attr("aria-pressed", (_, j) => String(j === i));
      seleccionar(inicial);
      lista.on("click", (e) => {
        const i = lista.nodes().indexOf(e.currentTarget);
        seleccionar(i);
        aplicar(i);
      }).on("keydown", (e) => {
        if ([" ", "Enter"].includes(e.key)) e.stopPropagation();
        if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
        e.preventDefault();
        e.stopPropagation();
        const i = lista.nodes().indexOf(e.currentTarget);
        const otro = lista.nodes()[(i + (e.key === "ArrowRight" ? 1 : -1) + nombres.length) % nombres.length];
        otro.focus();
        otro.click();
      });
    }

    function pares() {
      const series = ["ПРАВИЛ", "АИПРВЛ", "ПРАВИЛА"];
      texto(svg, 28, 51, "Letra", 25, 700, "start");
      texto(svg, 28, 123, "Clase", 25, 700, "start");
      texto(svg, 28, 203, "Pares", 25, 700, "start");
      const capa = svg.append("g");
      function dibujar(i) {
        const letras = [...series[i]];
        const clases = letras.map(ch => "АИ".includes(ch) ? "V" : "C");
        const pares = clases.slice(1).map((s, j) => clases[j] + s);
        capa.selectAll("*").remove();
        const x = j => 188 + j * 135;
        letras.forEach((letra, j) => {
          texto(capa, x(j), 54, letra, 43, 800);
          caja(capa, x(j) - 43, 78, 86, 64, clases[j] === "V" ? c.primary : c.soft);
          texto(capa, x(j), 122, clases[j], 34, 800);
        });
        pares.forEach((par, j) => {
          const medio = x(j + .5);
          const terminaEnVocal = par[1] === "V";
          capa.append("path").attr("d", "M" + x(j) + ",147 L" + medio + ",171 L" + x(j+1) + ",147")
            .attr("stroke", terminaEnVocal ? c.primaryDark : c.border).attr("stroke-width", terminaEnVocal ? 4 : 2).attr("fill", "none");
          texto(capa, medio, 207, par, 28, terminaEnVocal ? 800 : 400);
        });
        const frecuencia = previa => {
          const grupo = pares.filter(par => par[0] === previa);
          return grupo.filter(par => par[1] === "V").length + "/" + grupo.length;
        };
        estado.text(series[i] + " · Vocal tras C " + frecuencia("C") + " · Vocal tras V " + frecuencia("V"));
      }
      opciones("Muestra de aula", ["Texto de inicio", "Reordenar letras", "Añadir А al original"], 0, dibujar);
      dibujar(0);
    }

    function alineacion() {
      const capa = svg.append("g");
      // Las dos mezclas se fijan antes de mostrar la elección. Son ejemplos de aula.
      const pesos = [[.20, .80], [.90, .10]];
      function dibujar(i) {
        capa.selectAll("*").remove();
        const paso = i <= 2 ? 0 : 1;
        const revelar = i === 2 || i === 4;
        const pistas = ["orden", "aprobada"];
        const prefijo = paso ? "inicio, approved" : "inicio";
        const elegida = paso ? "order" : "approved";
        const flujo = (x, y, x2, grosor = 4) => {
          const trazo = capa.append("line").attr("x1", x).attr("x2", x2 - 12)
            .attr("y1", y).attr("y2", y).attr("stroke", c.primaryDark).attr("stroke-width", 2);
          mover(trazo).attr("stroke-width", grosor);
          capa.append("path").attr("d", "M" + x2 + "," + y + " l-15,-10 v20 Z").attr("fill", c.primaryDark);
        };
        if (i === 0) {
          texto(capa, 156, 45, "Frase de entrada", 25, 700);
          texto(capa, 536, 45, "Último estado", 25, 700);
          texto(capa, 918, 45, "Decodificador", 25, 700);
          caja(capa, 12, 88, 288, 65);
          texto(capa, 156, 130, "orden aprobada", 29, 700);
          flujo(310, 120, 389);
          caja(capa, 398, 88, 276, 65, c.primary);
          texto(capa, 536, 130, "Resumen fijo c", 29, 800);
          [82, 160].forEach((y, j) => {
            caja(capa, 774, y - 29, 288, 58);
            texto(capa, 918, y + 9, "Paso " + (j + 1) + " con c", 27, 700);
            capa.append("path").attr("d", "M674,120 H716 V" + y)
              .attr("stroke", c.primaryDark).attr("stroke-width", 4).attr("fill", "none");
            flujo(714, y, 769);
          });
          estado.text("Cho usa el mismo resumen en ambos pasos. ¿Cómo cambiaría el contexto si pudiéramos volver al original?");
          return;
        }
        texto(capa, 174, 31, "Estados de entrada", 24, 700);
        texto(capa, 511, 31, "Estado previo del decodificador", 24, 700);
        texto(capa, 907, 31, "Palabra siguiente", 24, 700);
        caja(capa, 390, 45, 244, 47);
        texto(capa, 512, 77, paso ? "Después del paso 1" : "Estado inicial", 23, 700);
        pistas.forEach((t, j) => {
          const y = 84 + 85 * j;
          const peso = pesos[paso][j];
          caja(capa, 12, y - 29, 207, 58);
          texto(capa, 115, y + 9, t, 26, 700);
          texto(capa, 299, y - 10, fmtPct(peso), 24, 800);
          flujo(227, y + (j ? 8 : 24), 379, 3 + 12 * peso);
        });
        caja(capa, 390, 100, 244, 99, c.primary);
        texto(capa, 512, 142, "Mezcla", 27, 800);
        texto(capa, 512, 176, "del paso " + (paso + 1), 25, 700);
        flujo(645, 152, 741);
        caja(capa, 752, 106, 310, 93);
        texto(capa, 907, 164, revelar ? elegida : "?", 33, 800);
        texto(capa, 907, 80, "Prefijo · " + prefijo, 23, 700);
        const instruccion = revelar ? "El decodificador actualiza su estado y elige «" + elegida + "»."
          : "¿Qué palabra propones? Justifica tu predicción antes de revelarla.";
        estado.text("En este ejemplo, «orden» recibe el " + fmtPct(pesos[paso][0]) +
          " y «aprobada», el " + fmtPct(pesos[paso][1]) + ". " + instruccion);
      }
      opciones("Comparar el resumen fijo con dos pasos de atención",
        ["Resumen fijo", "1. Mezclar", "1. Revelar", "2. Mezclar", "2. Revelar"], 0, dibujar);
      dibujar(0);
    }

    function costo() {
      let n = 4, causal = false;
      const capa = svg.append("g");
      function dibujar() {
        capa.selectAll("*").remove();
        texto(capa, 310, 32, "Recurrencia · " + (n - 1) + " pasos", 25, 800);
        const x = j => 40 + j * 540 / (n-1);
        capa.append("path").attr("d", "M40,85 H580").attr("stroke", c.negro).attr("stroke-width", 3);
        d3.range(n).forEach(j => {
          capa.append("circle").attr("cx", x(j)).attr("cy", 85).attr("r", n > 8 ? 12 : 20)
            .attr("fill", j === 0 || j === n - 1 ? c.primary : c.negro);
        });
        capa.append("path").attr("d", "M40,113 C40,172 580,172 580,113")
          .attr("stroke", c.primaryDark).attr("fill", "none").attr("stroke-width", 5);
        capa.append("path").attr("d", "M580,107 l-15,15 20,5 Z").attr("fill", c.primaryDark);
        texto(capa, 313, 208, "Atención · 1 paso de la primera a la última", 24, 800);
        const lado = 218 / n;
        const pares = causal ? n * (n + 1) / 2 : n * n;
        d3.range(n).forEach(fila => d3.range(n).forEach(col => {
          const color = causal && col > fila ? c.soft : fila === n - 1 && col === 0 ? c.negro : c.primary;
          caja(capa, 660 + col * lado, 7 + fila * lado, lado - 2, lado - 2, color).attr("rx", 1);
        }));
        texto(capa, 973, 89, String(pares), 44, 800);
        texto(capa, 973, 124, "pares", 25);
        texto(capa, 973, 154, "permitidos", 25);
        estado.text(n + " posiciones · " + n*n + " celdas · " + pares + " pares permitidos · En negro, la última consulta a la primera clave.");
      }
      opciones("Longitud del texto", ["4 posiciones", "8 posiciones", "16 posiciones"], 0, i => { n = 4 * 2 ** i; dibujar(); });
      opciones("Acceso en una capa", ["Completo", "Causal"], 0, i => { causal = i === 1; dibujar(); });
      dibujar();
    }

    function fusiones() {
      // Mismos IDs y prefijos del vocabulario que Tokenizador(n) de mecanismos.py.
      const vocab = { 256: "00", 263: "000", 270: "18", 275: "180", 276: "225" };
      const capa = svg.append("g");
      const montos = ["$180.000", "$225.000"];
      const pasos = [0, 1, 8, 15, 64];
      function dibujar(i) {
        capa.selectAll("*").remove();
        const tamaños = montos.map((m, j) => {
          const grupo = j ? [50, 50, 53] : [49, 56, 48];
          const entero = i === 4 ? [275 + j] : i === 3 && !j ? [270, 48] : grupo;
          const miles = i === 0 ? [48, 48, 48] : i === 1 ? [256, 48] : [263];
          const ids = [36, ...entero, 46, ...miles];
          const y = 6 + 115*j;
          texto(capa, 8, y+44, m, 28, 800, "start");
          texto(capa, 8, y+91, "ID", 23, 700, "start");
          let x = 206;
          ids.forEach(id => {
            const v = vocab[id] || String.fromCharCode(id);
            const w = 106 * v.length;
            caja(capa, x, y, w - 6, 62, id > 255 ? c.primary : c.soft);
            texto(capa, x + (w - 6)/2, y+42, v, 34, 800);
            texto(capa, x + (w - 6)/2, y+91, String(id), 23);
            x += w;
          });
          return ids.length;
        });
        estado.text(pasos[i] + " fusiones aprendidas · " + tamaños[0] + " tokens en la aprobación · " + tamaños[1] + " en el subtotal.");
      }
      opciones("Reglas de fusión aprendidas", pasos.map(k => k + (k === 1 ? " fusión" : " fusiones")), 0, dibujar);
      dibujar(0);
    }

    function ventana() {
      const frases = ["La orden fue aprobad", "El pago fue aprobad"];
      const fin = 924, paso = 41;
      const recuadros = [];
      const letras = [];
      frases.forEach((s, i) => {
        const y = 56 + i * 104;
        recuadros.push(caja(svg, fin - 2 * paso, y - 37, 2 * paso, 74, c.primary));
        letras.push(svg.append("g").selectAll("text").data([...s]).join("text")
          .attr("x", (_, j) => fin - (s.length - j - .5) * paso)
          .attr("y", y + 11).attr("font-size", 36).attr("text-anchor", "middle")
          .attr("font-weight", 800).text(d => d));
        texto(svg, fin + 39, y + 12, "?", 38, 800);
      });
      function dibujar(i) {
        const n = [2, 7, 20][i];
        recuadros.forEach((r, j) => {
          const w = Math.min(n, frases[j].length) * paso;
          mover(r).attr("width", w).attr("x", fin - w);
          letras[j].text((ch, k) => k >= frases[j].length - n ? ch : "·");
        });
        estado.text("Ventana visible · " + frases.map(s => "«" + s.slice(-n) + "»").join(" y "));
      }
      opciones("Caracteres visibles", ["2 letras", "7 letras", "Frase completa"], 0, dibujar);
      dibujar(0);
    }

    function prefijo() {
      // Segmentaciones comprobadas por los tokenizadores de mecanismos.py.
      const montos = ["180", "225"];
      let fusionar = false, paso = 0, reloj;
      // «Completar» escribe las piezas que faltan una por una.
      function completar() {
        const longitud = fusionar ? 4 : 8;
        let n = duracion ? 2 : longitud;
        dibujar(n);
        reloj = d3.interval(() => {
          if (n >= longitud || !svg.node().isConnected) return reloj.stop();
          dibujar(++n);
        }, 320);
      }
      function dibujar(hasta) {
        svg.selectAll("*").remove();
        const longitud = fusionar ? 4 : 8;
        const n = hasta ?? [1, 2, 3, longitud][paso];
        const w = 720 / longitud;
        const prefijos = montos.map((trio, fila) => {
          const partes = fusionar ? ["$", trio, ".", "000"] : [...("$" + trio + ".000")];
          const y = 16 + 111 * fila;
          texto(svg, 186, y + 52, fila ? "Ruta B" : "Ruta A", 28, 700, "end");
          partes.forEach((token, j) => {
            const x = 229 + j * w;
            caja(svg, x, y, w - 8, 82, j === n - 1 ? c.primary : c.soft);
            texto(svg, x + w / 2 - 4, y + 53, j < n ? token : "·", 34, j < n ? 800 : 400);
          });
          return partes.slice(0, n).join("");
        });
        estado.text(`Paso ${n} de ${longitud} · Prefijo A «${prefijos[0]}» · Prefijo B «${prefijos[1]}»`);
      }
      opciones("Tokenizador", ["Un ID por byte", "64 fusiones"], 0, i => { reloj?.stop(); fusionar = i === 1; dibujar(); });
      opciones("Piezas generadas", ["Paso 1", "Paso 2", "Paso 3", "Completar"], 0, i => { reloj?.stop(); paso = i; if (i === 3) completar(); else dibujar(); });
      dibujar();
    }

    function memoria() {
      const nombres = ["Aprobación", "Subtotal", "Total con IVA"];
      const cifras = ["$180.000", "$225.000", "$267.750"];
      const etapas = nombres.map((nombre, i) => {
        const g = svg.append("g").attr("transform", `translate(${190 + 350 * i},0)`);
        texto(g, 0, 30, nombre, 24);
        texto(g, 0, 69, cifras[i], 31, 800);
        texto(g, 0, 108, "↓", 31);
        const r = caja(g, -136, 126, 272, 74);
        const t = texto(g, 0, 174, "", 30, 800);
        if (i < 2) texto(g, 175, 177, "→", 40, 800);
        return { r, t };
      });
      let paso = 0, conservar = false;
      function dibujar() {
        const valores = [];
        etapas.forEach(({r, t}, i) => {
          const valor = i <= paso ? cifras[conservar ? 0 : i] : "pendiente";
          valores.push(valor);
          mover(r).attr("fill", paso === i ? c.primary : c.soft);
          t.text(valor).attr("fill", i <= paso ? c.negro : c.gray);
        });
        estado.text("Estados en orden · " + valores.join(" → "));
      }
      opciones("Último paso calculado", ["Paso 1", "Paso 2", "Paso 3"], 0, i => { paso = i; dibujar(); });
      opciones("Actualización", ["Última cifra", "Solo aprobación"], 0, i => { conservar = i === 1; dibujar(); });
      dibujar();
    }

    function consulta() {
      // Una coordenada ficticia por pista. Los importes identifican el texto,
      // mientras que las señales 4 y 10 son los valores de la cabeza.
      const pistas = [
        { nombre: "Subtotal", monto: "$225.000", k: 0, v: 4 },
        { nombre: "Aprobación", monto: "$180.000", k: Math.log(2), v: 10 },
      ];
      const columnas = [138, 337, 499, 740, 980];
      ["Pista en la orden", "Clave K", "Puntaje", "Peso", "Valor V"].forEach((s, i) =>
        texto(svg, columnas[i], 26, s, 23, 800));
      const filas = pistas.map(({ nombre, monto, k, v }, i) => {
        const y = 40 + i * 96;
        caja(svg, 6, y, 1068, 86);
        texto(svg, columnas[0], y + 34, nombre, 24, 800);
        texto(svg, columnas[0], y + 66, monto, 24);
        texto(svg, columnas[1], y + 52, k ? "ln 2" : "0", 27);
        texto(svg, columnas[4], y + 52, v, 29, 800);
        return {
          puntaje: texto(svg, columnas[2], y + 52, "", 27),
          barra: caja(svg, 608, y + 16, 0, 54, c.primary),
          peso: texto(svg, columnas[3], y + 52, "", 26, 800),
        };
      });
      function dibujar(i) {
        const q = [1, -1, 0][i];
        const masas = pistas.map(d => Math.exp(q * d.k));
        const total = d3.sum(masas);
        const pesos = masas.map(m => m / total);
        filas.forEach(({puntaje, barra, peso}, j) => {
          puntaje.text(!j || !q ? "0" : q > 0 ? "ln 2" : "−ln 2");
          mover(barra).attr("width", 264 * pesos[j]);
          peso.text(fmtPct(pesos[j]));
        });
        const mezcla = d3.sum(pistas, (d,j) => pesos[j] * d.v);
        estado.text(`Consulta Q = ${q} · Salida de la cabeza = ${numero(mezcla, 0)} · La salida representa una señal interna de la red.`);
      }
      opciones("Consulta de la misma orden", ["Monto aprobado", "Subtotal", "Sin preferencia"], 0, dibujar);
      dibujar(0);
    }

    function mascara() {
      let fila = 1, causal = true;
      const tabla = [];
      ["Subtotal · 4", "Aprobación · 10", "Respuesta · 100"].forEach((s, j) => texto(svg, 356 + j * 264, 29, s, 24, 800));
      for (let i = 0; i < 3; i++) {
        const y = 44 + i * 62;
        const rotulo = texto(svg, 132, y + 36, "", 23, 800);
        const celdas = [0, 1, 2].map(j => {
          const x = 356 + j * 264;
          const rect = caja(svg, x - 128, y, 256, 54);
          const valor = texto(svg, x, y + 36, "", 23, 800);
          return { rect, valor };
        });
        tabla.push({ rotulo, celdas });
      }
      function dibujar() {
        tabla.forEach(({rotulo, celdas}, i) => {
          rotulo.text((i === fila ? "→ " : "") + "Fila " + (i + 1));
          celdas.forEach(({rect, valor}, j) => {
            const visible = !causal || j <= i;
            mover(rect).attr("fill", i === fila ? (visible ? c.primary : c.negro) : c.soft);
            valor.text(visible ? "Visible" : "× Bloqueada")
              .attr("fill", i !== fila ? c.gray : visible ? c.negro : c.white);
          });
        });
        estado.text(`Fila ${fila + 1} · ${causal ? fila + 1 : 3} de 3 posiciones permitidas. Cada celda indica acceso, no intensidad.`);
      }
      opciones("Consulta", ["Fila 1", "Fila 2", "Fila 3"], 1, i => { fila = i; dibujar(); });
      opciones("Acceso", ["Causal", "Sin máscara"], 0, i => { causal = i === 0; dibujar(); });
      dibujar();
    }

    function ubicacion() {
      const bloques = [["Folio", "F-018"], ["Fecha", "07/06/2027"], ["Borrador", "$10.450"],
                       ["Copia", "de archivo"], ["Aprobado", "$10.540"]];
      const grupos = bloques.map(([nombre, dato], i) => {
        const g = svg.append("g");
        caja(g, -100, 50, 200, 102, i === 4 ? c.primary : c.soft);
        texto(g, 0, 89, nombre, 23);
        texto(g, 0, 129, dato, 26, 800);
        if (i === 4) estrella(g, 0, 26);
        return { g, etiqueta: texto(g, 0, 196, "", 22, 800) };
      });
      let indice = 0, todos = false;
      function dibujar() {
        const orden = [0, 1, 2, 3];
        orden.splice(indice, 0, 4);
        orden.forEach((j, i) => {
          const {g, etiqueta} = grupos[j];
          const lee = todos || i === 0 || i === 4;
          etiqueta.text(lee ? "Lee" : "Omite").attr("fill", lee ? c.negro : c.gray);
          const destino = `translate(${108 + i * 216},0)`;
          (g.attr("transform") ? mover(g) : g).attr("transform", destino);
        });
        estado.text(`Pista en bloque ${indice + 1} · ${todos || indice !== 2 ? "El lector cita «Total aprobado $10.540.»" : "El lector se abstiene sin cita"} · Simulación`);
      }
      opciones("Posición de la pista", ["Inicio", "Centro", "Final"], 0, i => { indice = i * 2; dibujar(); });
      opciones("Regla del lector", ["Extremos", "Todos"], 0, i => { todos = i === 1; dibujar(); });
      dibujar();
    }

    // Con T positiva el orden de estos cuatro candidatos se conserva.
    const opcionesBase = [.60, .25, .10, .05];
    const configuraciones = ["T 1 · p 0,80", "T 2 · p 0,80", "T 1 · p 0,90"];
    function distribucion(i) {
      const t = i === 1 ? 2 : 1, p = i === 2 ? .90 : .80;
      const pesos = opcionesBase.map(v => Math.exp(Math.log(v) / t));
      const total = d3.sum(pesos);
      const probabilidades = pesos.map(v => v / total);
      const acumuladas = Array.from(d3.cumsum(probabilidades));
      const corte = acumuladas.findIndex(x => x >= p);
      const final = probabilidades.slice(0, corte + 1).map(v => v / acumuladas[corte]);
      return { probabilidades, acumuladas, final };
    }

    function muestreo() {
      const candidatos = ["A · Primera cifra", "B · Aprobación", "C · Abstención", "D · Prosa"];
      const anchoBarra = 372;
      const barras = opcionesBase.map((_, i) => {
        const y = 8 + i * 56;
        texto(svg, 12, y + 31, candidatos[i], 25, 800, "start");
        caja(svg, 223, y, anchoBarra, 43);
        return {
          barra: caja(svg, 223, y, 0, 43, c.primary),
          masa: texto(svg, 665, y + 30, "", 24, 800),
          suma: texto(svg, 841, y + 30, "", 22),
          marca: texto(svg, 1015, y + 30, "", 22, 800),
        };
      });
      function dibujar(i) {
        const { probabilidades, acumuladas, final } = distribucion(i);
        barras.forEach(({barra, masa, suma, marca}, j) => {
          const entra = j < final.length;
          mover(barra).attr("width", anchoBarra * probabilidades[j] / .60).attr("fill", entra ? c.primary : c.gray);
          masa.text(fmtPct(probabilidades[j]));
          suma.text("Acum. " + fmtPct(acumuladas[j]));
          marca.text(entra ? "Entra" : "Fuera");
        });
        estado.text("Al renormalizar · " + final.map((x, j) => "ABCD"[j] + " " + fmtPct(x)).join("   ·   "));
      }
      opciones("Temperatura y top-p", configuraciones, 0, dibujar);
      dibujar(0);
    }

    function sorteo() {
      // Primer random.Random(semilla).random() de Python para las tres filas de P01.
      const puntos = [.8444218515250481, .13436424411240122, .9560342718892494];
      const respuestas = ["Borrador · $10.450", "Aprobación · $10.540", "Abstención · null"];
      const x = d3.scaleLinear([0, 1], [42, 1038]);
      const tramos = svg.append("g");
      const indicador = svg.append("g");
      indicador.append("line").attr("y1", 49).attr("y2", 80)
        .attr("stroke", c.negro).attr("stroke-width", 4);
      indicador.append("path").attr("d", "M-10 70L10 70L0 83Z").attr("fill", c.negro);
      const valor = texto(indicador, 0, 33, "", 26, 800);
      let prueba = 0, semilla = 0;
      function dibujar() {
        const u = puntos[semilla];
        const { final } = distribucion(prueba);
        const extremos = [0, ...d3.cumsum(final)];
        const elegido = d3.bisectRight(extremos, u) - 1;
        tramos.selectAll("*").remove();
        final.forEach((p, j) => {
          const izq = x(extremos[j]), longitud = x(p) - x(0);
          caja(tramos, izq + 2, 88, longitud - 4, 76, j === elegido ? c.primary : c.soft);
          texto(tramos, izq + longitud / 2, 119, "ABCD"[j], 27, 800);
          texto(tramos, izq + longitud / 2, 150, fmtPct(p), 22);
        });
        extremos.forEach((v, i) => {
          texto(tramos, x(v), 202, i === 0 || i === final.length ? numero(v, 0) : numero(v, 3), 23, 700);
        });
        mover(indicador).attr("transform", "translate(" + x(u) + ",0)");
        valor.text("u = " + numero(u, 4)).attr("text-anchor", u > .90 ? "end" : "middle");
        estado.text("Semilla " + semilla + " · " + numero(extremos[elegido], 3) + " ≤ u < "
          + numero(extremos[elegido + 1], 3) + " · " + "ABC"[elegido] + " · " + respuestas[elegido]);
      }
      indicador.attr("transform", "translate(" + x(puntos[semilla]) + ",0)");
      opciones("Temperatura y top-p", configuraciones, 0, i => { prueba = i; dibujar(); });
      opciones("Semilla de Python", ["Semilla 0", "1", "2"], 0, i => { semilla = i; dibujar(); });
      dibujar();
    }

    function perdida() {
      // Hoffmann et al. (2022), D.2, ec. 10. Se trazan estimaciones, no puntos medidos.
      const estimar = n => 1.69 + 406.4 / (n * 1e9) ** .34 + 410.7 / (20e9 / n) ** .28;
      const x = d3.scaleLinear([.5, 4], [107, 1025]);
      const y = d3.scaleLinear([2.56, 2.72], [178, 38]);
      texto(svg, 20, 24, "Pérdida estimada · nats por token", 20, 800, "start");
      texto(svg, 1038, 225, "N · miles de millones de parámetros", 20, 800, "end");
      [2.56, 2.60, 2.64, 2.68, 2.72].forEach(v => {
        texto(svg, 90, y(v) + 7, numero(v), 20, 400, "end");
        svg.append("line").attr("x1", x(.5)).attr("x2", x(4)).attr("y1", y(v))
          .attr("y2", y(v)).attr("stroke", c.border).attr("stroke-width", 2);
      });
      [.5, 1, 2, 3, 4].forEach(v => texto(svg, x(v), 201, numero(v, v === .5 ? 1 : 0), 21));
      svg.append("path").datum(d3.range(50, 401).map(i => i / 100))
        .attr("fill", "none").attr("stroke", c.primaryDark).attr("stroke-width", 5)
        .attr("d", d3.line().x(x).y(n => y(estimar(n))));
      [1, 2].forEach((n, j) => {
        texto(svg, x(n), y(estimar(n)) - 24, j === 0 ? "A" : "B", 23, 800);
        svg.append("circle").attr("cx", x(n)).attr("cy", y(estimar(n))).attr("r", 6).attr("fill", c.negro);
      });
      const puntero = svg.append("circle").attr("fill", "none").attr("stroke", c.negro)
        .attr("stroke-width", 3).attr("r", 13).attr("cx", x(1)).attr("cy", y(estimar(1)));
      function dibujar(i) {
        const n = [1, 2, 4][i];
        mover(puntero).attr("cx", x(n)).attr("cy", y(estimar(n)));
        estado.text(`N = ${n} y D = ${20 / n} (miles de millones) · Pérdida estimada ${numero(estimar(n), 3)} nats/token`);
      }
      opciones("Mismo cómputo", ["Plan A", "Plan B", "Otro reparto"], 0, dibujar);
      dibujar(0);
    }

    function revision() {
      const revisiones = [0, 5, 6, 7, 10];
      const pesos = valor => valor.toLocaleString("es-CL") + " CLP";
      const mil = 1000;
      const pequeno = 2 * mil, mayor = 5 * mil;
      const x = d3.scaleLinear([0, 7000], [188, 895]);
      caja(svg, 189, 10, 27, 24, c.primary);
      texto(svg, 228, 31, "Uso del modelo", 23, 700, "start");
      caja(svg, 477, 10, 27, 24, c.negro);
      texto(svg, 519, 31, "Revisiones adicionales", 23, 700, "start");
      [pequeno, mayor].forEach((total, j) => {
        const y = 60 + 82 * j;
        texto(svg, 164, y + 39, j ? "Mayor" : "Pequeño", 26, 800, "end");
        caja(svg, x(0), y, x(7000) - x(0), 58);
        caja(svg, x(0), y, x(total) - x(0), 58, c.primary);
      });
      const costo = caja(svg, x(pequeno), 60, 0, 58, c.negro);
      svg.append("line").attr("x1", x(mayor)).attr("x2", x(mayor))
        .attr("y1", 47).attr("y2", 214).attr("stroke-dasharray", "6 4")
        .attr("stroke", c.gray).attr("stroke-width", 3);
      const total = texto(svg, 1062, 99, "", 25, 800, "end");
      texto(svg, 1062, 181, pesos(mayor), 25, 800, "end");
      function dibujar(i) {
        const extra = 500 * revisiones[i];
        const ahorro = mayor - pequeno - extra;
        mover(costo).attr("width", x(pequeno + extra) - x(pequeno));
        total.text(pesos(pequeno + extra));
        const diferencia = ahorro === 0 ? "Mismo costo" :
          "El pequeño cuesta " + pesos(Math.abs(ahorro)) + (ahorro > 0 ? " menos" : " más");
        estado.text(revisiones[i] + " × 500 CLP = " + pesos(extra) + " en revisión · " + diferencia);
      }
      opciones("Revisiones adicionales por cada mil órdenes", ["0 revisiones", "5", "6", "7", "10"], 0, dibujar);
      dibujar(0);
    }

    // Una misma traducción. El signo ? nunca se proporciona como respuesta al decodificador.
    function traductor() {
      const lienzo = svg.append("g");
      const pasos = [
        ["1 · Tarea", "Ya escribimos «approved». ¿Qué palabra falta para traducir «orden aprobada»?"],
        ["2 · Leer", "En la autoatención cada posición consulta las piezas de la misma frase. Queda una fila por posición."],
        ["3 · Tapar", "La máscara causal permite consultar solo lo escrito hasta aquí. La respuesta futura sigue oculta."],
        ["4 · Cruzar", "La consulta del inglés se compara con las claves del español para mezclar sus valores. Pesos de aula."],
        ["5 · Elegir", "La capa lineal puntúa cada token. Softmax convierte los puntajes en probabilidades. Añadimos «order» al prefijo."],
        ["6 · Repetir", "Con «approved order» ya escrito, el modelo puede elegir el símbolo de fin y detenerse."],
      ];
      function dibujar(i) {
        lienzo.selectAll("*").remove();
        const modulo = (x, y, w, frase, activo = false) => {
          caja(lienzo, x, y, w, 57, activo ? c.primary : c.soft);
          texto(lienzo, x + w / 2, y + 38, frase, 26, 800);
        };
        const flecha = (x1, y1, x2, y2, peso = 4) => {
          const angulo = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
          const linea = lienzo.append("line").attr("stroke", c.primaryDark).attr("stroke-width", peso)
            .attr("x1", x1).attr("y1", y1).attr("x2", x1).attr("y2", y1);
          mover(linea).attr("x2", x2).attr("y2", y2);
          lienzo.append("path").attr("d", "M-15,-9 L0,0 L-15,9 Z").attr("fill", c.primaryDark)
            .attr("transform", "translate("+x2+","+y2+") rotate("+angulo+")");
        };
        const rotulo = (x, y, t) => texto(lienzo, x, y, t, 23, 700);
        if (i === 0) {
          rotulo(193, 55, "Entrada completa");
          modulo(23, 82, 340, "orden aprobada");
          flecha(380, 110, 523, 110);
          rotulo(693, 55, "Salida escrita");
          modulo(540, 82, 306, "approved");
          modulo(863, 82, 178, "?", true);
          rotulo(952, 179, "Por predecir");
        } else if (i === 1) {
          rotulo(160, 38, "Palabra + posición");
          modulo(10, 60, 300, "1   orden");
          modulo(10, 151, 300, "2   aprobada");
          rotulo(542, 38, "Autoatención");
          rotulo(900, 38, "Entrada codificada");
          for (const y of [88, 179]) {
            for (const destino of [88, 179]) flecha(320, y, 748, destino);
          }
          modulo(760, 60, 300, "orden en contexto", true);
          modulo(760, 151, 300, "aprobada en contexto", true);
        } else if (i === 2) {
          rotulo(322, 38, "Prefijo inglés que sí puede consultar");
          modulo(36, 72, 240, "inicio", true);
          modulo(326, 72, 267, "approved", true);
          flecha(457, 156, 166, 156);
          rotulo(306, 202, "Autoatención causal");
          lienzo.append("path").attr("d","M646,24 V213").attr("stroke",c.negro)
            .attr("stroke-dasharray","8 8").attr("stroke-width",4);
          rotulo(854, 38, "Futuro oculto");
          modulo(718, 72, 277, "?");
          rotulo(856, 187, "Respuesta por generar");
        } else if (i === 3) {
          rotulo(180, 38, "Fuente codificada");
          modulo(14, 59, 326, "orden en contexto", true);
          modulo(14, 150, 326, "aprobada en contexto");
          flecha(350, 88, 703, 123, 11);
          flecha(350, 178, 703, 139, 3);
          rotulo(527, 67, "90 %");
          rotulo(527, 205, "10 %");
          rotulo(882, 73, "Decodificador");
          modulo(717, 103, 329, "tras «approved»");
          rotulo(879, 197, "Atención cruzada");
        } else {
          rotulo(196, 39, "Prefijo");
          modulo(4, 84, 378, i === 4 ? "inicio   approved" : "inicio   approved   order");
          flecha(393, 113, 478, 113);
          rotulo(622, 39, "Puntuar y normalizar");
          modulo(490, 84, 266, "lineal + softmax");
          flecha(768, 113, 846, 113);
          rotulo(959, 39, "Elección");
          modulo(857, 84, 211, i === 4 ? "order" : "fin", true);
          rotulo(540, 206, i === 4 ? "Nueva traducción parcial  →  approved order" : "Traducción terminada  →  approved order");
        }
        estado.text(pasos[i][1]);
      }
      opciones("Traducción paso a paso", pasos.map(paso => paso[0]), 0, dibujar);
      dibujar(0);
    }

    function arquitectura() {
      // Corte de una capa pre-norm. El mismo mapa sigue visible en todos los pasos.
      const pasos = [
        ["Entrar", "¿Qué entra en cada columna?",
          "Una fila por pieza del texto.",
          "El ID selecciona un vector.",
          "Al sumarle una señal de posición,",
          "«orden aprobada» se distingue de",
          "«aprobada orden».",
          "A la derecha ya salió «approved»."],
        ["Leer", "¿Qué sabe «orden»?",
          "El codificador lee todo el español.",
          "Cada posición pregunta por las demás,",
          "incluida ella misma. Varias cabezas",
          "hacen sus propias mezclas en paralelo.",
          "Al final queda una fila por posición.",
          "¿Qué pasaría con un único resumen?"],
        ["Tapar", "¿Qué puede ver «approved»?",
          "La autoatención causal le deja leer",
          "el inicio y su propia posición.",
          "Al entrenar, la máscara le oculta",
          "«order», que es la respuesta buscada.",
          "Al generar, «order» aún no existe.",
          "La pregunta sale de esta columna."],
        ["Cruzar", "¿Qué aporta la izquierda?",
          "La derecha forma la consulta Q.",
          "Cada fila del español aporta una",
          "clave K para comparar y un valor V",
          "para mezclar según la coincidencia.",
          "Aquí buscamos la pista «orden».",
          "¿Qué se pierde al cortar esta flecha?"],
        ["Transformar", "FFN · Red por posición",
          "Dos capas lineales y una activación",
          "transforman las características de",
          "cada fila. Se aplica la misma red",
          "a todas las posiciones de esa capa.",
          "La atención mezcla entre filas.",
          "La FFN trabaja dentro de cada fila."],
        ["Sumar", "¿Por dónde viaja x?",
          "En cada subcapa, x sigue dos rutas.",
          "Una copia llega intacta a la suma.",
          "Otra pasa por Norm y la operación F.",
          "Norm ajusta la escala dentro de la fila.",
          "Si F devuelve cero, ¿qué sobrevive?",
          "Pre-norm    y = x + F(Norm(x))"],
        ["Elegir", "¿Cómo aparece «order»?",
          "Tras las capas del decodificador,",
          "la última fila normalizada pasa por",
          "una proyección lineal. Da un puntaje",
          "por cada token del vocabulario.",
          "Softmax convierte esos puntajes en",
          "probabilidades. Elegimos y repetimos."],
      ];
      svg.attr("viewBox", "0 0 1080 330");
      const nodos = [
        [0, 282, "orden aprobada", [0]], [294, 282, "inicio · approved", [0]],
        [0, 214, "Autoatención", [1, 5]], [294, 214, "Atención causal", [2, 5]],
        [0, 146, "Red FFN", [4, 5]], [294, 146, "Atención cruzada", [3, 5]],
        [0, 78, "Norm · memoria", [1, 3]], [294, 78, "Red FFN", [4, 5]],
        [294, 10, "Norm → Lineal", [6]],
      ];
      const cajas = nodos.map(([x, y, nombre]) => {
        const rect = caja(svg, x, y, 214, 40);
        texto(svg, x + 107, y + 28, nombre, 23, 700);
        if (y > 10 && !(x === 0 && y === 78)) {
          texto(svg, x + 107, y - 5, "↑", 27, 800);
        }
        return rect;
      });
      texto(svg, 107, 30, "Codificador", 25, 800);
      texto(svg, 107, 57, "Español", 22);
      texto(svg, 248, 140, "K, V", 21, 800);
      texto(svg, 445, 207, "Q", 20, 800);
      const cruce = svg.append("path").attr("d", "M214 98 H248 V118 M248 147 V166 H289 M279 158 L289 166 L279 174")
        .attr("fill", "none").attr("stroke-width", 4);
      const panel = svg.append("g").attr("transform", "translate(550,0)");
      function dibujar(i) {
        cajas.forEach((rect, j) => mover(rect).attr("fill", nodos[j][3].includes(i) ? c.primary : c.soft));
        mover(cruce).attr("stroke", i === 3 ? c.primaryDark : c.negro);
        const [, titulo, ...filas] = pasos[i];
        panel.selectAll("*").remove();
        texto(panel, 0, 36, titulo, 30, 800, "start");
        if (i === 5) {
          panel.append("path").attr("d", "M28 98 H432 M57 98 V155 H448 V119 M422 90 L432 98 L422 106 M440 129 L448 119 L456 129")
            .attr("stroke", c.primaryDark).attr("stroke-width", 4).attr("fill", "none");
          caja(panel, 86, 74, 118, 48, c.soft);
          caja(panel, 244, 74, 144, 48, c.primary);
          texto(panel, 12, 105, "x", 28, 800);
          texto(panel, 145, 107, "Norm", 25, 700);
          texto(panel, 316, 107, "F", 26, 800);
          texto(panel, 448, 108, "⊕", 32, 800);
          texto(panel, 245, 187, "Copia de x", 22, 700);
          texto(panel, 0, 226, filas[3], 25, 400, "start");
          texto(panel, 0, 264, filas[5], 25, 700, "start");
          texto(panel, 0, 307, filas[4], 25, 400, "start");
        } else filas.forEach((s, j) => texto(panel, 0, 87 + 43 * j, s, 25, j === 5 ? 700 : 400, "start"));
        estado.text(titulo + " " + filas.join(" "));
      }
      opciones("Seguir las operaciones del Transformer", pasos.map((p, i) => (i + 1) + " · " + p[0]), 0, dibujar);
      dibujar(0);
    }

    function conteo() {
      const filas = [[6, 8, 11, 11, 13], [12, 11, 7, 7, 5], [6, 6, 6, 7, 13],
        [8, 10, 11, 9, 4], [10, 11, 5, 10, 8]];
      const tabla = filas.map(f => [...f, d3.sum(f)]);
      tabla.push([...d3.transpose(filas).map(f => d3.sum(f)), 15]);
      const pistas = [
        ["Cada punto es una letra.", "Se ordenan en 10 filas de 10.", "Las columnas 1 y 6 reúnen", "20 letras. Seis son vocales."],
        ["Una columna de la tabla", "resume 100 letras del libro.", "6 + 12 + 6 + 8 + 10 = 42", "vocales en las primeras 100."],
        ["42 + 46 + 40 + 44 + 43", "= 215 vocales en 500 letras.", "Márkov restó 200 al total.", "Por eso anotó 15 abajo."],
      ];
      function dibujar(i) {
        svg.selectAll("*").remove();
        for (let j = 0; j < 100; j++) {
          const par = [0, 5].includes(j % 10);
          caja(svg, 8 + (j % 10) * 23, 6 + Math.floor(j / 10) * 22, 16, 16, i === 0 && par ? c.primary : c.border);
        }
        tabla.forEach((fila, r) => {
          texto(svg, 322, 29 + 36 * r, r === 5 ? "Total" : (r + 1) + " y " + (r + 6), 21, 700, "end");
          fila.forEach((n, k) => {
            const activo = i === 0 ? r === 0 && k === 0 : i === 1 ? k === 0 : r === 5;
            const x = 335 + k * 53, y = 5 + r * 36;
            caja(svg, x, y, 50, 33, activo ? c.primary : c.soft);
            texto(svg, x + 25, y + 25, n, 23, r === 5 || k === 5 ? 800 : 400);
          });
        });
        pistas[i].forEach((t, k) => texto(svg, 693, 46 + 47 * k, t, 25, k === 2 ? 800 : 400, "start"));
        estado.text(["Cada fila cuenta vocales en un par de columnas del cuadrado.", "El 42 cuenta vocales. ¿Nos dice cuántas se siguieron una a otra?", "Cuarenta tablas de 500 letras cubren las 20.000 de la muestra."][i]);
      }
      opciones("Reconstruye la primera tabla", ["1 · Una casilla", "2 · Cien letras", "3 · Quinientas letras"], 0, dibujar);
      dibujar(0);
    }

    function casa() {
      const muestras = JSON.parse(host.dataset.muestras).slice(0, 8);
      const marca = s => s.replaceAll(" ", "▁");
      function dibujar(i) {
        svg.selectAll("*").remove();
        const { texto: cadena, piezas, ids } = muestras[i];
        texto(svg, 540, 44, "«" + marca(cadena) + "»", 32, 700);
        const anchoPieza = Math.min(232, 895 / piezas.length);
        texto(svg, 145, 113, "Pieza", 26, 700, "end");
        texto(svg, 145, 190, "ID", 26, 700, "end");
        piezas.forEach((p, j) => {
          const x = 164 + j * anchoPieza;
          caja(svg, x, 68, anchoPieza - 8, 65, c.primary);
          caja(svg, x, 145, anchoPieza - 8, 65);
          texto(svg, x + anchoPieza / 2 - 4, 111, marca(p), 29, 700);
          texto(svg, x + anchoPieza / 2 - 4, 188, ids[j], 29, 700);
        });
        estado.text(piezas.length + (piezas.length === 1 ? " token" : " tokens") + " · " +
          piezas.map((p, j) => marca(p) + " → " + ids[j]).join("  ·  "));
      }
      opciones("Texto que se tokeniza", ["casa", "Casa", "▁casa", "casas", "casita", "Mi casa…", "La orden…", "El pago…"], 0, dibujar);
      dibujar(0);
    }

    function aprender() {
      function dibujar(n) {
        svg.selectAll("*").remove();
        // Modelo de dos salidas. Logits = fila, tasa 1, objetivo «azul».
        let x = 0;
        for (let j = 0; j < n; j++) x += 1 - 1 / (1 + Math.exp(-2 * x));
        const p = 1 / (1 + Math.exp(-2 * x));
        texto(svg, 202, 43, "Fila de «▁casa»", 28, 700);
        caja(svg, 24, 66, 355, 82);
        texto(svg, 202, 118, "(" + numero(x) + " , " + numero(-x) + ")", 34, 800);
        texto(svg, 202, 197, "Palabra observada: azul", 24);
        texto(svg, 427, 116, "→", 48, 700);
        texto(svg, 762, 43, "Probabilidad de la palabra siguiente", 27, 700);
        [p, 1 - p].forEach((v, j) => {
          const y = 72 + j * 73;
          texto(svg, 535, y + 34, j ? "gris" : "azul", 25, 700);
          caja(svg, 599, y, 340, 48);
          mover(caja(svg, 599, y, 0, 48, c.primary)).attr("width", v * 340);
          texto(svg, 1007, y + 34, fmtPct(v), 25, 700);
        });
        estado.text("Paso " + n + ". La pérdida mide la sorpresa por «azul» y vale " + numero(-Math.log(p), 3) + ". ¿Qué cambiaría si observaras «gris»?");
      }
      opciones("Repetir el mismo ejemplo de entrenamiento", ["Antes", "1 actualización", "2 actualizaciones", "3 actualizaciones"], 0, dibujar);
      dibujar(0);
    }

    // El grafo de la clase. Cada flecha va de una pregunta a la que la necesita.
    function mapa() {
      const bloque = Number(host.dataset.bloque);
      const nodos = [
        { x: 0, y: 81, a: "1 · Cómo escribe", b: "pieza por pieza", en: [1, 2] },
        { x: 286, y: 4, a: "2 · Cuánto cabe", b: "y cuánto cuesta", en: [2] },
        { x: 572, y: 4, a: "3 · Si importa", b: "el lugar de la pista", en: [2] },
        { x: 286, y: 158, a: "4 · Qué cifra elige", b: "y qué la respalda", en: [3] },
        { x: 572, y: 158, a: "5 · Qué tamaño", b: "de modelo probar", en: [3, 4] },
        { x: 858, y: 81, a: "Defender el pago", b: "con una orden nueva", en: [4] },
      ];
      const w = 222, h = 70;
      const punta = svg.append("defs").append("marker").attr("id", "u01-punta-" + bloque).attr("viewBox", "0 0 10 10")
        .attr("refX", 9).attr("refY", 5).attr("markerWidth", 7).attr("markerHeight", 7).attr("orient", "auto");
      punta.append("path").attr("d", "M0,0 L10,5 L0,10 z").attr("fill", c.negro);
      for (const [i, j] of [[0, 1], [0, 3], [1, 2], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]]) {
        const p = nodos[i], q = nodos[j], x1 = p.x + w, x2 = q.x, y1 = p.y + h / 2, y2 = q.y + h / 2;
        // 4 → pago pasa entre las dos filas para no cruzar la caja 5.
        const d = i === 3 && j === 5 ? `M${x1},${p.y + 14} C${x1 + 90},${y2} ${x2 - 200},${y2} ${x2 - 3},${y2}`
          : `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2 - 3},${y2}`;
        svg.append("path").attr("d", d).attr("fill", "none").attr("stroke", c.negro).attr("stroke-width", 2)
          .attr("marker-end", `url(#u01-punta-${bloque})`);
      }
      for (const { x, y, a, b, en } of nodos) {
        const activo = en.includes(bloque);
        caja(svg, x, y, w, h, activo ? c.primary : c.soft).attr("stroke", c.negro).attr("stroke-width", activo ? 2 : 1);
        texto(svg, x + w / 2, y + 30, a, 23, 800);
        texto(svg, x + w / 2, y + 56, b, 20);
      }
      estado.remove();
      botones.remove();
    }

    const ejemplos = {
      "uai08-mapa": mapa,
      "uai08-aprender": aprender,
      "uai08-casa": casa,
      "uai08-conteo": conteo,
      "uai08-arquitectura": arquitectura,
      "uai08-translate": traductor,
      "uai08-pairs": pares, "uai08-align": alineacion,
      "uai08-pares-costo": costo, "uai08-bpe": fusiones,
      "uai08-window": ventana, "uai08-prefix": prefijo, "uai08-state": memoria,
      "uai08-query": consulta, "uai08-mask": mascara,
      "uai08-position": ubicacion, "uai08-nucleus": muestreo, "uai08-draw": sorteo,
      "uai08-loss": perdida, "uai08-revision": revision,
    };
    ejemplos[host.dataset.viz]();
    host.dataset.listo = "true";
  };
})();
