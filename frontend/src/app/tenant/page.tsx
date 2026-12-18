import { LEASES, MAINTENANCE_REQUESTS } from "@/lib/mockData";

export default function TenantPortalPage() {
  const lease = LEASES[0];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Tenant Portal</h1>
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-2">
        <h2 className="text-lg font-semibold">Current Lease</h2>
        <p className="text-sm"><strong>Property:</strong> {lease.propertyTitle}</p>
        <p className="text-sm"><strong>Tenant:</strong> {lease.tenantName}</p>
        <p className="text-sm"><strong>Rent:</strong> ₹{lease.monthlyRent.toLocaleString()}/month</p>
        <p className="text-sm"><strong>Term:</strong> {lease.startDate} to {lease.endDate}</p>
      </div>
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <h2 className="text-lg font-semibold mb-3">My Maintenance Tickets</h2>
        {MAINTENANCE_REQUESTS.map((m) => (
          <div key={m.id} className="flex justify-between border-b last:border-0 py-2 text-sm">
            <span>{m.issue} ({m.propertyTitle})</span>
            <span className="font-medium text-emerald-700">{m.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}