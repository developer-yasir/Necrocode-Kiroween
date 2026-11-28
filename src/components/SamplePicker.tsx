'use client';

import React from 'react';
import { LEGACY_SAMPLES } from '@/lib/samples';
import { LegacyCodeSample } from '@/lib/types';
import { AlertTriangle, Clock, ShieldAlert, Cpu } from 'lucide-react';
import { soundFx } from '@/lib/audio';

interface SamplePickerProps {
  selectedSampleId: string | null;
  onSelect: (sample: LegacyCodeSample) => void;
}

export function SamplePicker({ selectedSampleId, onSelect }: SamplePickerProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-emerald-400" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-300 font-mono">
            Hall of the Dead (Historical Archives)
          </h2>
        </div>
        <span className="text-[11px] text-neutral-500 font-mono">
          Select a legacy system to resurrect
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {LEGACY_SAMPLES.map((sample) => {
          const isSelected = selectedSampleId === sample.id;
          return (
            <button
              key={sample.id}
              onClick={() => {
                onSelect(sample);
                soundFx.playRuneChime();
              }}
              className={`relative text-left p-3 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'bg-emerald-950/40 border-emerald-500/80 shadow-[0_0_20px_rgba(0,255,136,0.2)] ring-1 ring-emerald-500/50'
                  : 'bg-[#060a08]/70 border-neutral-800/80 hover:border-emerald-500/40 hover:bg-[#0a0f0c]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold rounded bg-neutral-900 border border-neutral-700 text-emerald-300">
                    {sample.language}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-500 flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />
                    {sample.year}
                  </span>
                </div>

                <h3 className="text-xs font-semibold text-white line-clamp-1 mb-1">
                  {sample.title}
                </h3>
                <p className="text-[11px] text-neutral-400 line-clamp-2 leading-relaxed mb-2">
                  {sample.description}
                </p>
              </div>

              <div className="pt-2 border-t border-neutral-800/60 flex items-center justify-between text-[10px]">
                <span className="flex items-center gap-1 text-rose-400 font-mono font-medium">
                  <ShieldAlert className="w-3 h-3 text-rose-500" />
                  Rot: {sample.rotScore}%
                </span>
                <span className="text-neutral-500 font-mono">
                  Target: {sample.defaultTarget}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
