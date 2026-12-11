import React from 'react';

interface DrumPatternGridProps {
  stepsPerBar: number;
  patternSteps: {
    kick: number[];
    snare: number[];
    hiHat: number[];
    conga: number[];
  };
}

export const DrumPatternGrid: React.FC<DrumPatternGridProps> = ({
  stepsPerBar,
  patternSteps,
}) => {
  const steps = Array.from({ length: stepsPerBar }, (_, idx) => idx);
  const rows: { label: string; active: number[] }[] = [
    { label: 'Hi-Hat', active: patternSteps.hiHat },
    { label: 'Snare / Rim', active: patternSteps.snare },
    { label: 'Conga', active: patternSteps.conga },
    { label: 'Kick Drum', active: patternSteps.kick },
  ];

  const isBeatStart = (step: number) => {
    const groupSize = stepsPerBar === 12 ? 3 : 4;
    return step % groupSize === 0;
  };

  const getBeatLabel = (step: number) => {
    const groupSize = stepsPerBar === 12 ? 3 : 4;
    if (step % groupSize === 0) {
      return String(Math.floor(step / groupSize) + 1);
    }
    return '·';
  };

  return (
    <div className="mt-4 overflow-x-auto border border-[#DFD8CA] bg-[#FAF8F3] p-4 rounded-lg">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
          1-Bar Percussion &amp; Drum Grid ({stepsPerBar} Subdivisions)
        </span>
        <span className="text-xs font-mono text-[#78716C] tabular-nums">
          Filled = Accent Hit
        </span>
      </div>
      <div className="min-w-[460px]">
        <div
          className="grid gap-1 mb-2 items-center"
          style={{ gridTemplateColumns: `92px repeat(${stepsPerBar}, minmax(0, 1fr))` }}
        >
          <div className="text-[11px] font-mono text-[#78716C]">Count</div>
          {steps.map((s) => (
            <div
              key={s}
              className={`text-center text-[11px] font-mono tabular-nums ${
                isBeatStart(s) ? 'font-semibold text-[#1C1917]' : 'text-[#A8A29E]'
              }`}
            >
              {getBeatLabel(s)}
            </div>
          ))}
        </div>
        <div className="space-y-1.5">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 items-center"
              style={{ gridTemplateColumns: `92px repeat(${stepsPerBar}, minmax(0, 1fr))` }}
            >
              <div className="text-xs font-medium text-[#44403C] truncate pr-2">
                {row.label}
              </div>
              {steps.map((s) => {
                const hit = row.active.includes(s);
                return (
                  <div
                    key={s}
                    aria-label={`${row.label} step ${s + 1} ${hit ? 'hit' : 'rest'}`}
                    className={`h-6 rounded-sm border transition-colors ${
                      hit
                        ? 'bg-[#14532D] border-[#14532D]'
                        : isBeatStart(s)
                          ? 'bg-white border-[#D6CEBE]'
                          : 'bg-[#F2EDE4]/60 border-[#E7E1D6]'
                    }`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
