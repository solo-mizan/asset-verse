import {
  architectureLayers,
  deploymentFlow,
  securityControls,
  settingsSections,
  systemHealth,
} from "@/lib/assetverse-data";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="app-card rounded-[1.75rem] p-6">
          <p className="label">Configuration groups</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {settingsSections.map((section) => (
              <div
                key={section.title}
                className="rounded-[1.5rem] border border-white/8 bg-white/4 p-5"
              >
                <p className="display-font text-xl font-semibold text-white">
                  {section.title}
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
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
                  <p className="mt-2 text-sm text-slate-300">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card rounded-[1.75rem] p-6">
            <p className="label">Production readiness</p>
            <div className="mt-5 space-y-4 text-sm leading-6 text-slate-300">
              <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
                Role-based access is modeled for HR managers and employees.
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
                AI modules are surfaced as forecast, anomaly, and recommendation
                services with clear business value.
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
                The interface is deployable on Vercel and structured for future API,
                database, and authentication integration.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <section className="app-card rounded-[1.75rem] p-6">
          <p className="label">Architecture overview</p>
          <div className="mt-6 space-y-4">
            {architectureLayers.map((layer) => (
              <div
                key={layer.title}
                className="rounded-[1.5rem] border border-white/8 bg-white/4 p-5"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="display-font text-xl font-semibold text-white">
                    {layer.title}
                  </p>
                  <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100">
                    {layer.stack}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <section className="app-card rounded-[1.75rem] p-6">
            <p className="label">Security controls</p>
            <div className="mt-5 space-y-4">
              {securityControls.map((control) => (
                <div
                  key={control.title}
                  className="rounded-[1.4rem] border border-white/8 bg-white/4 p-5"
                >
                  <p className="font-semibold text-white">{control.title}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {control.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="app-card rounded-[1.75rem] p-6">
            <p className="label">Deployment flow</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
              {deploymentFlow.map((step) => (
                <li
                  key={step}
                  className="rounded-[1.4rem] border border-white/8 bg-white/4 p-4"
                >
                  {step}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
