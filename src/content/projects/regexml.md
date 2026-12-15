---
title: "regexml — Fault-Tolerant XML Extractor (Python)"
summary: "A lightweight, fault-tolerant, text-first XML extraction library for Python designed for messy or malformed real-world data feeds."
year: "2026"
category: "Open Source"
stack: ["Python", "XML Extraction", "Fault-Tolerant Parsing", "Data Ingestion"]
featured: false
order: 4
repoUrl: "https://github.com/visitishan/regexml"
problem: "Standard strict XML parsers crash data ingestion pipelines when upstream systems emit slightly malformed or truncated XML payloads."
architecture: "Text-first, resilient extraction primitives in Python with minimal dependencies so ingestion jobs can gracefully recover fields."
impact: "Eliminates brittle parser failures in messy real-world ETL ingestion workflows."
---

Built out of practical data engineering frustration: upstream feeds aren't always spec-compliant, and pipelines shouldn't halt over a single stray character.
