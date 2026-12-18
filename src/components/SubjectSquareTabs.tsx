import React from 'react';
import {
  REPORT_SUBJECTS,
  type ReportScopeId,
  type SubjectId,
} from '../data/narrativeReport';

interface SubjectSquareTabsProps {
  activeScope: ReportScopeId;
  activeSubject: SubjectId;
  onSelectSubject: (subject: SubjectId) => void;
}

export const SubjectSquareTabs: React.FC<SubjectSquareTabsProps> = ({
  activeSubject,
  onSelectSubject,
}) => {
  return (
    <div
      role="tablist"
      aria-label="Academic and attendance subjects"
      className="relative z-20 grid grid-cols-3 sm:flex sm:items-end gap-1 sm:gap-1.5 -mb-px"
    >
      {REPORT_SUBJECTS.map((subject) => {
        const isActive = activeSubject === subject.id;

        return (
          <button
            key={subject.id}
            type="button"
            role="tab"
            id={`subject-tab-${subject.id}`}
            aria-selected={isActive}
            aria-controls="subject-report-panel"
            onClick={() => onSelectSubject(subject.id)}
            className={`flex items-center justify-center text-center px-3 sm:px-6 rounded-t-[8px] rounded-b-none border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163c55] focus-visible:ring-inset ${
              isActive
                ? 'relative z-20 bg-white border-slate-300 border-b-white text-[#1e2928] py-2 sm:py-2.5 min-h-[42px] sm:min-w-[144px]'
                : 'relative z-0 bg-slate-200 border-slate-300/90 border-b-slate-300 text-slate-800 hover:bg-slate-300/75 hover:text-[#1e2928] py-1.5 sm:py-2 min-h-[36px] sm:min-w-[136px]'
            }`}
          >
            <span
              className={`font-display text-[14px] sm:text-[16px] tracking-tight leading-tight whitespace-nowrap ${
                isActive ? 'font-bold' : 'font-semibold'
              }`}
            >
              {subject.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
