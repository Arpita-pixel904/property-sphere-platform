import { LEASES } from "@/lib/mockData";

export default function LeasesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Lease Dashboard</h1>
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 border-b">
            <tr>
              <th className="p-4">Lease ID</th>
              <th className="p-4">Property</th>
              <th className="p-4">Tenant</th>
              <th className="p-4">Term</th>
              <th className="p-4">Rent</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {LEASES.map((l) => (
              <tr key={l.id} className="border-b last:border-0">
                <td className="p-4 font-mono">{l.id}</td>
                <td className="p-4 font-medium">{l.propertyTitle}</td>
                <td className="p-4">{l.tenantName}</td>
                <td className="p-4">{l.startDate} → {l.endDate}</td>
                <td className="p-4">₹{l.monthlyRent.toLocaleString()}</td>
                <td className="p-4">{l.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}