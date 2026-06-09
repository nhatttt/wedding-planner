"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "◉" },
  { href: "/budget", label: "Budget", icon: "$" },
  { href: "/vendors", label: "Vendors", icon: "◈" },
  { href: "/party", label: "Wedding Party", icon: "♦" },
  { href: "/timeline", label: "Timeline", icon: "▸" },
  { href: "/venues", label: "Venues", icon: "⌂" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col min-h-screen">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-lg font-semibold tracking-tight">Wedding Planner</h1>
        <p className="text-xs text-slate-400 mt-1">Late Summer 2028 • Western MA/CT</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active
                  ? "bg-slate-700 text-white font-medium"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-700">
        <div className="text-xs text-slate-500">
          ~26 months to go
        </div>
      </div>
    </aside>
  );
}
