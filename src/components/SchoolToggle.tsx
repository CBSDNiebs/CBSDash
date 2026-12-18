import React from 'react';

export interface SchoolToggleOption {
  id: string;
  label: string;
}

interface SchoolToggleProps {
  options: SchoolToggleOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  ariaLabel: string;
}

export const SchoolToggle: React.FC<SchoolToggleProps> = ({
  options,
  selectedId,
  onSelect,
  ariaLabel,
}) => {
  return (
    <div className="no-print flex justify-center md:landscape:justify-start pt-0.5">
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="inline-flex items-center p-0.5 rounded-[8px] bg-slate-100 border border-slate-200/90"
      >
        {options.map((option, idx) => {
          const isActive = selectedId === option.id;
          const nextOption = options[idx + 1];
          const showDivider =
            idx < options.length - 1 &&
            !isActive &&
            selectedId !== nextOption?.id;

          return (
            <React.Fragment key={option.id}>
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelect(option.id)}
                className={`px-3 sm:px-3.5 py-1 min-h-[30px] text-[13px] rounded-[6px] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163c55] focus-visible:ring-offset-1 ${
                  isActive
                    ? 'bg-white text-[#163c55] font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 font-medium hover:text-slate-900'
                }`}
              >
                {option.label}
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
    </div>
  );
};
