# Technical Design: NecroCode Resurrection Engine

## Architecture Overview
The system consists of a Next.js 14 Web Application operating a 4-stage pipeline:

```
[Input Stream] ──> [AST & Rule Extraction] ──> [Kiro Spec Synthesizer] ──> [Dual Parity Runner]
```

## Data Models

### LegacyAnalysis
```typescript
interface LegacyAnalysis {
  sourceLanguage: "COBOL" | "Python2" | "PHP4" | "C" | "Fortran" | "VB6";
  complexityScore: number; // 1-100
  vulnerabilitiesDetected: string[];
  extractedBusinessRules: string[];
  detectedVariables: { name: string; type: string; legacyPrecision?: string }[];
}
```

### ResurrectionOutput
```typescript
interface ResurrectionOutput {
  targetLanguage: "TypeScript" | "Python" | "Rust" | "Go";
  targetArchitecture: "REST_API" | "Library" | "CLI";
  resurrectedCode: string;
  unitTestsCode: string;
  kiroSpecs: {
    requirements: string;
    design: string;
    tasks: string;
  };
  parityReport: {
    verified: boolean;
    sampleInput: Record<string, any>;
    legacyOutput: Record<string, any>;
    resurrectedOutput: Record<string, any>;
    latencyComparison: {
      legacyMs: number;
      modernMs: number;
      speedupPercent: number;
    };
  };
}
```

## UI/UX Design System
- **Theme:** Cyber-Gothic / Dark Mode (`#040705` background, `#00ff88` emerald glow, `#e11d48` blood-red accent for legacy issues).
- **Audio:** Web Audio API sound generator for interactive feedback (gothic drone, success chord).
- **Diff Inspection:** Side-by-side comparative views highlighting legacy syntax vs modernized equivalents.
