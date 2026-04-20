import { AnalyticsWorkspace } from "@/components/analytics-workspace";
import { aiModelDetails } from "@/lib/assetverse-data";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <AnalyticsWorkspace />

      <section className="app-card rounded-[1.75rem] p-6">
        <p className="label">AI model card</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
          {aiModelDetails.map((section) => (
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
      </section>
    </div>
  );
}
