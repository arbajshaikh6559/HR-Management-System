"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menu = [
    { name: "Dashboard", href: "/admin", icon: "📊" },
    { name: "Employees", href: "/admin/employees", icon: "👥" },
    { name: "Attendance", href: "/admin/attendance", icon: "📝" },
    { name: "Payroll", href: "/admin/payroll", icon: "💰" },
    { name: "Settings", href: "/admin/settings", icon: "⚙️" },
  ];

  return (
    <div style={styles.sidebar}>
      {menu.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          style={{
            ...styles.link,
            backgroundColor:
              pathname === item.href ? "#1e293b" : "transparent",
          }}
        >
          <span>{item.icon}</span>
          {item.name}
        </Link>
      ))}
    </div>
  );
}

const styles: any = {
  sidebar: {
    width: "230px",
    background: "#020617",
    color: "#fff",
    minHeight: "calc(100vh - 60px)",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  link: {
    padding: "10px 15px",
    borderRadius: "6px",
    textDecoration: "none",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
  },
};
