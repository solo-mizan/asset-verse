export function AssetVerseLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-emerald-300/25 bg-gradient-to-br from-emerald-300/25 via-cyan-300/10 to-orange-300/25 shadow-[0_0_40px_rgba(72,209,181,0.18)]">
        <div className="absolute inset-1 rounded-xl border border-white/10" />
        <span className="display-font relative text-lg font-semibold text-white">
          AV
        </span>
      </div>

      {!compact && (
        <div>
          <p className="display-font text-lg font-semibold tracking-tight text-white">
            AssetVerse
          </p>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
            Corporate Asset OS
          </p>
        </div>
      )}
    </div>
  );
}
