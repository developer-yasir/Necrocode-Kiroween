'use client';

import React, { useState, useRef } from 'react';
import {
  SupportedSourceLanguage,
  SupportedTargetLanguage,
  TargetArchitecture,
  ResurrectionResult,
  LegacyAnalysis,
} from '@/lib/types';
import {
  Skull,
  Sparkles,
  Copy,
  Check,
  Download,
  Terminal,
  ShieldCheck,
  FileCheck2,
  FileText,
  AlertTriangle,
  Play,
  RotateCcw,
  UploadCloud,
  FileUp,
} from 'lucide-react';
import { soundFx } from '@/lib/audio';

interface EditorPanelProps {
  sourceCode: string;
  setSourceCode: (code: string) => void;
  detectedLanguage: SupportedSourceLanguage;
  targetLanguage: SupportedTargetLanguage;
  setTargetLanguage: (lang: SupportedTargetLanguage) => void;
  targetArchitecture: TargetArchitecture;
  setTargetArchitecture: (arch: TargetArchitecture) => void;
  onResurrect: () => void;
  isResurrecting: boolean;
  result: ResurrectionResult | null;
  analysis: LegacyAnalysis | null;
}

export function EditorPanel({
  sourceCode,
  setSourceCode,
  detectedLanguage,
  targetLanguage,
  setTargetLanguage,
  targetArchitecture,
  setTargetArchitecture,
  onResurrect,
  isResurrecting,
  result,
  analysis,
}: EditorPanelProps) {
  const [activeRightTab, setActiveRightTab] = useState<'code' | 'tests' | 'spec'>('code');
  const [copied, setCopied] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setSourceCode(content);
        setUploadedFileName(file.name);
        soundFx.playRuneChime();
      }
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setSourceCode(content);
        setUploadedFileName(file.name);
        soundFx.playRuneChime();
      }
    };
    reader.readAsText(file);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    soundFx.playRuneChime();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result) return;
    const content =
      activeRightTab === 'code'
        ? result.resurrectedCode
        : activeRightTab === 'tests'
        ? result.unitTestsCode
        : result.specs.requirements;

    const ext =
      targetLanguage === 'TypeScript'
        ? 'ts'
        : targetLanguage === 'Python'
        ? 'py'
        : targetLanguage === 'Rust'
        ? 'rs'
        : 'go';

    const filename = `resurrected_${detectedLanguage.toLowerCase()}_to_${targetLanguage.toLowerCase()}.${ext}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    soundFx.playRuneChime();
  };

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Configuration & Action Bar */}
      <div className="p-3 rounded-xl bg-[#070b09] border border-emerald-950/80 flex flex-wrap items-center justify-between gap-3 shadow-lg">
        {/* Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-neutral-400">Target Language:</span>
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value as SupportedTargetLanguage)}
              className="px-2.5 py-1.5 text-xs font-mono font-medium rounded-lg bg-neutral-900 border border-neutral-700 text-emerald-300 focus:outline-none focus:border-emerald-500"
            >
              <option value="TypeScript">TypeScript (Next.js 14 / Node)</option>
              <option value="Python">Python 3.12 (FastAPI)</option>
              <option value="Rust">Rust (Tokio / Safe Crate)</option>
              <option value="Go">Go (Standard / Fiber)</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-neutral-400">Architecture:</span>
            <select
              value={targetArchitecture}
              onChange={(e) => setTargetArchitecture(e.target.value as TargetArchitecture)}
              className="px-2.5 py-1.5 text-xs font-mono font-medium rounded-lg bg-neutral-900 border border-neutral-700 text-neutral-200 focus:outline-none focus:border-emerald-500"
            >
              <option value="REST_API">REST API Endpoint</option>
              <option value="Library">Clean Library / Module</option>
              <option value="CLI">CLI Command Utility</option>
            </select>
          </div>
        </div>

        {/* Big Resurrection Button */}
        <button
          onClick={onResurrect}
          disabled={isResurrecting || !sourceCode.trim()}
          className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider font-mono flex items-center gap-2 transition-all ${
            isResurrecting
              ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-black shadow-[0_0_25px_rgba(0,255,136,0.4)] hover:shadow-[0_0_35px_rgba(0,255,136,0.7)] hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {isResurrecting ? (
            <>
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              <span>Synthesizing Specs & Modern Code...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-black fill-black" />
              <span>Resurrect Code (.kiro Spec)</span>
            </>
          )}
        </button>
      </div>

      {/* Side-by-Side Dual Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* LEFT PANE: Dead Legacy Source */}
        <div className="flex flex-col rounded-xl border border-rose-950/60 bg-[#060807] overflow-hidden shadow-xl">
          {/* Pane Header */}
          <div className="px-4 py-2.5 bg-gradient-to-r from-rose-950/40 to-neutral-950 border-b border-rose-950/60 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Skull className="w-4 h-4 text-rose-500" />
              <span className="text-xs font-mono font-bold text-rose-400">
                SOURCE: {detectedLanguage} (LEGACY / OBSOLETE)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
                accept=".cob,.cbl,.php,.py,.c,.cpp,.f,.f77,.f90,.pas,.java,.bas,.vb,.js,.ts,.rs,.go,.txt"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-2 py-0.5 text-[10px] font-mono rounded bg-neutral-900/90 border border-neutral-700 hover:border-emerald-500/50 text-neutral-300 hover:text-emerald-300 flex items-center gap-1 transition-all"
                title="Upload any legacy code file from your computer"
              >
                <FileUp className="w-3 h-3 text-emerald-400" />
                <span className="max-w-[120px] truncate">
                  {uploadedFileName ? uploadedFileName : 'Upload Any File'}
                </span>
              </button>

              {analysis && (
                <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-rose-950/80 border border-rose-800/60 text-rose-300">
                  Rot: {analysis.rotScore}%
                </span>
              )}
            </div>
          </div>

          {/* Vulnerability Alert Pill if detected */}
          {analysis && analysis.vulnerabilities.length > 0 && (
            <div className="px-3.5 py-1.5 bg-rose-950/30 border-b border-rose-900/40 flex items-center gap-2 text-xs text-rose-300 font-mono">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span className="truncate">
                Vulnerability: {analysis.vulnerabilities[0].title} — {analysis.vulnerabilities[0].description}
              </span>
            </div>
          )}

          {/* Code Textarea with Drag & Drop */}
          <div
            className={`relative flex-1 min-h-[380px] bg-[#050706] transition-colors ${
              isDragging ? 'bg-emerald-950/40 border-2 border-dashed border-emerald-400' : ''
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            {isDragging && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm pointer-events-none text-emerald-400 font-mono text-xs">
                <UploadCloud className="w-8 h-8 mb-2 animate-bounce" />
                <span>Drop any code file here to resurrect</span>
              </div>
            )}
            <textarea
              value={sourceCode}
              onChange={(e) => setSourceCode(e.target.value)}
              placeholder="Paste legacy code or drag & drop any file here (COBOL, Fortran, PHP, Python, C, Java, etc.)..."
              className="w-full h-full p-4 font-mono text-xs text-neutral-300 bg-transparent resize-none focus:outline-none selection:bg-rose-900/40 leading-relaxed"
              spellCheck={false}
            />
          </div>
        </div>

        {/* RIGHT PANE: Resurrected Living Modern Code */}
        <div className="flex flex-col rounded-xl border border-emerald-950/80 bg-[#040705] overflow-hidden shadow-xl">
          {/* Pane Header & Tabs */}
          <div className="px-3 py-2 bg-gradient-to-r from-emerald-950/40 to-neutral-950 border-b border-emerald-950/80 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setActiveRightTab('code')}
                className={`px-2.5 py-1 text-xs font-mono font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
                  activeRightTab === 'code'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-[0_0_10px_rgba(0,255,136,0.2)]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Terminal className="w-3 h-3 text-emerald-400" />
                <span>Modern Code</span>
              </button>
              <button
                onClick={() => setActiveRightTab('tests')}
                className={`px-2.5 py-1 text-xs font-mono font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
                  activeRightTab === 'tests'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-[0_0_10px_rgba(0,255,136,0.2)]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <FileCheck2 className="w-3 h-3 text-emerald-400" />
                <span>Unit Tests</span>
              </button>
              <button
                onClick={() => setActiveRightTab('spec')}
                className={`px-2.5 py-1 text-xs font-mono font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
                  activeRightTab === 'spec'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-[0_0_10px_rgba(0,255,136,0.2)]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <FileText className="w-3 h-3 text-emerald-400" />
                <span>Kiro Spec</span>
              </button>
            </div>

            {/* Action Tools */}
            {result && (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    const text =
                      activeRightTab === 'code'
                        ? result.resurrectedCode
                        : activeRightTab === 'tests'
                        ? result.unitTestsCode
                        : result.specs.requirements;
                    handleCopy(text);
                  }}
                  className="p-1.5 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                  title="Copy to clipboard"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={handleDownload}
                  className="p-1.5 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                  title="Download File"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Code Viewer */}
          <div className="relative flex-1 min-h-[380px] bg-[#020403] overflow-auto p-4 font-mono text-xs text-emerald-300 leading-relaxed">
            {result ? (
              <pre className="whitespace-pre font-mono text-xs">
                {activeRightTab === 'code' && result.resurrectedCode}
                {activeRightTab === 'tests' && result.unitTestsCode}
                {activeRightTab === 'spec' && result.specs.requirements}
              </pre>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 text-neutral-500">
                <ShieldCheck className="w-10 h-10 text-neutral-700 mb-3" />
                <p className="text-sm font-semibold text-neutral-400 mb-1">
                  Awaiting Resurrection Ritual
                </p>
                <p className="text-xs max-w-sm text-neutral-600">
                  Select a historical sample above or paste your legacy code, then click{' '}
                  <span className="text-emerald-500 font-bold">&quot;Resurrect Code&quot;</span> to generate specs, modern typed code, and verify 1:1 logic parity.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
