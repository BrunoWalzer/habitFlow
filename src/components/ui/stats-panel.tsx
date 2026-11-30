export interface Stat {
  label: string;
  value: string;
  detail?: string;
}

/** One panel split into cells, rather than a row of separate cards. */
export function StatsPanel({ stats }: { stats: readonly Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
      {stats.map(({ label, value, detail }) => (
        <div key={label} className="bg-surface px-5 py-4">
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">{value}</dd>
          {detail && <dd className="mt-0.5 text-xs text-muted">{detail}</dd>}
        </div>
      ))}
    </dl>
  );
}
