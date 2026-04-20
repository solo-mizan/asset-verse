"use client";

import { useDeferredValue, useState } from "react";
import { StatusPill } from "@/components/status-pill";
import { AssetRecord, AssetStatus, formatCurrency } from "@/lib/assetverse-data";

const statuses: Array<AssetStatus | "All"> = [
  "All",
  "Available",
  "Assigned",
  "Requested",
  "Returned",
  "Consumed",
  "Maintenance",
];

export function AssetsWorkspace({ assets }: { assets: AssetRecord[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<AssetStatus | "All">("All");
  const [category, setCategory] = useState("All");
  const deferredQuery = useDeferredValue(query);

  const categories = ["All", ...new Set(assets.map((asset) => asset.category))];
  const filteredAssets = assets.filter((asset) => {
    const matchesStatus = status === "All" || asset.status === status;
    const matchesCategory = category === "All" || asset.category === category;
    const matchesQuery =
      deferredQuery.trim() === "" ||
      `${asset.name} ${asset.tag} ${asset.assignee} ${asset.department}`
        .toLowerCase()
        .includes(deferredQuery.toLowerCase());

    return matchesStatus && matchesCategory && matchesQuery;
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <div className="app-card rounded-[1.75rem] p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="label">Inventory explorer</p>
            <h2 className="display-font mt-2 text-2xl font-semibold text-white">
              Searchable asset register
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by tag, assignee, category"
              className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 sm:w-72"
            />
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white outline-none"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {statuses.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setStatus(item)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                status === item
                  ? "border-emerald-300/20 bg-emerald-300/10 text-white"
                  : "border-white/10 bg-white/4 text-slate-300 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/8">
          <div className="hidden grid-cols-[1.5fr_0.9fr_1fr_0.8fr_0.8fr] gap-4 bg-white/6 px-5 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400 md:grid">
            <span>Asset</span>
            <span>Assignee</span>
            <span>Status</span>
            <span>Health</span>
            <span>Value</span>
          </div>

          <div className="divide-y divide-white/8">
            {filteredAssets.map((asset) => (
              <div
                key={asset.id}
                className="grid gap-4 bg-slate-950/35 px-5 py-4 md:grid-cols-[1.5fr_0.9fr_1fr_0.8fr_0.8fr] md:items-center"
              >
                <div>
                  <p className="font-semibold text-white">{asset.name}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {asset.tag} - {asset.category} - {asset.company}
                  </p>
                </div>
                <div className="text-sm text-slate-300">{asset.assignee}</div>
                <div>
                  <StatusPill label={asset.status} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {asset.healthScore}%
                  </p>
                  <div className="progress-track mt-2">
                    <div
                      className="progress-fill bg-gradient-to-r from-emerald-300 to-cyan-300"
                      style={{ width: `${asset.healthScore}%` }}
                    />
                  </div>
                </div>
                <div className="text-sm font-semibold text-white">
                  {formatCurrency(asset.value)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="app-card rounded-[1.75rem] p-6">
          <p className="label">Lifecycle health</p>
          <div className="mt-5 space-y-4">
            {statuses
              .filter((item) => item !== "All")
              .map((item) => {
                const count = assets.filter((asset) => asset.status === item).length;
                const percentage = Math.round((count / assets.length) * 100);

                return (
                  <div key={item}>
                    <div className="flex items-center justify-between text-sm text-slate-300">
                      <span>{item}</span>
                      <span>{count}</span>
                    </div>
                    <div className="progress-track mt-2">
                      <div
                        className="progress-fill bg-gradient-to-r from-orange-300 to-rose-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="app-card rounded-[1.75rem] p-6">
          <p className="label">Operational notes</p>
          <div className="mt-5 space-y-4 text-sm leading-6 text-slate-300">
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
              Each asset carries ownership, health score, risk level, and lifecycle
              status for accountability.
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
              Returnable and consumable items are tracked differently, matching the
              proposal&apos;s lifecycle requirements.
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
              Filters make it easy to answer questions from examiners on inventory,
              categories, and department visibility.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
