"use client";

import { useState } from "react";
import { StatusPill } from "@/components/status-pill";
import { Priority, RequestRecord, RequestStatus } from "@/lib/assetverse-data";

const requestStatuses: Array<RequestStatus | "All"> = [
  "All",
  "Pending review",
  "Approved",
  "Procurement",
  "Ready to assign",
  "Return scheduled",
];

const priorities: Array<Priority | "All"> = [
  "All",
  "Low",
  "Medium",
  "High",
  "Critical",
];

export function RequestsWorkspace({ requests }: { requests: RequestRecord[] }) {
  const [status, setStatus] = useState<RequestStatus | "All">("All");
  const [priority, setPriority] = useState<Priority | "All">("All");

  const filteredRequests = requests.filter((request) => {
    const matchesStatus = status === "All" || request.status === status;
    const matchesPriority = priority === "All" || request.priority === priority;

    return matchesStatus && matchesPriority;
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="app-card rounded-[1.75rem] p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="label">Request queue</p>
            <h2 className="display-font mt-2 text-2xl font-semibold text-white">
              Approval, procurement, and return workflow
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {requestStatuses.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setStatus(item)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                  status === item
                    ? "border-emerald-300/20 bg-emerald-300/10 text-white"
                    : "border-white/10 bg-white/4 text-slate-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {priorities.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPriority(item)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                priority === item
                  ? "border-cyan-300/20 bg-cyan-300/10 text-white"
                  : "border-white/10 bg-white/4 text-slate-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          {filteredRequests.map((request) => (
            <article
              key={request.id}
              className="rounded-[1.5rem] border border-white/8 bg-slate-950/35 p-5"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="display-font text-xl font-semibold text-white">
                      {request.id}
                    </p>
                    <StatusPill label={request.status} />
                    <StatusPill label={request.priority} />
                  </div>
                    <p className="mt-3 text-sm font-semibold text-white">
                    {request.employee} - {request.department}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {request.reason}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-sm text-slate-300">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Decision ETA
                  </p>
                  <p className="mt-2 font-semibold text-white">{request.decisionEta}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3 text-sm text-slate-300">
                <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
                  <p className="label">Asset type</p>
                  <p className="mt-2 text-white">{request.assetType}</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
                  <p className="label">Requested at</p>
                  <p className="mt-2 text-white">{request.requestedAt}</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
                  <p className="label">Suggested fulfillment</p>
                  <p className="mt-2 text-white">{request.suggestedAsset}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="app-card rounded-[1.75rem] p-6">
          <p className="label">Workflow logic</p>
          <div className="mt-5 space-y-4 text-sm leading-6 text-slate-300">
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
              Pending requests are reviewed by HR or asset managers based on policy
              and department ownership.
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
              Approved requests can be fulfilled from inventory or sent to
              procurement if stock is unavailable.
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
              Return scheduling keeps temporary allocations visible and reduces
              asset loss.
            </div>
          </div>
        </div>

        <div className="app-card rounded-[1.75rem] p-6">
          <p className="label">Queue pressure</p>
          <div className="mt-5 space-y-4">
            {requestStatuses
              .filter((item) => item !== "All")
              .map((item) => {
                const count = requests.filter((request) => request.status === item)
                  .length;
                const percentage = Math.max(12, Math.round((count / requests.length) * 100));

                return (
                  <div key={item}>
                    <div className="flex items-center justify-between text-sm text-slate-300">
                      <span>{item}</span>
                      <span>{count}</span>
                    </div>
                    <div className="progress-track mt-2">
                      <div
                        className="progress-fill bg-gradient-to-r from-cyan-300 to-indigo-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
