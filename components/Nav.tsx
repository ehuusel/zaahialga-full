"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/leads", label: "Leads" },
  { href: "/orders", label: "Orders" },
  { href: "/deliveries", label: "Deliveries" },
  { href: "/boosts", label: "Boosts" },
  { href: "/payroll", label: "Payroll" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="bg-white shadow mb-4">
      <div className="container-xl py-3 flex gap-4 overflow-x-auto">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`px-3 py-2 rounded-xl whitespace-nowrap ${pathname === l.href ? "bg-black text-white" : "hover:bg-gray-100"}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
