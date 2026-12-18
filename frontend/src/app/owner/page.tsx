import { PROPERTIES } from "@/lib/mockData";

export default function OwnerPortalPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Owner Portal</h1>
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 border-b">
            <tr>
              <th className="p-4">Property</th>
              <th className="p-4">Owner</th>
              <th className="p-4">Rent</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {PROPERTIES.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="p-4 font-medium">{p.title}</td>
                <td className="p-4">{p.ownerName}</td>
                <td className="p-4">₹{p.rent.toLocaleString()}</td>
                <td className="p-4">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}