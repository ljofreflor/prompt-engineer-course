"""Pruebas de la consigna y del circuito de corrección. No requieren un modelo."""

import json
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch
from pathlib import Path

import lora_lab as lab


class TallerLoRA(unittest.TestCase):
    def test_separacion_y_contrato(self):
        training, practice = lab.training_cases(), lab.practice_cases()
        actual = lab.evaluation_cases(lab.RESERVE)
        orders = [case for case in actual if case["group"] == "documento"]
        controls = [case for case in actual if case["group"] == "control"]
        self.assertEqual((len(training), len(practice), len(orders), len(controls)), (24, 3, 3, 6))
        all_orders = training + practice + orders
        self.assertEqual(len(set(c["id"] for c in all_orders)), len(all_orders))
        self.assertEqual([c["expected"]["monto"] for c in practice], ["180000", "70000", None])
        for case in all_orders:
            self.assertEqual(case["prompt"], lab.INSTRUCTION + "\n\n" + case["document"])
            self.assertTrue(lab.evaluate(case, json.dumps(case["expected"]))["aceptado"])
        self.assertTrue(any(c["expected"]["monto"] is None for c in orders))

    def test_cita_y_abstencion(self):
        order, _, pending = lab.practice_cases()
        wrong = {**order["expected"], "evidencia": {**order["expected"]["evidencia"],
                                                    "monto": "Subtotal $225.000"}}
        result = lab.evaluate(order, json.dumps(wrong))
        self.assertEqual((result["campos_correctos"], result["campos_con_respaldo"]), (3, 2))
        self.assertFalse(result["aceptado"])
        for wrong_output in ("No hay monto", "{}", "null", json.dumps({**pending["expected"], "monto": "54000"})):
            self.assertFalse(lab.evaluate(pending, wrong_output)["abstencion_correcta"])
        self.assertTrue(lab.evaluate(pending, json.dumps(pending["expected"]))["abstencion_correcta"])

    def test_aislar_la_reserva(self):
        cases = json.loads(lab.RESERVE.read_text(encoding="utf-8"))
        with tempfile.TemporaryDirectory() as temp:
            reserve = Path(temp) / "test.json"
            for bad_id in ("OC-2042", "OC-2300", cases[1]["folio"]):
                sample = json.dumps(cases).replace(cases[0]["folio"], bad_id)
                reserve.write_text(sample, encoding="utf-8")
                with self.assertRaisesRegex(ValueError, "repite un folio"):
                    lab.evaluation_cases(reserve)
        cli = [sys.executable, lab.__file__, "--demo", "--evaluar"]
        rejected = subprocess.run(cli, capture_output=True, text=True)
        self.assertNotEqual(rejected.returncode, 0)
        self.assertIn("requiere --train", rejected.stderr)

    def test_reporte_con_reserva_y_tarifa(self):
        # Aísla la CLI, sin descargar pesos ni simular rendimiento del modelo.
        def stub(args, cases):
            outputs = [""] * len(cases)
            return {"base": outputs, "lora": outputs, "segundos_entrenamiento": 90}

        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "taller.json"
            args = ["lab", "--train", "--evaluar", "--tarifa-clp-hora", "400", "--out", str(path)]
            with patch.object(lab, "train", stub), patch.object(sys, "argv", args), patch("builtins.print"):
                lab.main()
            report = json.loads(path.read_text(encoding="utf-8"))
        self.assertEqual(report["modo"], "evaluacion")
        self.assertEqual(report["costo_ajuste_clp"], 10)
        self.assertTrue(report["reserva_de_ejemplo"])
        self.assertEqual(len(report["resultados"]), 9)
        self.assertEqual(report["resultados"][0]["caso"], "OC-2044")

    def test_reporte_de_ensayo(self):
        raw = subprocess.check_output([sys.executable, lab.__file__, "--demo"], text=True)
        report = json.loads(raw)
        self.assertEqual(report["modo"], "simulacion")
        rows = report["resultados"]
        self.assertEqual([r["caso"] for r in rows[:3]], ["OC-2041", "OC-2042", "OC-2043"])
        self.assertFalse(rows[0]["base"]["aceptado"])
        self.assertTrue(rows[0]["lora"]["aceptado"])
        self.assertTrue(rows[2]["lora"]["abstencion_correcta"])
        self.assertTrue(rows[-1]["base"]["correcto"])
        self.assertFalse(rows[-1]["lora"]["correcto"])
        self.assertNotIn("adaptador", report)


if __name__ == "__main__":
    unittest.main()
