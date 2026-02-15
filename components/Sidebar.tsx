"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menu = [
    { name: "Dashboard", path: "/admin", icon: "📊" },
    { name: "Employees", path: "/admin/employees", icon: "👥" },
    { name: "Attendance", path: "/admin/attendance", icon: "📝" },
    { name: "Payroll", path: "/admin/payroll", icon: "💰" },
    { name: "Settings", path: "/admin/settings", icon: "⚙️" },
  ];

  return (
    <div style={styles.sidebar}>
      {menu.map((item) => (
        <Link
          key={item.path}
          href={item.path}
          style={{
            ...styles.link,
            background:
              pathname === item.path ? "#1e293b" : "transparent",
          }}
        >
          <span>{item.icon}</span> {item.name}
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
    gap: "10px",
  },
  link: {
    padding: "10px 15px",
    borderRadius: "6px",
    textDecoration: "none",
    color: "#fff",
    fontSize: "15px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
};
