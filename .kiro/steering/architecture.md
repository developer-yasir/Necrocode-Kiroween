---
inclusion: always
title: "NecroCode Architectural Steering Document"
description: "Core architectural boundaries and design patterns for the NecroCode spec-driven legacy modernizer"
---

# NecroCode Architecture & Engineering Guidelines

## Mission
NecroCode acts as an autonomous necromancer for legacy enterprise code (COBOL, Fortran, Vintage C/C++, Python 2.7, PHP 4/5, Visual Basic 6). It transforms obsolete, dangerous, or unmaintainable code into clean, typed, high-performance modern architectures (TypeScript/Next.js, Python 3.12 FastAPI, Rust Tokio, Go Fiber).

## Architectural Principles
1. **Spec-Driven Before Synthesis (No Naive Translations):**
   - Direct translation is forbidden. The agent MUST first parse the Abstract Syntax Tree (AST), extract business logic rules, and formulate Kiro specifications (`requirements.md`, `design.md`, `tasks.md`).
2. **Deterministic Logic Parity:**
   - Resurrected code must adhere to 1:1 mathematical and functional parity with the original legacy code.
   - Every resurrected module must provide automated unit test suites (Jest/Vitest/Pytest/Cargo test).
3. **Strict Type Safety & Boundary Validation:**
   - In TypeScript: Use `zod` schema parsing for all network inputs.
   - In Python: Use `pydantic.BaseModel` v2.
   - In Rust: Use strong typing with `serde` and `Result<T, E>`.
4. **Resilience & Zero Hallucination:**
   - When converting financial calculations (e.g. COBOL `COMPUTE`), avoid IEEE-754 floating point rounding drift. Use fixed-point or precise decimal formatting.
