import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { ReportEntry } from '../data/narrativeReport';

interface DataSourcingBlockProps {
  entry: ReportEntry;
}

export const DataSourcingBlock: React.FC<DataSourcingBlockProps> = ({ entry }) => {
  return (
    <footer className="pt-5 border-t border-slate-200/70 space-y-2.5 text-slate-500/80">
      <h3 className="font-display text-sm font-medium text-slate-500/90">
        Data Sources
      </h3>

      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500/80 max-w-3xl">
        {entry.sourcingNote}
      </p>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5 text-xs">
        {entry.sources.map((src, idx) => (
          <React.Fragment key={src.id}>
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-normal text-slate-500 hover:text-slate-700 hover:underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded-xs transition-colors"
            >
              <span>{src.label}</span>
              <ExternalLink className="w-3 h-3 shrink-0 opacity-65" aria-hidden="true" />
            </a>
            {idx < entry.sources.length - 1 && (
              <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                ·
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      <p className="text-[11px] text-slate-500/70 pt-0.5">
        Coos Bay School District #9 (ODE ID 1965) · Years waived during COVID-19 or pending publication are left blank.
      </p>
    </footer>
  );
};
