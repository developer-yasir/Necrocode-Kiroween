'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { SamplePicker } from '@/components/SamplePicker';
import { EditorPanel } from '@/components/EditorPanel';
import { ParityChamber } from '@/components/ParityChamber';
import { AstGraphVisualizer } from '@/components/AstGraphVisualizer';
import { SpecViewerModal } from '@/components/SpecViewerModal';
import { Footer } from '@/components/Footer';
import { LEGACY_SAMPLES } from '@/lib/samples';
import {
  LegacyCodeSample,
  LegacyAnalysis,
  ResurrectionResult,
  SupportedSourceLanguage,
  SupportedTargetLanguage,
  TargetArchitecture,
} from '@/lib/types';
import { analyzeLegacyCode } from '@/lib/analyzer';
import { resurrectLegacyCode } from '@/lib/engine';
import { soundFx } from '@/lib/audio';
import { Sparkles, Skull, Flame, ShieldAlert, Award } from 'lucide-react';

export default function HomePage() {
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>('cobol-banking');
  const [sourceCode, setSourceCode] = useState<string>('');
  const [detectedLanguage, setDetectedLanguage] = useState<SupportedSourceLanguage>('COBOL');
  const [targetLanguage, setTargetLanguage] = useState<SupportedTargetLanguage>('TypeScript');
  const [targetArchitecture, setTargetArchitecture] = useState<TargetArchitecture>('REST_API');
  const [isResurrecting, setIsResurrecting] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<LegacyAnalysis | null>(null);
  const [result, setResult] = useState<ResurrectionResult | null>(null);
  const [apiKey, setApiKey] = useState<string>('');
  const [specsModalOpen, setSpecsModalOpen] = useState<boolean>(false);

  // Initialize with the default COBOL sample on load
  useEffect(() => {
    const defaultSample = LEGACY_SAMPLES[0];
    setSourceCode(defaultSample.code);
    setDetectedLanguage(defaultSample.language);
    setTargetLanguage(defaultSample.defaultTarget);
    const initialAnalysis = analyzeLegacyCode(defaultSample.code, defaultSample.language);
    setAnalysis(initialAnalysis);
  }, []);

  // Handle dynamic text editing in the code editor
  const handleCodeChange = (newCode: string) => {
    setSourceCode(newCode);
    const updatedAnalysis = analyzeLegacyCode(newCode);
    setAnalysis(updatedAnalysis);
    setDetectedLanguage(updatedAnalysis.detectedLanguage);
  };

  // Handle selecting a sample from Hall of the Dead
  const handleSelectSample = (sample: LegacyCodeSample) => {
    setSelectedSampleId(sample.id);
    setSourceCode(sample.code);
    setDetectedLanguage(sample.language);
    setTargetLanguage(sample.defaultTarget);
    const updatedAnalysis = analyzeLegacyCode(sample.code, sample.language);
    setAnalysis(updatedAnalysis);
    setResult(null); // Clear previous result until user resurrects or triggers
  };

  const handleSelectSampleById = (sampleId: string) => {
    const sample = LEGACY_SAMPLES.find((s) => s.id === sampleId) || LEGACY_SAMPLES[0];
    handleSelectSample(sample);
  };

  // Execute the Resurrection ritual
  const handleResurrect = async () => {
    if (!sourceCode.trim()) return;

    setIsResurrecting(true);
    soundFx.playRitualStart();

    try {
      const currentAnalysis = analysis || analyzeLegacyCode(sourceCode, detectedLanguage);

      // Execute via engine
      const res = await resurrectLegacyCode({
        code: sourceCode,
        sourceLanguage: currentAnalysis.detectedLanguage,
        targetLanguage,
        targetArchitecture,
        analysis: currentAnalysis,
        apiKey: apiKey.trim() || undefined,
      });

      setResult(res);
      soundFx.playResurrectionSuccess();
    } catch (err) {
      console.error('Resurrection failed:', err);
    } finally {
      setIsResurrecting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#040705] text-neutral-100 selection:bg-emerald-900 selection:text-emerald-100 relative overflow-hidden">
      {/* Background ambient lighting effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-rose-900/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Top Header */}
      <Header
        onSelectSample={handleSelectSampleById}
        onOpenSpecs={() => setSpecsModalOpen(true)}
        apiKey={apiKey}
        onSetApiKey={setApiKey}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 space-y-6">
        {/* Hero Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-black to-neutral-950 border border-emerald-900/40 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-2 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-medium">
              <Flame className="w-3.5 h-3.5 text-emerald-400" />
              <span>Kiroween 2026 // Category: Resurrection & Grand Prize</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-mono">
              Bury the Rot. <span className="text-emerald-400 drop-shadow-[0_0_15px_rgba(0,255,136,0.6)]">Resurrect the Logic.</span>
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed font-sans">
              Enterprises run on billions of dollars of legacy, zombie code (COBOL, Fortran, C, PHP 4). NecroCode leverages <strong>Kiro Spec-Driven Development</strong> to extract business rules into formal specifications, compile modern typed microservices, and certify <strong>1:1 mathematical parity</strong> with zero regression.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-5 pt-4 border-t border-emerald-950/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-neutral-300 font-semibold">100% Parity Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-neutral-300 font-semibold">Native .kiro/ Specs</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400" />
              <span className="text-neutral-300 font-semibold">Automated Test Suites</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span className="text-neutral-300 font-semibold">Auto Vulnerability Patching</span>
            </div>
          </div>
        </div>

        {/* 1. Historical Archives / Hall of the Dead */}
        <SamplePicker
          selectedSampleId={selectedSampleId}
          onSelect={handleSelectSample}
        />

        {/* 2. Interactive AST / Spec Pipeline Visualizer */}
        <AstGraphVisualizer
          analysis={analysis}
          isResurrecting={isResurrecting}
          resurrected={!!result}
        />

        {/* 3. Dual-Pane Side-by-Side Editor */}
        <EditorPanel
          sourceCode={sourceCode}
          setSourceCode={handleCodeChange}
          detectedLanguage={detectedLanguage}
          targetLanguage={targetLanguage}
          setTargetLanguage={setTargetLanguage}
          targetArchitecture={targetArchitecture}
          setTargetArchitecture={setTargetArchitecture}
          onResurrect={handleResurrect}
          isResurrecting={isResurrecting}
          result={result}
          analysis={analysis}
        />

        {/* 4. Dual-Execution Parity Chamber */}
        {result && <ParityChamber parity={result.parity} result={result} />}
      </main>

      {/* Spec Viewer Modal */}
      <SpecViewerModal
        isOpen={specsModalOpen}
        onClose={() => setSpecsModalOpen(false)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
