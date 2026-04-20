import Link from "next/link";
import { AssetVerseLogo } from "@/components/assetverse-logo";

export default function LoginPage() {
  return (
    <main className="section-shell py-8 sm:py-12">
      <div className="grid min-h-[calc(100vh-8rem)] gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="app-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <AssetVerseLogo />

          <p className="label mt-10">Demo access</p>
          <h1 className="display-font mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Sign in to the corporate asset operating system.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
            This login flow is designed for defense presentation, with believable
            access roles and a polished handoff into the product workspace.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/8 bg-white/4 p-5">
              <p className="label">Primary role</p>
              <p className="mt-3 font-semibold text-white">HR manager</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Full approval rights, lifecycle visibility, anomaly review, and
                policy configuration.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-white/8 bg-white/4 p-5">
              <p className="label">Secondary role</p>
              <p className="mt-3 font-semibold text-white">Employee portal</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Request assets, view assignments, and initiate returns without
                spreadsheet-driven workflows.
              </p>
            </div>
          </div>
        </section>

        <section className="app-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <p className="label">Secure access</p>
          <form className="mt-6 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-white">
                Work email
              </span>
              <input
                type="email"
                defaultValue="nour.noby@assetverse.io"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-4 text-white outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-white">
                Password
              </span>
              <input
                type="password"
                defaultValue="assetverse-demo"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-4 text-white outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-white">
                Access profile
              </span>
              <select className="w-full rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-4 text-white outline-none">
                <option>HR Manager</option>
                <option>Employee</option>
                <option>Department Admin</option>
              </select>
            </label>

            <div className="rounded-[1.5rem] border border-white/8 bg-white/4 p-5 text-sm leading-6 text-slate-300">
              JWT-based authentication, role-based access control, and audit logging
              are part of the proposed production implementation.
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950"
              >
                Sign in to dashboard
              </Link>
              <Link
                href="/"
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Back to homepage
              </Link>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
