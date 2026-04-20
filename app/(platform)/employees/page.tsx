import { StatusPill } from "@/components/status-pill";
import { departmentUtilization, employees } from "@/lib/assetverse-data";

export default function EmployeesPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-2 2xl:grid-cols-4">
        {employees.map((employee) => (
          <article key={employee.id} className="app-card rounded-[1.75rem] p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="display-font text-2xl font-semibold text-white">
                  {employee.name}
                </p>
                <p className="mt-2 text-sm text-slate-400">{employee.role}</p>
              </div>
              <StatusPill label={employee.status} />
            </div>

            <div className="mt-5 space-y-3 text-sm text-slate-300">
              <p>{employee.department}</p>
              <p>{employee.company}</p>
              <p>{employee.location}</p>
              <p>{employee.email}</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
                <p className="label">Assets</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  {employee.assetsAssigned}
                </p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
                <p className="label">Accountability</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  {employee.accountabilityScore}%
                </p>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Utilization</span>
                <span>{employee.utilization}%</span>
              </div>
              <div className="progress-track mt-2">
                <div
                  className="progress-fill bg-gradient-to-r from-cyan-300 to-indigo-300"
                  style={{ width: `${employee.utilization}%` }}
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="app-card rounded-[1.75rem] p-6">
        <p className="label">Department capacity</p>
        <div className="mt-6 grid gap-5 lg:grid-cols-5">
          {departmentUtilization.map((item) => (
            <div key={item.department} className="rounded-[1.5rem] border border-white/8 bg-white/4 p-5">
              <p className="font-semibold text-white">{item.department}</p>
              <p className="mt-3 text-sm text-slate-400">
                {item.assigned} assigned assets
              </p>
              <div className="progress-track mt-4">
                <div
                  className="progress-fill bg-gradient-to-r from-emerald-300 to-cyan-300"
                  style={{ width: `${item.utilization}%` }}
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-white">
                {item.utilization}% utilization
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
