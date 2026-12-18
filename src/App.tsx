import React, { useMemo, useState } from 'react';
import { DataSourcingBlock } from './components/DataSourcingBlock';
import { NarrativeSection } from './components/NarrativeSection';
import { SchoolToggle } from './components/SchoolToggle';
import { ScopeToggle } from './components/ScopeToggle';
import { SubjectSquareTabs } from './components/SubjectSquareTabs';
import { TrendChartSvg } from './components/TrendChartSvg';
import { DEFAULT_APPEARANCE } from './data/defaultDashboard';
import {
  REPORT_YEARS,
  SCHOOL_TOGGLE_OPTIONS,
  computeNarrativeLines,
  resolveReportEntry,
  type ReportScopeId,
  type SubjectId,
} from './data/narrativeReport';

export default function App() {
  const [activeScope, setActiveScope] = useState<ReportScopeId>('district');
  const [activeSubject, setActiveSubject] = useState<SubjectId>('attendance');
  const [schoolByScope, setSchoolByScope] = useState<Record<string, string>>({
    '6-3': 'both',
    'k-2': 'both',
  });
  const [logoFailed, setLogoFailed] = useState(false);

  const schoolOptions = SCHOOL_TOGGLE_OPTIONS[activeScope];
  const activeSchoolId = schoolOptions ? schoolByScope[activeScope] ?? 'both' : 'both';
  const activeSchoolLabel =
    schoolOptions?.find((opt) => opt.id === activeSchoolId && opt.id !== 'both')?.label;

  const activeEntry = useMemo(
    () => resolveReportEntry(activeScope, activeSubject, activeSchoolId),
    [activeScope, activeSubject, activeSchoolId]
  );

  const computedNarrative = useMemo(
    () => computeNarrativeLines(activeEntry),
    [activeEntry]
  );

  const chartAppearance = useMemo(
    () => ({
      ...DEFAULT_APPEARANCE,
      height: 196,
    }),
    []
  );

  return (
    <div className="min-h-screen flex flex-col border-t-4 border-[#163c55] bg-white text-[#1e2928]">
      <main className="flex-1 w-full max-w-[1040px] md:landscape:max-w-[1320px] mx-auto px-5 sm:px-8 py-4 sm:py-5 space-y-3.5">
        {/* Clean Read-Only District Header */}
        <header className="flex items-center gap-3.5">
          <div className="shrink-0 w-11 h-10 flex items-center justify-center">
            {!logoFailed ? (
              <img
                src={`${import.meta.env.BASE_URL}district-logo.png`}
                alt="Coos Bay School District logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="w-11 h-10 object-contain"
              />
            ) : (
              <div className="w-10 h-10 rounded-md bg-[#163c55] text-white flex items-center justify-center font-display font-bold text-xs">
                CB
              </div>
            )}
          </div>

          <div className="min-w-0 border-l border-slate-300 pl-3.5 sm:pl-4">
            <p className="text-[11px] font-medium text-slate-500 leading-tight">
              Coos Bay School District
            </p>
            <h1 className="font-display text-lg sm:text-[22px] font-bold tracking-tight leading-tight text-balance text-[#1e2928]">
              Data Dashboard
            </h1>
          </div>
        </header>

        {/* Top Scope Toggle: District, High School, Jr. High, 6–3, K–2, Preschool, State */}
        <ScopeToggle activeScope={activeScope} onSelectScope={setActiveScope} />

        {/* Folder Stack: darker unclicked tabs sit behind the light active tab joined flush to the report body */}
        <div>
          <SubjectSquareTabs
            activeScope={activeScope}
            activeSubject={activeSubject}
            onSelectSubject={setActiveSubject}
          />

          <section
            id="report-canvas"
            role="tabpanel"
            aria-labelledby={`scope-tab-${activeScope}`}
            className="report-frame relative z-10 border border-slate-300 rounded-b-[8px] rounded-tr-[8px] rounded-tl-none bg-white px-5 sm:px-9 lg:px-10 py-5 sm:py-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
          >
            {/* Portrait: stacked (narrative → data → sourcing). Landscape: narrative left, data + sourcing right. */}
            <div
              key={`${activeScope}-${activeSubject}-${activeSchoolId}`}
              id="subject-report-panel"
              role="tabpanel"
              aria-labelledby={`subject-tab-${activeSubject}`}
              className="report-panel-enter grid grid-cols-1 gap-6 md:landscape:grid-cols-12 md:landscape:gap-8 lg:landscape:gap-10 md:landscape:items-start"
            >
              {/* Narrative (top in portrait, left in landscape) */}
              <div className="min-w-0 md:landscape:col-span-5">
                <NarrativeSection
                  entry={activeEntry}
                  computed={computedNarrative}
                  titleSlot={
                    schoolOptions ? (
                      <SchoolToggle
                        options={schoolOptions}
                        selectedId={activeSchoolId}
                        ariaLabel={`${activeEntry.indicator.name} school selection`}
                        onSelect={(nextSchoolId) =>
                          setSchoolByScope((prev) => ({
                            ...prev,
                            [activeScope]: nextSchoolId,
                          }))
                        }
                      />
                    ) : undefined
                  }
                />
              </div>

              {/* Data chart + Sourcing (below narrative in portrait, right column in landscape) */}
              <div className="min-w-0 md:landscape:col-span-7 space-y-5">
                <div className="w-full max-w-[900px] mx-auto md:landscape:max-w-none md:landscape:pt-1">
                  <TrendChartSvg
                    indicator={activeEntry.indicator}
                    years={REPORT_YEARS}
                    districtId={
                      activeEntry.isStateBenchmark ? 'oregon-statewide' : '1965'
                    }
                    districtShortName={
                      activeSchoolLabel
                        ? activeSchoolLabel
                        : activeEntry.isStateBenchmark
                        ? 'Oregon Statewide'
                        : 'Coos Bay SD 9'
                    }
                    viewMode="trends"
                    peer={null}
                    statewideHighlightId="oregon-statewide"
                    targetLabelPrefix={activeEntry.targetLabelPrefix}
                    appearance={chartAppearance}
                    isEditMode={false}
                    compact={false}
                    activeYearIndex={null}
                  />
                </div>

                <DataSourcingBlock entry={activeEntry} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
