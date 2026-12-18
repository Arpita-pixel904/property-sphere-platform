"use client";
import Link from "next/link";
import { Building2 } from "lucide-react";

const links = [
  { href: "/", label: "Overview" },
  { href: "/properties", label: "Properties" },
  { href: "/owner", label: "Owner" },
  { href: "/broker", label: "Broker CRM" },
  { href: "/tenant", label: "Tenant" },
  { href: "/leases", label: "Leases" },
  { href: "/maintenance", label: "Maintenance" },
];

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-emerald-400">
          <Building2 className="w-6 h-6" />
          <span>PropertySphere</span>
        </Link>
        <div className="flex items-center gap-5 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-slate-300 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}