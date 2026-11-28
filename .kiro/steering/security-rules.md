---
inclusion: always
title: "NecroCode Security & Remediation Policy"
description: "Guidelines for identifying and automatically patching legacy security vulnerabilities during code resurrection"
---

# Security & Vulnerability Remediation Policy

When resurrecting legacy codebases, the agent must detect and automatically neutralize known legacy vulnerability archetypes:

1. **SQL Injection Remediation (e.g. PHP 4 `mysql_query`):**
   - Neutralize concatenated SQL strings.
   - Replace with parameterized queries (e.g., Prisma ORM, Kysely, or parameterized SQL statements).
2. **Buffer Overflows & Unsafe Memory (e.g. Vintage C `strcpy`, `gets`, raw pointers):**
   - In modern TypeScript/Python/Go: Memory safety is guaranteed by runtime.
   - In Rust: Enforce safe Rust with zero `unsafe` blocks, bounds-checked slices, and RAII.
3. **Globals & Shared Mutable State:**
   - Eliminate PHP `$GLOBALS`, legacy C global variables, and COBOL unencapsulated `WORKING-STORAGE SECTION` data.
   - Encapsulate all states into pure functions, immutable structs, or dependency-injected services.
4. **Secrets & Credentials:**
   - Detect hardcoded passwords or database connection strings.
   - Extract into environment variables (e.g., `process.env.DATABASE_URL`).
