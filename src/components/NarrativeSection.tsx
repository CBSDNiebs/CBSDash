import React from 'react';
import type { ComputedNarrativeLines, ReportEntry } from '../data/narrativeReport';

interface NarrativeSectionProps {
  entry: ReportEntry;
  computed: ComputedNarrativeLines;
  titleSlot?: React.ReactNode;
}

export const NarrativeSection: React.FC<NarrativeSectionProps> = ({
  entry,
  computed,
  titleSlot,
}) => {
  const trajectoryToneClass =
    computed.trajectoryDirection === 'up'
      ? 'text-[#2f7d4d]'
      : computed.trajectoryDirection === 'down'
      ? 'text-[#7a211d]'
      : 'text-slate-600';

  const goalToneClass =
    computed.goalMet === true
      ? 'text-[#2f7d4d]'
      : computed.goalMet === false
      ? 'text-[#7a211d]'
      : 'text-slate-600';

  return (
    <div className="max-w-3xl mx-auto text-center md:landscape:max-w-none md:landscape:mx-0 md:landscape:text-left space-y-2.5">
      <div className="space-y-1.5">
        <h2 className="font-display text-xl sm:text-[24px] font-semibold tracking-tight leading-snug text-balance text-[#1e2928]">
          {entry.indicator.name}
        </h2>
        {titleSlot}
      </div>

      {/* Centered narrative opening with what we measure & why it matters, followed by the 4-part story */}
      <div className="space-y-2 pt-0.5 text-[15.5px] sm:text-[16px] leading-[1.52] text-slate-700">
        <p className="text-[#1e2928]">
          {entry.draftNarrative.whatWeMeasure}{' '}
          {entry.draftNarrative.whyItMatters}
        </p>

        <p className={`font-medium ${trajectoryToneClass}`}>
          {computed.trajectoryText}
        </p>

        <p className={`font-medium ${goalToneClass}`}>
          {computed.goalStatusText}
        </p>

        <p>
          <span className="font-semibold text-[#1e2928]">
            Improvements we have made:{' '}
          </span>
          {entry.draftNarrative.improvementsMade.replace(/^Draft\s+[—-]\s*/, '')}
        </p>

        <p>
          <span className="font-semibold text-[#1e2928]">
            Improvements we are making:{' '}
          </span>
          {entry.draftNarrative.improvementsUnderway.replace(/^Draft\s+[—-]\s*/, '')}
        </p>
      </div>
    </div>
  );
};
