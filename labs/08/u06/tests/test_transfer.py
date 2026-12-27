"""Pruebas sin proveedor para los talleres 2 y 3."""

import json
import subprocess
import sys
import tempfile
import unittest
from copy import deepcopy
from pathlib import Path

UNIT = Path(__file__).resolve().parents[1]
MEASURE = UNIT.parent / "u05" / "measure_inference.py"
sys.path.insert(0, str(UNIT))
from evaluate import DEMO, evaluate, from_u05, score_case


def run(script, *args):
    return json.loads(subprocess.check_output([sys.executable, script, *args], text=True))


class Transfer(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.simulation = run(MEASURE)
        cls.demo = json.loads(DEMO.read_text(encoding="utf-8"))

    def test_the_same_answers_retain_the_same_score(self):
        for repeat in (1, 2, 3):
            report = evaluate(from_u05(self.simulation, repeat))
            self.assertEqual(3, report["documentos"])
            self.assertEqual([3, 2], [report["resumen"][m]["aceptados"] for m in ("A", "B")])
            for row in self.simulation["attempts"]:
                if row["repeat"] != repeat:
                    continue
                model = "A" if row["variant"] == "documento-completo" else "B"
                result = report["resultados"][row["case"]][model]
                self.assertEqual(row["acceptable"], result["aceptado"])
                self.assertEqual(row["context"], result["entrada"])
                self.assertEqual(row["output"], result["salida_original"])
                self.assertEqual(json.loads(row["output"])["evidencia"], result["evidencia"])
                gold = next(d["expected"] for d in self.simulation["documents"] if d["id"] == row["case"])
                self.assertEqual(row["acceptable"], score_case(gold, json.loads(row["output"]))["aceptado"])

    def test_missing_context_and_missing_source_are_distinct(self):
        results = evaluate(from_u05(self.simulation))["resultados"]
        omitted = results["orden-02"]["B"]
        self.assertEqual({"monto": "recuperacion"}, omitted["errores"])
        self.assertTrue(omitted["formato_valido"])
        self.assertNotIn("21800", omitted["entrada"])
        self.assertEqual(["monto"], omitted["abstenciones_ante_omision"])
        illegible = results["orden-03"]["B"]
        self.assertTrue(illegible["aceptado"])
        self.assertEqual([], illegible["faltas_de_recuperacion"])

    def test_retrieval_plus_wrong_answer(self):
        data = deepcopy(self.simulation)
        row = data["attempts"][3]
        prediction = json.loads(row["output"])
        prediction["monto"] = "18000"
        prediction["evidencia"]["monto"] = "CLP 18000"
        row["output"] = json.dumps(prediction)
        scored = evaluate(from_u05(data))["resultados"]["orden-02"]["B"]
        self.assertEqual("contradiccion", scored["errores"]["monto"])
        self.assertEqual(["monto"], scored["faltas_de_recuperacion"])
        self.assertTrue(scored["cita_coincide"]["monto"])
        self.assertFalse(scored["valor_correcto"]["monto"])

    def test_format_and_evidence(self):
        case = from_u05(self.simulation)["casos"][0]
        prediction = case["predicciones"]["A"]
        gold = case["esperado"]
        for invalid in (None, [], "bad", {**prediction, "extra": "x"},
                        {**prediction, "evidencia": {}}, {**prediction, "fecha": 100}):
            self.assertFalse(score_case(gold, invalid)["formato_valido"])
        self.assertTrue(score_case(gold, gold)["aceptado"])
        self.assertFalse(score_case(gold, gold, require_evidence=True)["formato_valido"])
        prediction["evidencia"]["monto"] = "Cita inventada con 48000"
        scored = score_case(gold, prediction, case["texto"])
        self.assertEqual({"monto": "evidencia"}, scored["errores"])
        self.assertTrue(scored["valor_correcto"]["monto"])

    def test_invalid_json_is_preserved(self):
        report = deepcopy(self.simulation)
        report["attempts"][0]["output"] = "Total: 48000"
        result = evaluate(from_u05(report))["resultados"]["orden-01"]["A"]
        self.assertFalse(result["formato_valido"])
        self.assertEqual("Total: 48000", result["salida_original"])

    def test_pairs_must_be_complete_and_match_the_protocol(self):
        for key in ("missing", "duplicate", "tampered", "error"):
            report = deepcopy(self.simulation)
            rows = report["attempts"]
            if key == "missing":
                rows.pop(0)
            elif key == "duplicate":
                rows.append(rows[0])
            elif key == "tampered":
                rows[1]["context"] += " Valor agregado."
            else:
                rows[2]["error"] = "servidor no disponible"
            with self.assertRaises(ValueError, msg=key):
                from_u05(report)

    def test_linked_ratings_and_variants(self):
        demo = evaluate(self.demo)
        self.assertEqual(6, demo["documentos"])
        self.assertEqual(4, demo["pares_discordantes"])
        self.assertAlmostEqual(2 / 6, demo["diferencia_B_menos_A"])
        self.assertEqual(2, len(demo["controles_de_robustez"]))
        self.assertEqual({"n": 4, "acuerdo": 0.75, "kappa": 0.6}, demo["concordancia"]["entre_humanos"])
        disagreement = [r for r in demo["preferencias"] if r["humano_1"] != r["humano_2"]]
        self.assertEqual(["d4"], [r["id"] for r in disagreement])
        self.assertEqual("fecha", disagreement[0]["campo"])
        self.assertIn("15/07/2027", disagreement[0]["fragmento"])
        for k in ("id", "campo", "fragmento"):
            invalid = deepcopy(self.demo)
            invalid["preferencias"][0][k] = "inventado"
            with self.assertRaises(ValueError):
                evaluate(invalid)

    def test_commands_create_matching_reports_in_new_folders(self):
        with tempfile.TemporaryDirectory() as tmp:
            first, second = [Path(tmp) / unit / "result.json" for unit in ("u05", "u06")]
            source = run(MEASURE, "--output", first, "--repeats", "1")
            self.assertEqual(source, json.loads(first.read_text(encoding="utf-8")))
            output = run(UNIT / "evaluate.py", "--u05", first, "--salida", second)
            self.assertEqual(output, json.loads(second.read_text(encoding="utf-8")))
            self.assertEqual("simulación didáctica", output["origen"])


if __name__ == "__main__":
    unittest.main()
