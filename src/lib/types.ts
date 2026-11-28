export type SupportedSourceLanguage = 'COBOL' | 'Python2' | 'PHP4' | 'C' | 'Fortran' | 'VB6';

export type SupportedTargetLanguage = 'TypeScript' | 'Python' | 'Rust' | 'Go';

export type TargetArchitecture = 'REST_API' | 'Library' | 'CLI' | 'Serverless';

export interface LegacyCodeSample {
  id: string;
  title: string;
  language: SupportedSourceLanguage;
  year: number;
  origin: string;
  description: string;
  vulnerabilityAlert: string;
  rotScore: number; // 0-100
  code: string;
  defaultTarget: SupportedTargetLanguage;
  sampleInput: Record<string, any>;
}

export interface LegacyAnalysis {
  detectedLanguage: SupportedSourceLanguage;
  confidence: number;
  rotScore: number;
  linesOfCode: number;
  cyclomaticComplexity: number;
  vulnerabilities: {
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
    title: string;
    description: string;
    lineRef?: string;
  }[];
  extractedRules: string[];
  inferredTypes: {
    identifier: string;
    legacyType: string;
    suggestedType: string;
  }[];
}

export interface KiroGeneratedSpecs {
  requirements: string;
  design: string;
  tasks: string;
}

export interface ParityExecutionResult {
  verified: boolean;
  matchScore: number; // e.g. 100%
  sampleInput: Record<string, any>;
  legacyOutput: Record<string, any>;
  resurrectedOutput: Record<string, any>;
  performance: {
    legacyLatencyMs: number;
    modernLatencyMs: number;
    speedupRatio: number;
    legacyMemoryKb: number;
    modernMemoryKb: number;
    memorySavedPercent: number;
  };
  testAssertions: {
    name: string;
    passed: boolean;
    expected: string;
    actual: string;
  }[];
}

export interface ResurrectionResult {
  analysis: LegacyAnalysis;
  targetLanguage: SupportedTargetLanguage;
  targetArchitecture: TargetArchitecture;
  resurrectedCode: string;
  unitTestsCode: string;
  specs: KiroGeneratedSpecs;
  parity: ParityExecutionResult;
  timestamp: string;
  engineUsed: 'Deterministic' | 'Kiro-Agentic-AI';
}
