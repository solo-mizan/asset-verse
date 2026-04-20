export function MetricCard({
  label,
  value,
  detail,
  delta,
}: {
  label: string;
  value: string;
  detail: string;
  delta?: string;
}) {
  return (
    <div className="app-card rounded-[1.5rem] p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="label">{label}</p>
        {delta ? (
          <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-100">
            {delta}
          </span>
        ) : null}
      </div>
      <p className="display-font mt-5 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-300">{detail}</p>
    </div>
  );
}
