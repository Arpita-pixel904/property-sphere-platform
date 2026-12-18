import { PROPERTIES, LEASES, MAINTENANCE_REQUESTS } from "@/lib/mockData";

export default function HomePage() {
  const stats = [
    { label: "Total Listings", value: PROPERTIES.length },
    { label: "Available Units", value: PROPERTIES.filter((p) => p.status === "Available").length },
    { label: "Active Leases", value: LEASES.length },
    { label: "Open Maintenance", value: MAINTENANCE_REQUESTS.filter((m) => m.status !== "Resolved").length },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">PropertySphere Dashboard</h1>
        <p className="text-slate-600 mt-1">
          Unified platform for property listings, rental lifecycle, and facility management.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="text-3xl font-bold text-emerald-600 mt-2">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold mb-4">Featured Properties</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROPERTIES.map((p) => (
            <div key={p.id} className="border border-slate-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-slate-900">{p.title}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">
                  {p.status}
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1">{p.location}</p>
              <p className="text-lg font-bold text-slate-800 mt-3">₹{p.rent.toLocaleString()}/mo</p>
              <p className="text-xs text-slate-500 mt-1">{p.areaSqFt} sq.ft · {p.type}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}