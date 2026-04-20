import Link from "next/link";
import { AssetVerseLogo } from "@/components/assetverse-logo";
import {
  allocationRecommendations,
  anomalyAlerts,
  companies,
  dashboardMetrics,
  forecastSeries,
} from "@/lib/assetverse-data";

export default function Home() {
  return (
    <main className="relative overflow-hidden pb-20">
      <section className="section-shell pt-6 sm:pt-10">
        <div className="app-card relative overflow-hidden rounded-[2rem] px-6 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
          <div className="hero-orb hero-orb-cyan -left-16 top-12 h-48 w-48 sm:h-72 sm:w-72" />
          <div className="hero-orb hero-orb-orange right-0 top-0 h-56 w-56 sm:h-80 sm:w-80" />

          <div className="relative z-10 flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
            <AssetVerseLogo />

            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
              <Link href="/dashboard" className="story-link">
                Product
              </Link>
              <Link href="/analytics" className="story-link">
                AI analytics
              </Link>
              <Link href="/login" className="story-link">
                Login
              </Link>
            </div>
          </div>

          <div className="relative z-10 mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-100">
                <span className="status-dot status-assigned" />
                Deployable Next.js product for AI-based corporate asset management
              </div>

              <h1 className="display-font mt-6 max-w-5xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Manage inventory, approvals, returns, and AI planning in one
                enterprise-ready workspace.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                AssetVerse turns your project proposal into a believable software
                product with real internal navigation, role-aware workflows,
                lifecycle tracking, and decision-support analytics that feel ready
                for deployment.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_0_1px_rgba(72,209,181,0.18),0_0_0_8px_rgba(72,209,181,0.06)]"
                >
                  Open product dashboard
                </Link>
                <Link
                  href="/login"
                  className="rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Launch demo sign-in
                </Link>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {dashboardMetrics.map((metric) => (
                  <div key={metric.label} className="app-card-soft rounded-[1.4rem] p-5">
                    <p className="label">{metric.label}</p>
                    <p className="display-font mt-4 text-3xl font-semibold text-white">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="app-card-soft rounded-[1.75rem] p-5">
                <p className="label">Production narrative</p>
                <h2 className="display-font mt-3 text-2xl font-semibold text-white">
                  Built to answer tough defense questions.
                </h2>
                <div className="mt-5 grid gap-3">
                  <div className="rounded-2xl border border-white/8 bg-white/4 p-4 text-sm leading-6 text-slate-200">
                    Centralized inventory and request management across multiple
                    companies, branches, and departments.
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-white/4 p-4 text-sm leading-6 text-slate-200">
                    AI modules shown as practical product decisions, not vague
                    theoretical claims.
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-white/4 p-4 text-sm leading-6 text-slate-200">
                    A clean operational shell with believable workflows, metrics,
                    settings, and audit trails.
                  </div>
                </div>
              </div>

              <div className="app-card-soft rounded-[1.75rem] p-5">
                <p className="label">Live tenant snapshot</p>
                <div className="mt-5 space-y-4">
                  {companies.slice(0, 4).map((company, index) => (
                    <div
                      key={company}
                      className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/4 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{company}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-500">
                          Tenant {index + 1}
                        </p>
                      </div>
                      <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-100">
                        Active
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell mt-20 grid gap-6 lg:grid-cols-3">
        <div className="app-card rounded-[1.75rem] p-6 lg:col-span-2">
          <p className="label">Forecast layer</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="display-font text-3xl font-semibold text-white">
                Demand intelligence that looks operational, not theoretical.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                The platform highlights when projected demand rises above the
                normal baseline so HR can plan procurement and reallocation early.
              </p>
            </div>
            <Link
              href="/analytics"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              Open analytics
            </Link>
          </div>

          <div className="mt-8 flex h-72 items-end justify-between gap-3">
            {forecastSeries.map((point) => (
              <div key={point.month} className="flex flex-1 flex-col items-center">
                <div className="flex w-full items-end justify-center gap-2">
                  <div
                    className="w-4 rounded-t-full bg-white/25"
                    style={{ height: `${point.baseline * 1.8}px` }}
                  />
                  <div
                    className="w-4 rounded-t-full bg-gradient-to-t from-emerald-300 to-cyan-300"
                    style={{ height: `${point.demand * 1.8}px` }}
                  />
                </div>
                <p className="mt-3 text-xs uppercase tracking-[0.24em] text-slate-400">
                  {point.month}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="app-card rounded-[1.75rem] p-6">
            <p className="label">Anomaly alerts</p>
            <div className="mt-5 space-y-4">
              {anomalyAlerts.map((alert) => (
                <div
                  key={alert.title}
                  className="rounded-2xl border border-white/8 bg-white/4 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-white">{alert.title}</p>
                    <span className="rounded-full border border-orange-300/20 bg-orange-300/10 px-3 py-1 text-xs font-semibold text-orange-100">
                      Risk {alert.score}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{alert.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card rounded-[1.75rem] p-6">
            <p className="label">Recommended actions</p>
            <div className="mt-5 space-y-4">
              {allocationRecommendations.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/8 bg-white/4 p-4"
                >
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{item.impact}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
