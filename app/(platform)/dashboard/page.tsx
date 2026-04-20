import { MetricCard } from "@/components/metric-card";
import { StatusPill } from "@/components/status-pill";
import {
  anomalyAlerts,
  assetPortfolio,
  auditTrail,
  dashboardMetrics,
  forecastSeries,
  requestsQueue,
  systemHealth,
} from "@/lib/assetverse-data";

export default function DashboardPage() {
  const assetStatusBreakdown = Array.from(
    assetPortfolio.reduce<Map<string, number>>((map, asset) => {
      map.set(asset.status, (map.get(asset.status) ?? 0) + 1);
      return map;
    }, new Map()),
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            delta={metric.delta}
            detail={metric.detail}
          />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="app-card rounded-[1.75rem] p-6">
          <p className="label">Lifecycle snapshot</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {assetStatusBreakdown.map(([status, count]) => {
              const percentage = Math.round((count / assetPortfolio.length) * 100);
              return (
                <div key={status} className="rounded-[1.5rem] border border-white/8 bg-white/4 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-white">{status}</p>
                    <StatusPill label={status} />
                  </div>
                  <p className="display-font mt-5 text-3xl font-semibold text-white">
                    {count}
                  </p>
                  <div className="progress-track mt-4">
                    <div
                      className="progress-fill bg-gradient-to-r from-emerald-300 to-cyan-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="app-card rounded-[1.75rem] p-6">
          <p className="label">System health</p>
          <div className="mt-5 space-y-4">
            {systemHealth.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.4rem] border border-white/8 bg-white/4 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-white">{item.label}</p>
                  <p className="display-font text-2xl font-semibold text-white">
                    {item.value}
                  </p>
                </div>
                <p className="mt-3 text-sm text-slate-300">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="app-card rounded-[1.75rem] p-6">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="label">Demand pulse</p>
              <h2 className="display-font mt-2 text-2xl font-semibold text-white">
                AI forecast vs. baseline demand
              </h2>
            </div>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-100">
              +24% above baseline
            </span>
          </div>

          <div className="mt-8 flex h-72 items-end justify-between gap-3">
            {forecastSeries.map((point) => (
              <div key={point.month} className="flex flex-1 flex-col items-center">
                <div className="flex w-full items-end justify-center gap-2">
                  <div
                    className="w-4 rounded-t-full bg-white/25"
                    style={{ height: `${point.baseline * 1.9}px` }}
                  />
                  <div
                    className="w-4 rounded-t-full bg-gradient-to-t from-emerald-300 to-cyan-300"
                    style={{ height: `${point.demand * 1.9}px` }}
                  />
                </div>
                <p className="mt-3 text-xs uppercase tracking-[0.24em] text-slate-400">
                  {point.month}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="app-card rounded-[1.75rem] p-6">
          <p className="label">AI anomaly desk</p>
          <div className="mt-5 space-y-4">
            {anomalyAlerts.map((alert) => (
              <div
                key={alert.title}
                className="rounded-[1.4rem] border border-white/8 bg-white/4 p-5"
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
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="app-card rounded-[1.75rem] p-6">
          <p className="label">Recent requests</p>
          <div className="mt-5 space-y-4">
            {requestsQueue.slice(0, 4).map((request) => (
              <div
                key={request.id}
                className="flex flex-col gap-3 rounded-[1.4rem] border border-white/8 bg-white/4 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-semibold text-white">{request.id}</p>
                    <StatusPill label={request.status} />
                  </div>
                  <p className="mt-2 text-sm text-slate-300">
                    {request.employee} requested a {request.assetType} for{" "}
                    {request.department}.
                  </p>
                </div>
                <p className="text-sm font-semibold text-white">{request.decisionEta}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="app-card rounded-[1.75rem] p-6">
          <p className="label">Audit activity</p>
          <div className="mt-5 space-y-4">
            {auditTrail.map((event) => (
              <div
                key={event.id}
                className="rounded-[1.4rem] border border-white/8 bg-white/4 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-white">{event.action}</p>
                  <StatusPill label={event.severity} />
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  {event.actor} - {event.target}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-slate-500">
                  {event.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
