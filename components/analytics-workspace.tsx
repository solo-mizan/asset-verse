"use client";

import { useState } from "react";
import {
  allocationRecommendations,
  anomalyAlerts,
  departmentUtilization,
  forecastSeries,
} from "@/lib/assetverse-data";

type Tab = "forecast" | "anomalies" | "allocation";

export function AnalyticsWorkspace() {
  const [tab, setTab] = useState<Tab>("forecast");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(["forecast", "anomalies", "allocation"] as Tab[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold capitalize ${
              tab === item
                ? "border-emerald-300/20 bg-emerald-300/10 text-white"
                : "border-white/10 bg-white/4 text-slate-300"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {tab === "forecast" && (
        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="app-card rounded-[1.75rem] p-6">
            <p className="label">Demand forecast</p>
            <h2 className="display-font mt-2 text-3xl font-semibold text-white">
              Laptop and workstation demand is projected to rise over the next two
              months.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              The forecast uses historical request behavior, onboarding patterns,
              and baseline allocation trends to support proactive planning.
            </p>

            <div className="mt-8 flex h-80 items-end justify-between gap-3">
              {forecastSeries.map((point) => (
                <div key={point.month} className="flex flex-1 flex-col items-center">
                  <div className="flex w-full items-end justify-center gap-2">
                    <div
                      className="w-4 rounded-t-full bg-white/20"
                      style={{ height: `${point.baseline * 2}px` }}
                    />
                    <div
                      className="w-4 rounded-t-full bg-gradient-to-t from-emerald-300 to-cyan-300"
                      style={{ height: `${point.demand * 2}px` }}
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
            <p className="label">Department utilization</p>
            <div className="mt-5 space-y-5">
              {departmentUtilization.map((item) => (
                <div key={item.department}>
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>{item.department}</span>
                    <span>{item.utilization}%</span>
                  </div>
                  <div className="progress-track mt-2">
                    <div
                      className="progress-fill bg-gradient-to-r from-orange-300 to-rose-300"
                      style={{ width: `${item.utilization}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.22em] text-slate-500">
                    {item.assigned} actively assigned assets
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "anomalies" && (
        <div className="grid gap-6 lg:grid-cols-3">
          {anomalyAlerts.map((alert) => (
            <div key={alert.title} className="app-card rounded-[1.75rem] p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="display-font text-2xl font-semibold text-white">
                  {alert.title}
                </p>
                <span className="rounded-full border border-orange-300/20 bg-orange-300/10 px-3 py-1 text-xs font-semibold text-orange-100">
                  Risk {alert.score}
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">{alert.note}</p>
              <div className="progress-track mt-6">
                <div
                  className="progress-fill bg-gradient-to-r from-amber-300 via-orange-300 to-rose-400"
                  style={{ width: `${alert.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "allocation" && (
        <div className="grid gap-6 lg:grid-cols-3">
          {allocationRecommendations.map((item) => (
            <div key={item.title} className="app-card rounded-[1.75rem] p-6">
              <p className="display-font text-2xl font-semibold text-white">
                {item.title}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300">{item.impact}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
