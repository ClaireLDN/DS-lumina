import type { ReactNode } from 'react';

/** Storybook helper: rows × columns matrix used to show every variant and state. */
export function StateGrid({ cols, rows, cell }: { cols: string[]; rows: string[]; cell: (row: string, col: string) => ReactNode }) {
  return (
    <div className="grid items-center gap-x-6 gap-y-4 p-6" style={{ gridTemplateColumns: `max-content repeat(${cols.length}, max-content)` }}>
      <div />
      {cols.map((c) => (
        <div key={c} className="type-caption text-text-muted">{c}</div>
      ))}
      {rows.map((r) => (
        <div key={r} className="contents">
          <div className="type-caption text-text-muted">{r}</div>
          {cols.map((c) => (
            <div key={c}>{cell(r, c)}</div>
          ))}
        </div>
      ))}
    </div>
  );
}
