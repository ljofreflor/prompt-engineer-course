"""Controles reproducibles para corrección. No se incluyen en las láminas."""
from collections import Counter
from contextlib import redirect_stdout
import csv
import io
import json
import math
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import documentos as doc
import laboratorio as lab
import mecanismos as m
import modelo_local
import representaciones as r


class Secuencia(unittest.TestCase):
    def test_word_final_sin_sucesora(self):
        inicio = lab.apertura()
        self.assertEqual(inicio["oneguin"]["clases"], "CCVCVC")
        self.assertEqual(inicio["oneguin"]["con_sucesora"], 3)
        self.assertEqual(inicio["oneguin"]["cv"], 2)
        self.assertEqual(inicio["orden"], inicio["pago"])
        self.assertEqual(inicio["orden"]["cv"], 3)
        self.assertEqual(m.transiciones("Л", "А")["con_sucesora"], 0)

    def test_orden_y_frecuencias_de_oneguin(self):
        muestra = lab.apertura()
        original, permutada = muestra["oneguin"], muestra["reordenada"]
        self.assertEqual(sorted(original["clases"]), sorted(permutada["clases"]))
        for fila, cv, vv in [(original, 2, 0), (permutada, 0, 1)]:
            self.assertEqual((fila["cv"], fila["con_sucesora"]), (cv, 3))
            self.assertEqual((fila["vv"], fila["vocales_con_sucesora"]), (vv, 2))
        libro = muestra["oneguin_1913"]
        self.assertEqual(sum(libro[p] for p in ("vv", "vc", "cv", "cc")), libro["letras"] - 1)
        self.assertAlmostEqual(libro["p_vocal"], 0.4319)
        self.assertAlmostEqual(libro["p_vocal_tras_c"], 0.663, places=3)
        self.assertAlmostEqual(libro["p_vocal_tras_v"], 0.128, places=3)

        self.assertAlmostEqual(libro["p_vocal_tras_vv"], 115 / 1104)
        self.assertAlmostEqual(libro["p_c_tras_cc"], 505 / 3827)

    def test_invarianza_y_contraejemplo(self):
        for muestra in r.MUESTRA["ejemplos"]:
            self.assertEqual(r.g(*muestra["piezas"]), muestra["texto"])
            self.assertEqual(len(muestra["ids"]), len(muestra["piezas"]))
        for piezas in [("c", "asa"), ("casa", ""), ("", "casa"), ("ca", "sa")]:
            self.assertEqual(r.g(*piezas), "casa")
            self.assertEqual(r.canonica(*piezas), [66, 5643])
        self.assertEqual(r.canonica(" ", "casa"), [10859])
        self.assertEqual(r.canonica("Casa"), [72701])
        a, b = r.comparar()
        self.assertEqual(a["ids_juntos"], b["ids_juntos"])
        self.assertNotEqual(a["ids_separados"], b["ids_separados"])
        self.assertNotEqual(a["suma_de_aula"], b["suma_de_aula"])

    def test_aprendizaje_de_una_fila(self):
        inicial, primera, segunda = r.aprendizaje(2)
        self.assertEqual(primera["fila"], (0.5, -0.5))
        self.assertAlmostEqual(primera["p_azul"], 0.731059, places=6)
        self.assertLess(segunda["perdida"], primera["perdida"])
        self.assertLess(primera["perdida"], inicial["perdida"])

    def test_control_cambia_una_cifra_completa(self):
        a, b = lab.apertura()["reconstrucciones"]
        self.assertEqual(a.replace(*m.MONTOS), b)
        prueba = m.trigrama()
        self.assertEqual(prueba["pasos"][1]["conteos"], {"180": 2, "225": 1})
        self.assertEqual(prueba["pasos"][0]["conteos"], {"$": 3})
        x, y = prueba["prefijos_ids"]
        self.assertEqual(sum(i != j for i, j in zip(x, y)), 1)
        self.assertEqual(len(x), len(y))
        self.assertEqual(x[-2:], y[-2:])

    def test_una_orden_tres_consultas(self):
        for q, w, y in [(1, 1/3, 8), (-1, 2/3, 6), (0, 1/2, 7)]:
            r = m.consultar_orden(q)
            self.assertAlmostEqual(r["pesos"][0], w)
            self.assertAlmostEqual(r["pesos"][1], 1-w)
            self.assertAlmostEqual(r["salida"], y)
        self.assertGreater(m.consultar_orden(2)["salida"], m.consultar_orden(1)["salida"])

    def test_causal_y_controles(self):
        casos = m.controles()
        for peso, esperado in zip(casos["referencia"]["pesos"], (1/3, 2/3, 0)):
            self.assertAlmostEqual(peso, esperado)
        # Con máscara, la tercera línea no cambia lo calculado con las dos primeras.
        self.assertAlmostEqual(casos["referencia"]["salida"], m.consultar_orden(1)["salida"])
        self.assertAlmostEqual(casos["consulta_subtotal"]["salida"], m.consultar_orden(-1)["salida"])
        self.assertEqual(casos["solo_valor_futuro"], casos["referencia"])
        self.assertAlmostEqual(casos["solo_sin_mascara"]["salida"], 99.96595150)
        self.assertEqual(m.atencion(fila=3), casos["solo_sin_mascara"])
        for caso in casos.values():
            self.assertAlmostEqual(sum(caso["pesos"]), 1)
        with self.assertRaises(ValueError):
            m.atencion(fila=0)

    def test_posicion_y_visibilidad_son_intervenciones_distintas(self):
        c = m.controles()
        self.assertAlmostEqual(c["permutada"]["salida"], c["referencia"]["salida"])
        self.assertAlmostEqual(c["con_posicion"]["salida"], 8.8)
        self.assertAlmostEqual(c["con_posicion_permutada"]["salida"], 7)
        self.assertEqual((c["fila_1"]["salida"], c["fila_1_permutada"]["salida"]), (4, 10))

    def test_otra_muestra_y_digitos(self):
        for tok in (m.BYTE, m.BPE):
            for texto in ("", "📎\nPrórroga $19.490", "tóner", "И"):
                self.assertEqual(tok.reconstruir(tok.codificar(texto)), texto)
        self.assertEqual(m.BPE.codificar("$180.000"), [36, 275, 46, 263])
        self.assertEqual(doc.segmentar(m.BPE, "$180.000")["error_conteo"], -4)
        a = doc.prueba_a()
        self.assertEqual([x["clp_mil_ordenes"] for x in a.values()], [554, 406])
        self.assertEqual(m.fusionar([1, 1, 1], (1, 1), 2), [2, 1])

    def test_copia_mismo_monto_con_y_sin_recorte(self):
        for tok, cantidades, aciertos in ((m.BYTE, [67, 68], [False, False]),
                                          (m.BPE, [43, 55], [True, False])):
            casos = doc.prueba_a()[tok.nombre]["copia"]
            self.assertEqual([c["tokens"] for c in casos], cantidades)
            self.assertEqual([c["acierto"] for c in casos], aciertos)
            for c in casos:
                self.assertEqual(c["sin_recorte"], "$10.540")
                self.assertTrue(c["acierto_sin_recorte"])
                self.assertTrue(c["texto"].startswith(c["visible"]))
                self.assertTrue(doc.copiar_total(tok, c["idioma"], c["tokens"])["acierto"])
                self.assertFalse(doc.copiar_total(tok, c["idioma"], 0)["acierto"])
        # Un corte a la mitad de la ó no puede inventar caracteres.
        n = doc.ORDENES_BREVES["es"].index("ó") + 1
        self.assertEqual(doc.copiar_total(m.BYTE, "es", n)["visible"], doc.ORDENES_BREVES["es"][:n-1])
        with self.assertRaises(ValueError):
            doc.copiar_total(m.BPE, "es", -1)

    def test_primer_paso_distinto_en_p01(self):
        for datos in doc.prueba_a().values():
            piezas = {f["texto"]: f["piezas"] for f in datos["muestras"]}
            x, y = piezas["$10.450"], piezas["$10.540"]
            self.assertEqual(x[:4], y[:4])
            self.assertEqual("".join(x[:4]), "$10.")
            self.assertEqual((x[4], y[4]), ("4", "5"))

    def test_posicion_controlada_y_empate(self):
        variantes = list(doc.variantes())
        self.assertEqual(len(variantes), 3)
        for _, bloques, texto, ids in variantes:
            self.assertEqual(Counter(ids), Counter(variantes[0][-1]))
            self.assertEqual([s for s in bloques if s != doc.PISTA], variantes[0][1][1:])
            self.assertEqual(m.BPE.reconstruir(ids), doc.CONSIGNA + texto)
        self.assertEqual(len({tuple(v[-1]) for v in variantes}), 3)
        b = doc.prueba_b()
        self.assertEqual([v["acierto"] for v in b if v["regla"] == "extremos"], [True, False, True])
        self.assertTrue(all(v["respaldo"] for v in b if v["regla"] == "todos"))

    def test_temperatura_antes_del_prefijo_minimo(self):
        casos = lab.prueba_c()
        self.assertEqual([len(c["seleccion"]) for c in casos], [2, 3, 3])
        for c in casos:
            self.assertAlmostEqual(sum(c["final"]), 1)
            self.assertEqual(c["voraz"], 0)
            k = len(c["seleccion"])
            self.assertLess(c["acumuladas"][k-2], c["p"])
            self.assertGreaterEqual(c["acumuladas"][k-1], c["p"])
        self.assertAlmostEqual(casos[1]["probabilidades"][0], math.sqrt(.6)/sum(map(math.sqrt, [.6,.25,.10,.05])))
        self.assertEqual(m.nucleo(1, 0.60)["seleccion"], [0])
        self.assertEqual(m.nucleo(1, 1)["seleccion"], [0, 1, 2, 3])
        self.assertEqual(m.nucleo(1, 0.70, [0, 1, 2])["seleccion"], [2, 1])
        for t, p in ((0, 1), (1, 0), (-1, .9), (1, 1.1)):
            with self.assertRaises(ValueError):
                m.nucleo(t, p)

    def test_presupuesto_y_perdida(self):
        x, y = m.escala()["planes"]
        self.assertEqual(x["flop"], 12*10**19)
        self.assertEqual(x["flop"], y["flop"])
        self.assertAlmostEqual(x["perdida_estimada_nats"], 2.580048, places=5)
        self.assertAlmostEqual(y["perdida_estimada_nats"], 2.620558, places=5)
        for muestra in m.escala()["curva"]:
            self.assertTrue(math.isclose(muestra["flop"], x["flop"]))


