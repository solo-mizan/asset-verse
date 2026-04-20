"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AssetVerseLogo } from "@/components/assetverse-logo";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/assets", label: "Assets" },
  { href: "/requests", label: "Requests" },
  { href: "/employees", label: "Employees" },
  { href: "/analytics", label: "Analytics" },
  { href: "/settings", label: "Settings" },
];

const routeMeta: Record<string, { title: string; description: string }> = {
  "/dashboard": {
    title: "Operations dashboard",
    description:
      "Monitor assets, request queues, AI signals, and accountability from one central control surface.",
  },
  "/assets": {
    title: "Asset inventory",
    description:
      "Track the full lifecycle of every device, workstation item, and consumable across companies.",
  },
  "/requests": {
    title: "Request workflow",
    description:
      "Review approvals, procurement blockers, return schedules, and SLA-sensitive requests.",
  },
  "/employees": {
    title: "Employee accountability",
    description:
      "See who owns what, how heavily assets are used, and where follow-up may be needed.",
  },
  "/analytics": {
    title: "AI analytics",
    description:
      "Turn historical asset behavior into forecast, anomaly, and allocation decisions.",
  },
  "/settings": {
    title: "System settings",
    description:
      "Configure policies, model behavior, notifications, and deployment-facing system options.",
  },
};

export function AssetVerseShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const current = routeMeta[pathname] ?? routeMeta["/dashboard"];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(72,209,181,0.12),transparent_22%),radial-gradient(circle_at_top_right,rgba(251,136,70,0.10),transparent_24%),linear-gradient(180deg,#08111c_0%,#09141f_55%,#071018_100%)]">
      <div className="flex min-h-screen">
        <aside className="hidden w-[290px] shrink-0 border-r border-white/8 bg-slate-950/40 px-5 py-6 backdrop-blur-xl lg:flex lg:flex-col">
          <AssetVerseLogo />

          <div className="mt-8 rounded-[1.5rem] border border-white/8 bg-white/4 p-4">
            <p className="label">Workspace</p>
            <p className="mt-3 text-sm font-semibold text-white">
              Varendra University defense demo
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Seeded with realistic corporate data so the app behaves like a live
              tenant during presentation.
            </p>
          </div>

          <nav className="mt-8 space-y-2">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold ${
                    active
                      ? "border border-emerald-300/20 bg-emerald-300/10 text-white"
                      : "border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/4 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-[1.5rem] border border-white/8 bg-white/4 p-4">
            <p className="label">Signed in as</p>
            <p className="mt-3 font-semibold text-white">Nour Noby</p>
            <p className="mt-1 text-sm text-slate-400">HR manager and approver</p>
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-950/55 px-4 py-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Access level
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Full corporate control
                </p>
              </div>
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-100">
                JWT
              </span>
            </div>
          </div>
        </aside>

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-white/8 bg-slate-950/45 backdrop-blur-xl">
            <div className="flex flex-col gap-4 px-5 py-5 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between gap-4">
                <div className="lg:hidden">
                  <AssetVerseLogo compact />
                </div>

                <div className="hidden w-full max-w-md items-center rounded-2xl border border-white/10 bg-white/4 px-4 py-3 sm:flex">
                  <span className="text-sm text-slate-500">
                    Search assets, people, or request IDs
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-xs font-semibold text-cyan-100">
                    Demo tenant
                  </span>
                  <Link
                    href="/login"
                    className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Switch account
                  </Link>
                </div>
              </div>

              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="label">AssetVerse operating console</p>
                  <h1 className="display-font mt-2 text-3xl font-semibold tracking-tight text-white">
                    {current.title}
                  </h1>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                    {current.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-emerald-100"
                  >
                    Export snapshot
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    New asset
                  </button>
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
                {navItems.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold ${
                        active
                          ? "border-emerald-300/20 bg-emerald-300/10 text-white"
                          : "border-white/10 bg-white/4 text-slate-300"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </header>

          <div className="flex-1 px-5 py-6 sm:px-6 lg:px-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
