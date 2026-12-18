import { PROPERTIES } from "@/lib/mockData";

export default function BrokerCrmPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Broker CRM</h1>
      <p className="text-slate-600 text-sm">Manage assigned listings, inquiries, and site visits.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PROPERTIES.map((p) => (
          <div key={p.id} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
            <h2 className="font-semibold text-lg">{p.title}</h2>
            <p className="text-sm text-slate-500">{p.location}</p>
            <p className="text-sm mt-2"><strong>Assigned Broker:</strong> {p.brokerName}</p>
            <p className="text-sm"><strong>Status:</strong> {p.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}