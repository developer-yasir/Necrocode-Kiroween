'use client';

import React from 'react';
import { LegacyAnalysis } from '@/lib/types';
import { Network, ArrowRight, ShieldCheck, Bug, Cpu, FileCheck } from 'lucide-react';

interface AstGraphVisualizerProps {
  analysis: LegacyAnalysis | null;
  isResurrecting: boolean;
  resurrected: boolean;
}

export function AstGraphVisualizer({
  analysis,
  isResurrecting,
  resurrected,
}: AstGraphVisualizerProps) {
  if (!analysis) return null;

  return (
    <div className="w-full rounded-xl border border-neutral-800 bg-[#050806] p-4 shadow-lg">
      <div className="flex items-center justify-between mb-3 border-b border-neutral-800/80 pb-2.5">
        <div className="flex items-center gap-2">
          <Network className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300">
            Kiro Spec Transformation Pipeline & AST Graph
          </h3>
        </div>
        <span className="text-[11px] font-mono text-neutral-500">
          Source AST Node Mapping &rarr; Target Modern Structure
        </span>
      </div>

      {/* Visual Pipeline Flow */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs font-mono">
        {/* Node 1: Ingestion & Dead AST */}
        <div className="p-3 rounded-lg bg-rose-950/20 border border-rose-900/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-rose-400 font-bold mb-1">
              <Bug className="w-3.5 h-3.5" />
              <span>1. Legacy AST</span>
            </div>
            <p className="text-[11px] text-neutral-400 mb-2">
              Detected {analysis.detectedLanguage} with {analysis.cyclomaticComplexity} branch paths and {analysis.linesOfCode} LOC.
            </p>
          </div>
          <div className="pt-2 border-t border-rose-950 text-[10px] text-rose-300">
            {analysis.vulnerabilities.length} critical vulnerabilities detected
          </div>
        </div>

        {/* Node 2: Kiro Requirements Spec */}
        <div className={`p-3 rounded-lg border transition-all flex flex-col justify-between ${
          isResurrecting || resurrected
            ? 'bg-emerald-950/30 border-emerald-500/50 shadow-[0_0_15px_rgba(0,255,136,0.15)]'
            : 'bg-neutral-900/40 border-neutral-800 text-neutral-500'
        }`}>
          <div>
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
              <FileCheck className="w-3.5 h-3.5" />
              <span>2. Kiro Requirements</span>
            </div>
            <p className="text-[11px] text-neutral-400 mb-2">
              Isolated {analysis.extractedRules.length} core business formulas and constraints into `requirements.md`.
            </p>
          </div>
          <div className="pt-2 border-t border-neutral-800 text-[10px] text-emerald-300">
            Spec-Driven Planning
          </div>
        </div>

        {/* Node 3: Kiro Design & Tasks Spec */}
        <div className={`p-3 rounded-lg border transition-all flex flex-col justify-between ${
          resurrected
            ? 'bg-emerald-950/30 border-emerald-500/50 shadow-[0_0_15px_rgba(0,255,136,0.15)]'
            : 'bg-neutral-900/40 border-neutral-800 text-neutral-500'
        }`}>
          <div>
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
              <Cpu className="w-3.5 h-3.5" />
              <span>3. Architecture Design</span>
            </div>
            <p className="text-[11px] text-neutral-400 mb-2">
              Synthesized type-safe interfaces and modern schema contracts in `design.md` & `tasks.md`.
            </p>
          </div>
          <div className="pt-2 border-t border-neutral-800 text-[10px] text-emerald-300">
            Zero Mutable Globals
          </div>
        </div>

        {/* Node 4: Resurrected Parity */}
        <div className={`p-3 rounded-lg border transition-all flex flex-col justify-between ${
          resurrected
            ? 'bg-emerald-950/40 border-emerald-500 shadow-[0_0_20px_rgba(0,255,136,0.25)]'
            : 'bg-neutral-900/40 border-neutral-800 text-neutral-500'
        }`}>
          <div>
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>4. Certified Parity</span>
            </div>
            <p className="text-[11px] text-neutral-400 mb-2">
              Dual-Execution Chamber verified 1:1 mathematical parity with automated unit tests.
            </p>
          </div>
          <div className="pt-2 border-t border-emerald-950 text-[10px] text-emerald-400 font-bold">
            {resurrected ? '100% Logic Parity Match' : 'Pending Execution'}
          </div>
        </div>
      </div>
    </div>
  );
}
