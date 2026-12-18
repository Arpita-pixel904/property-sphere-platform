import { MAINTENANCE_REQUESTS } from "@/lib/mockData";

export default function MaintenancePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Maintenance Requests</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MAINTENANCE_REQUESTS.map((m) => (
          <div key={m.id} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono text-slate-500">{m.id}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">{m.priority}</span>
            </div>
            <h2 className="font-semibold text-lg">{m.issue}</h2>
            <p className="text-sm text-slate-600">{m.propertyTitle}</p>
            <p className="text-sm"><strong>Reported by:</strong> {m.reportedBy}</p>
            <p className="text-sm"><strong>Status:</strong> {m.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}