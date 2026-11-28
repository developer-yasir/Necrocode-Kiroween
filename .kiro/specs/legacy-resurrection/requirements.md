# Specification: Legacy Code Resurrection Engine

## 1. Objective
Provide a unified, autonomous framework that ingests obsolete programming languages, reverse-engineers their computational and business logic, and outputs production-grade modern microservices with 100% logic parity.

## 2. Supported Ingestion Formats
- **COBOL (ANSI-85 / Enterprise):** Financial routines, batch calculation loops, `COMPUTE`, `PERFORM UNTIL`.
- **Python 2.7:** Deprecated `print` statements, `urllib2`, `xrange`, raw dictionary iteration.
- **PHP 4 / 5:** Deprecated `mysql_connect`, unescaped superglobals, non-namespaced procedural scripts.
- **Vintage C / C++:** Pointer arithmetic, `malloc`/`free`, `printf`, unsafe string buffers.
- **Fortran (77 / 90):** Matrix mathematics, array-based numerical simulations.

## 3. Functional Requirements
1. **Source Detection:** Autonomously identify language variant, syntax edition, and potential danger zones (vulnerabilities).
2. **Kiro Spec Generation:** Emit `requirements.md`, `design.md`, and `tasks.md` dynamically for each transformation request.
3. **Target Code Generation:** Produce idiomatic TypeScript (Next.js 14 API), Python (FastAPI), Rust (Cargo), or Go.
4. **Dual Parity Verification:** Provide side-by-side execution testing showing input, legacy output, modern output, and latency delta.
5. **Zero-Friction Demo:** Enable single-click evaluation using pre-loaded legacy code scenarios.
