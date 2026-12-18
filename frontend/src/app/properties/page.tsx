"use client";
import { useState } from "react";
import { PROPERTIES } from "@/lib/mockData";

export default function PropertiesPage() {
  const [query, setQuery] = useState("");
  const filtered = PROPERTIES.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold">Property Search & Listings</h1>
        <input
          type="text"
          placeholder="Search by title or location..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border border-slate-300 rounded-lg px-4 py-2 text-sm w-full sm:w-72"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {filtered.map((p) => (
          <div key={p.id} className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 space-y-2">
            <div className="flex justify-between">
              <span className="text-xs font-mono text-slate-500">{p.id}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">{p.status}</span>
            </div>
            <h2 className="text-lg font-semibold">{p.title}</h2>
            <p className="text-sm text-slate-600">{p.location}</p>
            <p className="text-xl font-bold text-emerald-600">₹{p.rent.toLocaleString()}/mo</p>
            <p className="text-xs text-slate-500">Deposit: ₹{p.deposit.toLocaleString()} · {p.areaSqFt} sq.ft</p>
            <p className="text-xs text-slate-500">Broker: {p.brokerName}</p>
          </div>
        ))}
      </div>
    </div>
  );
}