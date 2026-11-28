'use client';

import React, { useState } from 'react';
import { Skull, Volume2, VolumeX, Sparkles, Key, FileCode, CheckCircle2, Award } from 'lucide-react';
import { soundFx } from '@/lib/audio';

interface HeaderProps {
  onSelectSample: (sampleId: string) => void;
  onOpenSpecs: () => void;
  apiKey: string;
  onSetApiKey: (key: string) => void;
}

export function Header({ onSelectSample, onOpenSpecs, apiKey, onSetApiKey }: HeaderProps) {
  const [muted, setMuted] = useState(soundFx.isMuted);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);

  const toggleSound = () => {
    soundFx.isMuted = !muted;
    setMuted(!muted);
    if (muted) {
      soundFx.playRuneChime();
    }
  };

  const handleSaveKey = () => {
    onSetApiKey(tempKey);
    setShowKeyModal(false);
    soundFx.playRuneChime();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-950/60 bg-[#040705]/90 backdrop-blur-md px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-950 to-black border border-emerald-500/40 shadow-[0_0_20px_rgba(0,255,136,0.25)]">
            <Skull className="w-6 h-6 text-emerald-400 animate-pulse" />
            <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-1.5">
                <span>NECRO</span>
                <span className="text-emerald-400 drop-shadow-[0_0_10px_rgba(0,255,136,0.6)]">CODE</span>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <Award className="w-3 h-3 text-emerald-400" />
                Kiroween 2026
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-mono">
              Spec-Driven Zombie Code Reviver & Parity Engine
            </p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Judge Fast-Track Button */}
          <button
            onClick={() => {
              onSelectSample('cobol-banking');
              soundFx.playRuneChime();
            }}
            className="group relative inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-[0_0_15px_rgba(0,255,136,0.3)] hover:shadow-[0_0_25px_rgba(0,255,136,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-200 group-hover:rotate-12 transition-transform" />
            <span>⚡ 1-Click Judge Sample</span>
          </button>

          {/* Kiro Specs Viewer */}
          <button
            onClick={() => {
              onOpenSpecs();
              soundFx.playRuneChime();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-neutral-900/90 text-neutral-300 border border-neutral-800 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
          >
            <FileCode className="w-3.5 h-3.5 text-emerald-400" />
            <span>.kiro/ Specs</span>
          </button>

          {/* API Key (Optional) */}
          <button
            onClick={() => setShowKeyModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-neutral-900/90 text-neutral-300 border border-neutral-800 hover:border-neutral-700 hover:text-white transition-colors"
            title="Configure AI API Key for arbitrary custom code"
          >
            <Key className="w-3.5 h-3.5 text-amber-400" />
            <span>{apiKey ? 'AI Key Set' : 'AI Key (Optional)'}</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-lg bg-neutral-900/90 text-neutral-400 border border-neutral-800 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
            title={muted ? 'Unmute Gothic SFX' : 'Mute Gothic SFX'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>
      </div>

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-[#0a0f0d] border border-emerald-500/40 rounded-xl p-6 shadow-[0_0_40px_rgba(0,255,136,0.2)]">
            <div className="flex items-center gap-2 mb-3">
              <Key className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-semibold text-white">Live AI Engine Key (Optional)</h3>
            </div>
            <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
              NecroCode includes a complete <strong>Deterministic Spec Engine</strong> for all historical samples out of the box with zero keys required. If you wish to resurrect arbitrary custom code using live models, you can enter an API key below.
            </p>
            <input
              type="password"
              placeholder="Enter Gemini / OpenAI / Anthropic Key..."
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-black/60 border border-neutral-800 rounded-lg text-white font-mono focus:outline-none focus:border-emerald-500 mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowKeyModal(false)}
                className="px-3 py-1.5 text-xs text-neutral-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveKey}
                className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
