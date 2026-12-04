"use client";

export default function FlowDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-stretch gap-1.5">
      {steps.map((s, i) => (
        <div key={s} className="flex items-stretch gap-1.5">
          <div className="relative flex-1 rounded-lg border border-cyan/30 bg-cyan/5 px-2.5 py-2 text-center">
            <span className="absolute left-2 top-1 font-mono text-[9px] text-cyan-deep">0{i + 1}</span>
            <span className="text-[12px] font-medium tracking-wide text-ink">{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div className="flex items-center">
              <svg width="20" height="10" viewBox="0 0 20 10" className="text-cyan">
                <line x1="0" y1="5" x2="20" y2="5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3">
                  <animate attributeName="stroke-dashoffset" from="12" to="0" dur="0.9s" repeatCount="indefinite" />
                </line>
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