class Evidencia(unittest.TestCase):
    def test_formato_campos_y_abstencion(self):
        p = doc.PILOTOS["P03"]
        def revisar(s):
            return doc.evaluar(s, p["texto"], p["esperado"])
        self.assertFalse(revisar("no JSON")["json_valido"])
        self.assertFalse(revisar("NaN")["json_valido"])
        self.assertTrue(revisar("[]")["json_valido"])
        self.assertFalse(revisar("[]")["esquema"])
        self.assertFalse(revisar("{}")["abstencion_correcta"])
        self.assertTrue(revisar(json.dumps(p["esperado"]))["aceptable"])
        falso = revisar(json.dumps({**p["esperado"], "monto": "$7.940"}))
        self.assertTrue(falso["esquema"])
        self.assertFalse(falso["respaldo_monto"])
        self.assertEqual(falso["cita_monto"], "")

    def test_valores_acertados_sin_evidencia(self):
        ficha = doc.PILOTOS["P01"]
        for campo, etiqueta in zip(("folio", "fecha", "monto"), ("Folio", "Fecha", "Total aprobado")):
            texto = ficha["texto"].replace(etiqueta, "Referencia")
            f = doc.evaluar(json.dumps(ficha["esperado"]), texto, ficha["esperado"])
            self.assertTrue(f["ok_" + campo])
            self.assertFalse(f["cita_" + campo])
            self.assertFalse(f["aceptable"])

    def test_variabilidad_y_acierto_son_medidas_distintas(self):
        resultados = [f["simulacion_P01"] for f in lab.prueba_c()]
        self.assertEqual([len({m["salida"] for m in r}) for r in resultados], [2, 2, 3])
        self.assertEqual([sum(m["ok_monto"] for m in r) for r in resultados], [2, 0, 1])

    def test_intervencion_reproducible(self):
        filas = doc.linea_base()
        self.assertEqual(filas, doc.linea_base())
        self.assertEqual(len(filas), 9)
        control = doc.linea_base(regla="etiqueta")
        self.assertEqual([f["candidato"] for f in filas], [f["candidato"] for f in control])
        self.assertEqual(sum(f["aceptable"] for f in filas), 7)
        self.assertTrue(all(f["aceptable"] for f in control))
        self.assertTrue(all(f["candidato"] == "A" for f in doc.linea_base(voraz=True)))
        self.assertNotEqual(filas, doc.linea_base(t=2))

    def test_registro_sin_sobrescritura(self):
        with TemporaryDirectory() as tmp:
            carpeta = Path(tmp) / "demo"
            datos = {"pilotos": {"tipo": "simulación", "resultado": doc.linea_base()}}
            lab.guardar(datos, carpeta)
            self.assertEqual(json.loads((carpeta / "registro.json").read_text())["etapas"], datos)
            with (carpeta / "linea-base.csv").open() as f:
                self.assertEqual(len(list(csv.DictReader(f))), 9)
            with self.assertRaises(FileExistsError):
                lab.guardar(datos, carpeta)

    def test_cliente_con_doble_sin_modelo(self):
        with patch.object(modelo_local, "consulta", return_value=("", "doble", 8)) as consulta:
            filas = modelo_local.medir("doble", "test", 3, 1, .8)
        self.assertEqual(consulta.call_count, 9)
        self.assertFalse(any(f["aceptable"] for f in filas))
        self.assertTrue(all(f["tokens_motor"] == 8 for f in filas))

    def test_etiquetas_de_etapa_con_doble_sin_modelo(self):
        for etapa, configuraciones in (("b", 1), ("c", 3), ("pilotos", 1)):
            argumentos = ["modelo_local", "--modelo", "doble", "--etapa", etapa, "--version", "test"]
            with TemporaryDirectory() as tmp, patch.object(modelo_local, "RAIZ", Path(tmp)), \
                    patch.object(modelo_local, "consulta", return_value=("", "doble", 8)), \
                    patch.object(sys, "argv", argumentos), redirect_stdout(io.StringIO()):
                modelo_local.main()
                registros = list(Path(tmp).glob("sandbox/*/registro.json"))
                self.assertEqual(len(registros), configuraciones)
                for registro in registros:
                    datos = json.loads(registro.read_text(encoding="utf-8"))["etapas"]
                    self.assertEqual(list(datos), [etapa])
                    filas = datos[etapa]["resultado"]
                    self.assertEqual(len(filas), 9)
                    self.assertTrue(all(f["tipo"] == datos[etapa]["tipo"] for f in filas))
                    self.assertEqual(registro.with_name("linea-base.csv").exists(), etapa == "pilotos")


if __name__ == "__main__":
    unittest.main()
