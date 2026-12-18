import React from 'react';
import { REPORT_SCOPES, type ReportScopeId } from '../data/narrativeReport';

interface ScopeToggleProps {
  activeScope: ReportScopeId;
  onSelectScope: (scope: ReportScopeId) => void;
}

export const ScopeToggle: React.FC<ScopeToggleProps> = ({
  activeScope,
  onSelectScope,
}) => {
  return (
    <nav
      aria-label="Grade level and benchmark scope"
      className="no-print overflow-x-auto -mx-1 px-1"
    >
      <div
        role="tablist"
        aria-label="Report scope"
        className="inline-flex items-center p-0.5 rounded-[9px] bg-slate-100 border border-slate-200/90 min-w-max"
      >
        {REPORT_SCOPES.map((scope, idx) => {
          const isActive = activeScope === scope.id;
          const nextScope = REPORT_SCOPES[idx + 1];
          const showDivider =
            idx < REPORT_SCOPES.length - 1 &&
            !isActive &&
            activeScope !== nextScope?.id;

          return (
            <React.Fragment key={scope.id}>
              <button
                type="button"
                role="tab"
                id={`scope-tab-${scope.id}`}
                aria-selected={isActive}
                aria-controls="report-canvas"
                onClick={() => onSelectScope(scope.id)}
                className={`px-3 sm:px-3.5 py-1.5 min-h-[34px] text-[13px] rounded-[7px] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163c55] focus-visible:ring-offset-1 ${
                  isActive
                    ? 'bg-white text-[#163c55] font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 font-medium hover:text-slate-900'
                }`}
              >
                {scope.label}
              </button>
              {showDivider && (
                <span
                  aria-hidden="true"
                  className="w-px h-3.5 bg-slate-300/80 mx-0.5 shrink-0"
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
