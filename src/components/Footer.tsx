import React from 'react';
import { Skull, Github, ExternalLink, Award, Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-emerald-950/80 bg-[#030604] py-8 px-4 lg:px-8 mt-12 font-mono text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-500/30">
            <Skull className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-white font-bold tracking-wider">
              NECROCODE // KIROWEEN 2026
            </div>
            <div className="text-neutral-500 text-[11px]">
              Built for the $100,000 Kiroween Hackathon on Devpost
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 text-neutral-400 text-[11px] flex-wrap">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <Award className="w-3.5 h-3.5" />
            <span>Category: Resurrection & Grand Prize</span>
          </span>
          <span className="flex items-center gap-1.5 text-neutral-400">
            <Shield className="w-3.5 h-3.5 text-neutral-500" />
            <span>MIT Open Source License</span>
          </span>
          <a
            href="https://kiroween.devpost.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
          >
            <span>Devpost Challenge</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
