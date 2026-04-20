const toneMap: Record<string, string> = {
  Available: "border-emerald-300/20 bg-emerald-300/10 text-emerald-100",
  Assigned: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
  Requested: "border-amber-300/20 bg-amber-300/10 text-amber-100",
  Returned: "border-indigo-300/20 bg-indigo-300/10 text-indigo-100",
  Consumed: "border-orange-300/20 bg-orange-300/10 text-orange-100",
  Maintenance: "border-rose-300/20 bg-rose-300/10 text-rose-100",
  "Pending review": "border-amber-300/20 bg-amber-300/10 text-amber-100",
  Approved: "border-emerald-300/20 bg-emerald-300/10 text-emerald-100",
  Procurement: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
  "Ready to assign": "border-indigo-300/20 bg-indigo-300/10 text-indigo-100",
  "Return scheduled": "border-violet-300/20 bg-violet-300/10 text-violet-100",
  Low: "border-emerald-300/20 bg-emerald-300/10 text-emerald-100",
  Medium: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
  Moderate: "border-amber-300/20 bg-amber-300/10 text-amber-100",
  High: "border-rose-300/20 bg-rose-300/10 text-rose-100",
  Critical: "border-red-300/20 bg-red-300/10 text-red-100",
  Active: "border-emerald-300/20 bg-emerald-300/10 text-emerald-100",
  Remote: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
  "On leave": "border-slate-300/20 bg-slate-300/10 text-slate-100",
  Info: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
  Attention: "border-amber-300/20 bg-amber-300/10 text-amber-100",
};

export function StatusPill({ label }: { label: string }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${toneMap[label] ?? "border-white/10 bg-white/5 text-white"}`}
    >
      {label}
    </span>
  );
}
