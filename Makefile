# Labs Magíster IA — cero fricción (LM Studio / OpenAI-compatible)
# Uso: make smoke | make lab-09-u02 | make labs-09

export OPENAI_BASE_URL ?= http://localhost:1234/v1
export OPENAI_API_KEY ?= lm-studio
export OPENAI_MODEL ?= local-model

.PHONY: help smoke test-08 test-08-u03 test-08-u06 test-08-slides lab-08-transferencia lab-08-u01 lab-08-u01-lm test-08-u01 lab-08-u03 lab-08-u04 lab-08-u05 lab-08-u06 lab-09-u01 lab-09-u01-compaction lab-09-u02 lab-09-u03 lab-09-u04 lab-09-u04-harness labs-09 lab-11-u01 referents-fetch hours-audit-demo compliance-snapshot

# Optional: make hours-audit-demo RENDER=1  (requires manim + ffmpeg)
RENDER ?=

help:
	@echo "Targets:"
	@echo "  make smoke            — ping LM Studio / API local"
	@echo "  make lab-08-u01       — clase 1 sin red, de Márkov a la línea base"
	@echo "  make test-08          — pruebas de las siete clases y laboratorios sin red"
	@echo "  make lab-08-transferencia — evaluar en U6 una simulación nueva de U5"
	@echo "  make test-08-u01      — verificar cálculos y controles locales"
	@echo "  make lab-08-u01-lm    — sondeo opcional de temperatura con LM Studio"
	@echo "  make lab-08-u03       — análisis de ejemplo LoRA, sin GPU"
	@echo "  make lab-08-u04       — costo local y API en CLP por mes"
	@echo "  make lab-08-u05       — comparación de inferencia con datos sintéticos"
	@echo "  make lab-08-u06       — evaluación pareada y concordancia"
	@echo "  make lab-09-u01       — salida estructurada"
	@echo "  make lab-09-u01-compaction — bloat vs compaction (SII/boletas) + rúbrica"
	@echo "  make lab-09-u02       — regresión + rúbrica (JSON en labs/09/runs/)"
	@echo "  make lab-09-u03       — verificación"
	@echo "  make lab-09-u04       — agente ReAct"
	@echo "  make lab-09-u04-harness — from-scratch vs harness (ClaveÚnica) + rúbrica"
	@echo "  make labs-09          — u01→u04 + compaction + harness"
	@echo "  make lab-11-u01       — health + rúbrica (formato·calidad·seguridad·costo)"
	@echo "  make hours-audit-demo — Manim horas lectivas dry-run (08/u01 → tmp/hours-audit.md); RENDER=1 si manim"
	@echo "  make compliance-snapshot — tmp/compliance.md + src/data/compliance-snapshot.json (/cumplimiento/)"
	@echo "  make referents-fetch  — HTML público → tmp/referents/ (issue #1)"

smoke:
	python3 labs/smoke_local.py

lab-08-u01:
	python3 labs/08/u01/laboratorio.py

test-08-u01:
	python3 -m unittest discover -s labs/08/u01/tests -v

lab-08-u01-lm:
	python3 labs/08/u01/run_decode_probe.py

lab-08-u03:
	python3 labs/08/u03/lora_lab.py --demo

lab-08-u04:
	python3 labs/08/u04/estimate_cost.py

lab-08-u05:
	python3 labs/08/u05/measure_inference.py --output labs/08/runs/u05-inference.json

lab-08-u06:
	python3 labs/08/u06/evaluate.py --salida labs/08/runs/u06-eval-report.json

lab-08-transferencia: lab-08-u05
	python3 labs/08/u06/evaluate.py --u05 labs/08/runs/u05-inference.json --salida labs/08/runs/u06-transferencia.json

test-08: test-08-slides test-08-u01 test-08-u03 test-08-u06

test-08-slides:
	node --experimental-strip-types scripts/check-08.mjs

test-08-u03:
	python3 -m unittest discover -s labs/08/u03 -p 'test_*.py' -v

test-08-u06:
	python3 -m unittest discover -s labs/08/u06/tests -v

lab-09-u01:
	python3 labs/09/u01/run_structured.py

lab-09-u01-compaction:
	python3 labs/09/u01/run_compaction.py

lab-09-u02:
	python3 labs/09/u02/run_regression.py

lab-09-u03:
	python3 labs/09/u03/run_verify.py

lab-09-u04:
	python3 labs/09/u04/run_agent.py

lab-09-u04-harness:
	python3 labs/09/u04/run_from_scratch_vs_harness.py

labs-09: lab-09-u01 lab-09-u01-compaction lab-09-u02 lab-09-u03 lab-09-u04 lab-09-u04-harness

lab-11-u01:
	python3 labs/11/u01/health_wrapper.py

hours-audit-demo:
	python3 scripts/hours_audit.py --course 08 --unit u01 $(if $(RENDER),--render,)

compliance-snapshot:
	python3 scripts/compliance_check.py --snapshot

referents-fetch:
	python3 scripts/referents_fetch.py
