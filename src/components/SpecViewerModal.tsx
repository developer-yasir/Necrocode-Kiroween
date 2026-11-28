'use client';

import React, { useState } from 'react';
import { X, FileCode, Check, Copy } from 'lucide-react';
import { soundFx } from '@/lib/audio';

interface SpecViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SPEC_FILES = [
  {
    path: '.kiro/steering/architecture.md',
    title: 'Architectural Steering',
    content: `---
inclusion: always
title: "NecroCode Architectural Steering Document"
description: "Core architectural boundaries and design patterns for the NecroCode spec-driven legacy modernizer"
---

# NecroCode Architecture & Engineering Guidelines

## Mission
NecroCode acts as an autonomous necromancer for legacy enterprise code (COBOL, Fortran, Vintage C/C++, Python 2.7, PHP 4/5, Visual Basic 6). It transforms obsolete, dangerous, or unmaintainable code into clean, typed, high-performance modern architectures (TypeScript/Next.js, Python 3.12 FastAPI, Rust Tokio, Go Fiber).

## Architectural Principles
1. Spec-Driven Before Synthesis (No Naive Translations)
2. Deterministic Logic Parity (1:1 Mathematical equivalence)
3. Strict Type Safety & Input Validation (Zod, Pydantic, Serde)
4. Zero Hallucination Guarantee`,
  },
  {
    path: '.kiro/specs/legacy-resurrection/requirements.md',
    title: 'Requirements Spec',
    content: `# Specification: Legacy Code Resurrection Engine

## 1. Objective
Provide a unified, autonomous framework that ingests obsolete programming languages, reverse-engineers their computational and business logic, and outputs production-grade modern microservices with 100% logic parity.

## 2. Supported Ingestion Formats
- COBOL (ANSI-85 / Enterprise)
- Python 2.7
- PHP 4 / 5
- Vintage C / C++
- Fortran 77

## 3. Functional Requirements
1. Source Detection & Vulnerability Analysis
2. Kiro Spec Generation (.kiro/specs)
3. Target Code & Automated Unit Test Generation
4. Dual Parity Verification with Latency Measurement`,
  },
  {
    path: '.kiro/hooks/post-resurrect-verify.json',
    title: 'Agent Hook (Event Automation)',
    content: `{
  "name": "PostResurrectVerify",
  "description": "Triggered after code resurrection to verify test execution and logic parity",
  "event": "PostToolUse",
  "matcher": {
    "tool": "resurrect_code"
  },
  "action": {
    "type": "command",
    "command": "npm run test:parity -- --silent"
  }
}`,
  },
];

export function SpecViewerModal({ isOpen, onClose }: SpecViewerModalProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(SPEC_FILES[activeTab].content);
    setCopied(true);
    soundFx.playRuneChime();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-3xl bg-[#080d0a] border border-emerald-500/50 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,255,136,0.25)] flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-emerald-950/60 to-neutral-950 border-b border-emerald-950 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCode className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold font-mono text-white">
              Kiro Architecture Artifacts (`.kiro/` Directory)
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* File Tabs */}
        <div className="flex items-center gap-1 px-4 py-2 bg-[#050706] border-b border-neutral-800 overflow-x-auto">
          {SPEC_FILES.map((file, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-colors whitespace-nowrap ${
                activeTab === idx
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {file.path}
            </button>
          ))}
        </div>

        {/* Code Content */}
        <div className="relative flex-1 p-5 overflow-auto bg-[#030504]">
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 p-1.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-emerald-400 text-xs flex items-center gap-1 font-mono"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <pre className="font-mono text-xs text-neutral-300 leading-relaxed whitespace-pre-wrap">
            {SPEC_FILES[activeTab].content}
          </pre>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-[#060a08] border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400 font-mono">
          <span>All specs are permanently mounted at the repository root.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
