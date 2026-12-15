---
title: "Building Fault-Tolerant XML Extraction in Python & Rust"
date: 2026-11-26
category: "Engineering & AI"
summary: "Why I built regexml (Python) and regex-xml-rust (Rust) — lightweight, text-first XML extraction libraries designed for messy real-world feeds."
tags: ["Python", "Rust", "Open Source", "Parsing"]
---

Strict XML parsers are great until an upstream enterprise feed drops an unescaped ampersand, an unclosed tag, or truncated payload mid-stream — and your entire ingestion pipeline halts.

To solve that cleanly without pulling heavy DOM trees into memory, I built two lightweight, text-first extraction libraries:

- **[`regexml`](https://github.com/visitishan/regexml)** (Python) — Fault-tolerant, text-first XML extraction built for real-world Python data pipelines.
- **[`regex-xml-rust`](https://github.com/visitishan/regex-xml-rust)** (Rust) — Bringing the same resilient, text-first extraction philosophy to Rust for high-throughput workloads.
